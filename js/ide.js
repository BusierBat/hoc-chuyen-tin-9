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
  const le = ideLineEnd(v, en);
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

// ---- tab Code / Terminal / Lịch sử trong IDE bài tập ----
function switchExTab(exId, tabName){
  ['code','terminal','history'].forEach(t => {
    const el = document.getElementById(`ex-tab-${t}-${exId}`);
    if(el) el.style.display = t === tabName ? 'block' : 'none';
  });
  document.querySelectorAll(`[data-ex-id="${exId}"]`).forEach(tab => {
    tab.classList.toggle('active', tab.dataset.exTab === tabName);
  });
  // Nếu chuyển sang tab lịch sử, render lại
  if(tabName === 'history'){
    renderExerciseHistory(exId);
  }
}

// ---- Render lịch sử nộp bài ----
function renderExerciseHistory(exId){
  const progress = getProgress();
  // Lấy lessonKey từ context (đang render lesson nào)
  const container = document.getElementById(`ex-history-${exId}`);
  if(!container) return;
  
  // Tìm bài tập hiện tại
  const lessonKey = STATE.currentLesson;
  if(!lessonKey) {
    container.innerHTML = '<span class="text-[var(--muted)] text-xs">Không tìm thấy lịch sử.</span>';
    return;
  }
  
  const history = progress.submissionHistory ? progress.submissionHistory[lessonKey] : [];
  const filtered = history.filter(h => h.exId === exId);
  
  if(filtered.length === 0){
    container.innerHTML = '<span class="text-[var(--muted)] text-xs">Chưa có lần nộp nào.</span>';
    return;
  }
  
  // Hiển thị (mới nhất ở trên)
  let html = '<div class="space-y-2">';
  filtered.slice().reverse().forEach((h, idx) => {
    const time = h.at ? new Date(h.at).toLocaleString('vi-VN') : 'Không rõ';
    const status = h.passed ? '<span class="text-[var(--good)]">✓ ĐẠT</span>' : '<span class="text-[var(--bad)]">✗ CHƯA ĐẠT</span>';
    html += `
      <div class="p-2 rounded bg-[rgba(0,0,0,.03)] border border-[var(--border)]">
        <div class="flex items-center justify-between text-xs">
          <span class="text-[var(--muted)]">Lần ${filtered.length - idx} — ${time}</span>
          ${status}
        </div>
        <div class="text-xs mt-1">
          Điểm: <b>${(h.score||0).toFixed(1)}/10</b> · Test: ${h.passedCount||0}/${h.totalTests||0}
        </div>
      </div>
    `;
  });
  html += '</div>';
  container.innerHTML = html;
}

// ---- Tải ZIP bài làm (code + input + output + kết quả) ----
function downloadExerciseCode(lessonKey, exId){
  const progress = getProgress();
  const lang = getLang();
  const code = progress.codeStorage[`${lessonKey}_${exId}_${lang}`] || '';
  const input = progress.codeStorage[`${lessonKey}_${exId}_${lang}_input`] || '';
  const output = progress.codeStorage[`${lessonKey}_${exId}_${lang}_output`] || '';
  const result = progress.exerciseResults[lessonKey] ? progress.exerciseResults[lessonKey][exId] : null;
  
  // Tạo ZIP chứa: code, input, output, kết quả (nếu có)
  const files = [
    { name: `${lessonKey}_${exId}.${langInfo().ext}`, content: code },
    { name: `${lessonKey}_${exId}.INP`, content: input },
    { name: `${lessonKey}_${exId}.OUT`, content: output }
  ];
  if(result){
    files.push({
      name: 'ketqua.txt',
      content: `Kết quả chấm: ${result.passed ? 'ĐẠT' : 'CHƯA ĐẠT'}\nĐiểm: ${(result.score||0).toFixed(1)}/10\nTest: ${result.passedCount||0}/${result.totalTests||0}\nThời gian: ${new Date(result.at).toLocaleString('vi-VN')}`
    });
  }
  
  // Tạo ZIP (store method, không compress)
  const blob = createZipBlob(files);
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `${lessonKey}_${exId}_${lang}.zip`;
  a.click();
  URL.revokeObjectURL(url);
}

// ---- Reset code + input + output ----
function resetExerciseCode(lessonKey, exId){
  if(!confirm('Reset code, input và output về mặc định?')) return;
  Progress.update('default', u => {
    delete u.codeStorage[`${lessonKey}_${exId}_${getLang()}`];
    delete u.codeStorage[`${lessonKey}_${exId}_${getLang()}_input`];
    delete u.codeStorage[`${lessonKey}_${exId}_${getLang()}_output`];
  });
  render();
}

// ---- ZIP creator (store method, CRC32) ----
function createZipBlob(files){
  // CRC32 table
  const crcTable = new Uint32Array(256);
  for(let i=0; i<256; i++){
    let c = i;
    for(let k=0; k<8; k++){
      c = (c & 1) ? (0xEDB88320 ^ (c >>> 1)) : (c >>> 1);
    }
    crcTable[i] = c;
  }
  function crc32(buf){
    let c = 0xFFFFFFFF;
    for(let i=0; i<buf.length; i++){
      c = crcTable[(c ^ buf[i]) & 0xFF] ^ (c >>> 8);
    }
    return (c ^ 0xFFFFFFFF) >>> 0;
  }
  
  // Encode filename to UTF-8 bytes
  function encodeUTF8(str){
    const bytes = [];
    for(let i=0; i<str.length; i++){
      let code = str.codePointAt(i);
      if(code > 0xFFFF) i++; // surrogate pair
      if(code < 0x80) bytes.push(code);
      else if(code < 0x800) bytes.push(0xC0 | (code >> 6), 0x80 | (code & 0x3F));
      else if(code < 0x10000) bytes.push(0xE0 | (code >> 12), 0x80 | ((code >> 6) & 0x3F), 0x80 | (code & 0x3F));
      else bytes.push(0xF0 | (code >> 18), 0x80 | (((code >> 12) & 0x3F)), 0x80 | (((code >> 6) & 0x3F)), 0x80 | (code & 0x3F));
    }
    return new Uint8Array(bytes);
  }
  
  // Build local file headers + data
  const localParts = [];
  const centralParts = [];
  let offset = 0;
  
  files.forEach(f => {
    const nameBytes = encodeUTF8(f.name);
    // Phase 7: content có thể là Uint8Array (file .sb3 binary) hoặc string
    const dataBytes = (f.content && typeof f.content === 'object') ? f.content : encodeUTF8(f.content);
    const crc = crc32(dataBytes);
    
    // Local file header
    const local = new ArrayBuffer(30 + nameBytes.length + dataBytes.length);
    const lv = new DataView(local);
    const lo = new Uint8Array(local);
    
    lv.setUint32(0, 0x04034b50, true);      // signature
    lv.setUint16(4, 20, true);              // version needed
    lv.setUint16(6, 0x0800, true);          // flags: UTF-8
    lv.setUint16(8, 0, true);               // compression: store
    lv.setUint16(10, 0, true);             // mod time
    lv.setUint16(12, 0x21, true);          // mod date (1980-01-01)
    lv.setUint32(14, crc, true);           // CRC-32
    lv.setUint32(18, dataBytes.length, true); // compressed size
    lv.setUint32(22, dataBytes.length, true); // uncompressed size
    lv.setUint16(26, nameBytes.length, true); // filename length
    lv.setUint16(28, 0, true);             // extra field length
    
    lo.set(nameBytes, 30);
    lo.set(dataBytes, 30 + nameBytes.length);
    
    localParts.push(new Uint8Array(local));
    
    // Central directory header
    const central = new ArrayBuffer(46 + nameBytes.length);
    const cv = new DataView(central);
    const co = new Uint8Array(central);
    
    cv.setUint32(0, 0x02014b50, true);      // signature
    cv.setUint16(4, 20, true);              // version made by
    cv.setUint16(6, 20, true);             // version needed
    cv.setUint16(8, 0x0800, true);          // flags: UTF-8
    cv.setUint16(10, 0, true);             // compression: store
    cv.setUint16(12, 0, true);            // mod time
    cv.setUint16(14, 0x21, true);         // mod date
    cv.setUint32(16, crc, true);          // CRC-32
    cv.setUint32(20, dataBytes.length, true); // compressed size
    cv.setUint32(24, dataBytes.length, true); // uncompressed size
    cv.setUint16(28, nameBytes.length, true); // filename length
    cv.setUint16(30, 0, true);            // extra field length
    cv.setUint16(32, 0, true);            // file comment length
    cv.setUint16(34, 0, true);            // disk number start
    cv.setUint16(36, 0, true);            // internal file attributes
    cv.setUint32(38, 0, true);            // external file attributes
    cv.setUint32(42, offset, true);        // relative offset of local header
    
    co.set(nameBytes, 46);
    centralParts.push(new Uint8Array(central));
    
    offset += 30 + nameBytes.length + dataBytes.length;
  });
  
  // End of central directory
  const cdOffset = offset;
  const cdSize = centralParts.reduce((sum, p) => sum + p.length, 0);
  const eocd = new ArrayBuffer(22);
  const ev = new DataView(eocd);
  ev.setUint32(0, 0x06054b50, true);      // signature
  ev.setUint16(4, 0, true);                // disk number
  ev.setUint16(6, 0, true);                // disk with central dir
  ev.setUint16(8, files.length, true);     // entries on this disk
  ev.setUint16(10, files.length, true);    // total entries
  ev.setUint32(12, cdSize, true);         // central dir size
  ev.setUint32(16, cdOffset, true);        // central dir offset
  ev.setUint16(20, 0, true);              // comment length
  
  // Combine all parts
  const totalSize = offset + cdSize + 22;
  const zipBuffer = new ArrayBuffer(totalSize);
  const zipView = new Uint8Array(zipBuffer);
  
  let pos = 0;
  localParts.forEach(p => { zipView.set(p, pos); pos += p.length; });
  centralParts.forEach(p => { zipView.set(p, pos); pos += p.length; });
  zipView.set(new Uint8Array(eocd), pos);
  
  return new Blob([zipBuffer], {type: 'application/zip'});
}
