// ============================================================
// IDE — trình soạn thảo nâng cấp như IDE thật:
//   · gutter đánh số dòng + highlight dòng hiện tại
//   · Enter: auto-indent theo dòng trước; dòng kết thúc bằng { thì thụt thêm 1 tab
//   · gõ { ở cuối dòng: tự xuống dòng, thụt 1 tab và đóng } ở dòng riêng
//   · gõ } ở dòng thụt đầu dòng: tự hạ thụt về đúng mức khối
//   · auto đóng ( [ " ' và nhảy qua ký tự đóng, Backspace xóa theo cặp
//   · Tab thụt dòng / Shift+Tab hạ thụt (cả với vùng chọn nhiều dòng)
//   · giữ undo/redo native (chèn qua execCommand, có fallback)
// Tách từ index.html và nâng cấp.
// ============================================================
const IDE_INDENT = '    ';   // 1 tab = 4 space (chuẩn Dev-C++)

function ideLineStart(v, pos){ const i = v.lastIndexOf('\n', pos-1); return i < 0 ? 0 : i + 1; }
function ideLineEnd(v, pos){ const i = v.indexOf('\n', pos); return i < 0 ? v.length : i; }
function ideIndentOf(str){ const m = str.match(/^[ \t]*/); return m ? m[0] : ''; }
function ideDedent(indent){
  if(indent.endsWith('\t')) return indent.slice(0, -1);
  let n = 0;
  while(n < 4 && indent.endsWith(' ')){ indent = indent.slice(0, -1); n++; }
  return indent;
}
// chèn text giữ undo native (execCommand); không hỗ trợ thì fallback setRangeText
function ideInsert(ta, text){
  ta.focus();
  let ok = false;
  try { ok = document.execCommand('insertText', false, text); } catch(err){ ok = false; }
  if(!ok){
    const s = ta.selectionStart, e = ta.selectionEnd;
    ta.setRangeText(text, s, e, 'end');
    ta.dispatchEvent(new Event('input', {bubbles:true}));
  }
}
function ideSetupGutter(ta){
  let wrap = ta.closest('.ide-wrap');
  if(!wrap){
    wrap = document.createElement('div');
    wrap.className = 'ide-wrap';
    ta.parentNode.insertBefore(wrap, ta);
    const gut = document.createElement('div');
    gut.className = 'ide-gutter';
    wrap.appendChild(gut);
    wrap.appendChild(ta);
  }
  return wrap.querySelector('.ide-gutter');
}
function setupIDE(ta){
  if(ta.dataset.ideReady) return;
  ta.dataset.ideReady = '1';
  const gut = ideSetupGutter(ta);
  const paint = () => {
    const n = ta.value.split('\n').length;
    if(gut.childElementCount !== n){
      let h = '';
      for(let i=1; i<=n; i++) h += '<div class="ln">' + i + '</div>';
      gut.innerHTML = h;
    }
  };
  const markCur = () => {
    const line = ta.value.slice(0, ta.selectionStart).split('\n').length;
    for(let i=0; i<gut.childElementCount; i++){
      gut.children[i].classList.toggle('cur', i === line-1);
    }
    gut.scrollTop = ta.scrollTop;
  };
  const refresh = () => { paint(); markCur(); };
  paint(); markCur();
  ta.addEventListener('input', refresh);
  ta.addEventListener('scroll', () => { gut.scrollTop = ta.scrollTop; });
  ['keyup','click','focus','select'].forEach(ev => ta.addEventListener(ev, markCur));
  ta.addEventListener('keydown', (e) => ideKeydown(e, ta));
}

function ideKeydown(e, ta){
  const v = ta.value;
  const s = ta.selectionStart, en = ta.selectionEnd;
  const hasSel = en > s;
  const ls = ideLineStart(v, s);
  const le = ideLineEnd(v, s);
  const indent = ideIndentOf(v.slice(ls, s));

  // ---- Tab / Shift+Tab ----
  if(e.key === 'Tab'){
    e.preventDefault();
    const multi = hasSel && v.slice(s, en).includes('\n');
    if(multi){
      const from = ideLineStart(v, s), to = ideLineEnd(v, en);
      const block = v.slice(from, to).split('\n');
      const nb = block.map(l => e.shiftKey ? l.replace(/^ {1,4}/, '').replace(/^\t/, '') : IDE_INDENT + l).join('\n');
      ta.setSelectionRange(from, to);
      ideInsert(ta, nb);
      ta.setSelectionRange(from, from + nb.length);
    } else if(e.shiftKey){
      const from = ideLineStart(v, s);
      const curIndent = ideIndentOf(v.slice(from, le));
      if(curIndent){
        const ni = ideDedent(curIndent);
        ta.setSelectionRange(from, from + curIndent.length);
        ideInsert(ta, ni);
        ta.setSelectionRange(from + ni.length, from + ni.length);
      }
    } else {
      ideInsert(ta, IDE_INDENT);
    }
    return;
  }

  // ---- Enter: auto-indent ----
  if(e.key === 'Enter' && !e.ctrlKey && !e.metaKey && !e.altKey){
    e.preventDefault();
    const before = v.slice(ls, s);
    const after = v.slice(s, le);
    const trimmed = before.trimEnd();
    const opens = /\{\s*$/.test(trimmed);
    const ni = opens ? indent + IDE_INDENT : indent;
    // con trỏ đứng giữa { } → dòng giữa thụt 1 tab + } về dòng riêng cùng mức
    if(opens && after.trimStart().startsWith('}')){
      ideInsert(ta, '\n' + ni + '\n' + indent);
      const p = s + 1 + ni.length;
      ta.setSelectionRange(p, p);
      return;
    }
    ideInsert(ta, '\n' + ni);
    return;
  }

  if(hasSel) return;   // các xử lý dưới chỉ áp dụng khi không có vùng chọn

  // ---- gõ { ở cuối dòng: xuống dòng + thụt 1 tab + đóng } ----
  if(e.key === '{'){
    if(v.slice(s, le).trim() !== '') return;   // gõ giữa dòng → xử lý như auto-pair
    e.preventDefault();
    const hasClose = /^\s*\}/.test(v.slice(le));   // đã có } chờ phía sau thì không thêm nữa
    ideInsert(ta, '{\n' + indent + IDE_INDENT + (hasClose ? '' : '\n' + indent + '}'));
    if(!hasClose){
      const p = s + 2 + indent.length + IDE_INDENT.length;
      ta.setSelectionRange(p, p);
    }
    return;
  }

  // ---- gõ } ở đầu dòng thụt: hạ thụt về đúng mức khối ----
  if(e.key === '}'){
    if(indent.length === 0 || v.slice(ls, s).length !== indent.length) return;
    e.preventDefault();
    const ni = ideDedent(indent);
    ta.setSelectionRange(ls, s);
    ideInsert(ta, ni + '}');
    return;
  }

  // ---- auto đóng ( [ " ' và nhảy qua ký tự đóng ----
  const PAIRS = { '(':')', '[':']', '"':'"', "'":"'" };
  if(PAIRS[e.key]){
    if((v[s] || '') === e.key){          // phía sau đã có ký tự đóng → nhảy qua
      e.preventDefault();
      ta.setSelectionRange(s+1, s+1);
      return;
    }
    e.preventDefault();
    ideInsert(ta, e.key + PAIRS[e.key]);
    ta.setSelectionRange(s+1, s+1);
    return;
  }

  // ---- Backspace: xóa cặp ngoặc / xóa cả bậc thụt ----
  if(e.key === 'Backspace'){
    const two = v.slice(s-1, s+1);
    if(two === '()' || two === '[]' || two === '""' || two === "''"){
      e.preventDefault();
      ta.setSelectionRange(s-1, s+1);
      ideInsert(ta, '');
      return;
    }
    const before = v.slice(ls, s);
    if(before.length >= 4 && /^ +$/.test(before)){
      e.preventDefault();
      ta.setSelectionRange(s-4, s);
      ideInsert(ta, '');
      return;
    }
  }
}

// ---- tab Code / Input / Output trong IDE bài tập ----
function switchExTab(exId, tabName){
  ['code','input','output'].forEach(t => {
    const el = document.getElementById(`ex-tab-${t}-${exId}`);
    if(el) el.style.display = t === tabName ? 'block' : 'none';
  });
  document.querySelectorAll(`[data-ex-id="${exId}"]`).forEach(tab => {
    tab.classList.toggle('active', tab.dataset.exTab === tabName);
  });
}

function downloadExerciseCode(lessonKey, exId){
  const progress = getProgress();
  const code = progress.codeStorage[`${lessonKey}_${exId}_${getLang()}`] || '';
  downloadText(code, `${lessonKey}_${exId}.${langInfo().ext}`);
}

function resetExerciseCode(lessonKey, exId){
  if(!confirm('Reset code về mặc định?')) return;
  Progress.update('default', u => {
    delete u.codeStorage[`${lessonKey}_${exId}_${getLang()}`];
  });
  render();
}
