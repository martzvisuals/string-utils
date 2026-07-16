# string-utils

A tiny collection of dependency-free string helper functions for Node.js.

## Functions

- `capitalize(str)` — uppercases the first letter of a string.
- `reverse(str)` — reverses a string.
- `isPalindrome(str)` — checks whether a string reads the same backwards.

## Usage

```js
const { capitalize, reverse, isPalindrome } = require('./index');

capitalize('hello'); // 'Hello'
reverse('hello');    // 'olleh'
isPalindrome('level'); // true
```

## Tests

Run the test suite with:

```
node test.js
```
