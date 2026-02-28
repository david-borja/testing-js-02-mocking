// This is the file I've been working with
const thumbWar = require('../thumb-war')
const utils = require('../utils')

test('returns winner', () => {
  jest.spyOn(utils, 'getWinner') // with this, we no longer need to manually replace getWinner with a mock function or keep track of the original function
  utils.getWinner.mockImplementation((p1, p2) => p1)  // now, we can access mockImplementation, where we can pass the implementation we want

  const winner = thumbWar('Kent C. Dodds', 'Ken Wheeler')
  expect(winner).toBe('Kent C. Dodds')

  expect(utils.getWinner.mock.calls).toEqual([
    ['Kent C. Dodds', 'Ken Wheeler'],
    ['Kent C. Dodds', 'Ken Wheeler'],
  ])

  // clean up
  utils.getWinner.mockRestore() // is for restoring the original implementation of the spied function
})
