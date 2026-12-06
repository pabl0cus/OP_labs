'use strict';

function iterate(object, callback) {
  for (const key of Object.keys(object)) {
    const value = object[key];
    callback(key, value, object);
  }
}

module.exports = { iterate };
