const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const path = require('node:path');
const source = fs.readFileSync(path.join(__dirname,'../index.html'),'utf8');
const container = {innerHTML:''};
const roster = [{name:'Test Instructor'},{name:'Raj Maurya'},{name:'Priyanka Sharma'}];
const context = {
  document:{getElementById:()=>container},
  currentLearnerName:roster[0].name,
  currentLearnerSubTab:'study-planner',
  learnerStudyPlannerRoster:roster,
  renderLearnerStudyPlannerContent:learner=>learner.name,
  getPlannerLearnerContext:()=>({}),
  window:{StudyPlanner:{mount(){}}},
  escapeHtml:value=>value,
  bindBootstrapTooltipsWithin(){}
};
vm.createContext(context);
const part=(start,end)=>source.slice(source.indexOf(start),source.indexOf(end,source.indexOf(start)+1));
vm.runInContext(part('    function navigateLearnerByOffset(', '    function setLearnerSubTab(')+part('    function renderLearnerDetailPanel(', '    // Shared guided planner used'), context);
context.renderLearnerDetailPanel();
const rows=()=>container.innerHTML.match(/<button type="button"\s+class="list-group-item[\s\S]*?<\/button>/g)||[];
assert.match(container.innerHTML,/class="list-group rounded-1" id="learnerSelectionList"/);
assert.equal(rows().length,roster.length);
assert.equal(rows().filter(row=>row.includes('aria-current="true"')).length,1);
assert.match(rows()[0],/fw-normal active"/);
assert.match(rows()[1],/fw-normal text-dark"/);
assert.doesNotMatch(rows()[0],/bg-primary-subtle|text-primary|fw-semibold|text-dark/);
assert.doesNotMatch(rows()[1],/rounded-1|border-secondary-subtle|bg-primary-subtle/);
context.selectLearnerInDetail('Raj Maurya');
assert.match(rows()[1],/aria-current="true"/);
assert.match(rows()[1],/fw-normal active"/);
context.navigateLearnerByOffset(1);
assert.match(rows()[2],/aria-current="true"/);
context.navigateLearnerByOffset(-1);
assert.match(rows()[1],/aria-current="true"/);
assert.match(rows()[1],/fw-normal active"/);
assert.equal(rows().filter(row=>row.includes('aria-current="true"')).length,1);
console.log('Passed: contiguous Bootstrap learner list, selected state, click selection and arrow navigation.');
