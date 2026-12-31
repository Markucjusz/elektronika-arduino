(function (root, factory) {
  const api = factory();
  if (typeof module === 'object' && module.exports) {
    module.exports = api;
  } else {
    root.ElectronikaCalculators = api;
  }
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  function ohm(mode, first, second) {
    if (![first, second].every((value) => Number.isFinite(value)) || first <= 0 || second <= 0) {
      return null;
    }
    if (mode === 'voltage') return first * second;
    if (mode === 'current') return first / second;
    if (mode === 'resistance') return first / second;
    return null;
  }

  function nearestE(series, value) {
    if (!Number.isFinite(value) || value <= 0) return null;
    const allowedSeries = series === 12 ? 12 : 24;
    const exponents = allowedSeries === 12
      ? [1, 1.2, 1.5, 1.8, 2.2, 2.7, 3.3, 3.9, 4.7, 5.6, 6.8, 8.2]
      : [1, 1.1, 1.2, 1.3, 1.5, 1.6, 1.8, 2.0, 2.2, 2.4, 2.7, 3.0, 3.3, 3.6, 3.9, 4.3, 4.7, 5.1, 5.6, 6.2, 6.8, 7.5, 8.2, 9.1];
    const startingDecade = Math.floor(Math.log10(value)) - 1;
    let candidates = [];
    for (let exponent = startingDecade; exponent <= startingDecade + 3; exponent += 1) {
      const base = Math.pow(10, exponent);
      candidates = candidates.concat(exponents.map((factor) => factor * base));
    }
    candidates = [...new Set(candidates.map((candidate) => Number(candidate.toPrecision(12))))]
      .filter((candidate) => candidate >= value);

    if (candidates.length === 0) return null;
    return candidates.reduce((nearest, candidate) => candidate < nearest ? candidate : nearest);
  }

  function led(supply, forward, milliamps, series = 24) {
    if (![supply, forward, milliamps].every((value) => Number.isFinite(value)) ||
        supply <= forward || forward < 0 || milliamps <= 0) {
      return null;
    }
    const current = milliamps / 1000;
    const resistance = (supply - forward) / current;
    const power = (supply - forward) * current;
    return {
      resistance,
      power,
      standard: nearestE(series, resistance)
    };
  }

  function divider(voltage, r1, r2) {
    if (![voltage, r1, r2].every((value) => Number.isFinite(value)) ||
        voltage < 0 || r1 <= 0 || r2 <= 0) {
      return null;
    }
    return voltage * r2 / (r1 + r2);
  }

  return { ohm, led, divider, nearestE };
});
