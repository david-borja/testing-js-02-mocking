const assert = require('assert')
const thumbWar = require('../thumb-war')
const utils = require('../utils')

const originalGetWinner = utils.getWinner

utils.getWinner = (p1, p2) => p1 // here we are monkey-patching (overriding) the getWinner function

// we are making the getWinner call deterministic for this test

const winner = thumbWar('Kent C. Dodds', 'Ken Wheeler')
assert.strictEqual(winner, 'Kent C. Dodds')

utils.getWinner = originalGetWinner // cleanup: restore the original function

// const originalGetWinner = utils.getWinner
// utils.getWinner = (p1, p2) => p1

// const winner = thumbWar('Kent C. Dodds', 'Ken Wheeler')
// assert.strictEqual(winner, 'Kent C. Dodds')

// // cleanup
// utils.getWinner = originalGetWinner
