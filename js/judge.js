// ============================================================
// JUDGE — RUN / SUBMIT / COMPILER / ACTIONS — tách từ index.html để quản lý riêng
// ============================================================
/* ============================================================
   EXERCISE ACTIONS
   ============================================================ */
async function runExercise(lessonKey, exId){
  const exercises = EXERCISES[lessonKey];
  const ex = exercises.find(e => e.id === exId);
  if(!ex) return;
  if(getLang() === 'scratch') return;

  const code = document.getElementById(`ex-code-${exId}`).value;
  const input = document.getElementById(`ex-input-${exId}`).value;

  // Save code
  Progress.update('default', u => {
    u.codeStorage[`${lessonKey}_${exId}_${getLang()}`] = code;
  });

  // Switch to terminal tab
  switchExTab(exId, 'terminal');

  const outputEl = document.getElementById(`ex-output-${exId}`);
  outputEl.innerHTML = '<span class="text-[var(--accent)]">Đang biên dịch và chạy...</span>';

  let data;
  try {
    data = await compileAndRun(code, input);
  } catch (err) {
    outputEl.innerHTML = '<div class="text-[var(--bad)]">Không chạy được: ' + escapeHtml(err && err.message ? err.message : String(err)) + '</div>';
    return;
  }
  outputEl.innerHTML = formatOutput(data);
  // Lưu output lần chạy cuối (dùng cho file .OUT / tải ZIP bài làm)
  const lastOut = (data.stdout || []).map(s => s.text).join('');
  Progress.update('default', u => {
    u.codeStorage[`${lessonKey}_${exId}_${getLang()}_output`] = lastOut;
  });
}

async function submitExercise(lessonKey, exId){
  const exercises = EXERCISES[lessonKey];
  const ex = exercises.find(e => e.id === exId);
  if(!ex) return;
  if(getLang() === 'scratch') return;

  const code = document.getElementById(`ex-code-${exId}`).value;

  // Save code
  Progress.update('default', u => {
    u.codeStorage[`${lessonKey}_${exId}_${getLang()}`] = code;
  });

  // Switch to terminal tab
  switchExTab(exId, 'terminal');

  const outputEl = document.getElementById(`ex-output-${exId}`);
  outputEl.innerHTML = '<span class="text-[var(--accent)]">Đang chấm bài...</span>';

  const testResults = [];
  let passedCount = 0;
  let compileError = null;

  for(let i=0; i<ex.tests.length; i++){
    const test = ex.tests[i];
    try {
      const data = await compileAndRun(code, test.input);

      if(data && data.code !== 0 && !data.executed){
        compileError = stripAnsi(((data.buildResult && data.buildResult.stderr) || data.stderr || []).map(s=>s.text).join('\n')).replace(/<source>/g,'main.cpp');
        testResults.push({
          testIdx: i,
          input: test.input,
          expected: test.expected,
          actual: '[COMPILE ERROR]',
          passed: false,
          hint: hintFor(test.hint)
        });
        continue;
      }

      const actual = data ? (data.stdout || []).map(s=>s.text).join('').replace(/\n+$/,'') : '';
      const expected = test.expected === '__ANY__' ? actual : test.expected;
      const passed = test.expected === '__ANY__' ? actual.trim().length > 0 : (actual.trim() === expected.trim());

      if(passed) passedCount++;

      testResults.push({
        testIdx: i,
        input: test.input,
        expected: test.expected === '__ANY__' ? '(bất kỳ)' : test.expected,
        actual: actual,
        passed: passed,
        hint: hintFor(test.hint)
      });
    } catch(err){
      testResults.push({
        testIdx: i,
        input: test.input,
        expected: test.expected,
        actual: '[ERROR: ' + err.message + ']',
        passed: false,
        hint: hintFor(test.hint)
      });
    }
  }

  const score = (passedCount / ex.tests.length) * ex.points;
  const passedAll = passedCount === ex.tests.length;

  // Kết quả trước (để xét XP lần đầu) — exerciseResults luôn là lần nộp MỚI NHẤT (dùng cho gate)
  const prevResult = getProgress().exerciseResults[lessonKey] ? getProgress().exerciseResults[lessonKey][exId] : undefined;

  // Update result + lịch sử (append, không ghi đè)
  Progress.update('default', u => {
    if(!u.exerciseResults[lessonKey]) u.exerciseResults[lessonKey] = {};
    u.exerciseResults[lessonKey][exId] = {
      passed: passedAll,
      score: score,
      totalTests: ex.tests.length,
      passedCount: passedCount,
      failedTests: testResults.filter(t => !t.passed),
      compileError: compileError,
      at: Date.now()
    };

    // Recalculate total score for lesson
    const lessonResults = u.exerciseResults[lessonKey];
    let totalScore = 0;
    let maxScore = 0;
    exercises.forEach(e => {
      maxScore += e.points;
      if(lessonResults[e.id]) totalScore += lessonResults[e.id].score;
    });
    u.exerciseScores[lessonKey] = (totalScore / maxScore) * 10;

    // Cộng XP CHỈ LẦN ĐẦU đạt toàn test (nộp lại bài đúng không cộng lặp)
    if(passedAll && !(prevResult && prevResult.passed)){
      u.xp += ex.points;
    }

    // Lịch sử nộp: append, giữ tối đa 50 lần nộp gần nhất
    if(!u.submissionHistory) u.submissionHistory = {};
    if(!u.submissionHistory[lessonKey]) u.submissionHistory[lessonKey] = [];
    u.submissionHistory[lessonKey].push({
      at: Date.now(), exId: exId, lang: getLang(),
      score: score, passed: passedAll,
      passedCount: passedCount, totalTests: ex.tests.length
    });
    if(u.submissionHistory[lessonKey].length > 50){
      u.submissionHistory[lessonKey].splice(0, u.submissionHistory[lessonKey].length - 50);
    }
  });

  // Display output
  let html = `<div class="mb-2 font-bold ${passedAll?'text-[var(--good)]':'text-[var(--bad)]'}">
    ${passedAll ? svgIc('check',14)+' TẤT CẢ TEST ĐỀU ĐÚNG!' : svgIc('warn',14)+` ${passedCount}/${ex.tests.length} test passed`}
  </div>`;

  testResults.forEach(tr => {
    html += `<div class="test-row ${tr.passed?'pass':'fail'}">
      <div class="test-icon ${tr.passed?'pass':'fail'}">${tr.passed?svgIc('check',11):svgIc('cross',11)}</div>
      <div>
        <div class="text-xs text-[var(--muted)]">Test #${tr.testIdx+1}: Input = <code>${escapeHtml(tr.input) || '(trống)'}</code></div>
        <div class="test-detail">
          <div>Mong đợi: <code class="text-[var(--good)]">${escapeHtml(tr.expected)}</code></div>
          <div>Thực tế: <code class="text-${tr.passed?'[var(--good)]':'[var(--bad)]'}">${escapeHtml(tr.actual) || '(trống)'}</code></div>
        </div>
      </div>
    </div>`;
  });

  if(compileError){
    html += `<div class="mt-2 text-xs"><div class="font-bold text-[var(--bad)]" style="display:flex;align-items:center;gap:.4rem">${svgIc('warn',13)} Lỗi biên dịch (nguyên văn — g++ -O2 -std=c++17):</div><div class="test-detail mt-1" style="color:var(--bad);border:1px solid rgba(248,113,113,.3);background:rgba(248,113,113,.06);padding:.5rem;border-radius:.4rem">${escapeHtml(compileError.slice(0,1800))}</div></div>`;
  }

  if(passedAll){
    const firstTime = !(prevResult && prevResult.passed);
    html += `<div class="mt-3 p-2 rounded bg-[rgba(52,211,153,.1)] text-xs text-[var(--good)]">
      ${firstTime ? '+' + ex.points + ' XP! Bạn đã hoàn thành bài tập này.' : 'Tất cả test đúng! (Không cộng XP thêm — bạn đã nhận XP lần đầu của bài này)'}
    </div>`;
  }

  outputEl.innerHTML = html;

  // Re-render để cập nhật điểm/XP — giữ vị trí cuộn và giữ kết quả trong panel Output
  render();
  const __outEl = document.getElementById(`ex-output-${exId}`);
  if(__outEl){
    __outEl.innerHTML = html;
    switchExTab(exId, 'terminal');
  }
}

/* ============================================================
   COMPILER
   ============================================================ */
function stripAnsi(s){ return String(s).replace(/\x1b\[[0-9;]*[A-Za-z]/g,''); }

async function compileAndRun(code, input){
  const __lang = getLang();
  if(__lang === 'scratch') throw new Error('Scratch không chấm tự động');
  return await runExternal(__lang, code, input);
}

function simulateExecution(code, input){
  return {
    code: 0,
    stdout: [{text: '// Demo mode - kết nối godbolt.org bị chặn bởi CORS\n// Code đã được lưu.\n'}],
    stderr: [],
    executed: true
  };
}

function formatOutput(data){
  if(!data) return '<span class="text-[var(--bad)]">Không có kết quả</span>';
  if(data.code !== 0 && !data.executed){
    const stderr = stripAnsi(((data.buildResult && data.buildResult.stderr) || data.stderr || []).map(s=>s.text).join('\n')).replace(/<source>/g,'main.cpp');
    return `<div class="text-[var(--bad)]"><b>Lỗi biên dịch:</b>\n${escapeHtml(stderr)}</div>`;
  }
  const stdout = (data.stdout || []).map(s=>s.text).join('');
  const stderr = stripAnsi(((data.buildResult && data.buildResult.stderr) || data.stderr || []).map(s=>s.text).join('\n')).replace(/<source>/g,'main.cpp');
  let html = '';
  if(stdout) html += `<div class="text-[var(--good)]"><b>Output:</b>\n${escapeHtml(stdout)}</div>`;
  if(stderr) html += `<div class="text-[var(--warn)] mt-2"><b>Stderr:</b>\n${escapeHtml(stderr)}</div>`;
  if(!stdout && !stderr) html = '<span class="text-[var(--muted)]">(không có output)</span>';
  return html;
}

/* ============================================================
   ACTIONS
   ============================================================ */
function completeLesson(key){
  const progress = getProgress();
  const exercises = EXERCISES[key] || [];
  const score = progress.exerciseScores[key];

  if(getLang() !== 'scratch' && exercises.length > 0 && (score === undefined || score < 6)){
    alert('Bạn cần hoàn thành bài tập tự luyện với điểm ≥ 6/10 để qua bài mới.\n\nHiện tại: ' + (score !== undefined ? score.toFixed(1) + '/10' : 'Chưa làm bài tập'));
    return;
  }

  Progress.update('default', u => {
    if(!u.completedLessons.includes(key)){
      u.completedLessons.push(key);
      u.xp += 20;
    }
  });

  const [chapId, lessId] = key.split('.').map(Number);
  const totalLessonsInChap = CHAPTERS.find(c=>c.id===chapId).lessons;
  let nextLesson = null;
  if(lessId < totalLessonsInChap) nextLesson = `${chapId}.${lessId+1}`;
  else if(chapId < 17) nextLesson = `${chapId+1}.1`;

  if(nextLesson){
    navigate('lesson', {lesson: nextLesson});
  } else {
    render();
    alert('Chúc mừng! Bạn đã hoàn thành bài cuối cùng!');
  }
}

function downloadText(content, filename){
  const blob = new Blob([content], {type:'text/plain;charset=utf-8'});
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}
