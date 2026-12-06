'use strict';

function difference(array1, array2) {
  const excluded = new Set(array2);
  return array1.filter((item) => !excluded.has(item));
}

module.exports = { difference };
