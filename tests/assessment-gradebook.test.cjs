const fs = require('fs'), vm = require('vm'), assert = require('node:assert/strict');
const source = fs.readFileSync('index.html','utf8'), elements = new Map();
const get = id => {
  if (!elements.has(id)) elements.set(id,{style:{},innerHTML:'',querySelectorAll:()=>[],focus(){} });
  return elements.get(id);
};
const sortKeys = [...Array.from({length:6},(_, i)=>['lesson_'+i+'_card','lesson_'+i+'_quiz']).flat(),'post','testprep_A','testprep_B','testprep_C'];
const students = [
  {name:'Zero Learner', email:'zero@example.com', initials:'ZL', readiness:60, score:0},
  {name:'Missing Learner', email:'missing@example.com', initials:'ML', readiness:0, score:null},
  {name:'High Learner', email:'high@example.com', initials:'HL', readiness:90, score:90},
];
const context = {
  window:{}, document:{getElementById:get,querySelector:()=>null,querySelectorAll:()=>[]},
  courseStudents:students, courseAssessmentsList:[{key:'exam',title:'Assessment with a long title'}],
  courseLessonFullTitles:['One','Two','Three','Four','Five','Six'],
  clearReportPanelEmptyState(){}, refreshEmptyStatePreviewForActiveReport(){}, setReportPanelEmptyState(){},
  escapeHtml:value=>String(value), getStudentAssessmentScore:stu=>stu.score,
  makeMetricDonut:score=>`<span data-score="${score}"></span>`, renderClassAverageMetricCell:()=>'<td>Average</td>',
  bootstrap:{Tooltip:{getOrCreateInstance(){}},Dropdown:{getInstance:()=>({hide(){}})}},
  getStudentGradebookData:stu=>({items:Object.fromEntries(sortKeys.map(k=>[k,stu.score])),earnedPts:stu.score??0,maxPts:1600,pct:6,letter:'F'}),
  getClassAverageStat:()=>({count:1,average:100}),makeGradebookCell:(score,type,label,si)=>`<span data-test-index="${si}">${score}</span>`,
  bindBootstrapTooltipsWithin(){},updateGradebookKPICards(){},applyGradebookFilter(){}
};
vm.createContext(context);
const part=(start,end)=>source.slice(source.indexOf(start),source.indexOf(end,source.indexOf(start)+1));
vm.runInContext([
  part('    function compareTableSortValues(', '    function applyAdvanceFilters('),
  part('    function getGradebookSortValue(', '    function filterGradebookStatus('),
  part('    function renderCourseHeaderMenu(', '    function practiceTestMenuId('),
  part('    function renderAssessmentsTable(', '    // Safely initialize roster')
].join('\n'), context);
const rowNames=id=>[...get(id).innerHTML.matchAll(/<tr class="student-row" data-student="([^"]+)"/g)].map(m=>m[1]);
const initial=students.map(s=>s.name);
const asc=['Zero Learner','High Learner','Missing Learner'], desc=['High Learner','Zero Learner','Missing Learner'];

context.renderAssessmentsTable();
assert.equal((get('assessmentsTableHead').innerHTML.match(/bi-caret-down-fill table-sort-icon/g)||[]).length,1);
assert.match(get('assessmentsTableHead').innerHTML,/bi-chevron-down course-activity-chevron/);
assert.match(get('assessmentsTableHead').innerHTML,/>Rank<\/button>/);
assert.match(get('assessmentsTableHead').innerHTML,/>Test Analysis<\/button>/);
assert.doesNotMatch(get('assessmentsTableHead').innerHTML,/Sort Highest First|Sort Lowest First|Export Assessment CSV/);
context.sortAssessmentsByColumn('exam','asc');
assert.deepEqual(rowNames('assessmentsTableBody'),asc);
assert.match(get('assessmentsTableHead').innerHTML,/aria-sort="ascending"/);
context.rankAssessment('exam');
context.rankAssessment('exam');
assert.deepEqual(rowNames('assessmentsTableBody'),desc);
assert.match(get('assessmentsTableBody').innerHTML, /data-student="High Learner"[\s\S]*?openAssessmentReport\(2, 'exam'\)/);
context.sortAssessmentsByName();
assert.deepEqual(rowNames('assessmentsTableBody'),['High Learner','Missing Learner','Zero Learner']);
context.sortAssessmentsByName();
assert.deepEqual(rowNames('assessmentsTableBody'),['Zero Learner','Missing Learner','High Learner']);
assert.ok(get('assessmentsTableBody').innerHTML.includes('ag-avatar'));
assert.ok(get('assessmentsTableBody').innerHTML.includes('data-score="0"'));

context.renderGradebookTable();
assert.deepEqual(rowNames('gradebookTableBody'),initial);
const gradebookHead=()=>get('gradebookTableHead').innerHTML;
assert.equal((gradebookHead().match(/table-sort-icon/g)||[]).length,1);
assert.equal((gradebookHead().match(/aria-sort=/g)||[]).length,1);
assert.equal((gradebookHead().match(/<button\b/g)||[]).length,1);
assert.match(gradebookHead(),/sortGradebookByColumn\('name'\)/);
assert.match(gradebookHead(),/type="checkbox" id="masterGradebookCheck"/);
assert.equal((get('gradebookTableBody').innerHTML.match(/gradebook-row-check/g)||[]).length,students.length);
const gradebookChecks = students.map(s=>({value:s.email,checked:false}));
const master = get('masterGradebookCheck');
let visibleGradebookChecks = gradebookChecks;
context.document.querySelectorAll = selector => selector === '#gradebookTableBody tr.student-row:not(.d-none) .gradebook-row-check' ? visibleGradebookChecks : [];
get('gradebookTableBody').querySelectorAll = selector => selector === '.gradebook-row-check:checked' ? gradebookChecks.filter(cb=>cb.checked) : [];
context.toggleAllGradebookCheck(true);
assert.ok(gradebookChecks.every(cb=>cb.checked));
assert.equal(master.checked,true);
assert.equal(master.indeterminate,false);
gradebookChecks[0].checked=false;
context.updateGradebookMasterCheck();
assert.equal(master.checked,false);
assert.equal(master.indeterminate,true);
visibleGradebookChecks=[gradebookChecks[0]];
context.toggleAllGradebookCheck(true);
assert.equal(master.checked,true);
context.toggleAllGradebookCheck(false);
assert.ok(gradebookChecks.slice(1).every(cb=>cb.checked),'Hidden selections are unchanged');
visibleGradebookChecks=[];
context.updateGradebookMasterCheck();
assert.equal(master.disabled,true);
visibleGradebookChecks=gradebookChecks;
context.updateGradebookMasterCheck();
assert.equal(master.disabled,false);

for (const key of ['total', ...sortKeys]) {
  context.sortGradebookByColumn(key);
  assert.deepEqual(rowNames('gradebookTableBody'),initial,key+' must not sort');
}
context.sortGradebookByColumn('name');
assert.deepEqual(rowNames('gradebookTableBody'),['High Learner','Missing Learner','Zero Learner']);
assert.match(gradebookHead(),/aria-sort="ascending"/);
assert.match(get('gradebookTableBody').innerHTML,/value="high@example.com"[^>]* checked onchange/);
assert.match(get('gradebookTableBody').innerHTML,/value="missing@example.com"[^>]* checked onchange/);
assert.doesNotMatch(get('gradebookTableBody').innerHTML,/value="zero@example.com"[^>]* checked onchange/);

assert.match(gradebookHead(),/bi-caret-up-fill table-sort-icon is-active-sort/);
context.sortGradebookByColumn('name');
assert.deepEqual(rowNames('gradebookTableBody'),['Zero Learner','Missing Learner','High Learner']);
assert.match(gradebookHead(),/aria-sort="descending"/);
assert.match(gradebookHead(),/bi-caret-down-fill table-sort-icon is-active-sort/);
context.sortGradebookByColumn('total');
assert.deepEqual(rowNames('gradebookTableBody'),['Zero Learner','Missing Learner','High Learner'],'Metric sorting must not replace name sorting');
context.sortGradebookByColumn('name');
assert.equal(rowNames('gradebookTableBody')[0],'High Learner');
assert.match(get('gradebookTableBody').innerHTML,/data-student="High Learner" data-student-index="2"/);
assert.deepEqual(students.map(s=>s.name),initial,'Report sorting never mutates the shared source list');
assert.ok(get('gradebookTableHead').innerHTML.includes('>Cards<'));
assert.ok(!get('gradebookTableHead').innerHTML.includes('>CARDS<'));
assert.ok(get('gradebookTableBody').innerHTML.includes('ag-name'));
assert.ok(get('gradebookTableBody').innerHTML.includes('ag-total'));
assert.equal((get('gradebookTableColumns').innerHTML.match(/ag-metric-col/g)||[]).length,16);
assert.equal((get('assessmentsTableColumns').innerHTML.match(/ag-metric-col/g)||[]).length,1);
assert.equal(get('assessmentsTable').style.minWidth,'600px');
assert.equal((get('assessmentsTableColumns').innerHTML.match(/ag-actions-col/g)||[]).length,1);
assert.match(get('assessmentsTableHead').innerHTML,/class="ag-actions-cell border-start" scope="col" aria-label="Actions"/);
assert.equal((get('assessmentsTableBody').innerHTML.match(/>Schedule Assessment/g)||[]).length,students.length);
assert.equal((get('assessmentsTableBody').innerHTML.match(/class="ag-actions-cell/g)||[]).length,students.length+1);
assert.match(get('assessmentsTableBody').innerHTML,/data-student="High Learner"[\s\S]*?openAssignAssessmentModal\(2\)/);

// Roster values must reflect the displayed dial/date, not stale data attributes.
const cell=text=>({querySelector:()=>({textContent:text}),textContent:text});
const row={dataset:{student:'Learner',readiness:'0',enrolledDate:'2020-01-01'},cells:[cell('Learner'),cell('44'),cell('16-DEC-26'),cell('—'),cell('20-DEC-26'),cell('18-DEC-26'),cell('Never logged in')]};
assert.equal(context.getRosterSortValue(row,'readiness'),44);
assert.equal(context.getRosterSortValue(row,'enrolled'),Date.UTC(2026,11,16));
assert.equal(context.getRosterSortValue(row,'start'),null);
assert.equal(context.getRosterSortValue(row,'lastLogin'),null);
assert.equal(context.compareTableSortValues(0,null,'asc'),-1);
assert.equal(context.compareTableSortValues(null,0,'desc'),1);
console.log('Passed: Assessment ranking and Gradebook name-only sorting, both directions, zero/missing values, stable learner IDs, menu preservation, Roster display values and column geometry.');
