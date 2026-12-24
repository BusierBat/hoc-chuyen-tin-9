// ============================================================
// MAIN — UTILITIES / EVENTS / BOOT — tách từ index.html để quản lý riêng
// ============================================================
/* ============================================================
   UTILITIES
   ============================================================ */
function escapeHtml(s){
  if(s === null || s === undefined) return '';
  return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
}

function attachEvents(){
  // Exercise IDE tabs
  document.querySelectorAll('.ex-ide-tab').forEach(tab => {
    tab.addEventListener('click', () => {
      const exId = tab.dataset.exId;
      const tabName = tab.dataset.exTab;
      switchExTab(exId, tabName);
    });
  });
  
  // Auto-save exercise code
  document.querySelectorAll('[id^="ex-code-"]').forEach(editor => {
    editor.addEventListener('input', () => {
      const exId = editor.id.replace('ex-code-','');
      const lessonKey = STATE.currentLesson;
      Progress.update('default', u => {
        u.codeStorage[`${lessonKey}_${exId}_${getLang()}`] = editor.value;
      });
      const __sn = document.getElementById('stale-' + exId);
      if(__sn) __sn.style.display = 'inline-flex';
    });
    setupIDE(editor);
  });

  // Auto-save exercise input (Terminal) — không hard-code, người học tự nhập
  document.querySelectorAll('[id^="ex-input-"]').forEach(editor => {
    editor.addEventListener('input', () => {
      const exId = editor.id.replace('ex-input-','');
      const lessonKey = STATE.currentLesson;
      Progress.update('default', u => {
        u.codeStorage[`${lessonKey}_${exId}_${getLang()}_input`] = editor.value;
      });
    });
  });

  // Scratch .sb3 dropzone (Phase 7: lesson + exam)
  // Lesson: id sb3-drop-{exId}        -> handleSb3Files(f, exId) với STATE.currentLesson
  // Exam:   id sb3-drop-exam{n}-{qIdx} -> handleExamSb3Files(f, examId, qIdx)
  document.querySelectorAll('[id^="sb3-drop-"]').forEach(zone => {
    const exId = zone.id.replace('sb3-drop-','');
    const mExam = /^exam(.+)-(\d+)$/.exec(exId);
    const examId = mExam ? 'exam' + mExam[1] : null;
    const qIdx = mExam ? parseInt(mExam[2], 10) : null;
    const fileInput = document.getElementById('sb3-file-' + exId);
    const doFile = f => {
      if(!f) return;
      if(mExam) handleExamSb3Files(f, examId, qIdx);
      else handleSb3Files(f, exId);
    };
    zone.addEventListener('dragover', e => { e.preventDefault(); zone.classList.add('drag'); });
    zone.addEventListener('dragleave', () => zone.classList.remove('drag'));
    zone.addEventListener('drop', e => {
      e.preventDefault();
      zone.classList.remove('drag');
      doFile(e.dataTransfer && e.dataTransfer.files && e.dataTransfer.files[0]);
    });
    zone.addEventListener('click', () => { if(fileInput) fileInput.click(); });
    if(fileInput) fileInput.addEventListener('change', () => {
      doFile(fileInput.files && fileInput.files[0]);
      fileInput.value = '';
    });
  });
}

window.addEventListener('hashchange', () => {
  const hash = location.hash || '#/';
  if(hash === '#/' || hash === '') STATE.currentView = 'home';
  else if(hash === '#/hoc') STATE.currentView = 'lesson';
  render();
});

// Expose functions
window.navigate = navigate;
window.completeLesson = completeLesson;
window.runExercise = runExercise;
window.submitExercise = submitExercise;
window.downloadExerciseCode = downloadExerciseCode;
window.resetExerciseCode = resetExerciseCode;
window.downloadText = downloadText;

// Exam functions
window.switchExamTab = switchExamTab;
window.saveExamAnswer = saveExamAnswer;
window.submitExamAnswer = submitExamAnswer;
window.clearExamTerminal = clearExamTerminal;
window.submitAllExamAnswers = submitAllExamAnswers;
window.retryExam = retryExam;
window.downloadExamZip = downloadExamZip;
window.getExamCode = getExamCode;
window.saveExamCode = saveExamCode;
window.getExamMcAnswer = getExamMcAnswer;
window.saveExamMcAnswer = saveExamMcAnswer;
window.continueLearning = continueLearning;
window.jumpToChapter = jumpToChapter;
window.createExamFiles = createExamFiles;
window.createExamZipWithFiles = createExamZipWithFiles;

// Initial render
render();
