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
