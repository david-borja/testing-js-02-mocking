function fn(implementation = () => { }) {
  const mockFn = (...args) => {
    mockFn.mock.calls.push(args)
    return implementation(...args)
  }

  mockFn.mock = { calls: [] }
  mockFn.mockImplementation = newImplementation => (implementation = newImplementation)
  return mockFn
}

const utilsPath = require.resolve('../utils')
require.cache[utilsPath] = {
  // here we simulate a module
  id: utilsPath,
  filename: utilsPath,
  loaded: true,
  exports: {
    getWinner: fn((p1, p2) => p1), // our mock implementation
  },
}

// Key file I've been working with
const assert = require('assert')
const thumbWar = require('../thumb-war')
const utils = require('../utils')

const winner = thumbWar('Kent C. Dodds', 'Ken Wheeler')

assert.strictEqual(winner, 'Kent C. Dodds')
assert.deepStrictEqual(utils.getWinner.mock.calls, [
  ['Kent C. Dodds', 'Ken Wheeler'],
  ['Kent C. Dodds', 'Ken Wheeler'],
])

console.log(utils.getWinner.mock.calls)

// cleanup
delete require.cache[utilsPath]
