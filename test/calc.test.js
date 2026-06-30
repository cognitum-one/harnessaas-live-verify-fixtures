const { test } = require('node:test');
const assert = require('node:assert');
const { add } = require('../src/calc');

test('add works', () => {
  assert.equal(add(2, 3), 5);
});
