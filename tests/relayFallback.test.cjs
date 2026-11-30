// TURN relay fallback (turn-relay-v1, Nov 2026) through the SDK's transport services.
// Run: node tests/relayFallback.test.cjs   (needs mediasfu-shared >= 1.5.1 in node_modules)
//
// The services delegate to mediasfu-shared. They are compiled with TypeScript against a no-op @angular/core, so the
// installed shared build runs in plain Node.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const { EventEmitter } = require('node:events');
const ts = require('typescript');

const root = path.resolve(__dirname, '..');
const decorator = () => () => undefined;
function load(relative) {
  const file = path.join(root, 'src/lib', relative);
  const exports = {};
  const compiled = ts.transpileModule(fs.readFileSync(file, 'utf8'), {
    compilerOptions: {
      module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020, esModuleInterop: true,
      experimentalDecorators: true, useDefineForClassFields: false,
    },
  }).outputText;
  vm.runInNewContext(compiled, {
    exports, console, Promise, Object, Error,
    require: (name) => (name === '@angular/core' ? { Injectable: decorator } : require(name)),
  }, { filename: file });
  return exports;
}
const { SignalNewConsumerTransport } = load('consumers/signal-new-consumer-transport.service.ts');
const { CreateSendTransport } = load('consumers/create-send-transport.service.ts');
const signalNewConsumerTransport = (options) => new SignalNewConsumerTransport().signalNewConsumerTransport(options);
const createSendTransport = (options) => new CreateSendTransport().createSendTransport(options);

// ---------------------------------------------------------------------------------------------------------------
// Fake clock: swaps the timer globals the mediasfu-shared build reads at call time.
const realTimers = { setTimeout: global.setTimeout, clearTimeout: global.clearTimeout };
function useFakeClock() {
  let now = 0;
  let seq = 0;
  const timers = new Map();
  global.setTimeout = (fn, ms = 0) => { const id = ++seq; timers.set(id, { at: now + ms, fn, seq: id }); return id; };
  global.clearTimeout = (id) => { timers.delete(id); };
  return {
    advance(ms) {
      const end = now + ms;
      for (;;) {
        const due = [...timers.entries()].filter(([, t]) => t.at <= end).sort((a, b) => a[1].at - b[1].at || a[1].seq - b[1].seq)[0];
        if (!due) break;
        timers.delete(due[0]);
        now = due[1].at;
        due[1].fn();
      }
      now = end;
    },
    restore() { Object.assign(global, realTimers); },
  };
}
const flush = async (n = 40) => { for (let i = 0; i < n; i++) await Promise.resolve(); };

const servers = [{ urls: ['turns:turn-ca.mediasfu.com:443?transport=tcp'], username: '1:x', credential: 'c' }];
const plain = (value) => (value === undefined ? value : JSON.parse(JSON.stringify(value)));
function fakeTransport(id) {
  const transport = new EventEmitter();
  Object.assign(transport, { id, closed: false, connectionState: 'new', observer: new EventEmitter(), restarts: [], servers: [] });
  transport.updateIceServers = async (options) => { transport.servers.push(options); };
  transport.restartIce = async (options) => { transport.restarts.push(options); };
  transport.close = () => { transport.closed = true; };
  transport.getStats = async () => new Map();
  return transport;
}
function mediaSocket(answer) {
  const socket = new EventEmitter();
  Object.assign(socket, { id: 'sock-1', connected: true, reports: [], relayRestarts: [] });
  socket.on('createWebRtcTransport', (_req, ack) => ack(answer));
  socket.on('transport-ice-report', (r) => socket.reports.push(r));
  socket.on('transport-restart-ice', (req, ack) => {
    socket.relayRestarts.push(req);
    ack({ iceParameters: { usernameFragment: 'r' }, iceServers: servers });
  });
  return socket;
}
const setState = (t, s) => { t.connectionState = s; t.emit('connectionstatechange', s); };

async function consume(answer) {
  const created = [];
  const transport = fakeTransport('recv-1');
  const nsock = mediaSocket(answer);
  const alerts = [];
  const parameters = {
    device: { createRecvTransport: (options) => { created.push(options); return transport; } },
    consumingTransports: [], lock_screen: false, updateConsumingTransports() {},
    connectRecvTransport: async () => {}, reorderStreams: async () => {}, showAlert: (a) => alerts.push(a),
  };
  parameters.getUpdatedAllParams = () => parameters;
  await signalNewConsumerTransport({ remoteProducerId: 'p1', islevel: '1', nsock, parameters });
  await flush();
  return { created, transport, nsock, alerts };
}
async function send(answer) {
  const created = [];
  const transport = fakeTransport('send-1');
  const socket = mediaSocket(answer);
  const alerts = [];
  const parameters = {
    islevel: '1', member: 'm', socket,
    device: { loaded: true, createSendTransport: (options) => { created.push(options); return transport; } },
    transportCreated: false, producerTransport: null,
    updateProducerTransport(t) { parameters.producerTransport = t; },
    updateTransportCreated(v) { parameters.transportCreated = v; },
    connectSendTransport: async () => {}, showAlert: (a) => alerts.push(a),
  };
  parameters.getCurrentParams = () => parameters;
  parameters.getUpdatedAllParams = () => parameters;
  await createSendTransport({ option: 'audio', parameters });
  await flush();
  return { created, transport, socket, alerts };
}

const params = { id: 'x-1', iceParameters: {}, iceCandidates: [], dtlsParameters: {} };
const tests = [];
const test = (name, fn) => tests.push([name, fn]);

test('the relay offer is read beside params: only always mode passes iceServers to the transport', async () => {
  for (const run of [consume, send]) {
    const always = await run({ params, iceServers: servers, iceRelayMode: 'always' });
    assert.deepEqual(plain(always.created[0].iceServers), servers);
    const fallback = await run({ params, iceServers: servers, iceRelayMode: 'fallback', iceRelayAfterMs: 8000 });
    assert.equal(fallback.created[0].iceServers, undefined);
    const older = await run({ params });
    assert.deepEqual(plain(older.created[0]), params, 'older servers: transport options are exactly params');
  }
});

test('a receive transport stuck connecting restarts once through the relay after 8 s', async () => {
  const clock = useFakeClock();
  try {
    const run = await consume({ params, iceServers: servers, iceRelayMode: 'fallback', iceRelayAfterMs: 8000 });
    setState(run.transport, 'connecting');
    clock.advance(7999);
    await flush();
    assert.equal(run.nsock.relayRestarts.length, 0);
    clock.advance(1);
    await flush();
    assert.deepEqual(plain(run.nsock.relayRestarts), [{ transportId: 'recv-1', relay: true }]);
    assert.deepEqual(plain(run.transport.servers), [{ iceServers: servers }]);
    assert.deepEqual(plain(run.transport.restarts), [{ iceParameters: { usernameFragment: 'r' } }]);
    setState(run.transport, 'connected');
    await flush();
    assert.deepEqual(run.nsock.reports.map((r) => [r.phase, r.direction]), [['connected', 'recv']]);
    assert.equal(run.alerts.length, 0);
  } finally { clock.restore(); }
});

test('a send transport that never connects shows the blocked-network message once', async () => {
  const clock = useFakeClock();
  try {
    const run = await send({ params });
    setState(run.transport, 'connecting');
    clock.advance(8000);
    await flush();
    clock.advance(12000);
    await flush();
    assert.equal(run.socket.relayRestarts.length, 0, 'an older server is never asked for a relay restart');
    assert.deepEqual(run.socket.reports.map((r) => r.phase), ['unavailable', 'blocked']);
    assert.equal(run.alerts.length, 1);
    assert.match(run.alerts[0].message, /Your network is blocking the call connection/);
  } finally { clock.restore(); }
});

(async () => {
  let failed = 0;
  for (const [name, fn] of tests) {
    try {
      await fn();
      console.log('ok -', name);
    } catch (error) {
      failed += 1;
      console.error('FAIL -', name, '\n', error);
    }
  }
  console.log((tests.length - failed) + '/' + tests.length + ' passed');
  process.exit(failed ? 1 : 0);
})();
