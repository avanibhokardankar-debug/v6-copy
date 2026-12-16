const fs=require('fs'), vm=require('vm'), assert=require('node:assert/strict');
const source=fs.readFileSync('index.html','utf8');
const part=(start,end)=>source.slice(source.indexOf(start),source.indexOf(end,source.indexOf(start)+1));
const lesson=(score)=>({read:score, card:score, checks:score, quiz:score==null?null:{score},lab:score==null?null:{score}});
const courseStudents=[{name:'Zero',scores:{lesson:[lesson(0),lesson(0)]}},{name:'Missing',scores:{lesson:[lesson(null),lesson(null)]}},{name:'High',scores:{lesson:[lesson(90),lesson(90)]}}];
const mkSection=(id,name,lessonScores)=>({id,secId:'s'+id,sectionName:name,instructor:'Instructor',students:20,tests:{assess_post:{testName:'Post',attempted:10,attAvg:50,scoreAvg:70,lessonScores}}});
const context={courseStudents, compFilterTestType:'assess_post',compFilterSection:'all',compFilterLesson:'1',compSortCol:'sectionName',compSortAsc:true,
  competencySectionRows:[mkSection(1,'Zulu',{1:99,2:50}),mkSection(2,'Alpha',{1:50,2:99}),mkSection(3,'Middle',{1:null,2:null})],
  competency33Lessons:[1,2,3,4].map(id=>({id,title:'Lesson '+id})),escapeHtml:String,renderCompPieDial:score=>String(score),
  getQuizScore:(quiz)=>quiz?.score??null,getLabScore:(lab)=>lab?.score??null,
  getStuQuizScoreAvg:stu=>stu.scores.lesson[0].quiz?.score??null,getStuLabScoreAvg:stu=>stu.scores.lesson[0].lab?.score??null,
  getStuFieldAvgAcrossLessons:(stu,type,field)=>stu.scores[type][0][field],getStuOverallPctAvg:stu=>stu.scores.lesson[0].read??-1,
  getStudentPlayData:stu=>({mastered:stu.scores.lesson[0].read, inPlay:stu.scores.lesson[0].read, pending:100, timeInvested:stu.name==='Missing'?null:'0m',totalMins:stu.name==='High'?90:0,lessons:[stu.scores.lesson[0].read]})
};
vm.createContext(context);
vm.runInContext([
  part('    function compareTableSortValues(', '    function applyAdvanceFilters('),
  part('    function getCompetencyLessonDisplay(', '    // Main Competency Render Function'),
  part('    function getCourseSortValue(', '    function sortCourseActivity('),
  part('    function getPlaySortValue(', '    function renderPlayMatrixTable(')
].join('\n'),context);
const names=(k,dir,fn)=>Array.from(context.getSortedLearnerRows(k,dir,fn),r=>r.stu.name);
for(const li of [0,1,-1])for(const activity of ['Read','Card','Checks','Quiz','Lab']){
  const key='activity:'+li+':'+activity;
  assert.deepEqual(names(key,'asc',context.getCourseSortValue),['Zero','High','Missing']);
  assert.deepEqual(names(key,'desc',context.getCourseSortValue),['High','Zero','Missing']);
}
for(const key of ['mastered','inPlay','time','lesson_0']){
  assert.deepEqual(names(key,'asc',context.getPlaySortValue),['Zero','High','Missing']);
  assert.deepEqual(names(key,'desc',context.getPlaySortValue),['High','Zero','Missing']);
}
const sectionIds=()=>[...context.renderSectionWiseContentMarkup().matchAll(/redirectToRoster\('(s\d+)'\)/g)].map(m=>m[1]);
assert.deepEqual(sectionIds(),['s2','s3','s1']);
context.compSortCol='lessonScore:1';context.compSortAsc=false;assert.deepEqual(sectionIds(),['s1','s2','s3']);
context.compSortCol='lessonScore:2';assert.deepEqual(sectionIds(),['s2','s1','s3']);
context.compSortAsc=true;assert.deepEqual(sectionIds(),['s1','s2','s3']);
assert.deepEqual(courseStudents.map(s=>s.name),['Zero','Missing','High']);
assert.equal((source.match(/courseStudents\.sort\(/g)||[]).length,0);
console.log('Passed: individual Course activities and overall sorting, Play zero/missing metrics, Section name and independent Test Analysis lessons, unchanged source learner order.');
