// ============================================================
// VIEWS — ROUTER / HEADER / SIDEBAR / HOME / LESSON / EXERCISES — tách từ index.html để quản lý riêng
// ============================================================
/* ============================================================
   ROUTER
   ============================================================ */
function navigate(view, params={}){
  STATE.currentView = view;
  if(params.lesson) STATE.currentLesson = params.lesson;
  if(params.exam) {
    STATE.examId = params.exam;
    STATE.examTab = 'questions';
  }
  render();
  window.scrollTo(0,0);
  const __sc = document.querySelector('.lesson.scroll');
  if(__sc) __sc.scrollTop = 0;
}

function render(){
  const app = document.getElementById('app');
  updateStreak();
  const __sc = document.querySelector('.lesson.scroll');
  const __sb = document.querySelector('.desktop-sidebar');
  const __sy = __sc ? __sc.scrollTop : window.scrollY;
  const __sbY = __sb ? __sb.scrollTop : 0;
  app.innerHTML = `
    ${renderHeader()}
    <main class="flex-1">${renderMain()}</main>
  `;
  attachEvents();
  // Khôi phục cuộn ĐỒNG BỘ của container nội dung + sidebar (không dùng rAF — bị pause khi tab nền)
  const __sc2 = document.querySelector('.lesson.scroll');
  const __sb2 = document.querySelector('.desktop-sidebar');
  if(__sc2){ __sc2.scrollTop = __sy; }
  else if(__sy > 0){ window.scrollTo(0, __sy); }
  if(__sb2 && __sbY > 0) __sb2.scrollTop = __sbY;
}

/* ============================================================
   HEADER
   ============================================================ */
function renderHeader(){
  const progress = getProgress();
  const totalLessons = CHAPTERS.reduce((s,c)=>s+c.lessons,0);
  const done = progress.completedLessons.length;
  
  return `
  <header class="sticky top-0 z-40 border-b border-[var(--line)] bg-[rgba(11,16,32,.85)] backdrop-blur">
    <div class="max-w-[1600px] mx-auto px-4 h-16 flex items-center justify-between">
      <div class="flex items-center gap-6">
        <a href="#" onclick="navigate('home');return false;" class="flex items-center gap-2">
          <div class="w-9 h-9 rounded-lg bg-gradient-to-br from-indigo-500 to-cyan-400 flex items-center justify-center font-black text-[#0b1020]">AP</div>
          <div>
            <div class="font-bold text-sm">AlgoPath</div>
            <div class="text-[10px] text-[var(--muted)] -mt-0.5">Luyện thi Tin học</div>
          </div>
        </a>
        <nav class="hidden md:flex items-center gap-1 text-sm">
          <a href="#" onclick="navigate('home');return false;" class="px-3 py-1.5 rounded-lg hover:bg-[var(--panel)] ${STATE.currentView==='home'?'text-white bg-[var(--panel)]':'text-[var(--muted)]'}">Trang chủ</a>
          <a href="#" onclick="navigate('lesson');return false;" class="px-3 py-1.5 rounded-lg hover:bg-[var(--panel)] ${STATE.currentView==='lesson'?'text-white bg-[var(--panel)]':'text-[var(--muted)]'}">Lộ trình học</a>
        </nav>
      </div>
      
      <div class="flex items-center gap-3">
        <button class="lang-chip" onclick="cycleLang()" title="Đổi ngôn ngữ lập trình (bộ test dùng chung)">${svgIc('code',14)} <span>${langInfo().short}</span></button>
        <div class="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-lg bg-[var(--panel)] border border-[var(--line)]">
          <span class="text-[var(--warn)]" style="display:inline-flex">${svgIc('flame',14)}</span>
          <span class="text-sm font-bold">${progress.streak}</span>
        </div>
        <div class="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-[var(--panel)] border border-[var(--line)]">
          <span class="text-[var(--accent2)]" style="display:inline-flex">${svgIc('bolt',14)}</span>
          <span class="text-sm font-bold">${progress.xp}</span>
          <span class="text-xs text-[var(--muted)]">XP</span>
        </div>
        
        <div class="text-xs text-[var(--muted)] hidden lg:block">${done}/${totalLessons} bài</div>
      </div>
    </div>
  </header>`;
}

/* ============================================================
   SIDEBAR
   ============================================================ */
function renderSidebar(){
  return '';
  const progress = getProgress();
  const [curChap] = STATE.currentLesson.split('.').map(Number);
  
  let html = `<aside class="desktop-sidebar w-80 border-r border-[var(--line)] bg-[var(--bg2)] overflow-y-auto scroll h-[calc(100vh-64px)] sticky top-16">
    <div class="p-4 border-b border-[var(--line)]">
      <div class="text-xs text-[var(--muted)] mb-2">Tiến độ của bạn</div>
      <div class="progress-bar"><div class="progress-fill" style="width:${(progress.completedLessons.length/92*100).toFixed(1)}%"></div></div>
      <div class="text-xs text-[var(--muted)] mt-1.5">${progress.completedLessons.length}/92 bài hoàn thành</div>
    </div>
    <div class="p-3">`;
  
  CHAPTERS.forEach(chap => {
    html += `<div class="mb-3">
      <div class="px-2 py-1.5 text-xs font-bold text-[var(--accent)] uppercase tracking-wide">
        Chương ${chap.id}: ${chap.title}
      </div>`;
    for(let i=1;i<=chap.lessons;i++){
      const key = `${chap.id}.${i}`;
      const isDone = progress.completedLessons.includes(key);
      const isActive = key === STATE.currentLesson;
      const lesson = lessonContent(chap.id + '.' + i);
      html += `<div class="sidebar-item ${isActive?'active':''} ${isDone?'done':''}" onclick="navigate('lesson',{lesson:'${key}'})">
        <span class="dot"></span>
        <span class="flex-1 truncate">${lesson.title.replace(/^Bài \\d+\\.\\d+ — /,'')}</span>
        ${isDone?'<span class="text-[var(--good)] text-xs" style="display:inline-flex">'+svgIc("check",12)+'</span>':''}
      </div>`;
    }
    html += `</div>`;
  });
  
  html += `</div></aside>`;
  return html;
}

function renderMain(){
  switch(STATE.currentView){
    case 'home': return renderHome();
    case 'lesson': return renderLesson();
    case 'exam': return renderExam();
    default: return renderHome();
  }
}

/* ============================================================
   HOME
   ============================================================ */
function renderHome(){
  const progress = getProgress();
  const done = progress.completedLessons.length;
  const percent = (done/92*100).toFixed(1);
  
  return `${!progress.onboarded ? renderLangModal() : ''}<div class="hero-gradient">
    <div class="max-w-6xl mx-auto px-6 py-10">
      <div class="fade-in">
        <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[var(--panel)] border border-[var(--line)] text-xs text-[var(--muted)] mb-4">
          <span class="text-[var(--good)]">●</span>
          Chào mừng bạn đến với AlgoPath!
        </div>
        <h1 class="text-4xl md:text-5xl font-black leading-tight mb-4">
          <span class="bg-gradient-to-r from-indigo-400 via-cyan-300 to-emerald-300 bg-clip-text text-transparent">Học chuyên Tin ${langInfo().name}</span>
          <br/><span class="text-white">bài bản — hiệu quả — học đâu chắc đấy</span>
        </h1>
        <p class="text-lg text-[var(--muted)] max-w-3xl mb-8">
          Mỗi bài có lý thuyết chi tiết, code mẫu giải thích TỪNG DÒNG, 
          <strong class="text-white">bài tập tự luyện với IDE riêng</strong> — code, chạy, nộp ngay tại chỗ. 
          Đạt <strong class="text-white">≥ 6/10</strong> mới được qua bài mới.
        </p>
        <div class="flex flex-wrap gap-3 mb-10">
          <button class="btn btn-primary" onclick="navigate('lesson',{lesson:'${done>0?progress.completedLessons[progress.completedLessons.length-1]:'1.1'}'})">
            ${svgIc('play',14)} ${done>0?'Tiếp tục học':'Bắt đầu học ngay'}
          </button>
        </div>
      </div>
      
      <div class="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10">
        <div class="stat-card"><div class="text-3xl font-black text-[var(--accent2)]">${done}</div><div class="text-sm text-[var(--muted)]">Bài đã học</div></div>
        <div class="stat-card"><div class="text-3xl font-black text-[var(--warn)]">${progress.streak}</div><div class="text-sm text-[var(--muted)]">Ngày streak</div></div>
        <div class="stat-card"><div class="text-3xl font-black text-[var(--good)]">${progress.xp}</div><div class="text-sm text-[var(--muted)]">XP tích lũy</div></div>
        <div class="stat-card"><div class="text-3xl font-black text-[#c084fc]">${Object.keys(progress.exerciseScores).length}</div><div class="text-sm text-[var(--muted)]">Bài tập đã chấm</div></div>
      </div>
      
      <h2 class="text-2xl font-bold mb-4">Lộ trình 17 chương</h2>
      <div class="progress-bar mb-6"><div class="progress-fill" style="width:${percent}%"></div></div>
      <div class="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
        ${CHAPTERS.map(chap => {
          const chapLessons = Array.from({length:chap.lessons},(_,i)=>`${chap.id}.${i+1}`);
          const chapDone = chapLessons.filter(k=>progress.completedLessons.includes(k)).length;
          const chapPercent = (chapDone/chap.lessons*100).toFixed(0);
          return `<div class="chapter-card" onclick="navigate('lesson',{lesson:'${chap.id}.1'})">
            <div class="flex items-start justify-between mb-2">
              <div class="w-10 h-10 rounded-lg bg-gradient-to-br from-indigo-500 to-cyan-400 flex items-center justify-center font-black text-[#0b1020]">${chap.id}</div>
              <span class="text-xs text-[var(--muted)]">${chapDone}/${chap.lessons}</span>
            </div>
            <h3 class="font-bold mb-2 text-sm leading-snug">${chap.title}</h3>
            <div class="progress-bar mb-1"><div class="progress-fill" style="width:${chapPercent}%"></div></div>
            <div class="text-xs text-[var(--muted)]">${chapPercent}% hoàn thành</div>
          </div>`;
        }).join('')}
      </div>

      <!-- EXAM PRACTICE SECTION -->
      <h2 class="text-2xl font-bold mb-4">${svgIc('target',16)} Luyện thử đề</h2>
      <p class="text-sm text-[var(--muted)] mb-4">Thi thử trực tiếp với các đề bài tổng hợp. Mỗi đề gồm nhiều câu hỏi, có thời gian quy định và chấm điểm tự động.</p>
      <div class="grid md:grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
        ${Object.entries(EXAMS).map(([examId, exam]) => `
          <div class="chapter-card" onclick="navigate('exam',{exam:'${examId}'})">
            <div class="flex items-start justify-between mb-2">
              <div class="w-10 h-10 rounded-lg bg-gradient-to-br from-orange-500 to-red-400 flex items-center justify-center font-black text-white">${svgIc('file',14)}</div>
              <span class="text-xs text-[var(--warn)]">${exam.timeLimit} phút</span>
            </div>
            <h3 class="font-bold mb-2 text-sm leading-snug">${exam.name}</h3>
            <div class="text-xs text-[var(--muted)]">${exam.exercises.length} câu hỏi</div>
            <div class="text-xs text-[var(--muted)]">${exam.description}</div>
          </div>
        `).join('')}
      </div>
    </div>
  </div>`;
}

/* ============================================================
   LESSON VIEW
   ============================================================ */
function renderLesson(){
  const [chapId, lessId] = STATE.currentLesson.split('.').map(Number);
  const lesson = lessonContent(chapId + '.' + lessId);
  const key = STATE.currentLesson;
  const progress = getProgress();
  const isDone = progress.completedLessons.includes(key);
  const exercises = EXERCISES[key] || [];
  const exerciseScore = progress.exerciseScores[key];
  const passed = exerciseScore !== undefined && exerciseScore >= 6;
  
  const totalLessonsInChap = CHAPTERS.find(c=>c.id===chapId).lessons;
  let nextLesson = null;
  if(lessId < totalLessonsInChap) nextLesson = `${chapId}.${lessId+1}`;
  else if(chapId < 17) nextLesson = `${chapId+1}.1`;
  
  let prevLesson = null;
  if(lessId > 1) prevLesson = `${chapId}.${lessId-1}`;
  else if(chapId > 1){
    const prevChapLessons = CHAPTERS.find(c=>c.id===chapId-1).lessons;
    prevLesson = `${chapId-1}.${prevChapLessons}`;
  }
  
  return `<div class="fade-in max-w-[1500px] mx-auto px-4 lg:px-8 py-6">
      <div class="lesson scroll overflow-y-auto" style="max-height:calc(100vh - 100px)">
        <div class="flex items-center gap-2 mb-3 flex-wrap">
          <span class="chip">${svgIc('book',12)} Chương ${chapId}</span>
          <span class="chip">${svgIc('file',12)} Bài ${chapId}.${lessId}</span>
          ${isDone ? '<span class="chip" style="background:rgba(52,211,153,.15);color:var(--good);border-color:rgba(52,211,153,.3)">'+svgIc("check",12)+' Đã hoàn thành</span>' : ''}
        </div>
        <h1 class="text-3xl font-black mb-4 bg-gradient-to-r from-indigo-300 to-cyan-300 bg-clip-text text-transparent">${lesson.title}</h1>
        
        ${lesson.objectives ? `
        <div class="callout" style="background:rgba(99,102,241,.08);border-color:rgba(99,102,241,.3)">
          <b style="display:flex;align-items:center;gap:.4rem">${svgIc('target',14)} Mục tiêu bài học</b>
          <ul class="mt-2 space-y-1">
            ${lesson.objectives.map(o=>`<li>• ${o}</li>`).join('')}
          </ul>
        </div>` : ''}
        
        <div class="mt-6">${lesson.content}</div>
        
        ${exercises.length > 0 ? renderExercisesSection(key, exercises, exerciseScore, passed) : ''}
        
        <div class="mt-10 pt-6 border-t border-[var(--line)]">
          ${exercises.length > 0 && !passed ? `
            <div class="locked-banner">
              <div class="flex items-start gap-3">
                <div style="display:flex;color:var(--warn)">${svgIc('lock',22)}</div>
                <div class="flex-1">
                  <div class="font-bold text-[var(--warn)] mb-1">Chưa thể qua bài mới</div>
                  <div class="text-sm text-[var(--muted)]">
                    Bạn cần hoàn thành bài tập tự luyện với điểm <strong class="text-white">≥ 6/10</strong>.
                    ${exerciseScore !== undefined ? `Hiện tại: <strong class="text-[var(--bad)]">${exerciseScore.toFixed(1)}/10</strong>.` : 'Hãy làm bài tập bên trên.'}
                  </div>
                </div>
              </div>
            </div>
          ` : ''}
          
          <div class="flex items-center justify-between flex-wrap gap-3">
            <div class="flex gap-2">
              ${prevLesson ? `<button class="btn btn-ghost" onclick="navigate('lesson',{lesson:'${prevLesson}'})">← Bài trước</button>` : ''}
            </div>
            <div class="flex gap-2">
              ${!isDone ? `
                <button class="btn btn-primary" onclick="completeLesson('${key}')" ${exercises.length > 0 && !passed ? 'disabled title="Hoàn thành bài tập trước"' : ''}>
                  ${svgIc('check',13)} Hoàn thành${nextLesson && (exercises.length === 0 || passed) ? ' & học tiếp' : ''}
                </button>
              ` : nextLesson ? `
                <button class="btn btn-primary" onclick="navigate('lesson',{lesson:'${nextLesson}'})">
                  Bài tiếp theo →
                </button>
              ` : `<button class="btn btn-primary" disabled>${svgIc('trophy',14)} Hoàn thành khóa học!</button>`}
            </div>
          </div>
        </div>
      </div>
      
        </div>`;
}

/* ============================================================
   EXERCISES SECTION với IDE
   ============================================================ */
function renderExercisesSection(lessonKey, exercises, currentScore, passed){
  const progress = getProgress();
  const results = progress.exerciseResults[lessonKey] || {};
  const codeStorage = progress.codeStorage;
  
  return `
  <div class="mt-10 pt-6 border-t-2 border-[var(--line)]">
    <div class="flex items-center justify-between mb-4 flex-wrap gap-3">
      <div>
        <h2 class="text-2xl font-black inline-flex items-center gap-2">
          <span style="display:inline-flex;color:var(--warn)">${svgIc('target',20)}</span>
          <span class="bg-gradient-to-r from-amber-300 to-pink-300 bg-clip-text text-transparent">Bài tập tự luyện</span>
        </h2>
        <p class="text-sm text-[var(--muted)] mt-1">Code ngay tại IDE bên dưới. Run để thử, Submit để chấm.</p>
      </div>
      ${currentScore !== undefined ? `
        <div class="text-center">
          <div class="score-display ${passed?'score-pass':'score-fail'}">${currentScore.toFixed(1)}</div>
          <div class="text-xs text-[var(--muted)] mt-1">/ 10 điểm</div>
        </div>
      ` : ''}
    </div>
    
    <div class="space-y-4">
      ${exercises.map((ex, idx) => {
        const result = results[ex.id];
        const statusClass = result ? (result.passed ? 'passed' : 'failed') : '';
        const statusBadge = result 
          ? (result.passed 
              ? `<span class="ex-status pass">${svgIc('check',12)} PASS</span>`
              : `<span class="ex-status fail">${svgIc('cross',12)} FAIL</span>`)
          : `<span class="ex-status pending">${svgIc('dot',10)} Chưa làm</span>`;
        
        const savedCode = codeStorage[`${lessonKey}_${ex.id}_${getLang()}`] || starterFor(getLang(), ex);
        const savedInput = codeStorage[`${lessonKey}_${ex.id}_${getLang()}_input`] || '';

        return `
        <div class="ex-card ${statusClass}" id="ex-card-${ex.id}">
          <div class="ex-header">
            <div>
              <span class="text-xs text-[var(--muted)] mr-2">Bài ${idx+1}/${exercises.length}</span>
              <span class="ex-title">${ex.title}</span>
              <span class="chip ml-2 text-[var(--warn)]">${svgIc('bolt',12)} ${ex.points} XP</span>
            </div>
            ${statusBadge}
          </div>
          <div class="text-sm text-[var(--muted)] mb-3">${descFor(ex.desc)}</div>
          
          ${result && !result.passed ? renderFailedTests(result, ex.id) : ''}
          ${result && result.passed ? `
            <div class="bg-[rgba(52,211,153,.08)] border border-[rgba(52,211,153,.3)] rounded-lg p-3 mb-3">
              <div class="text-sm text-[var(--good)]">${svgIc('check',14)} <strong>Bạn đã làm đúng!</strong> ${result.passedCount}/${result.totalTests} test passed.</div>
            </div>
          ` : ''}
          
          <!-- IDE: Code + Terminal -->
          <div class="ex-ide">
            <div class="ex-ide-header">
              <div class="ex-ide-tabs">
                <div class="ex-ide-tab active" data-ex-tab="code" data-ex-id="${ex.id}">${svgIc('pencil',12)} Code</div>
                <div class="ex-ide-tab" data-ex-tab="terminal" data-ex-id="${ex.id}">${svgIc('send',12)} Terminal</div>
                <div class="ex-ide-tab" data-ex-tab="history" data-ex-id="${ex.id}">${svgIc('list',12)} Lịch sử</div>
              </div>
              <div class="flex gap-1">
                <button class="btn btn-ghost text-xs py-1 px-2" onclick="downloadExerciseCode('${lessonKey}','${ex.id}')" title="Tải source">${svgIc('download',13)}</button>
                <button class="btn btn-ghost text-xs py-1 px-2" onclick="resetExerciseCode('${lessonKey}','${ex.id}')" title="Reset">${svgIc('refresh',13)}</button>
              </div>
            </div>
            <div class="ex-ide-body">
              <div id="ex-tab-code-${ex.id}">
                ${getLang()==='scratch'
                  ? scratchLabHtml(lessonKey, ex)
                  : `<div class="ide-wrap">
                  <div class="ide-gutter" id="ex-gut-${ex.id}"></div>
                  <textarea class="code" id="ex-code-${ex.id}" spellcheck="false" wrap="off" autocomplete="off" autocapitalize="off" autocorrect="off" aria-label="Trình soạn thảo code">${escapeHtml(savedCode)}</textarea>
                </div>`}
              </div>
              <div id="ex-tab-terminal-${ex.id}" style="display:none">
                <div class="text-xs text-[var(--muted)] mb-1">Input cho Run <span class="opacity-60">— không hard-code, bạn tự nhập</span></div>
                <textarea class="code ex-ide-input" id="ex-input-${ex.id}" spellcheck="false" placeholder="Nhập input tuỳ ý...">${savedInput}</textarea>
                <div class="ex-ide-output mt-2" id="ex-output-${ex.id}">
                  <span class="text-[var(--muted)]">Bấm Run hoặc Submit để xem kết quả.</span>
                </div>
              </div>
              <div id="ex-tab-history-${ex.id}" style="display:none">
                <div class="text-xs text-[var(--muted)] mb-2">Lịch sử nộp bài (tối đa 50 lần gần nhất)</div>
                <div id="ex-history-${ex.id}" class="ex-history-list">
                  <span class="text-[var(--muted)] text-xs">Chưa có lần nộp nào.</span>
                </div>
              </div>
              <div class="ex-ide-actions">
                ${getLang()==='scratch'
                  ? '<span class="text-xs text-[var(--muted)] self-center">Scratch: tự làm trong Scratch, đối chiếu đáp án, rồi bấm "Hoàn thành".</span>'
                  : `<button class="btn" onclick="runExercise('${lessonKey}','${ex.id}')">${svgIc('play',13)} Run</button>
                <button class="btn btn-primary" onclick="submitExercise('${lessonKey}','${ex.id}')">${svgIc('send',13)} Submit & Chấm</button>`}
              </div>
            </div>
          </div>
        </div>`;
      }).join('')}
    </div>
    
    ${passed ? `
      <div class="mt-4 p-4 rounded-lg bg-[rgba(52,211,153,.1)] border border-[var(--good)]">
        <div class="flex items-center gap-3">
          <div style="display:flex;color:var(--good)">${svgIc('trophy',30)}</div>
          <div>
            <div class="font-bold text-[var(--good)]">Xuất sắc! Bạn đã đạt ${currentScore.toFixed(1)}/10 điểm</div>
            <div class="text-sm text-[var(--muted)]">Bấm "Hoàn thành" để chuyển sang bài tiếp theo.</div>
          </div>
        </div>
      </div>
    ` : ''}
  </div>`;
}

function renderFailedTests(result, exId){
  return `
  <div class="bg-[rgba(248,113,113,.06)] border border-[rgba(248,113,113,.3)] rounded-lg p-3 mb-3">
    <div class="font-bold text-[var(--bad)] text-sm mb-2 flex items-center justify-between gap-2 flex-wrap"><span style="display:inline-flex;align-items:center;gap:.35rem">${svgIc('bulb',14)} Phân tích lỗi sai:</span><span class="stale-note" id="stale-${exId}" style="display:none">${svgIc('warn',11)} Code đã đổi sau lần nộp này — bấm Submit & Chấm lại để chấm phiên bản mới</span></div>
    <div class="space-y-2">
      ${result.failedTests.slice(0,3).map(ft => `
        <div class="test-row fail">
          <div class="test-icon fail">${svgIc('cross',11)}</div>
          <div>
            <div class="text-xs text-[var(--muted)] mb-1">Test #${ft.testIdx+1}: Input = <code class="text-[var(--accent2)]">${escapeHtml(ft.input) || '(trống)'}</code></div>
            <div class="test-detail">
              <div>Mong đợi: <code class="text-[var(--good)]">${escapeHtml(ft.expected) || '(trống)'}</code></div>
              <div>Thực tế: <code class="text-[var(--bad)]">${escapeHtml(ft.actual) || '(trống)'}</code></div>
              ${ft.hint ? `<div class="mt-1 text-[var(--warn)]">Gợi ý: ${ft.hint}</div>` : ''}
            </div>
          </div>
        </div>
      `).join('')}
      ${result.failedTests.length > 3 ? `<div class="text-xs text-[var(--muted)] mt-1">... và ${result.failedTests.length - 3} test sai khác</div>` : ''}
    </div>
    ${result.compileError ? `<div class="mt-2 text-xs text-[var(--bad)]">${svgIc('warn',12)} Lỗi biên dịch: ${escapeHtml(stripAnsi(result.compileError)).substring(0,400)}</div>` : ''}
    <div class="mt-3 text-xs text-[var(--muted)]">
      Sửa code trong IDE bên dưới, rồi bấm <strong class="text-white">"Submit & Chấm"</strong> lại.
    </div>
  </div>`;
}




/* ============================================================
   EXAM VIEW
   ============================================================ */

function renderExam(){
  const examId = STATE.examId;
  const exam = EXAMS[examId];
  if(!exam) return '<div class="error">Đề thi không tồn tại</div>';
  
  const activeTab = STATE.examTab || 'questions';
  
  return `<div class="fade-in max-w-[1500px] mx-auto px-4 lg:px-8 py-6">
    <div class="glass rounded-xl p-6 mb-4">
      <div class="flex items-center gap-3 mb-4">
        <span class="text-[var(--warn)]">${svgIc('target',24)}</span>
        <h1 class="text-2xl font-black">${exam.name}</h1>
        <span class="chip">${exam.timeLimit} phút</span>
        <span class="chip">${exam.exercises.length} câu hỏi</span>
      </div>
      <p class="text-sm text-[var(--muted)] mb-4">${exam.description}</p>
      
      <!-- TABS -->
      <div class="flex gap-2 mb-4">
        <button class="btn btn-ghost ${activeTab==='questions'?'active':''}" onclick="switchExamTab('questions')">📋 Đề bài</button>
        <button class="btn btn-ghost ${activeTab==='submit'?'active':''}" onclick="switchExamTab('submit')">💻 Nộp bài</button>
        <button class="btn btn-ghost ${activeTab==='results'?'active':''}" onclick="switchExamTab('results')">📊 Kết quả</button>
      </div>
      
      <!-- TAB CONTENT -->
      <div class="exam-tab-content">
        ${activeTab==='questions' ? renderExamQuestions(exam) : ''}
        ${activeTab==='submit' ? renderExamSubmit(exam, examId) : ''}
        ${activeTab==='results' ? renderExamResults(exam, examId) : ''}
      </div>
    </div>
  </div>`;
}

function renderExamQuestions(exam){
  return exam.exercises.map((ex, idx) => {
    const lessonEx = EXERCISES[ex.lessonKey]?.find(e => e.id === ex.exId);
    if(!lessonEx) return '';
    
    return `
      <div class="exam-question glass rounded-lg p-4 mb-4">
        <div class="flex items-start justify-between mb-2">
          <div class="flex items-center gap-2">
            <span class="text-[var(--accent2)] font-black">Câu ${idx+1}.</span>
            <h3 class="font-bold">${lessonEx.title}</h3>
            <span class="chip text-[var(--warn)]">${lessonEx.points} điểm</span>
          </div>
        </div>
        
        <div class="text-sm text-[var(--muted)] mb-3">${descFor(lessonEx.desc)}</div>
        
        <div class="glass rounded-lg p-3 mb-3">
          <div class="text-xs font-bold text-[var(--accent2)] mb-2">${svgIc('file',12)} Yêu cầu nhập xuất:</div>
          <ul class="text-xs text-[var(--muted)] space-y-1">
            <li>• File input: <code>${ex.fileConfig.input}</code></li>
            <li>• File output: <code>${ex.fileConfig.output}</code></li>
            <li>• Time limit: ${exam.timeLimit} phút (cho cả đề)</li>
          </ul>
        </div>
        
        <div class="text-xs text-[var(--muted)]">
          <strong>${svgIc('bolt',12)} Hint:</strong> ${hintFor(lessonEx)}
        </div>
      </div>
    `;
  }).join('');
}

function renderExamSubmit(exam, examId){
  const langExt = getLang().extension;
  
  return exam.exercises.map((ex, idx) => {
    const lessonEx = EXERCISES[ex.lessonKey]?.find(e => e.id === ex.exId);
    if(!lessonEx) return '';
    
    const savedCode = getExamCode(examId, idx) || lessonEx.starterCode;
    
    return `
      <div class="exam-submit-section glass rounded-lg p-4 mb-4">
        <div class="flex items-center justify-between mb-3">
          <div>
            <span class="text-[var(--accent2)] font-black">Câu ${idx+1}.</span>
            <span class="ml-2 text-sm">${lessonEx.title}</span>
          </div>
          <div class="flex gap-2">
            <button class="btn btn-ghost text-xs" onclick="saveExamAnswer('${examId}', ${idx})">${svgIc('save',12)} Lưu</button>
            <button class="btn btn-primary text-xs" onclick="submitExamAnswer('${examId}', ${idx})">${svgIc('send',12)} Chạy thử</button>
          </div>
        </div>
        
        <!-- Code Editor -->
        <div class="exam-code-editor">
          <div class="ex-ide-header">
            <div class="ex-ide-tabs">
              <div class="ex-ide-tab active">Code</div>
            </div>
          </div>
          <textarea id="exam-code-${idx}" class="exam-code-input" 
                  oninput="saveExamCode('${examId}', ${idx}, this.value)" 
                  spellcheck="false" 
                  style="min-height:200px;font-size:13px;">${savedCode}</textarea>
        </div>
        
        <!-- Terminal -->
        <div class="exam-terminal">
          <div class="ex-terminal-header">
            <span class="text-sm font-bold">${svgIc('send',14)} Terminal</span>
            <button class="btn btn-ghost text-xs" onclick="clearExamTerminal('${examId}', ${idx})">${svgIc('trash',12)}</button>
          </div>
          <div id="exam-terminal-${idx}" class="exam-terminal-output"></div>
        </div>
      </div>
    `;
  }).join('') + `
    <div class="flex justify-end gap-3 mt-6">
      <button class="btn btn-ghost" onclick="navigate('home')">${svgIc('back',14)} Hủy</button>
      <button class="btn btn-primary" onclick="submitAllExamAnswers('${examId}')">${svgIc('send',14)} Nộp & Chấm</button>
    </div>
  `;
}

function renderExamResults(exam, examId){
  const results = examHistory[examId] || [];
  const totalPoints = exam.exercises.reduce((sum, ex) => {
    return sum + (EXERCISES[ex.lessonKey]?.find(e => e.id === ex.exId)?.points || 0);
  }, 0);
  
  const score = results.reduce((sum, r) => sum + (r.score || 0), 0);
  
  return `
    <div class="glass rounded-lg p-4 mb-4">
      <div class="flex items-center justify-between mb-4">
        <div>
          <div class="text-sm text-[var(--muted)]">Điểm số</div>
          <div class="text-3xl font-black text-[var(--good)]">${score}/${totalPoints}</div>
        </div>
        <div class="text-right">
          <div class="text-sm text-[var(--muted)]">Số câu đạt</div>
          <div class="text-2xl font-bold">${results.filter(r => r.passed).length}/${exam.exercises.length}</div>
        </div>
      </div>
      
      <div class="flex gap-3 mb-4">
        <button class="btn btn-ghost text-xs" onclick="downloadExamZip('${examId}')">${svgIc('download',14)} Tải ZIP</button>
        <button class="btn btn-ghost text-xs" onclick="retryExam('${examId}')">${svgIc('redo',14)} Làm lại</button>
      </div>
      
      <div class="text-sm text-[var(--muted)] mb-2">Lịch sử nộp:</div>
      <div class="exam-history">
        ${results.map((r, idx) => `
          <div class="glass rounded-lg p-2 mb-2">
            <div class="text-xs text-[var(--muted)]">Câu ${idx+1}: ${EXERCISES[r.lessonKey]?.find(e => e.id === r.exId)?.title}</div>
            <div class="text-sm">
              ${r.passed ? '<span class="text-[var(--good)]">✓ Đạt</span>' : '<span class="text-[var(--bad)]">✗ Chưa đạt</span>'}
              — ${r.score} điểm
            </div>
          </div>
        `).join('')}
      </div>
    </div>
  `;
}

function switchExamTab(tab){
  STATE.examTab = tab;
  renderMain();
}

function saveExamAnswer(examId, exIndex){
  const code = document.getElementById('exam-code-' + exIndex)?.value || '';
  saveExamCode(examId, exIndex, code);
  alert('Đã lưu code cho câu ' + (exIndex + 1));
}

function submitExamAnswer(examId, exIndex){
  const code = document.getElementById('exam-code-' + exIndex)?.value || '';
  saveExamCode(examId, exIndex, code);
  
  const exam = EXAMS[examId];
  const exercise = exam.exercises[exIndex];
  const lessonEx = EXERCISES[exercise.lessonKey]?.find(e => e.id === exercise.exId);
  
  compileAndRun(code, exercise.tests[0]?.input || '')
    .then(result => {
      const terminal = document.getElementById('exam-terminal-' + exIndex);
      terminal.innerHTML = formatOutput(result);
    });
}

function clearExamTerminal(examId, exIndex){
  document.getElementById('exam-terminal-' + exIndex).innerHTML = '';
}

function submitAllExamAnswers(examId){
  const exam = EXAMS[examId];
  const results = [];
  
  exam.exercises.forEach((ex, idx) => {
    const code = getExamCode(examId, idx);
    if(code) {
      const lessonEx = EXERCISES[ex.lessonKey]?.find(e => e.id === ex.exId);
      results.push({
        lessonKey: ex.lessonKey,
        exId: ex.exId,
        score: 0,
        passed: false,
        testResults: [],
        compileError: null
      });
    }
  });
  
  examHistory[examId] = results;
  STATE.examTab = 'results';
  renderMain();
}

function retryExam(examId){
  examHistory[examId] = [];
  STATE.examTab = 'submit';
  renderMain();
}

function downloadExamZip(examId){
  const exam = EXAMS[examId];
  const files = [];
  
  exam.exercises.forEach((ex, idx) => {
    const code = getExamCode(examId, idx);
    if(code) {
      const langExt = getLang().extension;
      files.push({
        name: `${examId}_baitu_${idx + 1}.${langExt}`,
        content: code
      });
    }
  });
  
  if(files.length === 0) {
    alert('Chưa có code nào để tải');
    return;
  }
  
  const zipBlob = createZipBlob(files);
  const url = URL.createObjectURL(zipBlob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `${examId}_bailam.zip`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

// Expose to window
window.renderExam = renderExam;
window.renderExamQuestions = renderExamQuestions;
window.renderExamSubmit = renderExamSubmit;
window.renderExamResults = renderExamResults;
window.switchExamTab = switchExamTab;
window.saveExamAnswer = saveExamAnswer;
window.submitExamAnswer = submitExamAnswer;
window.clearExamTerminal = clearExamTerminal;
window.submitAllExamAnswers = submitAllExamAnswers;
window.retryExam = retryExam;
window.downloadExamZip = downloadExamZip;
window.getExamCode = getExamCode;
window.saveExamCode = saveExamCode;

console.log('AlgoPath exam views loaded');