// Loads calculatePromoDepth from static/script.js in Node (the file is browser code,
// so only the pure calculation section is evaluated - from normalizeThousandsAndDecimals onward).
const fs = require('fs');
const path = require('path');

function loadCalculator() {
    const src = fs.readFileSync(path.join(__dirname, '..', 'static', 'script.js'), 'utf8');
    const start = src.indexOf('function normalizeThousandsAndDecimals');
    if (start < 0) throw new Error('calculation section not found in static/script.js');
    const body = src.slice(start) + '\nreturn { calculatePromoDepth, normalizeThousandsAndDecimals };';
    return new Function(body)();
}

module.exports = { loadCalculator };
