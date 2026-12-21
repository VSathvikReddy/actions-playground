const test = require('node:test');
const assert = require('node:assert');
const { add } = require('./add');

test('adds two numbers', () => {
  assert.strictEqual(add(2, 3), 5);
});

test('multiplies two numbers', () => {
  assert.strictEqual(require('./add').multiply(4, 5), 20);
});
