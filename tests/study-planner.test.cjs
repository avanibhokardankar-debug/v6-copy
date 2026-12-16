const fs=require('fs'),vm=require('vm'),path=require('node:path'),assert=require('node:assert/strict');
const root=path.resolve(__dirname,'..');
const elements=new Map();
const get=id=>{if(!elements.has(id))elements.set(id,{focus(){},open:true,innerHTML:'',textContent:'',value:'',min:'',setCustomValidity(){},querySelector(selector){return get(selector.slice(1))},querySelectorAll(){return []},scrollIntoView(){}});return elements.get(id)};
const context={window:{},document:{getElementById:get,querySelectorAll:()=>[]},bootstrap:{Modal:{getOrCreateInstance:()=>({show(){}})}}};
vm.createContext(context);
for(const file of ['assets/study-planner-data.js','assets/study-planner.js'])vm.runInContext(fs.readFileSync(path.join(root,file),'utf8'),context);
const data=context.window.studyPlannerReference,planner=context.window.StudyPlanner;
assert.equal(data.lessons.length,21);assert.equal(data.labs.length,148);assert.equal(new Set(data.labs.map(l=>l.id)).size,148);assert.equal(data.practice.length,2);assert.equal(data.assessments.length,3);
planner.open('Maria Schneider');const body=get('studyPlannerBody');
let html=body.innerHTML;
assert.equal((html.match(/class="sp-timeline-step/g)||[]).length,9);
assert.equal((html.match(/data-planner-lesson=/g)||[]).length,21);
assert.equal((html.match(/data-planner-lab=/g)||[]).length,148);
const guidanceLists=html.match(/<ul class="sp-guidance[^"]*">[\s\S]*?<\/ul>/g)||[];
assert.equal((guidanceLists.join('').match(/<li>/g)||[]).length,29);
assert.ok(!html.includes('Reference snapshot'));
assert.ok(!html.includes('Your readiness score is'));
assert.ok(!html.includes('View options'));
assert.ok(html.includes('bi-search'));
assert.ok(!html.includes('id="spLabLesson"'));
assert.ok(html.includes('id="spHeading4">Complete each lab item</span>'));
assert.ok(html.includes('4. Complete each lab item</option>'));
assert.match(html,/<div class="sp-labs-intro[^"]*"><p class="sp-secondary sp-step-hint mb-0">Re-take the labs until you get all items correct\.<\/p><button type="button" class="btn btn-outline-secondary sp-labs-launch" data-sp-launch="Labs" aria-label="Open Labs">Labs<\/button><\/div><div id="spLabs">/);
body.onclick({target:{closest:()=>({dataset:{spLaunch:'Labs'},hasAttribute:()=>false})}});
assert.match(get('spFeedback').textContent,/Preview: Labs\. Activity launch is not connected/);
assert.ok(html.includes('257 months, 1 week, 5 days'));
assert.ok(html.includes('visually-hidden" for="spSearch'));
for(const lab of data.labs){assert.ok(html.includes('data-planner-lab="'+lab.id+'"'),lab.id);assert.ok(['Beginner','Intermediate','Advanced'].includes(lab.level));}
for(const instruction of ['80%','100%','BEFORE','not be included','limited attempts','forms of ID'])assert.ok(html.includes(instruction),instruction);
body.oninput({target:{id:'spSearch',value:'DHCP'}});
assert.ok((get('spLabs').innerHTML.match(/data-planner-lab=/g)||[]).length===1);assert.ok((get('spLessons').innerHTML.match(/data-planner-lesson=/g)||[]).length===0);
body.onchange({target:{id:'spLabLesson',value:'13',dataset:{}}});
let printed=planner.getPrintableMarkup();assert.equal((printed.match(/data-planner-lab=/g)||[]).length,148,'PDF must ignore active filters');assert.equal((printed.match(/data-planner-lesson=/g)||[]).length,21);
body.onclick({target:{closest:()=>({dataset:{spBookmark:'13.14.1'},hasAttribute:()=>false})}});
assert.ok(get('spLabs').innerHTML.includes('aria-pressed="true"'));
body.onchange({target:{dataset:{spPlan:'target'},value:'2028-02-01'}});
planner.open('Maria Schneider');assert.ok(get('studyPlannerBody').innerHTML.includes('value="01-FEB-28"'));assert.ok(get('studyPlannerBody').innerHTML.includes('aria-pressed="true"'));
planner.open('Jackie Zhang');assert.ok(get('studyPlannerBody').innerHTML.includes('value="06-OCT-27"'));assert.ok(!get('studyPlannerBody').innerHTML.includes('aria-pressed="true"'));
console.log('Passed: 9 steps, 29 instructions, 21 lessons, 148 unique labs, all assessment records, search, lesson filter, full unfiltered PDF, per-learner goals/bookmarks.');


const inline=get('inline-root');inline.parentElement={querySelector:()=>({})};
planner.mount(inline,'Maria Schneider');
assert.equal((inline.innerHTML.match(/data-planner-lab=/g)||[]).length,148);
assert.ok(inline.innerHTML.includes('id="learner-spHeading4">Complete each lab item</span>'));
assert.ok(inline.innerHTML.includes('data-sp-launch="Labs" aria-label="Open Labs">Labs</button>'));
assert.ok(printed.includes('Re-take the labs until you get all items correct.'));
assert.ok(!printed.includes('class="btn btn-outline-secondary sp-labs-launch"'));
assert.ok(inline.innerHTML.includes('id="learner-spSearch"'));
const modalLabsBefore=get('spLabs').innerHTML;
inline.oninput({target:{id:'learner-spSearch',value:'DHCP'}});
assert.ok((get('learner-spLabs').innerHTML.match(/data-planner-lab=/g)||[]).length===1);
assert.equal(get('spLabs').innerHTML,modalLabsBefore,'inline filters must not alter modal');
console.log('Passed: shared Learner planner, unique input IDs and isolated filters.');

assert.ok(html.includes('aria-label="Readiness" aria-valuenow="0"'));
assert.ok(html.includes('Last updated'));
assert.equal((html.match(/role="progressbar"/g)||[]).length,1);
console.log('Passed: prominent course progress and separate readiness metric.');

assert.equal((inline.innerHTML.match(/class="sp-timeline-step/g)||[]).length,7);
assert.ok(inline.innerHTML.includes('All 7 steps'));
assert.ok(!inline.innerHTML.includes('The Certification Test'));
assert.equal((planner.getPrintableMarkup().match(/class="sp-timeline-step/g)||[]).length,9,'Roster modal retains nine steps');
console.log('Passed: Learner has seven steps; roster modal retains nine.');

assert.equal((inline.innerHTML.match(/data-sp-result=/g)||[]).length,2);
inline.onclick({target:{closest:()=>({dataset:{spResult:'1'},hasAttribute:()=>false})}});
assert.ok(get('learner-spAttemptResult').innerHTML.includes('First attempt'));
assert.ok(get('learner-spAttemptResult').innerHTML.includes('Score: 50%'));
assert.equal(get('learner-spAttemptResult').hidden,false);
inline.onclick({target:{closest:()=>({dataset:{spResultClose:'1'},hasAttribute:()=>false})}});
assert.equal(get('learner-spAttemptResult').hidden,true);
console.log('Passed: completed-attempt menus, first-attempt result and close behavior.');

planner.open('Jackie Zhang',{readiness:50});
assert.ok(get('studyPlannerBody').innerHTML.includes('>50%</strong><span class="sp-progress-target">out of 100%</span>'));
planner.mount(inline,'Maria Schneider',{readiness:20});
assert.ok(inline.innerHTML.includes('>20%</strong><span class="sp-progress-target">out of 100%</span>'));
console.log('Passed: per-learner readiness in modal and Learner tab.');

planner.open('Jackie Zhang',{readiness:50,completion:40});
assert.ok(get('studyPlannerBody').innerHTML.includes('aria-label="Readiness" aria-valuenow="50"'));
assert.ok(get('studyPlannerBody').innerHTML.includes('style="width:50%"'));
console.log('Passed: course progress and readiness use the same score.');

// One numbering standard is shared by all four repeated planner sections.
const numberingValues = (markup, cls) => [...markup.matchAll(new RegExp('<(?:span|td) class="'+cls+'(?: [^"]*)?">([^<]+)</(?:span|td)>','g'))].map(match=>match[1]);
const expectedLessonNumbers = [...data.lessons.map((_,i)=>String(i+1))];
const expectedTableNumbers = [...data.labs.map(lab=>lab.id),...data.practice.map((_,i)=>String(i+1)),...data.assessments.map((_,i)=>String(i+1))];
for (const markup of [get('studyPlannerBody').innerHTML,inline.innerHTML,planner.getPrintableMarkup()]) {
  assert.deepEqual(numberingValues(markup,'sp-number'),Array.from(expectedLessonNumbers),'Keep every lesson number');
  assert.deepEqual(numberingValues(markup,'sp-row-number'),Array.from(expectedTableNumbers),'Keep every full lab ID, practice number and assessment number');
  assert.ok(markup.includes('width:var(--sp-number-column-width,64px)'),'Assessment colgroup must use shared number width');
  assert.ok(markup.includes('<div class="sp-lesson-labels" aria-hidden="true"><div class="sp-lesson-identity"><span class="sp-number-heading">#</span><span>Lessons</span></div>'),'Lesson numbering header must share the lesson identity layout');
}
// Practice tests use an actual table with four screen columns, preserve data,
 // and omit only the nonfunctional action column in the printed planner.
const practiceTable = markup=>markup.match(/<table class="[^"]*sp-practice-table">[\s\S]*?<\/table>/)?.[0];
for(const markup of [get('studyPlannerBody').innerHTML,inline.innerHTML,planner.getPrintableMarkup()]){
  const table=practiceTable(markup);
  assert.ok(table,'Practice tests must use the shared native table');
  assert.match(table,/<th scope="col">#<\/th><th scope="col">Name<\/th><th scope="col" class="text-center">Questions<\/th>/);
  assert.equal((table.match(/data-planner-practice=/g)||[]).length,2);
  for(const item of data.practice){
    assert.ok(table.includes(item.name));
    assert.ok(table.includes('>'+item.items+'</td>'));
  }
  assert.equal((table.match(/Password protected/g)||[]).length,1);
}
assert.match(practiceTable(get('studyPlannerBody').innerHTML),/<th scope="col" class="text-center">Action<\/th>/);
assert.equal((practiceTable(get('studyPlannerBody').innerHTML).match(/class="btn btn-outline-primary px-3 sp-launch"/g)||[]).length,2);
assert.equal((practiceTable(get('studyPlannerBody').innerHTML).match(/data-sp-launch=/g)||[]).length,4);
assert.doesNotMatch(practiceTable(planner.getPrintableMarkup()),/data-sp-launch=|>Action<\/th>/);
body.oninput({target:{id:'spSearch',value:'220-1202'}});
assert.match(get('spPractice').outerHTML,/<tr data-planner-practice="2"><td class="sp-row-number">2<\/td>/,'Filtering keeps original numbering');
assert.doesNotMatch(get('spPractice').outerHTML,/data-planner-practice="1"/);
body.oninput({target:{id:'spSearch',value:'no-such-test'}});
assert.ok(get('spPractice').outerHTML.includes('No practice tests match your search.'));
body.oninput({target:{id:'spSearch',value:''}});
console.log('Passed: Practice Test native table, question counts, protected status, Start actions, stable filtering and printable rows.');
const plannerCss=fs.readFileSync(path.join(root,'assets/study-planner.css'),'utf8');
assert.match(plannerCss,/--sp-primary-text:\s*var\(--bs-dark, #212529\)/);
assert.match(plannerCss,/--sp-number-column-width:\s*64px/);
assert.match(plannerCss,/\.sp-lesson-actions\s*\{[^}]*grid-template-columns:\s*var\(--sp-activity-columns\)/);
assert.match(plannerCss,/\.sp-lesson-column-labels\s*\{[^}]*grid-template-columns:\s*var\(--sp-activity-columns\)/);
assert.match(plannerCss,/:is\(\.sp-number,\.sp-number-heading\)\s*\{[^}]*width:\s*calc\(var\(--sp-number-column-width\)/);
assert.match(plannerCss,/:is\(\.sp-number,\.sp-row-number\)\s*\{\s*color:\s*var\(--sp-primary-text\) !important;\s*font-size:\s*14px !important;\s*font-weight:\s*400 !important;/);
assert.match(plannerCss,/\.study-planner-table :is\(th,td\):first-child\s*\{[^}]*width:\s*var\(--sp-number-column-width\) !important/);
assert.match(plannerCss,/\.sp-lab-table\s*\{[^}]*table-layout:fixed/);
assert.match(plannerCss,/:is\(\.sp-lesson-labels,\.study-planner-table thead th\)\s*\{\s*font-size:\s*16px !important;\s*font-weight:\s*600 !important;\s*line-height:\s*24px;\s*vertical-align:\s*middle;\s*color:\s*var\(--sp-primary-text\);/);
assert.doesNotMatch(plannerCss,/\.sp-lab-table th\s*\{[^}]*font-size:\s*14px/);
assert.doesNotMatch(plannerCss,/\.sp-lesson-column-labels\s*\{[^}]*font-size:\s*(?:12|14)px/);
let printDocument='';
context.window.open=()=>({document:{write(markup){printDocument=markup},close(){}},addEventListener(){}});
planner.print();
assert.match(printDocument,/--sp-number-column-width:64px/);
assert.match(printDocument,/\.sp-lesson-labels,th\{font-size:16px;font-weight:600;line-height:24px;vertical-align:middle;background:#f8f9fa;color:#212529;/);
assert.match(printDocument,/\.sp-number,\.sp-row-number\{font-size:14px;font-weight:400;line-height:21px;color:#212529/);
assert.deepEqual(numberingValues(printDocument,'sp-row-number'),Array.from(expectedTableNumbers));
console.log('Passed: consistent shared numbering styles and original numbers in all four sections, both screens and PDF.');

// Step 1 uses the same compact form rows in the modal, learner view and print.
const stepOne = markup => markup.match(/<div class="sp-plan-fields[\s\S]*?(?=<\/div><\/details><\/section>)/)?.[0];
for (const markup of [get('studyPlannerBody').innerHTML, inline.innerHTML, planner.getPrintableMarkup()]) {
  const form=stepOne(markup);
  assert.ok(form);
  assert.equal((form.match(/class="sp-plan-row"/g)||[]).length,3);
  assert.equal((form.match(/readonly/g)||[]).length,2);
  assert.match(form,/Don't worry if you don't have an exact date\. All we need is a best estimate\./);
  assert.match(form,/aria-describedby="(?:learner-)?spTargetHint"/);
}
for (const markup of [get('studyPlannerBody').innerHTML, inline.innerHTML]) {
  const form=stepOne(markup);
  assert.match(form,/role="radiogroup" aria-labelledby="(?:learner-)?spRegistrationLabel"/);
  assert.equal((form.match(/class="btn-check"/g)||[]).length,2);
  assert.match(form,/value="no" data-sp-plan="registered" checked/);
}
assert.match(stepOne(planner.getPrintableMarkup()),/class="sp-plan-print-value">No<\/span>/);
body.onchange({target:{dataset:{spPlan:'registered'},value:'yes'}});
planner.open('Jackie Zhang');
assert.match(stepOne(body.innerHTML),/value="yes" data-sp-plan="registered" checked/);
assert.match(stepOne(planner.getPrintableMarkup()),/class="sp-plan-print-value">Yes<\/span>/);
planner.open('Maria Schneider');
assert.match(stepOne(body.innerHTML),/value="no" data-sp-plan="registered" checked/,'Registration stays per learner');
assert.match(plannerCss,/--sp-plan-value-width:144px/);
assert.match(plannerCss,/\.sp-plan-row\s*\{[^}]*grid-template-columns:minmax\(0,1fr\) var\(--sp-plan-value-width\)/);
assert.match(plannerCss,/\.sp-plan-label\s*\{[^}]*font-size:16px; font-weight:600/);
console.log('Passed: Step 1 aligned question/value rows, read-only dates, guidance, namespaced segmented radios, per-learner selection and printable status.');

// Every step introduction uses one shared metadata and bullet pattern.
const guidanceFor = (markup,n)=>markup.match(new RegExp('<section class="sp-timeline-step" id="(?:learner-)?spStep'+n+'"[\\s\\S]*?<div class="sp-step-content p-3">([\\s\\S]*?)</details></section>'))?.[1];
for(const [markup,stepCount] of [[body.innerHTML,9],[inline.innerHTML,7],[planner.getPrintableMarkup(),9]]){
  assert.match(markup,/id="(?:learner-)?spHeading3">Lessons, Flashcards and Quizzes<\/span>/);
  assert.doesNotMatch(markup,/Lessons, Flashcards, and Quizzes/);
  assert.equal((markup.match(/class="sp-secondary sp-step-hint sp-step-hint-divider mb-2"/g)||[]).length,stepCount===9?7:6);
  for(let n=1;n<=stepCount;n++){
    const content=guidanceFor(markup,n);
    assert.ok(content,'Step '+n+' content');
    if(n===4){
      assert.match(content,/^<div class="sp-labs-intro[^"]*"><p class="sp-secondary sp-step-hint mb-0">Re-take the labs until you get all items correct\.<\/p>/);
      assert.doesNotMatch(content,/sp-step-hint-divider|<ul class="sp-guidance/);
    }else if(n===8){
      assert.match(content,/^<ul class="sp-guidance mb-3">/);
      assert.doesNotMatch(content,/sp-step-hint/);
    }else{
      assert.match(content,/^<p class="sp-secondary sp-step-hint sp-step-hint-divider mb-2">[^<]+<\/p><ul class="sp-guidance mb-3">/);
    }
  }
}
for(const markup of [body.innerHTML,inline.innerHTML])assert.match(markup,/3\. Lessons, Flashcards and Quizzes<\/option>/);
assert.match(plannerCss,/\.sp-step-hint\s*\{ font-style: italic; \}/);
assert.match(plannerCss,/\.sp-step-hint-divider\s*\{ border-bottom: 1px solid #dee2e6; padding-bottom: 8px; \}/);
assert.match(plannerCss,/\.sp-guidance\s*\{[^}]*padding-left: 20px;[^}]*font-size: 14px; font-weight: 400; line-height: 21px;/);
planner.print();
assert.match(printDocument,/\.sp-step-hint\{font-size:13px;font-weight:400;font-style:italic;color:#6c757d/);
assert.match(printDocument,/\.sp-step-hint-divider\{border-bottom:1px solid #dee2e6;padding-bottom:8px;margin-bottom:8px\}/);
assert.match(printDocument,/\.sp-guidance li\+li\{margin-top:4px\}/);
assert.match(printDocument,/\.sp-step-content\{padding:16px\}/);
console.log('Passed: shared metadata and instruction arrangement in all nine steps, learner view, jump menu and print; Labs CTA and metadata-free Step 8 preserved.');

// Activity names use a single keyboard-accessible native text-action treatment.
const escapeMarkup=value=>String(value).replace(/[&<>"']/g,char=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
const expectedNames = [
  ...data.lessons.map(name=>[name,name+' — Read']),
  ...data.labs.map(lab=>[lab.title,lab.id+' — '+lab.title]),
  ...data.practice.map(item=>[item.name,item.name]),
  ...data.assessments.map(item=>[item.name,item.name])
].map(([name,launch])=>[escapeMarkup(name),escapeMarkup(launch)]);
const nameButtons=markup=>[...markup.matchAll(/<button type="button" class="sp-activity-name(?: [^"]*)?" data-sp-launch="([^"]+)">([^<]+)<\/button>/g)].map(match=>[match[2],match[1]]);
for(const markup of [body.innerHTML,inline.innerHTML]){
  assert.deepEqual(nameButtons(markup),expectedNames,'All 174 names must launch the correct existing activity');
  assert.doesNotMatch(markup,/<button[^>]*class="(?:sp-number|sp-row-number)(?:[ "])/);
  assert.equal((markup.match(/class="btn btn-outline-primary px-3 sp-launch"/g)||[]).length,7,'All existing Start buttons remain');
}
const printNames=planner.getPrintableMarkup();
assert.deepEqual([...printNames.matchAll(/<span class="sp-activity-name(?: [^"]*)?">([^<]+)<\/span>/g)].map(match=>match[1]),expectedNames.map(([name])=>name),'Printed names remain plain text');
assert.equal(nameButtons(printNames).length,0);
for(const launch of [data.lessons[0]+' — Read',data.labs[0].id+' — '+data.labs[0].title,data.practice[0].name,data.assessments[0].name]){
  body.onclick({target:{closest:()=>({dataset:{spLaunch:launch},hasAttribute:()=>false})}});
  assert.ok(get('spFeedback').textContent.includes('Preview: '+launch+'. Activity launch is not connected'));
}
body.oninput({target:{id:'spSearch',value:'220-1202'}});
assert.equal(nameButtons(get('spPractice').outerHTML).length,1);
assert.equal(nameButtons(get('spPractice').outerHTML)[0][1],escapeMarkup(data.practice[1].name));
body.oninput({target:{id:'spSearch',value:''}});
assert.match(plannerCss,/\.sp-activity-name\s*\{\s*color: var\(--sp-primary-text\);\s*font-size: 16px;\s*font-weight: 400;\s*line-height: 24px;/);
assert.match(plannerCss,/button\.sp-activity-name\s*\{[^}]*text-decoration: none;[^}]*cursor: pointer;/);
assert.match(plannerCss,/button\.sp-activity-name:hover,[\s\S]*?button\.sp-activity-name:focus-visible\s*\{\s*color: #0d6efd;\s*text-decoration: none;/);
assert.match(plannerCss,/button\.sp-activity-name:focus-visible\s*\{\s*outline: 2px solid #0d6efd;\s*outline-offset: 2px;/);
planner.print();
assert.match(printDocument,/\.sp-activity-name\{font-size:16px;font-weight:400;line-height:24px;color:#212529;text-decoration:none;/);
console.log('Passed: all 174 name buttons in both planner views, existing launch actions and Start buttons, neutral numbering, filters and plain printable names.');

// Identical tracks for Read, Cards, Quiz, Labs and Check, including the PDF.
assert.match(plannerCss,/--sp-activity-columns:\s*repeat\(5,minmax\(0,1fr\)\)/);
assert.match(plannerCss,/\.sp-lesson-labels\s*\{[^}]*grid-template-columns: minmax\(0,1fr\) 432px;/);
assert.match(plannerCss,/\.sp-lesson-row\s*\{[^}]*grid-template-columns: minmax\(0,1fr\) 432px;/);
assert.match(plannerCss,/\.sp-lessons-frame\s*\{ overflow-x:auto; \}/);
assert.match(printDocument,/\.sp-lesson-column-labels,\.sp-lesson-actions\{display:grid;grid-template-columns:repeat\(5,minmax\(0,1fr\)\)/);
console.log('Passed: five equal-width lesson action columns, matching header and PDF tracks.');
