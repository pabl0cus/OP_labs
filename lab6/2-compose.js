'use strict';

function compose(...fns) {
  const handlers = [];

  const run = (value) => {
    let result = value;
    try {
      for (let i = fns.length - 1; i >= 0; i--) {
        result = fns[i](result);
      }
    } catch (error) {
      for (const handler of handlers) handler(error);
      return undefined;
    }
    return result;
  };

  run.on = (event, handler) => {
    if (event === 'error') handlers.push(handler);
  };

  return run;
}

module.exports = { compose };
