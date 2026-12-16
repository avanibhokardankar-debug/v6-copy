const fs=require('fs'),vm=require('vm'),assert=require('node:assert/strict');
let renders=0,shown=0;
const context={courseStudents:[{name:'Learner'}],courseAssessmentsList:[{key:'pre',title:'Pre-Assessment'}],currentDrilldown:{},renderDrilldownContent(){renders++;},document:{getElementById:id=>({id})},bootstrap:{Modal:{getOrCreateInstance:el=>{assert.equal(el.id,'activityDrilldownModal');return{show(){shown++;}}}}}};
vm.createContext(context);vm.runInContext(fs.readFileSync('assets/assessment-report.js','utf8'),context);
context.openAssessmentReport(0,'pre');assert.equal(context.currentDrilldown.assessmentKey,'pre');assert.equal(context.currentDrilldown.subType,'Quiz');assert.equal(context.currentDrilldown.studentIdx,0);assert.equal(renders,1);assert.equal(shown,1);
context.openAssessmentReport(0,'invalid');assert.equal(shown,1);
const html=fs.readFileSync('index.html','utf8');
assert.ok(html.includes('currentDrilldown.assessmentKey = null;'));
assert.ok(html.includes('assessment ? assessmentScore :'));
assert.ok(html.includes("if (assessment && assessmentScore == null)"));
assert.ok(!html.includes('id="assessmentReportModal"'));
assert.equal((html.match(/<script src="assets\/assessment-report\.js"><\/script>/g)||[]).length,1);
for(const script of html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script\s*>/gi)) {
 if(!/\bsrc\s*=/.test(script[1]) && script[2].trim()) new vm.Script(script[2]);
}
console.log('Passed: shared Quiz modal wiring, assessment context, course context reset, empty state and script boundaries.');

for (const [label,icon] of [['Result','bi-bar-chart-line'],['Proctoring Result','bi-shield-check'],['Review','bi-eye'],['Delete Test','bi-trash']]) {
  const markup='<i class="bi '+icon+' me-2 text-secondary" aria-hidden="true"></i>'+label+'</button>';
  assert.equal(html.split(markup).length-1,2,label+' has the same icon in both attempt menus');
}
assert.match(html,/onclick="alert\('Proctoring results are not available for this attempt in the preview\.'\)"><i class="bi bi-shield-check/);
assert.doesNotMatch(html,/>Review &amp; Feedback<\/button>/);
