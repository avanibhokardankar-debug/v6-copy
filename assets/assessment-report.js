/* Assessment circles reuse the existing Quiz Report controller and modal. */
function openAssessmentReport(studentIdx, key) {
  if (!courseStudents[studentIdx] || !courseAssessmentsList.some(item => item.key === key)) return;
  currentDrilldown.assessmentKey = key;
  currentDrilldown.subType = 'Quiz';
  currentDrilldown.lessonIdx = -1;
  currentDrilldown.studentIdx = studentIdx;
  currentDrilldown.retestMode = 'retest';
  renderDrilldownContent();
  bootstrap.Modal.getOrCreateInstance(document.getElementById('activityDrilldownModal')).show();
}

/* Local-only scheduling preview; no LMS or email side effects. */
const assessmentSchedulePreview = new Map();
let activeAssessmentScheduleLearner = null;

function assessmentScheduleLearnerKey(student) {
  return String(student.id ?? student.email ?? student.name);
}

function assessmentScheduleToday() {
  const date = new Date();
  return [date.getFullYear(), String(date.getMonth() + 1).padStart(2, '0'), String(date.getDate()).padStart(2, '0')].join('-');
}

function getAssessmentScheduleFields() {
  return {
    form: document.getElementById('assignAssessmentForm'),
    select: document.getElementById('assignAssessmentSelect'),
    start: document.getElementById('assignAssessmentStart'),
    end: document.getElementById('assignAssessmentEnd'),
    duration: document.getElementById('assignAssessmentDuration')
  };
}

function openAssignAssessmentModal(studentIdx) {
  const learner = courseStudents[studentIdx];
  const modal = document.getElementById('assignAssessmentModal');
  if (!learner || !modal) return;
  const trigger = document.getElementById('assessment-row-menu-' + studentIdx);
  if (trigger) bootstrap.Dropdown.getInstance(trigger)?.hide();
  activeAssessmentScheduleLearner = assessmentScheduleLearnerKey(learner);
  const fields = getAssessmentScheduleFields();
  fields.select.replaceChildren(new Option('Select an option', ''));
  courseAssessmentsList.forEach(test => fields.select.add(new Option(test.title, test.key)));
  fields.select.value = '';
  document.getElementById('assignAssessmentTitle').textContent = 'Assign Assessment to ' + learner.name;
  loadAssessmentSchedule();
  modal.addEventListener('hidden.bs.modal', () => {
    activeAssessmentScheduleLearner = null;
    trigger?.focus({preventScroll:true});
  }, {once:true});
  bootstrap.Modal.getOrCreateInstance(modal).show();
}

function loadAssessmentSchedule() {
  const {form, select, start, end, duration} = getAssessmentScheduleFields();
  const existing = assessmentSchedulePreview.get(activeAssessmentScheduleLearner)?.get(select.value);
  const today = assessmentScheduleToday();
  start.value = existing?.startDate ?? today;
  end.value = existing?.endDate ?? today;
  duration.value = existing?.minutes ?? 120;
  form.classList.remove('was-validated');
  validateAssessmentScheduleDates();
}

function validateAssessmentScheduleDates() {
  const {start, end} = getAssessmentScheduleFields();
  end.min = start.value;
  const invalidRange = start.value && end.value && end.value < start.value;
  end.setCustomValidity(invalidRange ? 'End date must be on or after the start date.' : '');
}

function submitAssessmentSchedule(event) {
  event.preventDefault();
  const {form, select, start, end, duration} = getAssessmentScheduleFields();
  const learner = courseStudents.find(student => assessmentScheduleLearnerKey(student) === activeAssessmentScheduleLearner);
  const test = courseAssessmentsList.find(item => item.key === select.value);
  validateAssessmentScheduleDates();
  form.classList.add('was-validated');
  if (!form.checkValidity() || !learner || !test) {
    form.querySelector(':invalid')?.focus();
    return;
  }
  const minutes = Number(duration.value);
  if (!Number.isInteger(minutes) || minutes < 1) return;
  if (!assessmentSchedulePreview.has(activeAssessmentScheduleLearner)) {
    assessmentSchedulePreview.set(activeAssessmentScheduleLearner, new Map());
  }
  assessmentSchedulePreview.get(activeAssessmentScheduleLearner).set(test.key, {
    startDate: start.value, endDate: end.value, minutes
  });
  document.getElementById('assessmentScheduleStatus').textContent =
    test.title + ' assigned to ' + learner.name + ' in this preview.';
  bootstrap.Modal.getOrCreateInstance(document.getElementById('assignAssessmentModal')).hide();
}
