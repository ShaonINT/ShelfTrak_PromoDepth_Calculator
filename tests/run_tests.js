// Run: node tests/run_tests.js
// Regression cases for calculatePromoDepth. Values are promo depth in % (2 dp, 0.05 tolerance).
const { loadCalculator } = require('./load_calculator');
const { calculatePromoDepth } = loadCalculator();
const cases = require('./cases.json');

let failed = 0;
for (const [input, expected] of cases) {
    const got = calculatePromoDepth(input);
    const ok = Math.abs(got - expected) <= 0.05;
    if (!ok) failed++;
    console.log(`${ok ? 'PASS' : 'FAIL'}  ${String(got).padStart(6)}  (expected ${expected})  ${input}`);
}
console.log(`\n${cases.length - failed}/${cases.length} passed`);
process.exit(failed ? 1 : 0);
