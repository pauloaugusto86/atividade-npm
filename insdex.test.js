const test = require('node:test');
const assert = require('node:assert/strict');
const { somar } = require('./index');

test('Somar dois números', () => {
    assert.equal(somar(2, 3), 10);
});