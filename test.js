const assert = require('assert');
const { capitalize, reverse, isPalindrome } = require('./index');

assert.strictEqual(capitalize('hello'), 'Hello');
assert.strictEqual(capitalize(''), '');
console.log('capitalize: ok');

assert.strictEqual(reverse('hello'), 'olleh');
assert.strictEqual(reverse(''), '');
console.log('reverse: ok');

console.log('All tests passed.');
