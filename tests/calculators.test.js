const test = require('node:test');
const assert = require('node:assert/strict');
const calculators = require('../calculators.js');

test('Ohm calculation covers voltage, current and resistance', () => {
  assert.equal(calculators.ohm('voltage', 0.02, 220), 4.4);
  assert.equal(calculators.ohm('current', 5, 220), 5 / 220);
  assert.equal(calculators.ohm('resistance', 5, 0.02), 250);
});

test('Ohm calculation rejects invalid inputs', () => {
  assert.equal(calculators.ohm('voltage', 0, 220), null);
  assert.equal(calculators.ohm('unknown', 5, 220), null);
  assert.equal(calculators.ohm('resistance', Number.NaN, 220), null);
});

test('LED calculation returns resistance, power and nearest E24 value', () => {
  const result = calculators.led(5, 2, 20, 24);
  assert.equal(result.resistance, 150);
  assert.equal(result.power, 0.06);
  assert.equal(result.standard, 150);
});

test('LED calculation rejects supply lower than forward voltage', () => {
  assert.equal(calculators.led(2, 3, 10), null);
  assert.equal(calculators.led(5, 2, 0), null);
});

test('divider calculation uses ideal unloaded formula', () => {
  assert.equal(calculators.divider(5, 10000, 10000), 2.5);
  assert.equal(calculators.divider(12, 1000, 3000), 9);
});

test('E12 and E24 selectors choose the next standard value', () => {
  assert.equal(calculators.nearestE(12, 145), 150);
  assert.equal(calculators.nearestE(24, 145), 150);
  assert.equal(calculators.nearestE(24, 151), 160);
  assert.equal(calculators.nearestE(24, 50000), 51000);
});
