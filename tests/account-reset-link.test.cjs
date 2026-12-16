const fs = require('node:fs');
const vm = require('node:vm');
const assert = require('node:assert/strict');
const {test} = require('node:test');

const source = fs.readFileSync('index.html','utf8');
const accountScript = source.slice(source.indexOf("    let accountActiveTab = 'password';"), source.indexOf('    // Category selection is kept separate'));
assert.ok(accountScript.includes('function openChangePasswordModal('));
const footer = source.match(/<button type="button" id="accountPrimaryAction"[^>]*>Update Password<\/button>/)?.[0];
assert.ok(footer?.includes('btn btn-primary') && footer.includes('onclick="submitAccountAction()"'));

function fixture(){
  const elements = new Map(), clipboard = [], shown = [];
  const students = [
    {dataset:{student:'Test Learner',email:'  learner@example.com  ',resetLink:'https://example.com/reset'},querySelector:()=>null},
    {dataset:{student:'Other Learner',email:'other@example.com'},querySelector:()=>null},
    {dataset:{student:'Missing Email',email:'   '},querySelector:()=>null}
  ];
  const get = id => {
    if (!elements.has(id)) {
      const classes = new Set(['d-none']);
      const attrs = new Map();
      elements.set(id,{
        id,value:'',textContent:'',hidden:false,disabled:false,options:[{},{}],elements:[],
        classList:{toggle(name,force){if(force)classes.add(name);else classes.delete(name)},remove:name=>classes.delete(name),contains:name=>classes.has(name)},
        setAttribute:(name,value)=>attrs.set(name,value),removeAttribute:name=>attrs.delete(name),getAttribute:name=>attrs.get(name),
        addEventListener(){},reset(){},reportValidity(){return true},setCustomValidity(){},
      });
    }
    return elements.get(id);
  };
  const context = {window:{},document:{getElementById:get,querySelectorAll:selector=>selector==='tr.student-row'?students:[]},
    navigator:{clipboard:{async writeText(value){clipboard.push(value)}}},
    bootstrap:{Tab:{getOrCreateInstance:()=>({show(){}})},Modal:{getOrCreateInstance:()=>({show(){shown.push(true)}})}}};
  vm.createContext(context);vm.runInContext(accountScript,context);
  return {get,clipboard,context,open:student=>context.openChangePasswordModal(student),select:tab=>context.setAccountAction(tab)};
}

test('Reset tab exposes one primary action and preserves other footer actions',()=>{
  const {get,open,select,context}=fixture();
  open('Test Learner');
  const button=get('accountPrimaryAction');
  assert.equal(button.textContent,'Update Password');
  select('reset');
  assert.equal(button.textContent,'Send Reset Link');
  assert.equal(button.hidden,false);
  assert.equal(button.classList.contains('d-none'),false);
  assert.equal(button.disabled,false);
  assert.equal(button.getAttribute('aria-describedby'),'accountResetRecipient');
  assert.equal(get('accountResetRecipient').textContent,'Send password reset instructions to learner@example.com');
  // Reset must not validate the new-password form or change the registered address.
  get('accountPasswordForm').reportValidity=()=>{throw Error('Password form must not be validated')};
  get('accountEmail').value='draft@example.com';
  context.submitAccountAction();
  assert.equal(get('accountFeedback').hidden,false);
  assert.match(get('accountFeedback').textContent,/Preview only: no email was sent/);
  assert.match(get('accountResetRecipient').textContent,/learner@example.com$/);
  select('info');
  assert.equal(button.textContent,'Save Changes');
  assert.equal(button.disabled,false);
  assert.equal(button.getAttribute('aria-describedby'),undefined);
  assert.equal(get('accountFeedback').hidden,true);
  select('password');
  assert.equal(button.textContent,'Update Password');
});

test('Unavailable recipient disables sending, not copy or other tabs; reopening clears stale recipient',async()=>{
  const {get,open,select,context,clipboard}=fixture();
  open('Test Learner');select('reset');
  await context.copyAccountResetLink();
  assert.deepEqual(clipboard,['https://example.com/reset']);
  assert.equal(get('accountFeedback').textContent,'Reset link copied.');
  open('Missing Email');select('reset');
  const button=get('accountPrimaryAction');
  assert.equal(button.textContent,'Send Reset Link');
  assert.equal(button.disabled,true);
  assert.match(get('accountResetRecipient').textContent,/No learner email is available/);
  context.sendAccountResetLink(); // Guard against direct invocation as well.
  assert.match(get('accountFeedback').textContent,/cannot be sent/);
  assert.equal(get('accountCopyLink').disabled,false);
  select('info');assert.equal(button.disabled,false);
  open('Other Learner');select('reset');
  assert.equal(button.disabled,false);
  assert.equal(get('accountResetRecipient').textContent,'Send password reset instructions to other@example.com');
  assert.equal(get('accountFeedback').hidden,true);
});
