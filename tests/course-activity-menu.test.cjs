const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const source=fs.readFileSync('index.html','utf8');
const part=(start,end)=>source.slice(source.indexOf(start),source.indexOf(end,source.indexOf(start)+1));
const students=[
  {name:'High',scores:{lesson:[{quiz:{score:90},lab:{score:70},read:90,card:80,checks:70},{quiz:null,lab:{score:100}}]}},
  {name:'Zero',scores:{lesson:[{quiz:{score:0},lab:{score:100},read:0,card:0,checks:0},{quiz:{score:80}}]}},
  {name:'Missing',scores:{lesson:[{quiz:null,read:null,card:null,checks:null},{quiz:null}]}}
];
const focused=[],hidden=[],renders=[],navigations=[];
const context={
  courseStudents:students,courseActivityLabels:{lesson:['Lesson 1: Course topic A','Lesson 2: Course topic B']},
  subColLabels:{Read:'Reading',Card:'Cards',Quiz:'Quiz',Checks:'Checks',Lab:'Labs'},
  courseSortCol:null, courseSortDir:'asc', courseActivityAnalysisContext:null,
  currentPracticeSortCol:null,currentPracticeSortDir:'asc',
  dedicatedPracticeTestsList:[
    {id:'A',shortTitle:'Practice A',fullTitle:'Practice Test A (Diagnostic Assessment)'},
    {id:'B',shortTitle:'Practice B',fullTitle:'Practice Test B (Formative Knowledge Check)'},
    {id:'C',shortTitle:'Practice C',fullTitle:'Practice Test C (Final Readiness Simulation)'},
    {id:'custom_1',shortTitle:'Midterm Prep',fullTitle:'Educator Custom Test: Midterm Exam Prep'},
    {id:'custom_2',shortTitle:'Ch 1-4 Drill',fullTitle:'Educator Custom Test: Chapters 1-4 Review'}
  ],
  courseAssessmentsList:[{key:'exam',title:'Midterm Exam'}],
  getStudentAssessmentScore:(student,key)=>key==='exam'?(student.name==='High'?90:student.name==='Zero'?0:null):null,
  getClassAverageStat:values=>{const attempted=values.filter(v=>v!==null);return {count:attempted.length,average:attempted.length?Math.round(attempted.reduce((a,b)=>a+b,0)/attempted.length):null}},
  renderPracticeMatrixTable:()=>renders.push('practice'),
  getPracticeTestClassAvg:id=>({avg:id==='C'?80:65,count:id==='C'?1:2,total:3}),
  document:{getElementById:id=>({id,focus:()=>focused.push(id),classList:{toggle(){},remove(){}}}),querySelectorAll:()=>[]},
  bootstrap:{Dropdown:{getInstance:trigger=>({hide:()=>hidden.push(trigger.id)})}},
  getQuizScore:q=>q?.score??null,getLabScore:q=>q?.score??null,
  getStuQuizScoreAvg:student=>student.scores.lesson[0].quiz?.score??null,
  getStuLabScoreAvg:student=>student.scores.lesson[0].lab?.score??null,
  getStuFieldAvgAcrossLessons:(student,type,field)=>student.scores.lesson[0][field],
  getStuOverallPctAvg:student=>student.scores.lesson[0].read??-1,
  escapeHtml:String,makeMetricDonut:score=>'<span>'+score+'%</span>',
  renderSortedCourseRows:fn=>fn(),renderCourseTable:t=>renders.push(t),
  window:{_currentAnalyticsReport:'test-analysis'},switchMainTab:t=>navigations.push(t),
  renderAnalyticsSubReport:r=>navigations.push(r),mergedAnalyticsSubTab:'section-wise'
};
vm.createContext(context);
vm.runInContext([
  part('    function compareTableSortValues(', '    function applyAdvanceFilters('),
  part('    function getCourseSortValue(', '    function sortCourseActivity('),
  part('    const courseActivityMenuTypes', '    function renderCourseTable(type)'),
  part('    function selectAnalyticsReport(', '    const analyticsReportsData')
].join('\n'),context);
for(const index of [0,1,-1])for(const type of ['Read','Card','Quiz','Checks','Lab']){
  const markup=context.renderCourseActivityHeader(type,index,'border-start','lesson');
  assert.match(markup,/data-bs-toggle="dropdown"/);
  assert.match(markup,/bi-chevron-down course-activity-chevron/);
  assert.match(markup,/dropdown-menu dropdown-menu-end p-0 shadow-lg border rounded-1 overflow-hidden/);
  assert.match(markup,new RegExp("rankCourseActivity\\('"+type+"', "+index+"\\)"));
  assert.doesNotMatch(markup,/role="button"|table-sort-icon|bi-caret-(up|down)-fill|sortCourseActivity\(/);
  assert.equal((markup.match(/>Rank<\/button>/g)||[]).length,1);
  assert.equal(markup.includes('>Test Analysis</button>'),['Quiz','Lab'].includes(type));
  if(['Quiz','Lab'].includes(type))assert.ok(markup.includes("openCourseActivityTestAnalysis('"+type+"', "+index+")"));
}
for(const [type,view] of [['Lab','labs'],['Read','practice'],['Quiz','play']]){
  const markup=context.renderCourseActivityHeader(type,0,'',view);
  assert.match(markup,/role="button" onclick="sortCourseActivity\(/);
  assert.doesNotMatch(markup,/course-activity-chevron|data-bs-toggle="dropdown"/);
}
context.rankCourseActivity('Read',0);
assert.equal(context.courseSortDir,'desc');
assert.equal(context.courseSortCol,'activity:0:Read');
context.rankCourseActivity('Read',0);
assert.equal(context.courseSortDir,'desc','Rank is always highest first');
assert.deepEqual(Array.from(context.getSortedLearnerRows(context.courseSortCol,context.courseSortDir,context.getCourseSortValue),r=>r.stu.name),['High','Zero','Missing']);
assert.match(context.renderCourseActivityHeader('Read',0,'','lesson'),/aria-sort="descending"/);
assert.match(context.renderCourseActivityHeader('Card',0,'','lesson'),/aria-sort="none"/);
assert.equal(renders.length,2);
assert.deepEqual(focused, ['course-activity-menu-0-read','course-activity-menu-0-read']);
context.rankCourseActivity('Quiz',-1);
assert.equal(context.courseSortCol,'activity:-1:Quiz');
assert.equal(context.courseSortDir,'desc');
context.rankCourseActivity('Lab',0);assert.equal(context.courseSortCol,'activity:0:Lab');
assert.deepEqual(Array.from(context.getSortedLearnerRows(context.courseSortCol,context.courseSortDir,context.getCourseSortValue),r=>r.stu.name),['Zero','High','Missing']);
context.openCourseActivityTestAnalysis('Quiz',1);
assert.equal(context.courseActivityAnalysisContext.activity,'Quiz');
assert.equal(context.courseActivityAnalysisContext.lessonIndex,1);
assert.deepEqual(navigations.slice(-2),['analytics','test-analysis']);
assert.equal(hidden.at(-1),'course-activity-menu-1-quiz');
const rows=JSON.parse(JSON.stringify(context.getCourseActivityAnalysisRows('Quiz',-1)));
assert.deepEqual(rows,[
  {lessonIndex:0,lesson:'Lesson 1: Course topic A',learners:3,attempted:2,average:45},
  {lessonIndex:1,lesson:'Lesson 2: Course topic B',learners:3,attempted:1,average:80}
]);
const container={};context.renderCourseActivityTestAnalysis(container,'Quiz',1);
assert.match(container.innerHTML,/Lesson 2: Course topic B/);
assert.doesNotMatch(container.innerHTML,/Lesson 1: Course topic A/);
assert.match(container.innerHTML,/1 \/ 3/);
assert.match(container.innerHTML,/80%/);
assert.match(container.innerHTML,/Question-level quiz results are not available/);
context.openCourseActivityTestAnalysis('Quiz',-1);
assert.equal(context.courseActivityAnalysisContext.lessonIndex,-1);
context.renderCourseActivityTestAnalysis(container,'Quiz',-1);
assert.match(container.innerHTML,/Overall — All lessons/);
assert.match(container.innerHTML,/Lesson 1: Course topic A/);
assert.match(container.innerHTML,/Lesson 2: Course topic B/);
context.openCourseActivityTestAnalysis('Lab',0);
assert.equal(context.courseActivityAnalysisContext.activity,'Lab');
assert.equal(context.courseActivityAnalysisContext.lessonIndex,0);
assert.equal(hidden.at(-1),'course-activity-menu-0-lab');
const labRows=JSON.parse(JSON.stringify(context.getCourseActivityAnalysisRows('Lab',-1)));
assert.equal(labRows[0].attempted,2);
assert.equal(labRows[0].average,85);
assert.equal(labRows[1].average,100);
context.renderCourseActivityTestAnalysis(container,'Lab',0);
assert.match(container.innerHTML,/Labs · Course/);
assert.match(container.innerHTML,/85%/);
assert.match(container.innerHTML,/Item-level lab results are not available/);
assert.doesNotMatch(container.innerHTML,/Lesson 2: Course topic B/);
context.openCourseActivityTestAnalysis('Lab',-1);
assert.equal(context.courseActivityAnalysisContext.lessonIndex,-1);
context.renderCourseActivityTestAnalysis(container,'Lab',-1);
assert.match(container.innerHTML,/100%/);
context.selectAnalyticsReport('test-analysis');
assert.equal(context.courseActivityAnalysisContext,null,'Normal Analytics entry resets Course lesson context');
assert.deepEqual(students.map(s=>s.name),['High','Zero','Missing']);
assert.match(source,/h2 \+= renderCourseActivityHeader\(s, lessonIndex, sepCls, type\)/);
assert.match(source,/h2 \+= renderCourseActivityHeader\(s, -1, sepCls, type\)/);
assert.match(source,/if \(courseActivityAnalysisContext\) \{\s*renderCourseActivityTestAnalysis\(container, courseActivityAnalysisContext.activity, courseActivityAnalysisContext.testId \?\? courseActivityAnalysisContext.lessonIndex\);\s*return;/);
assert.match(source,/new bootstrap\.Dropdown\(el, \{ popperConfig: \{ strategy: 'fixed' \} \}\)/);
assert.match(source,/#courseTable thead \.course-activity-menu-trigger[^}]*font-size: 14px !important/);
assert.match(source, /\.course-activity-menu-trigger > \.course-activity-chevron \{[^}]*font-size: 14px;[^}]*opacity: 0;/);
assert.match(source, /\.course-activity-chevron::before \{\s*-webkit-text-stroke: \.65px currentColor;/);
assert.match(source, /th:is\(:hover, :focus-within\) \.course-activity-chevron,[\s\S]*?\[aria-expanded="true"\] > \.course-activity-chevron \{\s*opacity: 1;/);
assert.match(source, /@media \(hover: none\) \{\s*#assessmentsTable thead \.course-activity-chevron,\s*#courseTable thead \.course-activity-chevron \{ opacity: 1; \}/);
console.log('Passed: five consistent Course header menus, hover/focus/touch chevrons, unchanged standalone views, descending rank, selected lesson and Overall Quiz/Labs analysis, isolated normal Analytics.');
assert.match(source,/h2 \+= renderCourseActivityHeader\(s, -1, sepCls, type\);\s*\}\);\s*\/\/[^\n]*\n\s*h2 \+= `<th[^>]*aria-label="Actions"/, 'Overall Labs must not inherit the dedicated actions-column width');
const flashcardTemplate = source.slice(source.indexOf('const flashcardKpis = ['),source.indexOf('<!-- Cards List',source.indexOf('const flashcardKpis = [')));
assert.match(flashcardTemplate,/class="row g-3 mb-3" id="flashcardKpiRow"/,'16px KPI gutter');
assert.match(flashcardTemplate,/class="d-flex flex-wrap gap-2" id="cardFilterButtons"/,'8px filter gap');
assert.equal((flashcardTemplate.match(/class="btn btn-sm [^"]+" id="cardFilter_/g)||[]).length,4);
assert.doesNotMatch(flashcardTemplate,/class="btn [^"]*me-1[^"]*" id="cardFilter_/,'No extra margins between filters');
assert.match(source,/const unattemptedCount = totalItems - correctCount - incorrectCount;/);
assert.ok(flashcardTemplate.includes('All (${totalItems})</button>'));
assert.ok(flashcardTemplate.includes('Correct (${correctCount})</button>'));
assert.ok(flashcardTemplate.includes('Incorrect (${incorrectCount})</button>'));
assert.ok(flashcardTemplate.includes('bi-eye-slash me-1" aria-hidden="true"></i>Unattempted (${unattemptedCount})</button>'));

for (const test of context.dedicatedPracticeTestsList) {
  const markup=context.renderPracticeTestHeader(test,'border-start');
  assert.match(markup,/course-activity-menu-trigger/);
  assert.match(markup,/bi-chevron-down course-activity-chevron/);
  assert.match(markup,/dropdown-menu dropdown-menu-end p-0 shadow-lg border rounded-1 overflow-hidden/);
  assert.ok(markup.includes('id="course-practice-menu-'+test.id+'"'));
  assert.ok(markup.includes("rankPracticeTest('"+test.id+"')"));
  assert.ok(markup.includes("openPracticeTestAnalysis('"+test.id+"')"));
  assert.ok(markup.includes('>Rank</button>') && markup.includes('>Test Analysis</button>'));
  assert.doesNotMatch(markup,/role="button"|table-sort-icon|sortPracticeStudents\(/);
  context.rankPracticeTest(test.id);
  assert.equal(context.currentPracticeSortCol,test.id);
  assert.equal(context.currentPracticeSortDir,'desc');
  assert.equal(renders.at(-1),'practice');
  assert.equal(focused.at(-1),'course-practice-menu-'+test.id);
  context.rankPracticeTest(test.id);
  assert.equal(context.currentPracticeSortDir,'desc');
  assert.match(context.renderPracticeTestHeader(test),/aria-sort="descending"/);
  context.openPracticeTestAnalysis(test.id);
  assert.equal(context.courseActivityAnalysisContext.activity,'Practice');
  assert.equal(context.courseActivityAnalysisContext.testId,test.id);
  assert.equal(hidden.at(-1),'course-practice-menu-'+test.id);
  context.renderCourseActivityTestAnalysis(container,'Practice',test.id);
  assert.ok(container.innerHTML.includes(test.fullTitle));
  assert.match(container.innerHTML,/Practice Test · Course/);
  assert.match(container.innerHTML,/Question-level practice test results are not available/);
  assert.ok(container.innerHTML.includes(test.id==='C'?'1 / 3':'2 / 3'));
  assert.ok(container.innerHTML.includes(test.id==='C'?'80%':'65%'));
}
context.rankPracticeTest('nonexistent');
assert.equal(context.currentPracticeSortCol,'custom_2');
context.selectAnalyticsReport('test-analysis');
assert.equal(context.courseActivityAnalysisContext,null);
const practiceTemplate=part('    function renderPracticeMatrixTable()', '    function renderLabsMatrixTable()');
assert.equal((practiceTemplate.match(/h1 \+= renderPracticeTestHeader\(test, sepCls\)/g)||[]).length,2);
assert.match(practiceTemplate,/new bootstrap\.Dropdown\(el, \{ popperConfig: \{ strategy: 'fixed' \} \}\)/);
console.log('Passed: all five standard/custom Practice tests share Quiz menus, fixed positioning, descending rank, selected-test analysis, and Analytics context reset.');

context.selectAnalyticsReport('test-analysis',{courseAnalysisActivity:'Assessment',courseAnalysisTestId:'exam'});
assert.equal(context.courseActivityAnalysisContext.activity,'Assessment');
assert.equal(context.courseActivityAnalysisContext.testId,'exam');
context.renderCourseActivityTestAnalysis(container,'Assessment','exam');
assert.match(container.innerHTML,/Midterm Exam/);
assert.match(container.innerHTML,/2 \/ 3/);
assert.match(container.innerHTML,/45%/);
assert.match(container.innerHTML,/Back to Assessments/);
assert.match(container.innerHTML,/Question-level assessment results are not available/);
context.selectAnalyticsReport('test-analysis');
assert.equal(context.courseActivityAnalysisContext,null);
