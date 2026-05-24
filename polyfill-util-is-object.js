// Polyfill for util.isObject for Node.js versions where it is removed (v16+)
const util = require('util');
if (!util.isObject) {
  util.isObject = function(value) {
    return value !== null && typeof value === 'object';
  };
}