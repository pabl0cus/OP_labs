'use strict';

const primitives = [Number, String, Boolean, BigInt, Symbol, Function];

function matches(value, type) {
  if (primitives.includes(type)) {
    return typeof value === type.name.toLowerCase();
  }
  return typeof type === 'function' && value instanceof type;
}

function contract(fn, ...types) {
  const resultType = types.pop();

  return function (...args) {
    if (args.length !== types.length) throw new TypeError('Wrong argument count');
    for (let i = 0; i < args.length; i++) {
      if (!matches(args[i], types[i])) throw new TypeError(`Argument ${i + 1}`);
    }

    const result = fn.apply(this, args);
    if (!matches(result, resultType)) throw new TypeError('Wrong result type');
    return result;
  };
}

module.exports = { contract };
