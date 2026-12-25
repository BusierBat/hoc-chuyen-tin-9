// ============================================================
// ENTRY ASSESSMENT UI — interface for the entry assessment view
// ============================================================

function escapeHtml(s) { if(s === null || s === undefined) return ''; return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;'); }

function svgIc(name, size) {
  return "<svg width='" + (size || 16) + "' height='" + (size || 16) + "'><rect width='100%' height='100%' fill='gray'/><text x='50%' y='50%' dominant-baseline='middle' text-anchor='middle' fill='white' font-size='10'>" + name + "</text></svg>";
}

function renderEntryAssessment() {
  var chapId = STATE.entryAssessmentChap;
  if (!chapId) return renderHome();
  var assessment = getEntryAssessment(chapId);
  if (!assessment || !assessment.question) {
    return "<div class='p-8 text-center text-[var(--muted)]'>Không có bài đánh giá cho chương này.</div>";
  }

  var q = assessment.question;
  var lang = getLang();
  var starter = q.starterCode && q.starterCode[lang] ? q.starterCode[lang] : "";
  var progress = getProgress();
  var savedCode = (progress.entryAssessmentCode && progress.entryAssessmentCode[chapId]) || starter;

  var html = "" +
    "<div class='fade-in max-w-[1500px] mx-auto px-4 lg:px-8 py-6'>" +
    "  <div class='glass rounded-xl p-6 mb-4'>" +
    "    <div class='flex items-center gap-3 mb-2 flex-wrap'>" +
    "      <span class='text-[var(--warn)]'>" + svgIc('target',24) + "</span>" +
    "      <h1 class='text-2xl font-black'>" + escapeHtml(assessment.title) + "</h1>" +
    "      <span class='chip'>Chương " + chapId + ": " + escapeHtml(CHAPTERS.find(function(c) { return c.id === chapId; }).title) + "</span>" +
    "    </div>" +
    "    <p class='text-sm text-[var(--muted)] mb-4'>" + escapeHtml(assessment.desc) + "</p>" +
    "    <p class='text-base font-bold mb-4'>" + escapeHtml(q.text) + "</p>" +
    (q.hint && q.hint[lang] ? "<div class='bg-[rgba(249,250,211,.15)] border border-[rgba(249,250,211,.3)] rounded-lg p-3 mb-4 text-sm'>" + svgIc('bulb',14) + " <strong>Gợi ý:</strong> " + escapeHtml(q.hint[lang]) + "</div>" : "") +
    "    <div class='ide-wrap mb-4'>" +
    "      <div class='ide-gutter' id='ea-gut'></div>" +
    "      <textarea class='code' id='ea-code' spellcheck='false' wrap='off' autocomplete='off' autocapitalize='off' autocorrect='off' aria-label='Code'>" + escapeHtml(savedCode) + "</textarea>" +
    "    </div>" +
    "    <div class='mt-2 mb-2 text-xs text-[var(--muted)]'>Run để thử, Submit để chấm bài đánh giá.</div>" +
    "    <div class='flex gap-2 mb-4'>" +
    "      <button class='btn btn-ghost' onclick='runEntryAssessment(" + chapId + ")'>" + svgIc('play',13) + " Run</button>" +
    "      <button class='btn btn-primary' onclick='submitEntryAssessment(" + chapId + ")'>" + svgIc('send',13) + " Submit & Chấm</button>" +
    "      <button class='btn btn-ghost' onclick='navigate(\'home\')'>" + svgIc('x',13) + " Hủy</button>" +
    "    </div>" +
    "    <div class='ex-ide-output mt-2' id='ea-output'>" +
    "      <span class='text-[var(--muted)]'>Kết quả sẽ hiển thị ở đây.</span>" +
    "    </div>" +
    "  </div>" +
    "  <div class='mt-6 text-sm text-[var(--muted)]'>" +
    "    Không giới hạn thời gian · Bài đánh giá sử dụng ngôn ngữ <strong>" + (lang === 'cpp' ? 'C++' : lang === 'python' ? 'Python' : lang === 'java' ? 'Java' : 'Scratch') + "</strong> mặc định của bạn." +
    "  </div>" +
    "</div>";
  return html;
}

function runEntryAssessment(chapId) {
  var assessment = getEntryAssessment(chapId);
  var q = assessment.question;
  var code = document.getElementById('ea-code').value;

  Progress.update('default', function(u) {
    if (!u.entryAssessmentCode) u.entryAssessmentCode = {};
    u.entryAssessmentCode[chapId] = code;
  });

  var outEl = document.getElementById('ea-output');
  outEl.innerHTML = '<span class="text-[var(--accent)]">Đang chạy...</span>';

  compileAndRun(q.type === 'code' ? code : '', '').then(function(data) {
    var lastOut = (data && data.stdout ? data.stdout.map(function(s) { return s.text; }).join('') : '');
    outEl.innerHTML = '<div class="mt-2 p-2 rounded bg-[rgba(99,102,241,.1)] text-xs">' +
      (data && data.code !== 0 && !data.executed ? '<div class="text-[var(--bad)]"><b>Lỗi biên dịch:</b>\n' + escapeHtml(stripAnsi(((data.buildResult && data.buildResult.stderr) || data.stderr || []).map(function(s) { return s.text; }).join('\n')).replace(/<source>/g, 'main.cpp')) + '</div>' : '<b>Kết quả Run:</b>\n' + escapeHtml(lastOut)) +
      '</div>';
  }).catch(function(err) {
    outEl.innerHTML = '<div class="text-[var(--bad)]">Lỗi: ' + escapeHtml(err && err.message ? err.message : String(err)) + '</div>';
  });
}

function submitEntryAssessment(chapId) {
  var assessment = getEntryAssessment(chapId);
  var q = assessment.question;
  var code = document.getElementById('ea-code').value;
  var lang = getLang();
  var outEl = document.getElementById('ea-output');

  outEl.innerHTML = '<span class="text-[var(--accent)]">Đang chấm bài...</span>';

  var passedCount = 0;
  var results = [];
  var compileError = null;

  (async function() {
    for (var i = 0; i < q.tests.length; i++) {
      var test = q.tests[i];
      try {
        var data = await compileAndRun(code, test.input);

        if (data && data.code !== 0 && !data.executed) {
          compileError = stripAnsi(((data.buildResult && data.buildResult.stderr) || data.stderr || []).map(function(s) { return s.text; }).join('\n')).replace(/<source>/g, 'main.cpp');
          results.push({
            testIdx: i,
            input: test.input,
            expected: test.expected,
            actual: '[COMPILE ERROR]',
            passed: false,
            hint: q.hint ? q.hint[lang] : ''
          });
          continue;
        }

        var actual = data ? (data.stdout || []).map(function(s) { return s.text; }).join('').replace(/\n+$/,'') : '';
        var expected = test.expected === '__ANY__' ? actual : test.expected;
        var passed = test.expected === '__ANY__' ? actual.trim().length > 0 : (actual.trim() === expected.trim());

        if (passed) passedCount++;
        results.push({
          testIdx: i,
          input: test.input,
          expected: test.expected === '__ANY__' ? '(bất kỳ)' : test.expected,
          actual: actual,
          passed: passed,
          hint: q.hint ? q.hint[lang] : ''
        });
      } catch (err) {
        results.push({
          testIdx: i,
          input: test.input,
          expected: test.expected,
          actual: '[ERROR: ' + err.message + ']',
          passed: false,
          hint: q.hint ? q.hint[lang] : ''
        });
      }
    }

    var score = q.tests.length === 0 ? 0 : (passedCount / q.tests.length) * q.points;
    var passedAll = passedCount === q.tests.length;

    Progress.update('default', function(u) {
      if (!u.entryAssessments) u.entryAssessments = {};
      u.entryAssessments['chap' + chapId] = {
        chapId: chapId,
        passed: passedAll,
        score: score,
        at: Date.now(),
        lang: lang
      };
    });

    var html = '<div class="mb-2 font-bold ' + (passedAll ? 'text-[var(--good)]' : 'text-[var(--bad)]') + '">';
    html += passedAll ? svgIc('check',14) + ' ĐÁNH GIÁ ĐẬU!' : svgIc('warn',14) + ' ' + passedCount + '/' + q.tests.length + ' test đúng';
    html += '</div>';

    results.forEach(function(tr) {
      html += '<div class="test-row ' + (tr.passed ? 'pass' : 'fail') + '">';
      html += '<div class="test-icon ' + (tr.passed ? 'pass' : 'fail') + '">' + (tr.passed ? svgIc('check',11) : svgIc('cross',11)) + '</div>';
      html += '<div>';
      html += '<div class="text-xs text-[var(--muted)]">Test #' + (tr.testIdx+1) + ': Input = <code>' + escapeHtml(tr.input || '(trống)') + '</code></div>';
      html += '<div class="test-detail">';
      html += '<div>Mong đợi: <code class="text-[var(--good)]">' + escapeHtml(tr.expected) + '</code></div>';
      html += '<div>Thực tế: <code class="text-' + (tr.passed ? '[var(--good)]' : '[var(--bad)]') + '">' + escapeHtml(tr.actual || '(trống)') + '</code></div>';
      html += '</div></div></div>';
    });

    if (compileError) {
      html += '<div class="mt-2 text-xs"><div class="font-bold text-[var(--bad)]" style="display:flex;align-items:center;gap:.4rem">' + svgIc('warn',13) + ' Lỗi biên dịch:</div><div class="test-detail mt-1" style="color:var(--bad);border:1px solid rgba(248,113,113,.3);background:rgba(248,113,113,.06);padding:.5rem;border-radius:.4rem">' + escapeHtml(compileError.slice(0,1800)) + '</div></div>';
    }

    outEl.innerHTML = html;

    if (passedAll) {
      html += '<div class="mt-3 p-2 rounded bg-[rgba(52,211,153,.1)] border border-[rgba(52,211,153,.3)]">' +
        '<div class="font-bold text-[var(--good)] mb-2">' + svgIc('trophy',14) + ' Bạn đã vượt qua đánh giá chương ' + chapId + '</div>' +
        '<button class="btn btn-primary" onclick="confirmValidateChapter(' + chapId + ')">' + svgIc('check',13) + ' Xác nhận & mở khóa chương trước</button>' +
        '<button class="btn btn-ghost" onclick="navigate(\'home\')">' + svgIc('x',13) + ' Đóng</button>' +
        '</div>';
      outEl.innerHTML = html;
    } else {
      html += '<div class="mt-3 p-2 rounded bg-[rgba(248,113,113,.1)] text-[var(--bad)] text-xs">' +
        svgIc('warn',13) + ' Bạn chưa đạt yêu cầu. Hãy xem lại gợi ý và nộp lại.' +
        '</div>';
      outEl.innerHTML = html;
    }
  })();
}

function confirmValidateChapter(chapId) {
  var result = { passed: true, score: getProgress().entryAssessments['chap' + chapId].score, lang: getLang() };
  var res = validateStartingChapter(chapId);
  Progress.update('default', function(u) {
    u.startChapter = chapId;
  });
  STATE.entryAssessmentChap = null;
  STATE.currentView = 'home';
  render();
  setTimeout(function() { alert('Đã xác nhận kiến thức chương 1–' + (chapId-1) + '. Mở khóa chương ' + chapId + '. Nhận thêm ' + res.addedXP + ' XP.'); }, 50);
}
