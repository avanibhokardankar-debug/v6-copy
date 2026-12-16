/* Guided Study Planner. Reference data is preserved; service actions remain previews. */
(() => {
  'use strict';
  const data = window.studyPlannerReference;
  const plans = new Map();
  const bookmarksByStudent = new Map();
  function createPlanner(body, prefix='', status=null, stepCount=9) {
  const namespace = html => html.replace(/\b(id|for|aria-labelledby|aria-describedby|name)="(sp[^"]*)"/g, (_,attr,id)=>`${attr}="${prefix}${id}"`);
  const document = {
    getElementById: id => body.querySelector('#'+prefix+id),
    querySelectorAll: selector => body.querySelectorAll(selector.replace(/#studyPlannerBody /g,'').replace(/#(sp[\w-]+)/g, '#'+prefix+'$1'))
  };
  const state = {completion:data.completion,readiness:data.readiness,student:'',query:'',pending:false,labLesson:'all',bookmarks:new Set()};
  const steps = [
    ['The Plan','calendar-check','Understand what to expect and set your goals',[
      'Begin with understanding your course. What are you expected to know?',
      'Review the welcome section, course layout, and lesson objectives.',
      'Understand the exam format, duration, and scoring.'
    ]],
    ['Pre Assessment','clipboard-check','Take the Pre Assessment at the beginning of the course',[
      'Take this test to get a better understanding of the subject.',
      'Review your results to understand your strengths and weaknesses and what to focus on.',
      'Be sure to read and understand all answer explanations.'
    ]],
    ['Lessons, Flashcards and Quizzes','journal-bookmark','Attempt the quizzes after reading each lesson',[
      'Read through the content in each lesson; maintain a consistent reading schedule.',
      'Attempt flashcards for a lesson only after you have studied the lesson.',
      'Take the quizzes in Learn mode, particularly for unfamiliar or weak areas.',
      'Make sure you thoroughly review your results and all answer explanations.',
      'Take and re-take quizzes in Test mode until you score 100% on every quiz.'
    ]],
    ['Complete each lab item','box','Re-take the labs until you get all items correct.',[]],
    ['Practice Test','crosshair','Attempt the practice tests after you score 100% on all quizzes',[
      'Take and retake the practice tests in Learn mode to reinforce mastery of content.',
      'When you feel you are ready, take the practice tests in Test mode to become familiar with test conditions.',
      'Review your results. Read and understand all answer explanations.',
      'Retest for all incorrect items until you score 100%.'
    ]],
    ['Post Assessment','flag','Attempt the Post Assessment only after all previous items are green with a 100% success rate',[
      'Take this final post-assessment under test conditions to simulate the test environment. This will help you develop a pacing strategy for the actual exam.',
      'Always review all answer explanations.',
      'Retake the post-assessment under test conditions until you consistently score at least 80%.'
    ]],
    ['Graded Assessments','calendar2-check','Attempt graded assessments to complete your course requirements',[
      'Graded assessment might be due between certain dates.',
      'Graded assessment might have limited attempts.',
      'Contact your course instructor for any question.',
      'Graded assessment score will not be included in study planner score.'
    ]],
    ['Final Preparation','list-check','',[
      'Review every practice item in Review mode and be sure to go over all answer explanations.',
      'Have all required forms of ID ready.',
      "Get a good night's sleep."
    ]],
    ['The Certification Test','award','Take the certification test',[
      'Arrive at your test center or be ready for the online test about 20 minutes before the test starts.',
      'You may be given a test orientation. Take it! Get comfortable with the testing software.',
      'If you have any questions regarding the testing software, approach the test administrator BEFORE the test begins.',
      'Be calm and confident.'
    ]]
  ];
  const escape = value => String(value ?? '').replace(/[&<>"']/g, char => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
  const date = value => {
    const [year,month,day] = value.split('-');
    return `${day}-${['JAN','FEB','MAR','APR','MAY','JUN','JUL','AUG','SEP','OCT','NOV','DEC'][Number(month)-1]}-${year.slice(-2)}`;
  };
  const icon = name => `<i class="bi bi-${name}" aria-hidden="true"></i>`;
  const matches = (text, print) => print || !state.query || text.toLowerCase().includes(state.query.toLowerCase());
  const plan = () => plans.get(state.student) || {start:data.startDate,target:data.targetDate,registered:data.registered};
  const badge = (text, color='secondary') => `<span class="badge bg-${color}-subtle text-${color}-emphasis border rounded-1">${escape(text)}</span>`;
  // Native buttons trigger the same preview action as the adjacent activity controls.
  const activityName = (name,launch,print,extraClass='') => {
    const classes = 'sp-activity-name'+(extraClass?' '+extraClass:'');
    return print
      ? `<span class="${classes}">${escape(name)}</span>`
      : `<button type="button" class="${classes}" data-sp-launch="${escape(launch)}">${escape(name)}</button>`;
  };
  const start = label => `<button type="button" class="btn btn-outline-primary px-3 sp-launch" data-sp-launch="${escape(label)}" aria-label="Start ${escape(label)}">Start</button>`;
  const lock = text => `<span class="sp-meta text-danger d-inline-flex align-items-center gap-1">${icon('lock')}${escape(text)}</span>`;
  const empty = text => `<p class="sp-secondary py-3 text-center mb-0" role="status">${escape(text)}</p>`;
  function lessonMarkup(print=false) {
    const visible = data.lessons.map((title,index)=>({title,index})).filter(item=>matches(item.title,print));
    return `<div class="sp-lesson-labels" aria-hidden="true"><div class="sp-lesson-identity"><span class="sp-number-heading">#</span><span>Lessons</span></div><div class="sp-lesson-column-labels"><span>Read</span><span>Cards</span><span>Quiz</span><span>Labs</span><span>Knowledge Check</span></div></div>
      ${visible.map(({title,index})=>{
        const available = index>=19 ? ['Read'] : index===0 ? ['Read','Cards','Quiz','Knowledge Check'] : ['Read','Cards','Quiz','Labs','Knowledge Check'];
        return `<div class="sp-lesson-row" data-planner-lesson="${index+1}"><div class="sp-lesson-identity"><span class="sp-number">${index+1}</span><div><div class="sp-item-title">${activityName(title,title+' — Read',print)}</div><div class="sp-secondary">0 of ${available.length} activities completed</div></div></div>
          <div class="sp-lesson-actions">${['Read','Cards','Quiz','Labs','Knowledge Check'].map(type=>available.includes(type)?`<button class="btn btn-outline-secondary" type="button" data-sp-launch="${escape(title+' — '+type)}" aria-label="${escape(type+' — '+title)}">${escape(type==='Knowledge Check'?'Check':type)}</button>`:`<span class="sp-unavailable" aria-label="${escape(type+' not available for '+title)}"></span>`).join('')}</div></div>`;
      }).join('')}${visible.length?'':empty('No lessons match your search. Clear the search to see all lessons.')}`;
  }
  function labMarkup(print=false) {
    const visible = data.labs.filter(lab=>matches(`${lab.id} ${lab.title} ${lab.level}`,print) && (print || state.labLesson==='all' || lab.id.split('.')[0]===state.labLesson));
    const groups = new Map();
    visible.forEach(lab=>{const chapter=lab.id.split('.')[0];if(!groups.has(chapter))groups.set(chapter,[]);groups.get(chapter).push(lab);});
    return `${Array.from(groups,([chapter,labs])=>`
      <details open class="sp-lab-group border rounded-1 mb-2" data-sp-group="${chapter}"><summary><span>Lesson ${chapter}: ${escape(data.lessons[Number(chapter)-1])}</span><span class="sp-secondary">${labs.length} labs</span></summary><div class="sp-lab-table-wrap"><table class="table study-planner-table align-middle mb-0 sp-lab-table"><caption class="visually-hidden">Labs for lesson ${chapter}</caption><thead class="table-light"><tr><th scope="col">#</th><th scope="col">Lab</th><th scope="col" class="text-center">Result</th><th scope="col" class="text-center">Bookmark</th><th scope="col" class="text-end">Time spent</th></tr></thead><tbody>${labs.map(lab=>`<tr data-planner-lab="${lab.id}"><td class="sp-row-number text-nowrap">${lab.id}</td><td>${activityName(lab.title,lab.id+' — '+lab.title,print,'sp-lab-title')}<div class="mt-1">${badge(lab.level,lab.level==='Beginner'?'success':lab.level==='Advanced'?'primary':'warning')}</div></td><td class="text-center"><span class="sp-secondary" aria-label="Not attempted" title="Not attempted">${icon('eye-slash')}<span class="visually-hidden">Not attempted</span></span></td><td class="text-center"><button class="btn btn-link p-1 text-secondary" type="button" data-sp-bookmark="${lab.id}" aria-pressed="${state.bookmarks.has(lab.id)}" aria-label="${state.bookmarks.has(lab.id)?'Remove bookmark for':'Bookmark'} ${escape(lab.title)}">${icon(state.bookmarks.has(lab.id)?'bookmark-fill':'bookmark')}</button><span class="sp-print-only">${state.bookmarks.has(lab.id)?'Bookmarked':'—'}</span></td><td class="text-end text-nowrap">${escape(lab.time)}</td></tr>`).join('')}</tbody></table></div></details>`).join('')}${visible.length?'':empty('No labs match your search.')}`;
  }
  function assessmentResult(item) {
    const attempts=item.attempts || [];
    if(!attempts.length)return '<span class="sp-secondary">Not attempted</span>';
    const latest=attempts[attempts.length-1];
    return `<div class="sp-assessment-lines"><span class="sp-assessment-score text-nowrap">${latest.score}% (${escape(latest.grade)})</span><span class="sp-secondary">${attempts.length} ${attempts.length===1?'attempt':'attempts'}</span></div>`;
  }
  function assessmentActions(item,print) {
    const index=data.assessments.indexOf(item);
    return `<div class="sp-assessment-actions">${start(item.name)}<div class="sp-assessment-menu-slot">${!print && item.attempts?.length?`<div class="dropdown"><button type="button" id="spResultMenu${index}" class="btn btn-link text-secondary sp-assessment-menu" data-bs-toggle="dropdown" aria-expanded="false" aria-label="Actions for ${escape(item.name)}">${icon('three-dots-vertical')}</button><ul class="dropdown-menu dropdown-menu-end p-0 shadow-lg border rounded-1"><li><button type="button" class="dropdown-item" data-sp-result="${index}">View result</button></li></ul></div>`:''}</div></div>`;
  }
  function assessmentMarkup(print=false) {
    const visible=data.assessments.filter(item=>matches(item.name,print));
    return `<div class="alert alert-warning sp-instructor-notice mb-3">You are enrolled as instructor. You will be able to start assessments even after the end of section. However, students will only be able to take their assessments during section duration.</div>
      <div class="sp-assessment-wrap sp-table-frame"><table class="table study-planner-table align-middle mb-0 sp-assessment-table"><colgroup><col style="width:var(--sp-number-column-width,64px)"><col><col style="width:32%"><col style="width:14%"><col style="width:128px"></colgroup><caption class="visually-hidden">Graded assessment availability, result and actions</caption><thead class="table-light"><tr><th scope="col">#</th><th scope="col">Name</th><th scope="col">Availability</th><th scope="col">Result</th><th scope="col" class="sp-assessment-action-heading"><span>Action</span></th></tr></thead><tbody>${visible.map(item=>`<tr><td class="sp-row-number">${data.assessments.indexOf(item)+1}</td><td><div>${activityName(item.name,item.name,print)}</div><div class="d-flex align-items-center flex-nowrap gap-2 mt-1 text-nowrap">${badge(item.items+' items','primary')}${item.proctored?badge('Proctored','danger'):''}${item.password?lock('Password protected'):''}</div></td><td><div class="sp-assessment-lines"><div class="sp-secondary text-nowrap">From: ${date(item.start)} · 12:00 AM</div><div class="sp-secondary text-nowrap">Due: ${date(item.due)} · 11:45 PM</div></div></td><td>${assessmentResult(item)}</td><td class="text-end">${assessmentActions(item,print)}</td></tr>`).join('')}</tbody></table></div>${visible.length?'':empty('No assessments match your search.')}<section id="spAttemptResult" class="border rounded-1 p-3 mt-3" aria-label="Assessment result" tabindex="-1" hidden></section>`;
  }
  function practiceMarkup(print=false) {
    const visible=data.practice.map((item,index)=>({item,index})).filter(({item})=>matches(item.name,print));
    if(!visible.length)return empty('No practice tests match your search.');
    return `<div class="sp-table-frame sp-practice-wrap"><table class="table study-planner-table align-middle mb-0 sp-practice-table"><colgroup><col style="width:var(--sp-number-column-width,64px)"><col><col style="width:128px">${print?'':'<col style="width:128px">'}</colgroup><caption class="visually-hidden">Practice tests</caption><thead class="table-light"><tr><th scope="col">#</th><th scope="col">Name</th><th scope="col" class="text-center">Questions</th>${print?'':'<th scope="col" class="text-center">Action</th>'}</tr></thead><tbody>${visible.map(({item,index})=>`<tr data-planner-practice="${index+1}"><td class="sp-row-number">${index+1}</td><td><div class="sp-practice-title">${activityName(item.name,item.name,print)}</div>${item.password?`<div class="sp-practice-meta">${lock('Password protected')}</div>`:''}</td><td class="text-center">${item.items}</td>${print?'':`<td class="text-center">${start(item.name)}</td>`}</tr>`).join('')}</tbody></table></div>`;
  }
  function stepContent(index,print) {
    const current = plan();
    switch(index) {
      case 0:return `<div class="sp-plan-fields border rounded-1">
        <div class="sp-plan-row"><label for="spStartDate" class="sp-plan-label">When did you start this course?</label><input id="spStartDate" class="form-control rounded-1 sp-plan-value" type="text" value="${date(current.start)}" readonly></div>
        <div class="sp-plan-row"><div><label for="spTargetDate" class="sp-plan-label">When do you expect to finish the course to take your final exam?</label><p id="spTargetHint" class="sp-secondary mt-1 mb-0">Don't worry if you don't have an exact date. All we need is a best estimate.</p></div><input id="spTargetDate" class="form-control rounded-1 sp-plan-value" type="text" value="${date(current.target)}" aria-describedby="spTargetHint" readonly></div>
        <div class="sp-plan-row"><span id="spRegistrationLabel" class="sp-plan-label">Are you already registered for the exam?</span>${print?`<span class="sp-plan-print-value">${current.registered?'Yes':'No'}</span>`:`<div class="btn-group sp-plan-value sp-registration" role="radiogroup" aria-labelledby="spRegistrationLabel"><input class="btn-check" id="spRegisteredYes" name="spRegistered" type="radio" value="yes" data-sp-plan="registered" ${current.registered?'checked':''}><label class="btn btn-outline-primary" for="spRegisteredYes">Yes</label><input class="btn-check" id="spRegisteredNo" name="spRegistered" type="radio" value="no" data-sp-plan="registered" ${!current.registered?'checked':''}><label class="btn btn-outline-primary" for="spRegisteredNo">No</label></div>`}</div>
      </div>`;
      case 1:return `<div class="d-flex justify-content-between align-items-center gap-3 flex-wrap">${lock('Password protected')}${start('Pre Assessment')}</div>`;
      case 2:return `<div id="spLessons" class="sp-table-frame sp-lessons-frame">${lessonMarkup(print)}</div>`;
      case 3:return `<div id="spLabs">${labMarkup(print)}</div>`;
      case 4:return `<div id="spPractice">${practiceMarkup(print)}</div>`;
      case 5:return print?'':`<div class="d-flex justify-content-end">${start('Post Assessment')}</div>`;
      case 6:return `<div id="spAssessments">${assessmentMarkup(print)}</div>`;
      default:return '';
    }
  }
  function renderSteps(print=false) {
    return steps.slice(0,stepCount).map(([title,glyph,hint,instructions],index)=>`<section class="sp-timeline-step" id="spStep${index+1}" aria-labelledby="spHeading${index+1}"><div class="sp-timeline-node" aria-hidden="true">${icon(glyph)}</div><details open class="sp-step-card border rounded-1 bg-white"><summary><span><span class="sp-step-eyebrow">Step ${index+1}</span><span class="sp-step-title" id="spHeading${index+1}">${escape(title)}</span></span><span class="sp-secondary">${index===0?'Set your goals':index===2?data.lessons.length+' lessons':index===3?data.labs.length+' labs':index===4?'2 tests':index===6?'3 assessments':'View guidance'}</span></summary><div class="sp-step-content p-3">${hint?(index===3?`<div class="sp-labs-intro d-flex align-items-center justify-content-between flex-wrap gap-2 mb-3"><p class="sp-secondary sp-step-hint mb-0">${escape(hint)}</p>${print?'':'<button type="button" class="btn btn-outline-secondary sp-labs-launch" data-sp-launch="Labs" aria-label="Open Labs">Labs</button>'}</div>`:`<p class="sp-secondary sp-step-hint sp-step-hint-divider mb-2">${escape(hint)}</p>`):''}${instructions.length?`<ul class="sp-guidance mb-3">${instructions.map(text=>`<li>${escape(text)}</li>`).join('')}</ul>`:''}${stepContent(index,print)}</div></details></section>`).join('');
  }
  function summaryMarkup() {
    const completion = Math.min(100, Math.max(0, Number(state.readiness) || 0));
    return `<div class="sp-course mb-3"><div class="sp-course-heading"><div class="sp-item-title">${escape(data.course)}</div></div><div class="sp-course-progress"><div class="sp-progress-heading"><span class="sp-progress-label">${icon('bullseye')} Readiness</span><span class="sp-progress-caption"><strong>${completion}%</strong><span class="sp-progress-target">out of ${data.targetReadiness}%</span></span></div><div class="progress" role="progressbar" aria-label="Readiness" aria-valuenow="${completion}" aria-valuemin="0" aria-valuemax="100"><div class="progress-bar" style="width:${completion}%"></div></div></div><dl class="sp-summary-grid mb-0"><div><dt class="sp-secondary">${icon('calendar3')} Estimated completion</dt><dd class="sp-summary-value mb-0">${date(data.estimatedCompletion)}</dd></div><div><dt class="sp-secondary">${icon('clock')} Time at current pace</dt><dd class="sp-summary-value mb-0">${escape(data.pace)}</dd></div><div><dt class="sp-secondary">${icon('arrow-clockwise')} Last updated</dt><dd class="sp-summary-value mb-0">${data.lastUpdated?date(data.lastUpdated):'Not available'}</dd></div></dl></div>`;
  }
  function render() {
    return `${summaryMarkup()}<div class="sp-toolbar sp-compact-toolbar border-bottom pb-3 mb-3">
      <div class="sp-jump"><label class="visually-hidden" for="spJump">Go to step</label><select class="form-select rounded-1" id="spJump"><option value="">All ${stepCount} steps</option>${steps.slice(0,stepCount).map((step,index)=>`<option value="${index+1}">${index+1}. ${escape(step[0])}</option>`).join('')}</select></div>
      <label class="form-check mb-0 sp-pending"><input class="form-check-input" type="checkbox" id="spPending" ${state.pending?'checked':''}><span class="form-check-label">Pending only</span></label>
      <div class="sp-search"><label class="visually-hidden" for="spSearch">Search lessons, labs or assessments</label><div class="input-group"><span class="input-group-text bg-white border-end-0 text-secondary">${icon('search')}</span><input class="form-control border-start-0 ps-1 rounded-end-1" type="search" id="spSearch" placeholder="Search planner" value="${escape(state.query)}"></div></div>
    </div><div class="sp-timeline">${renderSteps()}</div>`;
  }
  function feedback(message) {
    const element=status;
    if(element)element.textContent=message;
  }
  function filterRows() {
    document.getElementById('spLessons').innerHTML=namespace(lessonMarkup());
    const closed = new Set(Array.from(document.querySelectorAll('#spLabs details:not([open])')).map(el=>el.dataset.spGroup));
    document.getElementById('spLabs').innerHTML=namespace(labMarkup());
    document.querySelectorAll('#spLabs details').forEach(el=>{if(closed.has(el.dataset.spGroup))el.open=false;});
    document.getElementById('spAssessments').innerHTML=namespace(assessmentMarkup());
    document.getElementById('spPractice').outerHTML=namespace(stepContent(4,false));
  }
  function onInput(event) {
    const el=event.target;
    if(el.id===prefix+'spSearch'){state.query=el.value;filterRows();}
  }
  function onChange(event) {
    const el=event.target;
    if(el.dataset.spPlan){
      const value=el.dataset.spPlan==='registered'?el.value==='yes':el.value;
      const next={...plan(),[el.dataset.spPlan]:value};
      if(next.start && next.target && next.target<next.start){el.setCustomValidity('Target date must be on or after the start date.');el.reportValidity();return;}
      document.querySelectorAll('#spStartDate,#spTargetDate').forEach(input=>input.setCustomValidity(''));
      plans.set(state.student,next);document.getElementById('spTargetDate').min=next.start;
      feedback('Goals updated for this preview session. Estimated pace remains the supplied reference estimate.');
    }
    if(el.id===prefix+'spPending'){state.pending=el.checked;filterRows();feedback('Pending view includes assessments that can be attempted again.');}
    if(el.id===prefix+'spLabLesson'){state.labLesson=el.value;filterRows();}
    if(el.id===prefix+'spJump' && el.value){const card=document.getElementById('spStep'+el.value);card.querySelector('details').open=true;card.scrollIntoView({behavior:'smooth',block:'start'});}
  }
  function onClick(event) {
    const button=event.target.closest('button');if(!button)return;
    if(button.dataset.spResult!==undefined){
      const index=Number(button.dataset.spResult),item=data.assessments[index],attempt=item?.attempts?.[0];
      if(!attempt)return;
      const panel=document.getElementById('spAttemptResult');
      panel.innerHTML=`<div class="d-flex align-items-start justify-content-between gap-3 mb-2"><div><h3 class="sp-step-title mb-1">${escape(item.name)}</h3><p class="sp-secondary mb-0">First attempt · ${date(attempt.completed)} · Dummy result</p></div><button type="button" class="btn-close" data-sp-result-close="${index}" aria-label="Close result"></button></div><div class="d-flex flex-wrap gap-3"><span>Score: ${attempt.score}% (${escape(attempt.grade)})</span><span>Correct: ${attempt.correct} / ${item.items}</span><span>Time spent: ${escape(attempt.time)}</span></div>`;
      panel.hidden=false;panel.focus({preventScroll:true});
    }
    if(button.dataset.spResultClose!==undefined){
      document.getElementById('spAttemptResult').hidden=true;
      document.getElementById('spResultMenu'+button.dataset.spResultClose)?.focus({preventScroll:true});
    }
    if(button.hasAttribute('data-sp-print'))print();
    if(button.dataset.spLaunch)feedback(`Preview: ${button.dataset.spLaunch}. Activity launch is not connected; no attempt has been started.`);
    if(button.dataset.spBookmark){const id=button.dataset.spBookmark;if(state.bookmarks.has(id))state.bookmarks.delete(id);else state.bookmarks.add(id);filterRows();feedback('Bookmark updated for this preview session.');}
    if(button.dataset.spExpand){document.querySelectorAll('#studyPlannerBody details').forEach(el=>el.open=button.dataset.spExpand==='yes');}
    if(button.hasAttribute('data-sp-clear')){state.query='';state.pending=false;state.labLesson='all';document.getElementById('spSearch').value='';document.getElementById('spPending').checked=false;filterRows();}
  }
  function printableMarkup() {
    return `<header><h1>Study Planner</h1><p>Learner: ${escape(state.student)}</p></header>${summaryMarkup()}<div class="sp-timeline">${renderSteps(true)}</div>`;
  }
  function print() {
    const preview=window.open('','_blank');
    if(!preview){feedback('Please allow the print preview window to save the complete planner as PDF.');return;}
    preview.document.write(`<!doctype html><html lang="en"><head><meta charset="utf-8"><title>Study Planner — ${escape(state.student)}</title><style>body{--sp-number-column-width:64px;font:16px Inter,Arial,sans-serif;color:#212529;margin:24px}h1{font-size:20px}summary{font-weight:600;padding:12px 0}summary::marker{content:''}.sp-secondary,.sp-meta{font-size:13px;color:#6c757d}.sp-step-eyebrow{display:block;font-size:12px;font-weight:400;color:#6c757d;margin-bottom:4px}.sp-step-title{font-size:16px;font-weight:600;line-height:1.5}.sp-step-card>summary{padding:16px;border-bottom:1px solid #dee2e6}.sp-step-hint{font-size:13px;font-weight:400;font-style:italic;color:#6c757d;line-height:1.4;margin:0}.sp-step-hint-divider{border-bottom:1px solid #dee2e6;padding-bottom:8px;margin-bottom:8px}.sp-labs-intro{margin-bottom:16px}.sp-guidance{margin:0 0 16px;padding-left:20px;font-size:14px;font-weight:400;line-height:21px;color:#212529}.sp-guidance li+li{margin-top:4px}.sp-step-content{padding:16px}.sp-step-content>:last-child{margin-bottom:0}.sp-course,.sp-step-card{border-bottom:1px solid #ddd}.sp-summary-grid{display:flex;gap:24px}.sp-summary-grid strong,.sp-summary-grid span{display:block}.sp-lesson-row{display:flex;justify-content:space-between;gap:16px;border-bottom:1px solid #ddd;padding:8px 0}.sp-lesson-identity{display:flex;align-items:center;gap:0}.sp-lesson-actions{display:flex;gap:8px}.sp-number,.sp-row-number{font-size:14px;font-weight:400;line-height:21px;color:#212529;font-variant-numeric:tabular-nums;white-space:nowrap;text-align:left}.sp-number,.sp-number-heading{flex:0 0 var(--sp-number-column-width);width:var(--sp-number-column-width)}.study-planner-table{table-layout:fixed}.study-planner-table :is(th,td):first-child{box-sizing:border-box;width:var(--sp-number-column-width);min-width:var(--sp-number-column-width);max-width:var(--sp-number-column-width);vertical-align:middle}.study-planner-table td.sp-row-number{padding-right:0;overflow:visible}.sp-lab-table th:nth-child(3){width:80px}.sp-lab-table th:nth-child(4),.sp-lab-table th:nth-child(5){width:112px}table{width:100%;border-collapse:collapse}th,td{text-align:left;border-bottom:1px solid #ddd;padding:8px;font-weight:400}.sp-lesson-labels,th{font-size:16px;font-weight:600;line-height:24px;vertical-align:middle;background:#f8f9fa;color:#212529;box-sizing:border-box}.sp-lesson-labels,.sp-lesson-row{display:grid;grid-template-columns:minmax(0,1fr) minmax(420px,48%);align-items:center;gap:8px;padding:8px}.sp-lesson-labels{min-height:48px;border-bottom:1px solid #ddd}.sp-lesson-column-labels,.sp-lesson-actions{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:4px;text-align:center;align-items:center}th{height:48px}th.text-center,td.text-center{text-align:center}th.text-end,td.text-end{text-align:right}button,.sp-toolbar,.sp-lab-tools,.sp-timeline-node{display:none}input,select{font:inherit;border:1px solid #ddd;padding:4px}.sp-plan-fields{border:1px solid #dee2e6;border-radius:4px}.sp-plan-row{display:grid;grid-template-columns:minmax(0,1fr) 144px;align-items:center;gap:16px;padding:12px;break-inside:avoid}.sp-plan-row+.sp-plan-row{border-top:1px solid #dee2e6}.sp-plan-label{font-size:16px;font-weight:600;line-height:24px}.sp-plan-row p{margin:4px 0 0}.sp-plan-value,.sp-plan-print-value{box-sizing:border-box;width:144px;text-align:center}.sp-plan-value{background:#f8f9fa;border:1px solid #ced4da;border-radius:4px;color:#212529}.sp-practice-title{font-size:16px;font-weight:400;line-height:24px}.sp-practice-meta{margin-top:4px;color:#dc3545}.sp-practice-meta .sp-meta{color:inherit}.sp-practice-table caption.visually-hidden{display:none}.badge{font-size:12px}.sp-lab-group summary{font-size:14px}.sp-activity-name{font-size:16px;font-weight:400;line-height:24px;color:#212529;text-decoration:none;overflow-wrap:anywhere}details{display:block}thead{display:table-header-group}tr{break-inside:avoid}a{color:inherit}.sp-step-title{break-after:avoid}.sp-lesson-actions button{display:inline;border:1px solid #ddd;background:white;font:inherit}.sp-launch{display:none!important}.sp-print-only{display:inline}@page{margin:12mm}</style></head><body>${printableMarkup()}</body></html>`);
    preview.document.close();preview.addEventListener('load',()=>{preview.focus();preview.print();},{once:true});
  }
  function mount(student,context={}) {
    state.completion=Number.isFinite(Number(context.completion))?Math.min(100,Math.max(0,Number(context.completion))):data.completion;
    state.readiness=Number.isFinite(Number(context.readiness))?Math.min(100,Math.max(0,Number(context.readiness))):data.readiness;
    state.student=student;state.query='';state.pending=false;state.labLesson='all';state.bookmarks=bookmarksByStudent.get(student) || new Set();bookmarksByStudent.set(student,state.bookmarks);
    if(!plans.has(student))plans.set(student,{start:data.startDate,target:data.targetDate,registered:data.registered});
    body.innerHTML=namespace(render());body.scrollTop=0;
    body.oninput=onInput;body.onchange=onChange;body.onclick=onClick;
    feedback('');
  }
  return {mount,print,getPrintableMarkup:printableMarkup};
  }
  let modalPlanner;
  function open(student,context={}) {
    document.getElementById('studyPlannerLearner').textContent='Learner: '+student;
    modalPlanner=createPlanner(document.getElementById('studyPlannerBody'),'',document.getElementById('spFeedback'));
    modalPlanner.mount(student,context);
    bootstrap.Modal.getOrCreateInstance(document.getElementById('studyPlannerModal')).show();
  }
  function mount(root,student,context={}) {
    const status=root.parentElement.querySelector('[data-sp-status]');
    const instance=createPlanner(root,'learner-',status,7);
    instance.mount(student,context);
    const printButton=root.parentElement.querySelector('[data-sp-print]');
    if(printButton)printButton.onclick=()=>instance.print();
    return instance;
  }
  window.StudyPlanner={open,mount,print:()=>modalPlanner?.print(),getPrintableMarkup:()=>modalPlanner?.getPrintableMarkup()};
})();
