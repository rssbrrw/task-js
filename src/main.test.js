const calculateMaxProfit = require('./main')
const bigInput = require('./bigInput');


test('Empty array returns 0', () => {
  expect(calculateMaxProfit([], n=5)).toBe(0);
});

test('No positive values returns 0', () => {
  expect(calculateMaxProfit([-1, -2, -3], n=3)).toBe(0);
});

test('n=0 returns 0', () => {
  expect(calculateMaxProfit([1, 2, 3], n=0)).toBe(0);
});

test('Basic case: n=4, result uses 4 elements', () => {
  expect(calculateMaxProfit([-2, 1, 2, 3, 4, -1], n=4)).toBe(10);
});

test('Two positive values separated by negative', () => {
  expect(calculateMaxProfit([2, -4, 3, 2, -1], n=3)).toBe(5);
});

test('Exclude multiple negatives', () => {
  expect(calculateMaxProfit([1, 4, -3, -1, 9, -2, 6, -2], n=4)).toBe(13);
});

test('Only one positive value returns that value', () => {
  expect(calculateMaxProfit([-1, -1, -2, -3, -4, 4, -5], n=5)).toBe(4);
});

test('Large input', () => {
    expect(calculateMaxProfit(bigInput, n=120)).toBe(1103103);
});
