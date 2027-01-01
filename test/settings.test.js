const { test } = require('node:test');
const assert = require('node:assert/strict');
const { parseSettings, defaults } = require('../dist/settings');

test('a damaged file falls back to defaults', () => {
  for (const raw of ['', 'not json', 'null']) assert.equal(parseSettings(raw).opacity, defaults.opacity);
});
test('values are kept within safe limits', () => {
  const s = parseSettings('{"opacity":0,"width":5,"text":"hi"}');
  assert.deepEqual([s.opacity, s.width, s.text], [0.3, 240, 'hi']);
});
