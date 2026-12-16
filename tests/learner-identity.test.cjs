const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const html = fs.readFileSync(path.join(__dirname, '../index.html'), 'utf8');
const css = fs.readFileSync(path.join(__dirname, '../assets/learner-identity.css'), 'utf8');

assert.match(css, /--learner-selection-width:\s*60px/);
assert.match(css, /--learner-profile-width:\s*300px/);
assert.match(css, /--square-checkbox-size:\s*13px/);
assert.match(css, /--learner-bulk-select-width:\s*24px/);
assert.match(css, /--learner-checkbox-inset:\s*calc\(var\(--learner-bulk-inset\) \+ 1px \+ \(var\(--learner-bulk-select-width\) - var\(--square-checkbox-size\)\) \/ 2\)/);
assert.match(css, /\.learner-selection-track:has\(> input\[type="checkbox"\]\) \{ padding-inline-start: var\(--learner-checkbox-inset\); \}/);
assert.match(css, /\.learner-selection-track > input\[type="checkbox"\] \{ flex: 0 0 auto;/);
assert.match(html, /width: var\(--square-checkbox-size\); height: var\(--square-checkbox-size\); box-sizing: border-box; flex: 0 0 auto;/);
assert.match(html, /width: var\(--learner-bulk-select-width\); height: 22px;/);

assert.match(css, /--learner-identity-width:\s*calc\(var\(--learner-selection-width\) \+ var\(--learner-profile-width\)\)/);
const cells = [...html.matchAll(/<td\b[^>]*>[\s\S]*?<\/td>/g)].map(m => m[0]);
const identities = cells.filter(cell => cell.includes('class="learner-identity-layout"'));
assert.equal(identities.length, 54, 'All 47 static learner rows and seven dynamic renderers use the same identity layout');
for (const cell of identities) {
  const selection = cell.match(/<div class="learner-selection-track">([\s\S]*?)<\/div>/)?.[1];
  const profile = cell.split('<div class="learner-profile-track">')[1];
  assert.ok(selection && profile);
  assert.match(selection, /(?:row-number|ag-number)/);
  assert.doesNotMatch(selection, /rounded-circle/);
  assert.match(profile, /rounded-circle/);
  assert.doesNotMatch(profile, /type="checkbox"/);
}
assert.equal(identities.filter(c => c.includes('type="checkbox"')).length, 53, 'Gradebook has selection controls; generic analytics retains a number-only track');
assert.match(html, /href="assets\/learner-identity.css"/);
assert.match(css, /#attendanceTable > colgroup > col:nth-child\(2\)/);
assert.match(css, /span\[aria-hidden="true"\] \{ display: none !important; \}/);
assert.match(css, /justify-self: start;\s*text-align: left;/);
assert.match(css, /#gradebookTable thead > tr:first-child > th:first-child \{\s*vertical-align: top !important;/);
assert.match(css, /#assessmentsTable thead > tr:first-child > th:first-child \.ag-sort-button \.ag-column-title \{ margin-inline: 0; \}/);
console.log('Passed: shared 60px + 300px widths, static/dynamic row structure, number-only exceptions, section alignment.');
