/* Local demonstration records; actions never modify a connected learner account. */
(() => {
  const escape = value => String(value).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const records = new Map();
  const samples = [
    {id:1,date:'15-DEC-26',time:'10:20 AM',type:'Lesson Quiz',name:'Connectivity',mode:'Test',items:20,score:85},
    {id:2,date:'14-DEC-26',time:'04:15 PM',type:'Practice Test',name:'Practice Test 220-1201',mode:'Learn',items:90,score:64},
    {id:3,date:'13-DEC-26',time:'02:40 PM',type:'Pre Assessment',name:'Pre Assessment',mode:'Test',items:90,score:42},
    {id:4,date:'12-DEC-26',time:'11:10 AM',type:'Flashcards',name:'Introduction to the World of IT',mode:'Learn',items:15,score:100},
    {id:5,date:'11-DEC-26',time:'09:30 AM',type:'Graded Assessment',name:'TEST Test 1',mode:'Test',items:4,score:75},
    {id:6,date:'10-DEC-26',time:'03:05 PM',type:'Post Assessment',name:'Post Assessment',mode:'Test',items:90,score:80}
  ];
  function mount(root,learner) {
    if(!records.has(learner))records.set(learner,samples.map(item=>({...item})));
    const state={type:'All',modes:new Set(['Test','Learn']),query:'',deleted:null};
    const types=[...new Set(samples.map(item=>item.type))];
    root.innerHTML=`<div class="la-course border rounded-1 bg-white p-3 mb-3"><div class="la-course-title">${escape(window.studyPlannerReference?.course || 'ICTv3 CyberSecurity Essentials')}</div><span class="la-secondary la-count" role="status"></span></div><div class="la-toolbar mb-3"><div class="la-search"><label class="visually-hidden" for="laSearch">Search</label><div class="input-group"><span class="input-group-text bg-white border-end-0 text-secondary"><i class="bi bi-search" aria-hidden="true"></i></span><input id="laSearch" type="search" class="form-control border-start-0 ps-1" placeholder="Search activities"></div></div><div><label class="visually-hidden" for="laType">Test type</label><select id="laType" class="form-select rounded-1"><option value="All">All test types</option>${types.map(type=>`<option>${escape(type)}</option>`).join('')}</select></div><fieldset class="la-modes"><legend class="visually-hidden">Mode</legend><div class="la-mode-options d-flex align-items-center gap-3">${['Test','Learn'].map(mode=>`<div class="form-check mb-0"><input type="checkbox" class="form-check-input" id="laMode${mode}" value="${mode}" data-la-mode checked><label class="form-check-label" for="laMode${mode}">${mode}</label></div>`).join('')}</div></fieldset></div><div class="table-responsive border rounded-1"><table class="table study-planner-table align-middle mb-0 la-table"><caption class="visually-hidden">Activities for ${escape(learner)}</caption><thead class="table-light"><tr><th scope="col">#</th><th scope="col">Date &amp; time</th><th scope="col">Activity</th><th scope="col" class="text-center">Items</th><th scope="col" class="text-center">Performance</th><th scope="col"><span class="visually-hidden">Actions</span></th></tr></thead><tbody></tbody></table></div><div class="la-feedback mt-2" role="status" aria-live="polite"></div><section class="la-detail border rounded-1 p-3 mt-3" tabindex="-1" hidden></section>`;
    function render() {
      const visible=records.get(learner).filter(item=>(state.type==='All'||item.type===state.type)&&state.modes.has(item.mode)&&`${item.name} ${item.type} ${item.mode}`.toLowerCase().includes(state.query.toLowerCase()));
      root.querySelector('.la-count').textContent=visible.length===records.get(learner).length ? `${visible.length} activities` : `${visible.length} of ${records.get(learner).length} activities`;
      root.querySelector('tbody').innerHTML=visible.map(item=>`<tr><td class="la-number">${records.get(learner).indexOf(item)+1}</td><td class="text-nowrap">${item.date}<div class="la-secondary">${item.time}</div></td><td>${escape(item.name)}<div class="d-flex gap-2 align-items-center mt-1"><span class="badge rounded-1 bg-primary-subtle text-primary-emphasis">${item.mode} mode</span></div></td><td class="text-center">${item.items}</td><td class="text-center"><span class="la-dial" role="img" aria-label="Performance ${item.score} percent"><svg viewBox="0 0 40 40" aria-hidden="true"><circle cx="20" cy="20" r="17" fill="none" stroke="#e9ecef" stroke-width="2"/><circle cx="20" cy="20" r="17" fill="none" stroke="${item.score>=60?'#198754':'#dc3545'}" stroke-width="2" pathLength="100" stroke-dasharray="${item.score} 100" transform="rotate(-90 20 20)"/></svg><span>${item.score}</span></span></td><td><div class="dropdown"><button class="btn btn-link text-secondary la-menu" data-bs-toggle="dropdown" data-bs-popper-config='{"strategy":"fixed"}' type="button" aria-expanded="false" aria-label="Actions for ${escape(item.name)}"><i class="bi bi-three-dots-vertical fs-5" aria-hidden="true"></i></button><ul class="dropdown-menu dropdown-menu-end p-0 shadow-lg border rounded-1 overflow-hidden">${[['result','View result'],['review','Review'],['delete','Delete test']].map(([action,label],index)=>`<li><button type="button" class="dropdown-item py-2 px-3 ${index?'border-top':''} ${action==='delete'?'text-danger':''}" data-la-action="${action}" data-la-id="${item.id}"><i class="bi bi-${{result:'bar-chart',review:'search',delete:'trash'}[action]} me-2 ${action==='delete'?'text-danger':'text-secondary'}" aria-hidden="true"></i>${label}</button></li>`).join('')}</ul></div></td></tr>`).join('')||'<tr><td colspan="6" class="text-center text-secondary py-4">No activities match these filters.</td></tr>';
    }
    root.oninput=event=>{if(event.target.id==='laSearch'){state.query=event.target.value;render();}};
    root.onchange=event=>{if(event.target.id==='laType')state.type=event.target.value;if(event.target.hasAttribute('data-la-mode')){if(event.target.checked)state.modes.add(event.target.value);else state.modes.delete(event.target.value);}render();};
    root.onclick=event=>{
      const button=event.target.closest('button');if(!button)return;
      const detail=root.querySelector('.la-detail'),feedback=root.querySelector('.la-feedback');
      if(button.hasAttribute('data-la-close')){detail.hidden=true;return;}
      if(button.hasAttribute('data-la-undo')&&state.deleted){records.get(learner).splice(state.deleted.index,0,state.deleted.item);state.deleted=null;feedback.textContent='Activity restored.';render();return;}
      const item=records.get(learner).find(item=>item.id===Number(button.dataset.laId));if(!item)return;
      if(button.dataset.laAction==='delete'){
        const index=records.get(learner).indexOf(item);state.deleted={item,index};records.get(learner).splice(index,1);detail.hidden=true;render();feedback.innerHTML='Removed from this preview session. <button type="button" class="btn btn-link p-0" data-la-undo>Undo</button>';return;
      }
      detail.innerHTML=`<div class="d-flex justify-content-between gap-3"><h3>${button.dataset.laAction==='review'?'Review':'Result'} · ${escape(item.name)}</h3><button type="button" class="btn-close" data-la-close aria-label="Close activity details"></button></div><p class="la-secondary mb-2">${item.date} · ${item.time} · ${item.mode} mode · Demonstration data</p><p class="mb-0">${item.items} items · Performance ${item.score}%</p>${button.dataset.laAction==='review'?'<p class="la-secondary mt-2 mb-0">Question responses and explanations require connected assessment data.</p>':''}`;detail.hidden=false;detail.focus({preventScroll:true});
    };
    render();
  }
  window.LearnerActivities={mount};
})();
