// ============================================================
// EXAMS — Luyện thử đề (Phase 4-6)
// Tái dùng: EXERCISES (data.js), compileAndRun/stripAnsi/hintFor (judge.js),
//           Progress/localStorage (state.js), createZipBlob (ide.js)
// ============================================================

const EXAMS = {
  "exam1": {
    name: "Đề 1: Cấu trúc dữ liệu cơ bản",
    timeLimit: 60, // phút
    exercises: [
      { lessonKey: "2.3", exId: "ex1", fileConfig: { inp: "bai1.inp", out: "bai1.out" } },
      { lessonKey: "2.4", exId: "ex1", fileConfig: { inp: "bai2.inp", out: "bai2.out" } },
      { lessonKey: "3.1", exId: "ex1", fileConfig: { inp: "bai3.inp", out: "bai3.out" } },
      { lessonKey: "3.2", exId: "ex1", fileConfig: { inp: "bai4.inp", out: "bai4.out" } },
      { lessonKey: "3.3", exId: "ex1", fileConfig: { inp: "bai5.inp", out: "bai5.out" } }
    ],
    description: "Kiểm tra kiến thức về nhập xuất, biến, biểu thức điều kiện, vòng lặp"
  },
  "exam2": {
    name: "Đề 2: Hàm và mảng 1 chiều",
    timeLimit: 90,
    exercises: [
      { lessonKey: "4.1", exId: "ex1", fileConfig: { inp: "bai1.inp", out: "bai1.out" } },
      { lessonKey: "4.2", exId: "ex1", fileConfig: { inp: "bai2.inp", out: "bai2.out" } },
      { lessonKey: "4.3", exId: "ex1", fileConfig: { inp: "bai3.inp", out: "bai3.out" } },
      { lessonKey: "4.4", exId: "ex1", fileConfig: { inp: "bai4.inp", out: "bai4.out" } },
      { lessonKey: "4.5", exId: "ex1", fileConfig: { inp: "bai5.inp", out: "bai5.out" } }
    ],
    description: "Kiểm tra kiến thức về định nghĩa hàm, tham số, giá trị trả về, mảng 1 chiều"
  },
  "exam3": {
    name: "Đề 3: Chuỗi và mảng 2 chiều",
    timeLimit: 75,
    exercises: [
      { lessonKey: "5.1", exId: "ex1", fileConfig: { inp: "bai1.inp", out: "bai1.out" } },
      { lessonKey: "5.2", exId: "ex1", fileConfig: { inp: "bai2.inp", out: "bai2.out" } },
      { lessonKey: "5.3", exId: "ex1", fileConfig: { inp: "bai3.inp", out: "bai3.out" } },
      { lessonKey: "5.4", exId: "ex1", fileConfig: { inp: "bai4.inp", out: "bai4.out" } },
      { lessonKey: "6.1", exId: "ex1", fileConfig: { inp: "bai5.inp", out: "bai5.out" } },
      { lessonKey: "6.2", exId: "ex1", fileConfig: { inp: "bai6.inp", out: "bai6.out" } }
    ],
    description: "Kiểm tra kiến thức về xử lý chuỗi, mảng 2 chiều, thuật toán cơ bản"
  },
  "exam4": {
    name: "Đề 4: Hàm đệ quy và sắp xếp",
    timeLimit: 120,
    exercises: [
      { lessonKey: "7.1", exId: "ex1", fileConfig: { inp: "bai1.inp", out: "bai1.out" } },
      { lessonKey: "7.2", exId: "ex1", fileConfig: { inp: "bai2.inp", out: "bai2.out" } },
      { lessonKey: "7.3", exId: "ex1", fileConfig: { inp: "bai3.inp", out: "bai3.out" } },
      { lessonKey: "8.1", exId: "ex1", fileConfig: { inp: "bai4.inp", out: "bai4.out" } },
      { lessonKey: "8.2", exId: "ex1", fileConfig: { inp: "bai5.inp", out: "bai5.out" } }
    ],
    description: "Kiểm tra kiến thức về đệ quy, sắp xếp, tìm kiếm"
  }
};

// ============================================================
// PHASE 6: BẢO TOÀN TRẠNG THÁI
// - Code: persist localStorage qua Progress → khôi phục khi tải lại trang
// - Terminal: giữ output khi chuyển tab (in-memory, bản chất ephemeral)
// - File đang mở (câu đang sửa): STATE.examActiveQuestion → scroll về vị trí cũ
// ============================================================

function loadExamStorage(){
  try {
    const p = (typeof getProgress === 'function') ? (getProgress() || {}) : {};
    return { code: p.examCodeStorage || {}, history: p.examHistory || {} };
  } catch(e) { return { code: {}, history: {} }; }
}

const examCodeStorage = loadExamStorage().code;   // { "exam1_0": "<code>", ... }
const examHistory = loadExamStorage().history;     // { "exam1": [session, ...], ... } (append, max 50/đề)
const examTerminalStorage = {};                   // { "exam1_0": "<html>", ... }
const examMcStorage = {};                         // { "exam1_0": 1, "exam1_1": 3, ... } (MC answers)

function getExamCode(examId, exIndex){
  return examCodeStorage[examId + '_' + exIndex] || '';
}

function getExamMcAnswer(examId, qIndex){
  return examMcStorage[examId + '_' + qIndex];
}

function saveExamMcAnswer(examId, qIndex, answer){
  const key = examId + '_' + qIndex;
  examMcStorage[key] = answer;
  try {
    Progress.update('default', u => {
      u.examMcStorage = u.examMcStorage || {};
      u.examMcStorage[key] = answer;
    });
    localStorage.setItem('exam_mc_storage', JSON.stringify(examMcStorage));
  } catch(e) { console.error('Exam MC save fail:', e); }
}

// Auto-save: ghi bộ nhớ + localStorage (gọi từ oninput của editor)
function saveExamCode(examId, exIndex, code){
  const key = examId + '_' + exIndex;
  examCodeStorage[key] = code;
  try {
    Progress.update('default', u => {
      u.examCodeStorage = u.examCodeStorage || {};
      u.examCodeStorage[key] = code;
    });
  } catch(e) {}
}

function setExamTerminal(examId, exIndex, html){
  examTerminalStorage[examId + '_' + exIndex] = html;
}
function getExamTerminal(examId, exIndex){
  return examTerminalStorage[examId + '_' + exIndex] || '';
}

// ============================================================
// PHASE 8: LỊCH SỬ NỘP — append phiên mới, KHÔNG ghi đè phiên cũ
// ============================================================

function appendExamSession(examId, session){
  if(!examHistory[examId]) examHistory[examId] = [];
  examHistory[examId].push(session);
  if(examHistory[examId].length > 50){
    examHistory[examId] = examHistory[examId].slice(-50);
  }
  try {
    Progress.update('default', u => {
      u.examHistory = u.examHistory || {};
      u.examHistory[examId] = examHistory[examId];
    });
  } catch(e) {}
}

// 17.6: thời gian đúng định dạng HH:MM:SS DD/MM/YYYY
function formatExamTime(ts){
  const d = new Date(ts);
  const p = n => String(n).padStart(2, '0');
  return p(d.getHours()) + ':' + p(d.getMinutes()) + ':' + p(d.getSeconds()) +
         ' ' + p(d.getDate()) + '/' + p(d.getMonth() + 1) + '/' + d.getFullYear();
}

// Chấm 1 câu (logic y hệt submitExercise trong judge.js, kể cả __ANY__)
async function gradeExamQuestion(ex, code){
  const lessonEx = EXERCISES[ex.lessonKey]
    ? EXERCISES[ex.lessonKey].find(e => e.id === ex.exId)
    : null;
  if(!lessonEx || !code){
    return {
      lessonKey: ex.lessonKey, exId: ex.exId, skipped: !code,
      passed: false, score: 0, passedCount: 0,
      totalTests: lessonEx ? lessonEx.tests.length : 0,
      testResults: [], compileError: null
    };
  }
  const testResults = [];
  let passedCount = 0;
  let compileError = null;
  for(let i = 0; i < lessonEx.tests.length; i++){
    const test = lessonEx.tests[i];
    let data;
    try {
      data = await compileAndRun(code, test.input);
    } catch(err){
      testResults.push({
        testIdx: i, input: test.input, expected: test.expected,
        actual: '[ERROR: ' + (err.message || err) + ']', passed: false
      });
      continue;
    }
    if(data && data.code !== 0 && !data.executed){
      compileError = stripAnsi(
        ((data.buildResult && data.buildResult.stderr) || data.stderr || [])
          .map(s => s.text).join('\n')
      ).replace(/<source>/g, 'main.cpp');
      testResults.push({
        testIdx: i, input: test.input, expected: test.expected,
        actual: '[COMPILE ERROR]', passed: false, hint: hintFor(test.hint)
      });
      continue;
    }
    const actual = data ? (data.stdout || []).map(s => s.text).join('').replace(/\n+$/,'') : '';
    const passed = test.expected === '__ANY__'
      ? actual.trim().length > 0
      : (actual.trim() === test.expected.trim());
    if(passed) passedCount++;
    testResults.push({
      testIdx: i, input: test.input,
      expected: test.expected === '__ANY__' ? '(bất kỳ)' : test.expected,
      actual: actual, passed: passed, hint: hintFor(test.hint)
    });
  }
  const totalTests = lessonEx.tests.length;
  const score = totalTests > 0 ? Math.round((passedCount / totalTests) * lessonEx.points * 10) / 10 : 0;
  return {
    lessonKey: ex.lessonKey, exId: ex.exId,
    passed: passedCount === totalTests,
    score: score,
    passedCount: passedCount,
    totalTests: totalTests,
    testResults: testResults,
    compileError: compileError
  };
}

// Nộp & chấm cả đề: chấm từng test từng câu → tạo phiên mới (append)
// Scratch (Phase 7): không có code — dùng kết quả .sb3 đã chấm (gradeExamSb3, sb3.js)
function gradeExamMc(examId){
  const exam = EXAMS[examId];
  if(!exam || !exam.mcQuestions) return { score: 0, maxScore: 0, results: [] };
  
  const answers = exam.mcQuestions.map((_, i) => getExamMcAnswer(examId, i));
  const correct = exam.mcQuestions.map((q, i) => {
    const userAnswer = answers[i];
    const ans = (q.correct != null ? q.correct : q.a);
    return userAnswer !== null && userAnswer === ans;
  });
  const score = correct.filter(c => c).length * 0.25;
  
  return {
    type: 'mc',
    passed: correct.every(c => c),
    score,
    maxScore: exam.mcQuestions.length * 0.25,
    results: exam.mcQuestions.map((q, i) => ({
      question: i+1,
      correct: (q.correct != null ? q.correct : q.a),
      userAnswer: answers[i],
      passed: correct[i]
    }))
  };
}

async function submitAllExamAnswers(examId){
  const exam = EXAMS[examId];
  if(!exam) return;
  if((typeof getLang === 'function') && getLang() === 'scratch'){
    return submitScratchExamAnswers(examId);
  }
  
  // Grade MC part
  const mcResult = gradeExamMc(examId);
  
  // Grade programming part
  const results = [];
  let totalScore = mcResult.score, maxScore = mcResult.maxScore;
  for(let idx = 0; idx < exam.exercises.length; idx++){
    const ex = exam.exercises[idx];
    const code = getExamCode(examId, idx);
    const r = await gradeExamQuestion(ex, code);
    results.push(r);
    const lessonEx = EXERCISES[ex.lessonKey]
      ? EXERCISES[ex.lessonKey].find(e => e.id === ex.exId)
      : null;
    if(lessonEx){
      if(exam.mcQuestions){
        totalScore += r.score / Math.max(1, lessonEx.points) * 5;
        maxScore += 5;
      } else {
        totalScore += r.score;
        maxScore += lessonEx.points;
      }
    }
  }
  if(totalScore > maxScore) totalScore = maxScore;

  appendExamSession(examId, {
    at: Date.now(),
    lang: (typeof getLang === 'function') ? getLang() : 'cpp',
    score: Math.round(totalScore * 100) / 100,
    maxScore: Math.round(maxScore * 100) / 100,
    passedCount: [mcResult, ...results].filter(r => r.passed).length,
    total: 1 + results.length,
    results: [mcResult, ...results]
  });
  STATE.examLastSession = examHistory[examId].length - 1;
  STATE.examTab = 'results';
  render();
}

// PHASE 7: Scratch — gom kết quả .sb3 (sb3.js) thành 1 phiên nộp;
// câu chưa nộp .sb3 = skipped (không gán input giả, không chấm bừa)
async function submitScratchExamAnswers(examId){
  const exam = EXAMS[examId];
  if(!exam) return;
  const mcResult = gradeExamMc(examId);
  const results = [mcResult];
  let totalScore = mcResult.score, maxScore = mcResult.maxScore;
  // Format đề chuẩn: phần tự luận = 5đ/bài (đề có MC). Đề cũ (không MC) giữ thang điểm bài tập.
  for(let idx = 0; idx < exam.exercises.length; idx++){
    const ex = exam.exercises[idx];
    const lessonEx = EXERCISES[ex.lessonKey]
      ? EXERCISES[ex.lessonKey].find(e => e.id === ex.exId)
      : null;
    const res = (typeof getExamSb3Result === 'function') ? getExamSb3Result(examId, idx) : null;
    const rubKey = ex.lessonKey + '_' + ex.exId;
    const rubTotal = (typeof SCRATCH_RUBRICS !== 'undefined' && SCRATCH_RUBRICS[rubKey])
      ? SCRATCH_RUBRICS[rubKey].length
      : ((typeof DEFAULT_SCRATCH_RUBRIC !== 'undefined') ? DEFAULT_SCRATCH_RUBRIC.length : 0);
    const r = res
      ? { lessonKey: ex.lessonKey, exId: ex.exId, skipped: false, scratch: true,
          passed: res.passed, score: res.score,
          passedCount: res.passedCount, totalTests: res.total,
          fileName: res.file || null }
      : { lessonKey: ex.lessonKey, exId: ex.exId, skipped: true, scratch: true,
          passed: false, score: 0, passedCount: 0, totalTests: rubTotal,
          fileName: null };
    results.push(r);
    if(lessonEx){
      if(exam.mcQuestions){
        totalScore += r.score / Math.max(1, lessonEx.points) * 5;
        maxScore += 5;
      } else {
        totalScore += r.score;
        maxScore += lessonEx.points;
      }
    }
  }
  if(totalScore > maxScore) totalScore = maxScore;
  appendExamSession(examId, {
    at: Date.now(), lang: 'scratch',
    score: Math.round(totalScore * 100) / 100, maxScore: Math.round(maxScore * 100) / 100,
    passedCount: results.filter(r => r.passed).length,
    total: results.length,
    results: results
  });
  STATE.examLastSession = examHistory[examId].length - 1;
  STATE.examTab = 'results';
  render();
}

// ============================================================
// PHASE 9: LÀM LẠI BÀI — phiên mới, GIỮ code cũ, GIỮ lịch sử cũ
// ============================================================

function retryExam(examId){
  STATE.examLastSession = null; // lần nộp kế tiếp tạo phiên mới
  STATE.examTab = ((typeof getLang === 'function') && getLang() === 'scratch') ? 'questions' : 'submit';
  render();
}

// ============================================================
// PHASE 5: QUẢN LÝ FILE .INP/.OUT theo cấu hình từng câu
// ============================================================

// Tạo đủ file .INP (từ test input) + .OUT (placeholder) cho mọi câu
function createExamFiles(examId){
  const exam = EXAMS[examId];
  if(!exam) return [];
  const files = [];
  exam.exercises.forEach((ex, idx) => {
    const lessonEx = EXERCISES[ex.lessonKey]
      ? EXERCISES[ex.lessonKey].find(e => e.id === ex.exId)
      : null;
    const inpContent = lessonEx ? (lessonEx.tests[0] ? lessonEx.tests[0].input : '') : '';
    files.push({ name: ex.fileConfig.inp, content: inpContent, type: 'input', qIdx: idx });
    files.push({ name: ex.fileConfig.out, content: '', type: 'output', qIdx: idx });
  });
  return files;
}

// ZIP: code + .INP + .OUT cho từng câu (17.8: không chứa test ẩn / đáp án chuẩn)
function createExamZipWithFiles(examId){
  const exam = EXAMS[examId];
  if(!exam) return null;
  const files = [];
  const lang = (typeof getLang === 'function') ? getLang() : 'cpp';
  const langExt = (typeof langInfo === 'function') ? langInfo().ext : 'cpp';
  exam.exercises.forEach((ex, idx) => {
    const lessonEx = EXERCISES[ex.lessonKey]
      ? EXERCISES[ex.lessonKey].find(e => e.id === ex.exId)
      : null;
    const inpContent = lessonEx ? (lessonEx.tests[0] ? lessonEx.tests[0].input : '') : '';
    const base = ex.fileConfig.inp.replace(/\.inp$/, '');
    if(lang === 'scratch'){
      // 13.1: ZIP Scratch chứa đúng file dự án .sb3 (binary) của bài làm
      const res = (typeof getExamSb3Result === 'function') ? getExamSb3Result(examId, idx) : null;
      if(res && res.sb3B64 && typeof sb3Base64ToBytes === 'function'){
        files.push({ name: base + '_project.sb3', content: sb3Base64ToBytes(res.sb3B64) });
      } else if(res && res.file){
        files.push({ name: base + '_project.txt',
          content: '[Bai lam Scratch: ' + res.file + '] — file .sb3 qua gioi han dung luong (500KB), khong the luu byte. Tai lai tu Scratch va nop lai.' });
      }
    } else {
      const code = getExamCode(examId, idx);
      if(code){
        files.push({ name: base + '_code.' + langExt, content: code });
      }
    }
    files.push({ name: ex.fileConfig.inp, content: inpContent });
    files.push({ name: ex.fileConfig.out, content: '' });
  });
  return { examId: examId, examName: exam.name, files: files };
}

// Export (views.js gọi sau khi load)
window.EXAMS = EXAMS;
window.examCodeStorage = examCodeStorage;
window.examHistory = examHistory;
window.examTerminalStorage = examTerminalStorage;
window.getExamCode = getExamCode;
window.saveExamCode = saveExamCode;
window.setExamTerminal = setExamTerminal;
window.getExamTerminal = getExamTerminal;
window.appendExamSession = appendExamSession;
window.formatExamTime = formatExamTime;
window.gradeExamQuestion = gradeExamQuestion;
window.submitAllExamAnswers = submitAllExamAnswers;
window.submitScratchExamAnswers = submitScratchExamAnswers;
window.retryExam = retryExam;
window.createExamFiles = createExamFiles;
window.createExamZipWithFiles = createExamZipWithFiles;

console.log('AlgoPath exams module loaded (Phase 4-6: state persistence + real grading)');
