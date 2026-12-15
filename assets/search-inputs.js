/* Shared Bootstrap search presentation. Existing input nodes and filter handlers survive. */
(() => {
  const handled=new WeakSet();
  const selector='input[type="search"],input[placeholder]';
  function isSearch(input){return input.type==='search'||/search|find/i.test(input.placeholder);}
  function enhance(input){
    if(handled.has(input)||!isSearch(input))return;
    handled.add(input);
    input.type='search';input.classList.remove('form-control-sm','shadow-none');input.classList.add('form-control');
    let group=input.parentElement;
    if(!group.classList.contains('input-group')){
      group=document.createElement('div');group.className='input-group';input.before(group);group.append(input);
    }
    group.classList.remove('input-group-sm');group.classList.add('app-search','rounded-1');
    group.querySelectorAll(':scope > .input-group-text').forEach(el=>el.remove());
    const icon=document.createElement('span');icon.className='input-group-text app-search-icon';icon.innerHTML='<i class="bi bi-search" aria-hidden="true"></i>';icon.setAttribute('aria-hidden','true');group.prepend(icon);
    // Legacy conditional clear controls are replaced by one predictable shared action.
    group.querySelectorAll(':scope > button').forEach(button=>{
      if(/clear|bi-x|×/i.test(button.outerHTML))button.remove();
    });
    const clear=document.createElement('button');clear.type='button';clear.className='btn app-search-clear';clear.setAttribute('aria-label','Clear search');clear.innerHTML='<i class="bi bi-x-lg" aria-hidden="true"></i>';group.append(clear);
    const update=()=>{clear.hidden=!input.value;};update();
    if(!input.labels?.length&&!input.hasAttribute('aria-label'))input.setAttribute('aria-label',input.placeholder||'Search');
    clear.addEventListener('click',event=>{event.stopPropagation();input.value='';input.dispatchEvent(new Event('input',{bubbles:true}));input.dispatchEvent(new Event('change',{bubbles:true}));if(input.isConnected)input.focus();});
    input.addEventListener('input',update);
  }
  function scan(root){if(root.matches?.(selector))enhance(root);root.querySelectorAll?.(selector).forEach(enhance);}
  function start(){scan(document);new MutationObserver(changes=>changes.forEach(change=>change.addedNodes.forEach(node=>{if(node.nodeType===1)scan(node);}))).observe(document.body,{childList:true,subtree:true});}
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start,{once:true});else start();
})();
