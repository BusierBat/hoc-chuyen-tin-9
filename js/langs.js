// ============================================================
// LANGS — đa ngôn ngữ: C++ (godbolt g141) / Python & Java (Piston)
// Scratch: chế độ Lab tự đối chiếu (không chấm tự động)
// Bộ test stdin/stdout dùng chung cho mọi ngôn ngữ.
// ============================================================

// Đảm bảo trường ngôn ngữ tồn tại trong tiến độ
Progress.update('default', u => {
  if(!u.defaultLang) u.defaultLang = 'cpp';
});

// Migration: key code cũ (`bai_ex`) gán về `_cpp` để không mất code đã lưu
// (key input mới có hậu tố `_input` — không migrate, tránh tạo key rác `..._input_cpp`)
(function migrateLangKeys(){
  const p = Progress.get('default');
  if(!p.codeStorage) return;
  let changed = false;
  Object.keys(p.codeStorage).forEach(k => {
    if(/_input$/.test(k)) return;
    if(!/_(cpp|python|java|scratch)$/.test(k) && p.codeStorage[k] && !p.codeStorage[k + '_cpp']){
      p.codeStorage[k + '_cpp'] = p.codeStorage[k];
      changed = true;
    }
  });
  if(changed) Progress.save();
})();

const LANGS = {
  cpp:    { key:'cpp',    name:'C++',    short:'C++',    ext:'cpp',  engine:'external', backends:[makeJudge0(105), makeGodbolt()], desc:'g++ -O2 -std=c++17 (GCC 14.1.0) — chuẩn thi chuyên tin' },
  python: { key:'python', name:'Python', short:'Python', ext:'py',   engine:'external', backends:[makeJudge0(100), makeWandbox('cpython-3.10.22', null)], desc:'Python 3.12 — cùng bộ test với C++' },
  java:   { key:'java',   name:'Java',   short:'Java',   ext:'java', engine:'external', backends:[makeJudge0(62), makeWandbox('openjdk-jdk-21+35', stripJavaPublic)], fileName:'Main.java', desc:'OpenJDK 13 chính / JDK 21 dự phòng — lớp tên Main' },
  scratch:{ key:'scratch',name:'Scratch',short:'Scratch',ext:'sb3',  engine:'none',    desc:'Làm trực tiếp trên Scratch — Lab tự đối chiếu' }
};

function getLang(){
  const p = getProgress();
  return (p && p.defaultLang) ? p.defaultLang : 'cpp';
}
function langInfo(){ return LANGS[getLang()] || LANGS.cpp; }
function chooseLang(key){
  Progress.update('default', u => {
    u.defaultLang = key;
    u.onboarded = true;
  });
  render();
}
function cycleLang(){
  const order = ['cpp','python','java','scratch'];
  chooseLang(order[(order.indexOf(getLang()) + 1) % order.length]);
}

// ---- starter code theo ngôn ngữ (có tiêu đề bài + gợi ý nhập/xuất theo bộ test) ----
function starterFor(langKey, ex){
  const title = ex && ex.title ? ' — ' + ex.title : '';
  if(langKey === 'cpp') return ex && ex.starterCode ? ex.starterCode : '';
  if(langKey === 'python'){
    return '# Python' + title + '\n# Nhap du lieu: data = input().split() hoac sys.stdin.read().split()\n# (Python int khong bao gio tran so)\nimport sys\n\ndata = sys.stdin.read().split()\n\n# TODO: viet loi giai cua ban, in ket qua bang print()\n\nprint()\n';
  }
  if(langKey === 'java'){
    return '// Java' + title + ' (file phai ten Main.java)\n// Nhap du lieu: sc.nextInt() / sc.next() / sc.nextDouble()\n// Chu y: "Tong: " + (a + b) phai boc cong ngoac, neu khong se noi chuoi\nimport java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n\n        // TODO: viet loi giai cua ban, in bang System.out.println()\n\n        System.out.println();\n    }\n}\n';
  }
  return '';
}

// ---- hint / desc theo ngôn ngữ (data lưu string cho cpp hoặc object {cpp,python,java}) ----
function hintFor(h){
  if(!h) return '';
  if(typeof h === 'string') return h;
  return h[getLang()] || h.cpp || '';
}
function descFor(d){
  if(!d) return '';
  if(typeof d === 'string') return d;
  return d[getLang()] || d.cpp || '';
}

// ---- runner ngoài: Judge0 CE (chính) + Wandbox (dự phòng), chuẩn hóa về dạng kết quả godbolt ----
function makeJudge0(langId){
  return async function(source, stdin){
    let res;
    try {
      res = await fetch('https://ce.judge0.com/submissions?base64_encoded=false&wait=true', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ language_id: langId, source_code: source, stdin: stdin || '' })
      });
    } catch(err){
      throw new Error('Không kết nối được Judge0');
    }
    if(res.status === 429) throw new Error('Judge0 quá tải / hết hạn mức — thử dịch vụ dự phòng');
    const d = await res.json();
    if(!d || !d.status) throw new Error('Judge0 phản hồi không hợp lệ');
    const st = d.status.id;
    const compileErr = (st === 6);
    const errText = stripAnsi(String(compileErr ? (d.compile_output || '') : (d.stderr || '')));
    return {
      code: st === 3 ? 0 : 1,
      executed: !compileErr,
      stdout: [{ text: String(d.stdout || '') }],
      stderr: [{ text: errText }],
      buildResult: compileErr ? { stderr: [{ text: errText || 'Lỗi biên dịch' }] } : null
    };
  };
}
function stripJavaPublic(src){ return src.replace(/public(\s+)class(\s+)Main\b/, 'class Main'); }
// Godbolt cho C++ (fallback) — chuẩn hóa chunk stdout: API mới (2026) trả mỗi chunk 1 dòng KHÔNG \n
function makeGodbolt(){
  return async function(source, stdin){
    let res;
    try {
      res = await fetch('https://godbolt.org/api/compiler/g141/compile', {
        method: 'POST',
        headers: { 'Accept': 'application/json', 'Content-Type': 'application/json' },
        body: JSON.stringify({
          source: source,
          options: {
            userArguments: '-O2 -std=c++17',
            executeParameters: { args: '', stdin: stdin || '' },
            compilerOptions: { executorRequest: true },
            filters: { execute: true }
          }
        })
      });
    } catch(err){ throw new Error('Không kết nối được Godbolt'); }
    if(!res.ok) throw new Error('Godbolt HTTP ' + res.status);
    const d = await res.json();
    const br = d.buildResult;
    if(br && br.code !== 0){
      const t = stripAnsi((br.stderr || []).map(s => s.text).join('\n')).replace(/<source>/g, 'main.cpp');
      return { code: 1, executed: false, stdout: [{ text: '' }], stderr: [{ text: t }], buildResult: { stderr: [{ text: t }] } };
    }
    const texts = (d.stdout || []).map(s => String(s.text || ''));
    // Godbolt cũ: chunk giữ \n — join trực tiếp. Godbolt mới: mỗi chunk là 1 dòng, phải nối bằng \n.
    const out = texts.some(t => t.includes('\n')) ? texts.join('') : texts.join('\n');
    return {
      code: 0,
      executed: true,
      stdout: [{ text: out }],
      stderr: [{ text: stripAnsi((d.stderr || []).map(s => s.text).join('\n')) }],
      buildResult: null
    };
  };
}
function makeWandbox(compiler, transform){
  return async function(source, stdin){
    let res;
    try {
      res = await fetch('https://wandbox.org/api/compile.json', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ compiler: compiler, code: transform ? transform(source) : source, stdin: stdin || '', save: false, options: '' })
      });
    } catch(err){
      throw new Error('Không kết nối được Wandbox');
    }
    const d = await res.json();
    if(!d || !('program_output' in d)) throw new Error('Wandbox phản hồi không hợp lệ');
    if(d.compiler_error && d.compiler_error.trim()){
      const t = stripAnsi(String(d.compiler_error)).replace(/prog\.java/g, 'Main.java');
      return { code: 1, executed: false, stdout: [{ text: '' }], stderr: [{ text: t }], buildResult: { stderr: [{ text: t }] } };
    }
    return {
      code: d.status === '0' ? 0 : 1,
      executed: true,
      stdout: [{ text: String(d.program_output || '') }],
      stderr: [{ text: stripAnsi(String(d.program_error || '')) }],
      buildResult: null
    };
  };
}
async function runExternal(langKey, source, stdin){
  const L = LANGS[langKey];
  const errs = [];
  for(const backend of (L.backends || [])){
    try {
      return await backend(source, stdin);
    } catch(err){
      errs.push(err.message || String(err));
    }
  }
  throw new Error(errs.length ? errs.join(' — ') : 'Không chạy được bài nộp');
}

// ---- modal chọn ngôn ngữ lần đầu vào trang ----
function renderLangModal(){
  const cards = [
    ['cpp', 'Khuyên dùng cho thi chuyên tin'],
    ['python', 'Dễ đọc — nhập môn nhẹ nhàng'],
    ['java', 'Lớp tên Main — JDK 13/21'],
    ['scratch', 'Kéo thả khối — Lab tự đối chiếu']
  ];
  return `<div class="lang-modal-backdrop">
    <div class="lang-modal glass">
      <div class="text-xl font-black mb-1">Chọn ngôn ngữ lập trình mặc định</div>
      <p class="text-sm text-[var(--muted)] mb-4">Mỗi bài tập giữ nguyên bộ test cho mọi ngôn ngữ. Bạn có thể đổi ngôn ngữ bất cứ lúc nào bằng nút bên cạnh điểm streak.</p>
      <div class="grid sm:grid-cols-2 gap-3">
        ${cards.map(([k, d]) => `
          <button class="lang-card" onclick="chooseLang('${k}')">
            <div class="font-bold text-base" style="display:flex;align-items:center;gap:.5rem">${svgIc('code',16)} ${LANGS[k].name}</div>
            <div class="text-xs text-[var(--muted)]">${d}</div>
          </button>`).join('')}
      </div>
      <div class="mt-4 text-xs text-[var(--muted)]">Ghi chú: Scratch không có nhập/xuất chuẩn nên không chấm tự động được — dùng chế độ Lab với đáp án đối chiếu.</div>
    </div>
  </div>`;
}

// ---- Scratch Lab: yêu cầu + đáp án đối chiếu (không chấm tự động) ----
function scratchLabHtml(lessonKey, ex){
  const res = SB3_RESULTS[lessonKey + '_' + ex.id];
  let h = `<div class="scratch-lab">
    <div class="glass rounded-xl p-4 mb-2">
      <div class="font-bold mb-1" style="display:flex;align-items:center;gap:.4rem">${svgIc('target',14)} Scratch Lab — nộp file .sb3 để chấm tự động</div>
      <p class="text-sm text-[var(--muted)] mb-2">Bước 1: mở Scratch Editor và làm bài theo yêu cầu. Bước 2: <b>File → Save to your computer</b> để tải file <code>.sb3</code> về. Bước 3: kéo thả file vào khung bên dưới — hệ thống đọc project.json và chấm theo từng yêu cầu của bài.</p>
      <a class="btn btn-primary" href="https://scratch.mit.edu/projects/editor/" target="_blank" rel="noopener">${svgIc('pencil',13)} Mở Scratch Editor</a>
    </div>
    <div class="sb3-drop" id="sb3-drop-${ex.id}" role="button" aria-label="Kéo thả hoặc chọn file .sb3">
      <div class="sb3-drop-inner">${svgIc('file',16)} Kéo thả file <b>.sb3</b> vào đây, hoặc bấm để chọn file
        <div class="sb3-drop-hint">Kết quả chấm hiện ngay bên dưới</div>
      </div>
      <input type="file" id="sb3-file-${ex.id}" accept=".sb3,application/zip" style="display:none">
    </div>
    <div id="sb3-result-${ex.id}">`;
  if(res){
    h += `<div class="glass rounded-xl p-3 mt-2">
      <div class="font-bold text-sm mb-2 ${res.passed?'text-[var(--good)]':'text-[var(--bad)]'}" style="display:flex;align-items:center;gap:.4rem">
        ${res.passed ? svgIc('check',14)+' ĐẠT ' + res.passedCount + '/' + res.total + ' yêu cầu — +' + res.points + ' XP!' : svgIc('warn',14)+' ' + res.passedCount + '/' + res.total + ' yêu cầu đạt — sửa rồi nộp lại nhé'}
      </div>
      <div class="space-y-1">`;
    res.items.forEach(it => {
      h += `<div class="flex items-center gap-2 text-xs ${it.ok?'text-[var(--good)]':'text-[var(--bad)]'}">
        ${it.ok ? svgIc('check',11) : svgIc('cross',11)} <span>${escapeHtml(it.desc)}</span>
        <span class="text-[var(--muted)]">(${it.count}/${it.need})</span>
      </div>`;
    });
    h += `</div></div>`;
  }
  h += `</div>`;
  (ex.tests || []).forEach((t, i) => {
    h += `<div class="test-row pass mt-1">
      <div class="test-icon pass">${svgIc('check',11)}</div>
      <div>
        <div class="text-xs text-[var(--muted)]">Yêu cầu #${i+1}: Input = <code>${escapeHtml(t.input) || '(trống)'}</code></div>
        <div class="test-detail">Đáp án: <code class="text-[var(--good)]">${escapeHtml(t.expected)}</code></div>
      </div>
    </div>`;
  });
  h += `<div class="text-xs text-[var(--muted)] mt-2">Nộp file đạt hết yêu cầu sẽ tự cộng ${ex.points} XP. Chưa có file thì vẫn có thể bấm nút "Hoàn thành" ở trên để tự đánh dấu.</div></div>`;
  return h;
}
