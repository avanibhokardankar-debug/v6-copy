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
assert.ok(!html.includes('Complete each lab item'));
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
