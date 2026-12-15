const fs=require('fs'),vm=require('vm'),assert=require('node:assert/strict');
const source=fs.readFileSync('index.html','utf8'),elements=new Map();
const get=id=>{if(!elements.has(id))elements.set(id,{style:{},innerHTML:'',querySelectorAll:()=>[]});return elements.get(id)};
const context={window:{},document:{getElementById:get,querySelector:()=>null},courseStudents:[{name:'Test Learner',email:'test@example.com',initials:'TL',readiness:60}],courseAssessmentsList:[{key:'exam',title:'Assessment with a long title'}],courseLessonFullTitles:['One','Two','Three','Four','Five','Six'],clearReportPanelEmptyState(){},refreshEmptyStatePreviewForActiveReport(){},setReportPanelEmptyState(){},escapeHtml:value=>String(value),getStudentAssessmentScore:()=>0,makeMetricDonut:score=>`<span data-score="${score}"></span>`,renderClassAverageMetricCell:()=>'<td>Average</td>',bootstrap:{Tooltip:{getOrCreateInstance(){}}},getStudentGradebookData:()=>({items:{post:0},earnedPts:100,maxPts:1600,pct:6,letter:'F'}),getClassAverageStat:()=>({count:1,average:100}),makeGradebookCell:()=>'<span>Score</span>',bindBootstrapTooltipsWithin(){},updateGradebookKPICards(){},applyGradebookFilter(){}};
vm.createContext(context);
const grade=source.slice(source.indexOf('    function renderGradebookTable()'),source.indexOf('    function filterGradebookStatus('));
const assess=source.slice(source.indexOf('    function renderAssessmentsTable()'),source.indexOf('    function toggleAllAssessmentsCheck('));
vm.runInContext("let assessmentActiveSort={key:'exam',dir:'asc'};\n"+grade+'\n'+assess,context);
context.renderAssessmentsTable();assert.ok(get('assessmentsTableHead').innerHTML.includes('aria-sort="ascending"'));assert.ok(get('assessmentsTableHead').innerHTML.includes('bi-chevron-up'));assert.ok(get('assessmentsTableBody').innerHTML.includes('ag-avatar'));assert.ok(get('assessmentsTableBody').innerHTML.includes('data-score="0"'));
context.renderGradebookTable();assert.ok(get('gradebookTableHead').innerHTML.includes('>Cards<'));assert.ok(!get('gradebookTableHead').innerHTML.includes('>CARDS<'));assert.ok(get('gradebookTableBody').innerHTML.includes('ag-name'));assert.ok(get('gradebookTableBody').innerHTML.includes('ag-total'));
console.log('Passed: both report renderers, active sort direction, zero score, learner identity and Gradebook hierarchy.');

assert.equal((get('gradebookTableColumns').innerHTML.match(/ag-metric-col/g)||[]).length,16);
assert.equal((get('assessmentsTableColumns').innerHTML.match(/ag-metric-col/g)||[]).length,1);
assert.equal(get('assessmentsTable').style.minWidth,'460px');
console.log('Passed: explicit identity and metric column geometry.');
