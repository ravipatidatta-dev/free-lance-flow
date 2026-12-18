const { test } = require('node:test');
const assert = require('node:assert/strict');
const { lineAmountMinor } = require('./core.cjs');
test('invoice arithmetic is rounded half-up once', () => {
  assert.equal(lineAmountMinor(5400, 5000), 7500);
  assert.equal(lineAmountMinor(1800, 1), 1);
  assert.throws(() => lineAmountMinor(-1, 50));
});
