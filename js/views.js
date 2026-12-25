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

function continueLearning(){
  const progress = getProgress();
  const done = progress.completedLessons || [];
  // Find next uncompleted lesson
  for(const chap of CHAPTERS){
    for(let i = 1; i <= chap.lessons; i++){
      const key = chap.id + '.' + i;
      if(!done.includes(key)){
        navigate('lesson', { lesson: key });
        return;
      }
    }
  }
  // All done → go to last lesson
  navigate('lesson', { lesson: done.length > 0 ? done[done.length-1] : '1.1' });
}

function jumpToChapter(chapId){
  const id = parseInt(chapId);
  if(!id || !CHAPTERS.find(c => c.id === id)) return;
  if(isChapterUnlocked(id)){
    navigate('lesson', { lesson: id + '.1' });
    return;
  }
  // Chapter locked → show entry assessment
  const assessment = getEntryAssessment(id);
  if(assessment){
    STATE.entryAssessmentChap = id;
    STATE.currentView = 'entryAssessment';
    render();
    return;
  }
  // Chưa có bài đánh giá cho chương này → về home (thẻ chương vẫn hiện trạng thái khóa)
  navigate('home');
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
  examPostRender();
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
    case 'entryAssessment': return renderEntryAssessment();
    default: return renderHome();
  }
}

/* ============================================================
   HOME
   ============================================================ */
function renderHome(){
  const progress = getProgress();
  const done = progress.completedLessons.length;
  const totalLessons = CHAPTERS.reduce((s,c)=>s+c.lessons,0);
  const percent = (done/totalLessons*100).toFixed(1);
  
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
        <div class="flex flex-wrap gap-3 mb-4">
          <button class="btn btn-primary" onclick="continueLearning()">
            ${svgIc('play',14)} ${done>0?'Tiếp tục học':'Bắt đầu học ngay'}
          </button>
          <select class="btn btn-ghost text-xs" style="width:auto;cursor:pointer" onchange="jumpToChapter(this.value); this.value=''">
            <option value="">📚 Chọn chương...</option>
            ${CHAPTERS.map(chap => {
          const chapLessons = Array.from({length:chap.lessons},(_,i)=>`${chap.id}.${i+1}`);
          const chapDone = chapLessons.filter(k=>progress.completedLessons.includes(k)).length;
          const chapPercent = (chapDone/chap.lessons*100).toFixed(0);
          const status = getChapterStatus(chap.id);
          const statusIcon = status === 'validated' ? 'check' : status === 'completed' ? 'check' : status === 'unlocked' ? 'unlock' : 'lock';
          const statusColor = status === 'validated' ? 'from-green-500 to-emerald-400' : status === 'completed' ? 'from-indigo-500 to-cyan-400' : status === 'unlocked' ? 'from-amber-500 to-orange-400' : 'from-gray-500 to-gray-400';
          const statusText = status === 'validated' ? 'Đã xác nhận' : status === 'completed' ? 'Hoàn thành' : status === 'unlocked' ? 'Đã mở khóa' : 'Khóa';
          const statusTextClass = status === 'validated' ? 'text-[var(--good)]' : status === 'completed' ? 'text-[var(--accent2)]' : status === 'unlocked' ? 'text-[var(--warn)]' : 'text-[var(--muted)]';
          const onClick = status === 'locked' ? 'jumpToChapter(' + chap.id + ')' : 'navigate(' + "'" + 'lesson' + "'" + ',{lesson:' + "'" + chap.id + '.1' + "'" + '})';
          
          return `<div class="chapter-card" onclick="${onClick}">
            <div class="flex items-start justify-between mb-2">
              <div class="w-10 h-10 rounded-lg bg-gradient-to-br ${statusColor} flex items-center justify-center font-black text-white">
                ${status === 'validated' ? svgIc('check',20) : svgIc(statusIcon,20)}
              </div>
              <span class="text-xs ${statusTextClass}">${statusText}</span>
            </div>
            <h3 class="font-bold mb-2 text-sm leading-snug">${chap.title}</h3>
            <div class="progress-bar mb-1"><div class="progress-fill" style="width:${chapPercent}%"></div></div>
            <div class="text-xs ${status === 'validated' ? 'text-[var(--good)]' : 'text-[var(--muted)]'}">${chapPercent}% hoàn thành</div>
          </div>`;
        }).join('')}
          </select>
        </div>
        <div class="text-xs text-[var(--muted)] mb-10">Đã học: <strong class="text-white">${done}/${totalLessons}</strong> bài · Click vào chương bất kỳ để bắt đầu từ đó</div>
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
            <div class="text-xs text-[var(--muted)]">${exam.mcQuestions ? exam.mcQuestions.length + ' câu trắc nghiệm + ' + exam.exercises.length + ' bài tự luận' : exam.exercises.length + ' câu hỏi'}</div>
            ${exam.source ? '<div class="text-[10px] text-[var(--muted)] italic mt-1 line-clamp-2">Nguồn: ' + exam.source + '</div>' : ''}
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
                <div class="ex-ide-tab" data-ex-tab="history" data-ex-id="${ex.id}">${svgIc('code',12)} Lịch sử</div>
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






function renderExam(){
  const examId = STATE.examId;
  const exam = EXAMS[examId];
  if(!exam) return '<div class="p-8 text-center text-[var(--muted)]">Đề thi không tồn tại — quay về trang chủ.</div>';

  const isScratch = getLang() === 'scratch';
  const activeTab = (STATE.examTab === 'submit' && isScratch) ? 'questions' : (STATE.examTab || 'questions');
  const historyCount = examHistory[examId] ? examHistory[examId].length : 0;

  return `<div class="fade-in max-w-[1500px] mx-auto px-4 lg:px-8 py-6">
    <div class="glass rounded-xl p-6 mb-4">
      <div class="flex items-center gap-3 mb-2 flex-wrap">
        <span class="text-[var(--warn)]">${svgIc('target',24)}</span>
        <h1 class="text-2xl font-black">${exam.name}</h1>
        <span class="chip">⏱ ${exam.timeLimit} phút</span>
        <span class="chip">${exam.mcQuestions ? exam.mcQuestions.length + ' TN + ' + exam.exercises.length + ' bài TL' : exam.exercises.length + ' câu'}</span>
        ${historyCount ? '<span class="chip" style="background:rgba(52,211,153,.12);color:var(--good);border-color:rgba(52,211,153,.3)">'+svgIc('code',12)+' '+historyCount+' phiên nộp</span>' : ''}
      </div>
      <p class="text-sm text-[var(--muted)] mb-1">${exam.description}</p>
      ${exam.source ? '<div class="text-xs text-[var(--muted)] italic mb-4">Nguồn: ' + exam.source + '</div>' : ''}

      <!-- Scratch (Phase 7): chỉ 2 tabs Đề bài + Kết quả — khu nộp .sb3 nằm ngay dưới từng câu -->
      <div class="flex gap-2 mb-4 flex-wrap">
        <button class="exam-tab-btn ${activeTab==='questions'?'active':''}" onclick="switchExamTab('questions')">${svgIc('file',13)} Đề bài</button>
        ${isScratch ? '' : `<button class="exam-tab-btn ${activeTab==='submit'?'active':''}" onclick="switchExamTab('submit')">${svgIc('pencil',13)} Nộp bài</button>`}
        <button class="exam-tab-btn ${activeTab==='results'?'active':''}" onclick="switchExamTab('results')">${svgIc('check',13)} Kết quả</button>
      </div>
      <div class="exam-tab-content">
        ${activeTab==='questions' ? renderExamQuestions(exam, examId) : ''}
        ${activeTab==='submit' ? renderExamSubmit(exam, examId) : ''}
        ${activeTab==='results' ? renderExamResults(exam, examId) : ''}
      </div>
    </div>
  </div>`;
}

// TAB 1: Đề bài — tên đề, thời gian, nội dung từng câu, ràng buộc, quy định I/O, tên file (17.3, 17.4)
function renderExamQuestions(exam, examId){
  const isScratchQ = getLang() === 'scratch';
  let html = exam.exercises.map((ex, idx) => {
    const lessonEx = EXERCISES[ex.lessonKey]
      ? EXERCISES[ex.lessonKey].find(e => e.id === ex.exId)
      : null;
    if(!lessonEx) return '';
    const hasCode = !!getExamCode(examId, idx);
    return `
      <div class="exam-question glass rounded-lg p-4 mb-4">
        <div class="flex items-start justify-between mb-2 flex-wrap gap-2">
          <div class="flex items-center gap-2 flex-wrap">
            <span class="text-[var(--accent2)] font-black">Câu ${idx+1}.</span>
            <h3 class="font-bold">${lessonEx.title}</h3>
            <span class="chip" style="color:var(--warn)">(${lessonEx.points} điểm)</span>
          </div>
          ${hasCode && !isScratchQ ? '<span class="chip" style="background:rgba(52,211,153,.12);color:var(--good);border-color:rgba(52,211,153,.3)">'+svgIc('check',11)+' Đã có code</span>' : ''}
        </div>

        <div class="text-sm text-[var(--muted)] mb-3">${descFor(lessonEx.desc)}</div>

        <div class="glass rounded-lg p-3 mb-3" style="background:rgba(99,102,241,.06)">
          <div class="text-xs font-bold text-[var(--accent2)] mb-2">${svgIc('file',12)} Quy định nhập xuất:</div>
          <ul class="text-xs text-[var(--muted)] space-y-1">
            <li>• Đọc dữ liệu từ file: <code>${ex.fileConfig.inp}</code></li>
            <li>• Ghi kết quả ra file: <code>${ex.fileConfig.out}</code></li>
            <li>• Giới hạn thời gian: ${exam.timeLimit} phút cho cả đề</li>
          </ul>
        </div>

        <div class="text-xs text-[var(--muted)]">
          <strong>${svgIc('bolt',12)} Gợi ý:</strong> ${hintFor(lessonEx.tests[0] ? lessonEx.tests[0].hint : null)}
        </div>
        ${isScratchQ ? sb3DropZoneHtml(examId, idx) : ''}
      </div>`;
  }).join('');
  if(isScratchQ){
    const sb3Done = exam.exercises.filter((_, i) => getExamSb3Result(examId, i)).length;
    html += `
      <div class="flex items-center justify-between gap-3 mt-4 flex-wrap">
        <span class="text-xs text-[var(--muted)]">Đã nộp .sb3: ${sb3Done}/${exam.exercises.length} câu — chấm tự động theo yêu cầu, kết quả tự lưu.</span>
        <div class="flex gap-2 flex-wrap">
          <button class="btn btn-ghost" onclick="navigate('home')">${svgIc('cross',13)} Thoát</button>
          <button class="btn btn-primary" onclick="submitAllExamAnswers('${examId}')">${svgIc('send',14)} Nộp &amp; Chấm</button>
        </div>
      </div>`;
  }
  return html;
}

// TAB 2: Nộp bài — editor từng câu + terminal chạy thử + lưu code + nộp chấm (Phase 6: giữ editor/terminal khi chuyển tab)
function renderExamSubmit(exam, examId){
  let html = '';
  // PART I: Trắc nghiệm (if exam has mcQuestions)
  if(exam.mcQuestions && exam.mcQuestions.length > 0){
    html += '<div class="section-title text-lg font-black text-[var(--accent)] mb-4">Phần I: Trắc nghiệm (' + exam.mcQuestions.length + ' câu × 0.25đ = ' + (exam.mcQuestions.length * 0.25).toFixed(1) + 'đ)</div>';
    exam.mcQuestions.forEach((q, qi) => {
      const saved = getExamMcAnswer(examId, qi);
      html += '<div class="glass rounded-lg p-3 mb-2" id="exam-mc-' + qi + '">';
      html += '<div class="text-sm mb-2"><span class="font-black text-[var(--accent2)]">' + (qi+1) + '/</span> ' + escapeHtml(q.text) + '</div>';
      html += '<div class="grid grid-cols-1 sm:grid-cols-2 gap-1">';
      q.options.forEach((opt, oi) => {
        const checked = saved === oi ? 'checked' : '';
        html += '<label class="flex items-center gap-2 p-1.5 rounded hover:bg-[var(--panel)] cursor-pointer text-xs"><input type="radio" name="exam-mc-' + examId + '-' + qi + '" value="' + oi + '" ' + checked + ' onchange="saveExamMcAnswer(\'' + examId + '\',' + qi + ',' + oi + ')" class="mc-radio"> ' + String.fromCharCode(65+oi) + '. ' + escapeHtml(opt) + '</label>';
      });
      html += '</div></div>';
    });
    html += '<div class="border-t border-[var(--line)] my-4"></div>';
    html += '<div class="section-title text-lg font-black text-[var(--accent)] mb-4">Phần II: Tự luận (' + exam.exercises.length + ' bài × 5đ = ' + (exam.exercises.length * 5) + 'đ)</div>';
  }
  // PART II: Programming (existing)
  html += exam.exercises.map((ex, idx) => {
    const lessonEx = EXERCISES[ex.lessonKey]
      ? EXERCISES[ex.lessonKey].find(e => e.id === ex.exId)
      : null;
    if(!lessonEx) return '';
    const savedCode = getExamCode(examId, idx);
    const codeValue = savedCode !== undefined && savedCode !== '' ? savedCode : (lessonEx.starterCode || '');
    const termHtml = getExamTerminal(examId, idx);
    const isActive = STATE.examActiveQuestion === idx;

    return `
      <div class="exam-submit-section glass rounded-lg p-4 mb-4 ${isActive?'exam-question-active':''}" id="exam-q-${idx}">
        <div class="flex items-center justify-between mb-3 flex-wrap gap-2">
          <div class="text-sm">
            <span class="font-black text-[var(--accent2)]">Câu ${idx+1}.</span>
            <span class="ml-2">${lessonEx.title}</span>
            <span class="chip ml-2">${ex.fileConfig.inp} → ${ex.fileConfig.out}</span>
          </div>
          <div class="flex gap-2 flex-wrap">
            <button class="btn btn-ghost text-xs" id="exam-save-btn-${idx}" onclick="saveExamAnswer('${examId}', ${idx})">${svgIc('check',12)} Lưu code</button>
            <button class="btn btn-primary text-xs" onclick="submitExamAnswer('${examId}', ${idx})">${svgIc('send',12)} Chạy thử</button>
          </div>
        </div>

        <textarea id="exam-code-${idx}"
                  oninput="saveExamCode('${examId}', ${idx}, this.value); STATE.examActiveQuestion = ${idx};"
                  spellcheck="false"
                  class="exam-code-input">${escapeHtml(codeValue)}</textarea>

        <div class="exam-terminal mt-3">
          <div class="flex items-center justify-between mb-1">
            <span class="text-xs font-bold text-[var(--muted)]">${svgIc('send',12)} Terminal — chạy thử với input test #1 (không gán cứng)</span>
            <button class="btn btn-ghost text-xs" onclick="clearExamTerminal('${examId}', ${idx})">${svgIc('cross',12)} Xoá</button>
          </div>
          <div id="exam-terminal-${idx}" class="exam-terminal-output">${termHtml}</div>
        </div>
      </div>`;
  }).join('');

  const filledCount = exam.exercises.filter((_, i) => !!getExamCode(examId, i)).length;
  html += `
    <div class="flex items-center justify-between gap-3 mt-6 flex-wrap">
      <span class="text-xs text-[var(--muted)]">Đã có code: ${filledCount}/${exam.exercises.length} câu — code tự lưu, không mất khi chuyển tab.</span>
      <div class="flex gap-2 flex-wrap">
        <button class="btn btn-ghost" onclick="navigate('home')">${svgIc('cross',13)} Thoát</button>
        <button class="btn btn-primary" id="exam-submit-all" onclick="submitAllExamAnswers('${examId}')">${svgIc('send',14)} Nộp &amp; Chấm</button>
      </div>
    </div>`;
  return html;
}

// TAB 3: Kết quả — điểm, từng câu, test đạt/chưa, trạng thái, lịch sử, làm lại, ZIP (Phase 8/9/10)
function renderExamResults(exam, examId){
  const sessions = examHistory[examId] || [];
  let idx = (STATE.examLastSession != null && sessions[STATE.examLastSession])
    ? STATE.examLastSession
    : sessions.length - 1;
  const session = sessions[idx];

  if(!session) {
    const scratch = getLang() === 'scratch';
    return `<div class="glass rounded-lg p-6 mb-4 text-center">
      <div class="text-[var(--muted)] text-sm mb-3">Chưa có phiên nộp nào cho đề này.</div>
      <button class="btn btn-primary" onclick="switchExamTab('${scratch ? 'questions' : 'submit'}')">${svgIc('pencil',13)} ${scratch ? 'Sang tab Đề bài (nộp .sb3)' : 'Sang tab Nộp bài'}</button>
    </div>`;
  }

  let html = `
    <div class="glass rounded-lg p-4 mb-4">
      <div class="flex items-center justify-between mb-3 flex-wrap gap-2">
        <div>
          <div class="text-sm text-[var(--muted)]">Phiên #${idx+1} — ${formatExamTime(session.at)}</div>
          <div class="text-3xl font-black text-[var(--good)]">${session.score}<span class="text-lg text-[var(--muted)]">/${session.maxScore}</span> điểm</div>
        </div>
        <div class="text-right">
          <div class="text-sm text-[var(--muted)]">Câu đạt</div>
          <div class="text-2xl font-bold">${session.passedCount}/${session.total}</div>
        </div>
      </div>
      <div class="flex gap-2 mb-4 flex-wrap">
        <button class="btn btn-ghost text-xs" onclick="downloadExamZip('${examId}')">${svgIc('download',13)} Tải ZIP bài làm</button>
        <button class="btn btn-ghost text-xs" onclick="retryExam('${examId}')">${svgIc('refresh',13)} Làm lại (giữ code + lịch sử)</button>
      </div>`

  // MC results section (if any)
  const mcResult = session.results.find(r => r.type === 'mc');
  if(mcResult){
    html += `
    <div class="glass rounded-lg p-3 mb-3">
      <h4 class="font-black text-[var(--accent)] mb-2">Phần I: Trắc nghiệm</h4>
      <div class="text-sm">${mcResult.score.toFixed(1)}/${mcResult.maxScore} điểm (${mcResult.results.filter(r => r.passed).length}/${mcResult.results.length} câu đúng)</div>
      <div class="mt-2 space-y-1">
        ${mcResult.results.map(r => {
          const icon = r.passed ? '✅' : '❌';
          const color = r.passed ? 'text-[var(--good)]' : 'text-[var(--bad)]';
          return `
          <div class="flex items-center gap-2 text-xs ${color}">
            <span>${icon}</span>
            <span>Câu ${r.question}: ${r.userAnswer !== null ? String.fromCharCode(65 + r.userAnswer) : 'Chưa chọn'} → ${r.correct !== null ? String.fromCharCode(65 + r.correct) : 'N/A'}</span>
          </div>
          `;
        }).join('')}
      </div>
    </div>`;
  }

  html += `
      <div class="text-sm font-bold mb-2">Chi tiết từng câu:</div>`;

  session.results.filter(r => r.type !== 'mc').forEach((r, qi) => {
    const lessonEx = EXERCISES[r.lessonKey] ? EXERCISES[r.lessonKey].find(e => e.id === r.exId) : null;
    const status = r.skipped ? 'BỎ TRỐNG' : (r.passed ? 'ACCEPTED' : 'WRONG ANSWER');
    const color = r.passed ? 'var(--good)' : (r.skipped ? 'var(--muted)' : 'var(--bad)');
    html += `
      <div class="glass rounded-lg p-3 mb-2" style="border-left:3px solid ${color}">
        <div class="flex items-center justify-between flex-wrap gap-2">
          <div class="text-sm">
            <span class="font-black">Câu ${qi+1}</span>
            <span class="ml-2 text-[var(--muted)]">${lessonEx ? lessonEx.title : ''}</span>
          </div>
          <div class="flex items-center gap-2">
            <span class="chip" style="color:${color};border-color:${color}">${status}</span>
            <span class="text-xs text-[var(--muted)]">${r.passedCount}/${r.totalTests} test • ${r.score} điểm${r.scratch && r.fileName ? ' • file: ' + escapeHtml(r.fileName) : ''}</span>
          </div>
        </div>
        ${r.compileError ? '<div class="mt-2 text-xs text-[var(--bad)]">'+svgIc('warn',11)+' Lỗi biên dịch: '+escapeHtml(String(r.compileError).slice(0,300))+'</div>' : ''}
      </div>`;
  });

  html += '</div>';

  // Lịch sử nộp — xem lại từng phiên (17.6)
  html += `
    <div class="glass rounded-lg p-4">
      <div class="text-sm font-bold mb-2">${svgIc('code',13)} Lịch sử nộp (${sessions.length} phiên)</div>
      <div>
      ${[...sessions].reverse().map((s, i) => {
        const realIdx = sessions.length - 1 - i;
        const active = realIdx === idx;
        const color = s.passedCount === s.total ? 'var(--good)' : 'var(--warn)';
        return `
          <div class="rounded-lg p-2 mb-1 cursor-pointer flex items-center justify-between gap-2"
               style="${active ? 'background:var(--panel2)' : ''}"
               onclick="viewExamSession('${examId}', ${realIdx})">
            <div class="text-xs text-[var(--muted)]">Phiên #${realIdx+1} — ${formatExamTime(s.at)} ${active ? '<span class="text-[var(--accent)]">(đang xem)</span>' : ''}</div>
            <div class="flex items-center gap-2 text-xs">
              <span style="color:${color}">${s.passedCount}/${s.total} câu</span>
              <span class="font-bold">${s.score}/${s.maxScore}</span>
            </div>
          </div>`;
      }).join('')}
      </div>
    </div>`;

  return html;
}

// Tab switching — giữ STATE.examActiveQuestion + code + terminal (Phase 6)
function switchExamTab(tab){
  STATE.examTab = tab;
  render();
}

// Lưu code (code đã auto-save qua oninput; nút này là xác nhận rõ ràng)
function saveExamAnswer(examId, exIndex){
  const el = document.getElementById('exam-code-' + exIndex);
  if(el) saveExamCode(examId, exIndex, el.value);
  const btn = document.getElementById('exam-save-btn-' + exIndex);
  if(btn){
    const old = btn.innerHTML;
    btn.innerHTML = svgIc('check',12) + ' Đã lưu';
    setTimeout(() => { btn.innerHTML = old; }, 1200);
  }
}

// Chạy thử 1 câu — input lấy từ test #1 của đề (17.1: không gán cứng)
async function submitExamAnswer(examId, exIndex){
  const codeEl = document.getElementById('exam-code-' + exIndex);
  const code = codeEl ? codeEl.value : '';
  saveExamCode(examId, exIndex, code);
  STATE.examActiveQuestion = exIndex;

  const exam = EXAMS[examId];
  const ex = exam.exercises[exIndex];
  const lessonEx = EXERCISES[ex.lessonKey] ? EXERCISES[ex.lessonKey].find(e => e.id === ex.exId) : null;
  const testInput = (lessonEx && lessonEx.tests[0]) ? lessonEx.tests[0].input : '';

  const termEl = document.getElementById('exam-terminal-' + exIndex);
  const busy = '<span class="text-[var(--accent)]">Đang biên dịch và chạy...</span>';
  if(termEl) termEl.innerHTML = busy;
  setExamTerminal(examId, exIndex, busy);

  try {
    const data = await compileAndRun(code, testInput);
    const html = formatOutput(data);
    if(termEl) termEl.innerHTML = html;
    setExamTerminal(examId, exIndex, html);
  } catch(err) {
    const html = '<div class="text-[var(--bad)]">Không chạy được: ' + escapeHtml(err && err.message ? err.message : String(err)) + '</div>';
    if(termEl) termEl.innerHTML = html;
    setExamTerminal(examId, exIndex, html);
  }
}

function clearExamTerminal(examId, exIndex){
  setExamTerminal(examId, exIndex, '');
  const el = document.getElementById('exam-terminal-' + exIndex);
  if(el) el.innerHTML = '';
}

// Xem lại phiên nộp cụ thể (17.6)
function viewExamSession(examId, sessionIdx){
  STATE.examLastSession = sessionIdx;
  render();
}

// Tải ZIP bài làm (Phase 10: code + .INP + .OUT, giữ tên file, không lộ test ẩn)
function downloadExamZip(examId){
  const zipData = createExamZipWithFiles(examId);
  if(!zipData || zipData.files.length === 0){
    alert('Chưa có gì để tải');
    return;
  }
  const blob = createZipBlob(zipData.files);
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = examId + '_bailam.zip';
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

// Phase 6: sau khi re-render, scroll về câu đang sửa (giữ "file đang mở")
function examPostRender(){
  if(STATE.currentView !== 'exam') return;
  const aq = STATE.examActiveQuestion;
  if(aq == null) return;
  const el = document.getElementById('exam-code-' + aq);
  if(el) el.scrollIntoView({ behavior: 'auto', block: 'center' });
}

// Expose
window.renderExam = renderExam;
window.switchExamTab = switchExamTab;
window.saveExamAnswer = saveExamAnswer;
window.submitExamAnswer = submitExamAnswer;
window.clearExamTerminal = clearExamTerminal;
window.viewExamSession = viewExamSession;
window.downloadExamZip = downloadExamZip;
window.examPostRender = examPostRender;
