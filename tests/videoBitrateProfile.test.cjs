// Camera bitrate per tier is set by MediaSFU, not by apps (Oct 27 2026). The 2.6.0/2.7.0 `videoBitrateProfile` option
// is removed: the updater must not forward it to mediasfu-shared and no meeting component may expose it.
// Run: node tests/videoBitrateProfile.test.cjs
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const ts = require('typescript');

const root = path.resolve(__dirname, '..');
const calls = [];
const stubs = {
  'mediasfu-shared': { updateRoomParametersClient: (options) => calls.push(options) },
  '@angular/core': { Injectable: () => () => undefined },
};
const file = path.join(root, "src/lib/producer-client/producer-client-emits/update-room-parameters-client.service.ts");
const compiled = ts.transpileModule(fs.readFileSync(file, 'utf8'), {
  compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020, experimentalDecorators: true },
}).outputText;
const moduleExports = {};
vm.runInNewContext(compiled, { exports: moduleExports, console, require: (name) => stubs[name] || {} }, { filename: file });
const update = new moduleExports.UpdateRoomParametersClient().updateRoomParametersClient;
const parameters = { marker: true };
update({ parameters, simulcastOff: true, roomCapacity: 2, videoBitrateProfile: 'rich' });
assert.equal(calls.length, 1);
assert.equal(calls[0].parameters, parameters);
assert.equal(calls[0].simulcastOff, true);
assert.equal(calls[0].roomCapacity, 2);
assert.equal('videoBitrateProfile' in calls[0], false, 'videoBitrateProfile must not reach the shared updater');

for (const component of ["src/lib/components/mediasfu-components/mediasfu-generic.component.ts","src/lib/components/mediasfu-components/mediasfu-broadcast.component.ts","src/lib/components/mediasfu-components/mediasfu-chat.component.ts","src/lib/components/mediasfu-components/mediasfu-conference.component.ts","src/lib/components/mediasfu-components/mediasfu-webinar.component.ts"]) {
  const source = fs.readFileSync(path.join(root, component), 'utf8');
  assert.doesNotMatch(source, /videoBitrateProfile/, component + ' must not expose videoBitrateProfile');
}
assert.doesNotMatch(fs.readFileSync(file, 'utf8'), /videoBitrateProfile/, 'updater must not mention videoBitrateProfile');
console.log('Camera bitrate is not an app option: tests passed.');
