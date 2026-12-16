const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const html=fs.readFileSync('index.html','utf8');
const elements=new Map(), modalEvents={};
let displayed=0, hidden=0, dropdownHidden=0, focused=0;
const element=id=>{
  if(!elements.has(id)){
    const classNames=new Set();
    elements.set(id,{id,value:'',textContent:'',options:[],min:'',error:'',
      classList:{add:key=>classNames.add(key),remove:key=>classNames.delete(key),contains:key=>classNames.has(key)},
      replaceChildren(...opts){this.options=opts;},add(option){this.options.push(option);},
      setCustomValidity(message){this.error=message;},focus(){focused++;},
      querySelector:()=>null,
      addEventListener:(name,cb)=>{modalEvents[name]=cb;},
      checkValidity(){return Boolean(element('assignAssessmentSelect').value && element('assignAssessmentStart').value && element('assignAssessmentEnd').value && !element('assignAssessmentEnd').error && Number.isInteger(Number(element('assignAssessmentDuration').value)) && Number(element('assignAssessmentDuration').value)>0);}
    });
  }
  return elements.get(id);
};
const students=[{id:1,name:'Priyanka'},{id:2,name:'Jackie'}];
const context={courseStudents:students,courseAssessmentsList:[{key:'pre',title:'Pre-Assessment'},{key:'post',title:'Post-Assessment'}],
  Option:function(text,value){this.text=text;this.value=value;},
  document:{getElementById:element},
  bootstrap:{Dropdown:{getInstance:()=>({hide(){dropdownHidden++;}})},Modal:{getOrCreateInstance:()=>({show(){displayed++;},hide(){hidden++;modalEvents['hidden.bs.modal']?.();}})}}
};
vm.createContext(context);
vm.runInContext(fs.readFileSync('assets/assessment-report.js','utf8'),context);
const select=element('assignAssessmentSelect'),start=element('assignAssessmentStart'),end=element('assignAssessmentEnd'),duration=element('assignAssessmentDuration');
const event={preventDefault(){}};
context.openAssignAssessmentModal(0);
assert.equal(displayed,1);assert.equal(dropdownHidden,1);
assert.equal(element('assignAssessmentTitle').textContent,'Assign Assessment to Priyanka');
assert.deepEqual(select.options.map(o=>o.value),['','pre','post']);
assert.equal(select.value,'');assert.equal(start.value,context.assessmentScheduleToday());assert.equal(end.value,start.value);assert.equal(duration.value,120);
context.submitAssessmentSchedule(event);
assert.equal(hidden,0,'Selection required');
select.value='pre';context.loadAssessmentSchedule();
start.value='2026-12-19';end.value='2026-12-18';duration.value='90';
context.submitAssessmentSchedule(event);assert.equal(hidden,0);assert.match(end.error,/End date/);
end.value='2026-12-19';duration.value='0';context.submitAssessmentSchedule(event);assert.equal(hidden,0);
duration.value='90';context.submitAssessmentSchedule(event);assert.equal(hidden,1);assert.equal(focused,1);
assert.match(element('assessmentScheduleStatus').textContent,/Pre-Assessment assigned to Priyanka in this preview/);
context.openAssignAssessmentModal(0);select.value='pre';context.loadAssessmentSchedule();
assert.equal(start.value,'2026-12-19');assert.equal(end.value,'2026-12-19');assert.equal(duration.value,90);
select.value='post';context.loadAssessmentSchedule();assert.equal(duration.value,120);
modalEvents['hidden.bs.modal']();
context.openAssignAssessmentModal(1);select.value='pre';context.loadAssessmentSchedule();
assert.equal(duration.value,120,'Different learner has independent schedule');
assert.equal(element('assignAssessmentTitle').textContent,'Assign Assessment to Jackie');
start.value='2026-12-20';modalEvents['hidden.bs.modal']();context.openAssignAssessmentModal(1);select.value='pre';context.loadAssessmentSchedule();
assert.equal(start.value,context.assessmentScheduleToday(),'Cancel without saving');
assert.doesNotMatch(html,/id="assessmentScheduleFeedback"/);
assert.match(html,/class="visually-hidden" id="assessmentScheduleStatus"/);
assert.match(html,/id="assignAssessmentForm" novalidate onsubmit="submitAssessmentSchedule\(event\)"/);
assert.match(html,/id="assignAssessmentDuration" min="1" step="1" value="120" required/);
assert.match(html,/class="modal fade ag-modal" id="assignAssessmentModal"/);
console.log('Passed: assessment options and learner identity, date and duration validation, confirmation, independent preview schedules, Cancel and focus return.');
