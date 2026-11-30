// Participant rejoin (participant-rejoin-v1, spec DSFU2 docs/sdk-parity/README.md §10.4).
// Run: node tests/participantRejoin.test.cjs   (needs mediasfu-shared >= 1.5.0 in node_modules)
//
// The runtime (sessionReplaced, credential store, joinRoom/disconnect guards) lives in mediasfu-shared and has its own
// tests there. This file checks the Angular wiring: the `session-replaced` listener in every room component, the public
// exports, and that the Angular services (JoinRoomOnMediaSFU, CreateRoomOnMediaSFU, Disconnect, JoinRoom) carry it.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const ts = require('typescript');

const root = path.resolve(__dirname, '..');
const lib = (relative) => path.join(root, 'src/lib', relative);
const apiUserName = 'sampleusr';
const apiKey = 'a'.repeat(64);
const secretA = 'b'.repeat(64);
const secretB = 'c'.repeat(64);
const ok = (body) => ({ ok: true, status: 200, json: async () => body, text: async () => JSON.stringify(body) });
const refused = (error) => ({ ok: false, status: 400, json: async () => ({ error }), text: async () => JSON.stringify({ error }) });

// Browser globals the shared runtime reads before it is loaded.
const values = new Map();
const storage = {
  getItem: (k) => (values.has(k) ? values.get(k) : null),
  setItem: (k, v) => values.set(k, String(v)),
  removeItem: (k) => values.delete(k),
};
globalThis.window = { sessionStorage: storage };
globalThis.localStorage = storage;
const calls = [];
let nextResponse;
globalThis.fetch = async (url, init) => { calls.push(JSON.parse(init.body)); return nextResponse(); };
const shared = require('mediasfu-shared');

const decorator = () => () => undefined;
const mocks = new Map([['@angular/core', { Injectable: decorator }], ['mediasfu-shared', shared]]);
const cache = new Map();
function load(file) {
  file = path.resolve(file);
  if (cache.has(file)) return cache.get(file);
  const exports = {};
  cache.set(file, exports);
  const compiled = ts.transpileModule(fs.readFileSync(file, 'utf8'), {
    compilerOptions: {
      module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020, esModuleInterop: true,
      experimentalDecorators: true, useDefineForClassFields: false,
    },
  }).outputText;
  vm.runInNewContext(compiled, {
    exports, console, setTimeout, clearTimeout, Promise, Map, Object, Error, JSON, Date, String,
    require: (name) => {
      if (mocks.has(name)) return mocks.get(name);
      if (name.startsWith('.')) {
        const base = path.resolve(path.dirname(file), name);
        if (fs.existsSync(base + '.ts')) return load(base + '.ts');
        return {}; // type-only modules
      }
      return require(name);
    },
  }, { filename: file });
  return exports;
}

let passed = 0;
async function test(name, fn) {
  await fn();
  passed += 1;
  console.log(`ok - ${name}`);
}

(async () => {
  await test('every room component listens for session-replaced before the generic disconnect handler', () => {
    for (const name of ['broadcast', 'chat', 'conference', 'generic', 'webinar']) {
      const text = fs.readFileSync(lib(`components/mediasfu-components/mediasfu-${name}.component.ts`), 'utf8');
      const listener = text.indexOf("socketDefault.on('session-replaced'");
      const disconnect = text.indexOf("socketDefault.on('disconnect'");
      assert.ok(listener > 0 && listener < disconnect, `${name}: listener next to disconnect`);
      const body = text.slice(listener, disconnect);
      assert.match(body, /sessionReplaced\(\{ data, showAlert: this\.showAlert\.bind\(this\) \}\)/, name);
      assert.doesNotMatch(body, /connect_Socket|joinRoom|checkLimits/, `${name}: never rejoins on its own`);
    }
  });

  await test('public exports', () => {
    const text = fs.readFileSync(path.join(root, 'src/public-api.ts'), 'utf8');
    for (const name of ['sessionReplaced', 'wasSessionReplaced', 'SESSION_REPLACED_MESSAGE', 'rememberRejoinCredential',
      'readRejoinCredential', 'forgetRejoinCredential']) {
      assert.match(text, new RegExp(`\\b${name},`), name);
      assert.ok(shared[name] !== undefined, `${name} in mediasfu-shared`);
    }
  });

  const { JoinRoomOnMediaSFU } = load(lib('methods/utils/join-room-on-media-sfu.service.ts'));
  const { CreateRoomOnMediaSFU } = load(lib('methods/utils/create-room-on-media-sfu.service.ts'));
  const { Disconnect } = load(lib('producers/socket-receive-methods/disconnect.service.ts'));
  const { JoinRoom } = load(lib('producers/producer-emits/join-room.service.ts'));
  const join = new JoinRoomOnMediaSFU();

  await test('JoinRoomOnMediaSFU remembers the credential and proves it with rejoinSecret next time', async () => {
    nextResponse = () => ok({ roomName: 'room123', userName: 'guest01', secret: secretA, link: 'https://sp1.mediasfu.com', success: true });
    await join.joinRoomOnMediaSFU({ payload: { action: 'join', meetingID: 'room123', userName: 'guest01' }, apiUserName, apiKey });
    nextResponse = () => ok({ roomName: 'room123', userName: 'guest01', secret: secretB, link: 'https://sp1.mediasfu.com', success: true });
    await join.joinRoomOnMediaSFU({ payload: { action: 'join', meetingID: 'room123', userName: 'guest01' }, apiUserName, apiKey });
    assert.equal(calls[0].rejoinSecret, undefined);
    assert.equal(calls[1].rejoinSecret, secretA);
  });

  await test('"Name is already taken" falls back to the stored credential; other refusals do not', async () => {
    nextResponse = () => refused('Name is already taken.');
    const reused = await join.joinRoomOnMediaSFU({ payload: { action: 'join', meetingID: 'room123', userName: 'guest01' }, apiUserName, apiKey });
    assert.equal(reused.success, true);
    assert.equal(reused.data.secret, secretB);
    nextResponse = () => refused('You are banned from this meeting.');
    const banned = await join.joinRoomOnMediaSFU({ payload: { action: 'join', meetingID: 'room123', userName: 'guest01' }, apiUserName, apiKey });
    assert.equal(banned.success, false);
  });

  await test('CreateRoomOnMediaSFU remembers the host credential', async () => {
    nextResponse = () => ok({ roomName: 'room777', secret: secretA, link: 'https://sp1.mediasfu.com', success: true });
    await new CreateRoomOnMediaSFU().createRoomOnMediaSFU({ payload: { action: 'create', duration: 30, capacity: 4, userName: 'host01' }, apiUserName, apiKey });
    assert.equal(shared.readRejoinCredential('room777', 'host01').secret, secretA);
  });

  await test('after session-replaced the Disconnect service shows nothing and does not redirect', async () => {
    const alerts = [];
    await shared.sessionReplaced({ data: { reason: 'joined-elsewhere' }, showAlert: (a) => alerts.push(a) });
    assert.equal(alerts.length, 1);
    await new Disconnect().disconnect({ showAlert: (a) => alerts.push(a), onWeb: false });
    assert.equal(alerts.length, 1);
    shared.clearSessionReplaced();
    await new Disconnect().disconnect({ showAlert: (a) => alerts.push(a), onWeb: false });
    assert.equal(alerts.length, 2, 'ordinary disconnects still alert');
  });

  await test('JoinRoom service: a refusal with sessionReplaced rejects with the same sentence', async () => {
    const socket = { emit: (event, payload, ack) => ack({ success: false, sessionReplaced: true, reason: 'session-replaced', rtpCapabilities: null }) };
    const quiet = console.log;
    console.log = () => undefined;
    try {
      await assert.rejects(
        new JoinRoom().joinRoom({ socket, roomName: 's1234567', islevel: '1', member: 'guest01', sec: secretA, apiUserName }),
        /You joined from another tab or device\./,
      );
    } finally {
      console.log = quiet;
    }
  });

  console.log(`\n${passed} passed`);
})().catch((error) => {
  console.error(error);
  process.exit(1);
});
