'use strict';

const seq = (f) => (x) => {
  if (typeof x === 'number') return f(x);
  return seq((v) => f(x(v)));
};

module.exports = { seq };
