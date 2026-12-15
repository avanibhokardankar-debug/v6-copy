(() => {
  const rules=[['length','At least 6 characters',value=>value.length>=6],['upper','Uppercase letter',value=>/[A-Z]/.test(value)],['lower','Lowercase letter',value=>/[a-z]/.test(value)],['number','Number',value=>/[0-9]/.test(value)],['special','Special character',value=>/[^A-Za-z0-9\s]/.test(value)]];
  window.accountPasswordChecks=value=>rules.map(([key,label,test])=>({key,label,met:test(value)}));
  function init(){
    const input=document.getElementById('tempPasswordInput'),confirm=document.getElementById('confirmTempPasswordInput');
    if(!input||!confirm)return;
    input.setAttribute('aria-describedby','accountPasswordRequirements accountPasswordStrength');
    confirm.setAttribute('aria-describedby','accountPasswordMatch');
    const group=input.closest('.input-group');
    group.classList.add('account-password-group');
    input.nextElementSibling.insertAdjacentHTML('beforebegin','<span id="accountPasswordStrengthLabel" class="account-strength-label" aria-live="polite"></span>');
    group.insertAdjacentHTML('afterend','<div id="accountPasswordStrength" class="account-password-helper mt-2"><div class="progress" style="height:2px" aria-hidden="true"><div class="progress-bar" style="width:0%"></div></div></div><ul id="accountPasswordRequirements" class="list-unstyled account-password-helper mt-2 mb-0" hidden></ul>');
    confirm.closest('.input-group').insertAdjacentHTML('afterend','<p id="accountPasswordMatch" class="account-password-helper mt-2 mb-0" aria-live="polite" hidden></p>');
    window.updateAccountPasswordValidation=(submitted=false)=>{
      const checks=window.accountPasswordChecks(input.value),count=checks.filter(rule=>rule.met).length,valid=count===checks.length;
      document.getElementById('accountPasswordRequirements').hidden=!input.value;
      document.getElementById('accountPasswordRequirements').innerHTML=checks.map(rule=>`<li class="${!input.value?'text-secondary':rule.met?'text-success':'text-danger'}"><i class="bi bi-${!input.value?'dash':rule.met?'check-lg':'x-lg'} me-1" aria-hidden="true"></i>${rule.label}<span class="visually-hidden">${!input.value?' required':rule.met?' met':' not met'}</span></li>`).join('');
      const color=valid?'success':count>=3?'warning':'danger',label=valid?'Strong':count>=3?'Medium':'Weak';
      const strengthLabel=document.getElementById('accountPasswordStrengthLabel');
      strengthLabel.className='account-strength-label text-'+color;
      strengthLabel.innerHTML=input.value?`${label}<i class="bi bi-${valid?'check-lg':'x-lg'} account-strength-icon" aria-hidden="true"></i>`:'';
      document.getElementById('accountPasswordStrength').innerHTML=`<div class="progress" style="height:2px" aria-hidden="true"><div class="progress-bar bg-${color}" style="width:${input.value?count/5*100:0}%"></div></div>`;
      input.setCustomValidity(input.value&&!valid?'Meet all five password requirements.':'');
      input.classList.toggle('is-invalid',(submitted||!!input.value)&&!valid);input.setAttribute('aria-invalid',String((submitted||!!input.value)&&!valid));
      const mismatch=!!confirm.value&&confirm.value!==input.value;
      confirm.setCustomValidity(mismatch?'Passwords do not match':'');confirm.classList.toggle('is-invalid',mismatch);confirm.setAttribute('aria-invalid',String(mismatch));
      const message=document.getElementById('accountPasswordMatch');message.hidden=!confirm.value;message.classList.toggle('text-danger',mismatch);message.classList.toggle('text-success',!mismatch);message.textContent=mismatch?'Passwords do not match':'Passwords match';
      return valid&&!mismatch&&!!confirm.value;
    };
    input.addEventListener('input',()=>window.updateAccountPasswordValidation());confirm.addEventListener('input',()=>window.updateAccountPasswordValidation());window.updateAccountPasswordValidation();
  }
  const hintSelector='select,input[type="date"]';
  function hint(el){el.classList.toggle('app-empty-value',!el.value);}
  function scan(root){if(root.matches?.(hintSelector))hint(root);root.querySelectorAll?.(hintSelector).forEach(hint);}
  function start(){init();scan(document);document.addEventListener('change',event=>{if(event.target.matches(hintSelector))hint(event.target);});document.addEventListener('input',event=>{if(event.target.matches(hintSelector))hint(event.target);});document.addEventListener('shown.bs.modal',()=>scan(document));new MutationObserver(changes=>changes.forEach(change=>change.addedNodes.forEach(node=>{if(node.nodeType===1)scan(node);}))).observe(document.body,{childList:true,subtree:true});}
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start,{once:true});else start();
})();
