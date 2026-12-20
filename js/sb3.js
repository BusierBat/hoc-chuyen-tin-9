// ============================================================
// SCRATCH .SB3 GRADER — đọc project.json từ file zip (thuần JS),
// chấm theo rubric khối-lệnh của từng bài tập
// ============================================================
const SB3_RESULTS = {};

// ---- ZIP reader (EOCD → central directory → local header) ----
function sb3ReadZip(buf){
  const u8 = new Uint8Array(buf);
  const dv = new DataView(buf);
  let eocd = -1;
  for(let i = u8.length - 22; i >= Math.max(0, u8.length - 65557); i--){
    if(dv.getUint32(i, true) === 0x06054b50){ eocd = i; break; }
  }
  if(eocd < 0) throw new Error('Không đọc được cấu trúc ZIP — file .sb3 có thể bị hỏng');
  const cdCount = dv.getUint16(eocd + 10, true);
  const cdOff = dv.getUint32(eocd + 16, true);
  const files = [];
  let p = cdOff;
  for(let k = 0; k < cdCount; k++){
    if(p + 46 > u8.length || dv.getUint32(p, true) !== 0x02014b50) break;
    const method  = dv.getUint16(p + 10, true);
    const csize   = dv.getUint32(p + 20, true);
    const nameLen = dv.getUint16(p + 28, true);
    const extraLen= dv.getUint16(p + 30, true);
    const cmtLen  = dv.getUint16(p + 32, true);
    const lho     = dv.getUint32(p + 42, true);
    const name    = new TextDecoder().decode(u8.subarray(p + 46, p + 46 + nameLen));
    const lnLen   = (lho + 30 <= u8.length) ? dv.getUint16(lho + 26, true) : 0;
    const lexLen  = (lho + 30 <= u8.length) ? dv.getUint16(lho + 28, true) : 0;
    files.push({ name, method, csize, start: lho + 30 + lnLen + lexLen });
    p += 46 + nameLen + extraLen + cmtLen;
  }
  return files;
}

async function sb3GetFile(buf, name){
  const f = sb3ReadZip(buf).find(x => x.name === name);
  if(!f) return null;
  const u8 = new Uint8Array(buf).subarray(f.start, f.start + f.csize);
  if(f.method === 0) return u8;
  if(f.method === 8){
    if(typeof DecompressionStream === 'undefined')
      throw new Error('Trình duyệt không hỗ trợ giải nén — hãy dùng Chrome/Edge/Firefox bản mới');
    const stream = new Blob([u8]).stream().pipeThrough(new DecompressionStream('deflate-raw'));
    return new Uint8Array(await new Response(stream).arrayBuffer());
  }
  throw new Error('Kiểu nén ZIP không hỗ trợ (method ' + f.method + ')');
}

// ---- thu thập khối lệnh từ project.json ----
function sb3CollectBlocks(proj){
  const blocks = [];
  (proj.targets || []).forEach(t => {
    const bl = t.blocks || {};
    Object.keys(bl).forEach(id => {
      const b = bl[id];
      if(b && b.opcode) blocks.push(b);
    });
  });
  return blocks;
}
function sb3BlockText(b){
  const out = [];
  const walk = x => {
    if(typeof x === 'string') out.push(x);
    else if(Array.isArray(x)) x.forEach(walk);
  };
  Object.values(b.inputs || {}).forEach(v => walk(v));
  Object.values(b.fields || {}).forEach(v => walk(v));
  return out.join(' ');
}
function sb3Norm(s){ return String(s).toLowerCase().replace(/\s+/g, ' ').trim(); }

function gradeRubric(blocks, rubric){
  return (rubric || []).map(it => {
    const ops = Array.isArray(it.op) ? it.op : [it.op];
    let cnt = 0;
    blocks.forEach(b => {
      if(ops.indexOf(b.opcode) === -1) return;
      if(it.contains !== undefined){
        const txt = sb3Norm(sb3BlockText(b));
        if(txt.indexOf(sb3Norm(it.contains)) === -1) return;
      }
      cnt++;
    });
    const need = it.min || 1;
    const tooMany = (it.max !== undefined) && cnt > it.max;
    return { desc: it.desc, ok: cnt >= need && !tooMany, count: cnt, need: need };
  });
}

// ---- chấm 1 bài: đọc file, so rubric, lưu kết quả, cộng XP ----
async function gradeSb3ArrayBuffer(lessonKey, exId, buf){
  const ex = (EXERCISES[lessonKey] || []).find(e => e.id === exId);
  if(!ex) throw new Error('Không tìm thấy bài tập ' + exId);
  const projBytes = await sb3GetFile(buf, 'project.json');
  if(!projBytes) throw new Error('Không tìm thấy project.json trong file .sb3');
  const proj = JSON.parse(new TextDecoder().decode(projBytes));
  const rubric = SCRATCH_RUBRICS[lessonKey + '_' + exId] || [
    { op: 'event_whenflagclicked', desc: 'Có khối "khi cờ xanh được bấm"' },
    { op: ['looks_say', 'looks_sayforsecs'], desc: 'Có ít nhất một khối nói' }
  ];
  const items = gradeRubric(sb3CollectBlocks(proj), rubric);
  const passedCount = items.filter(i => i.ok).length;
  const passedAll = passedCount === items.length;
  const score = Math.round((passedCount / items.length) * ex.points * 10) / 10;
  SB3_RESULTS[lessonKey + '_' + exId] = {
    items, passedCount, total: items.length, passed: passedAll, points: ex.points, at: Date.now()
  };
  Progress.update('default', u => {
    u.scratchAwarded = u.scratchAwarded || {};
    if(!u.exerciseResults[lessonKey]) u.exerciseResults[lessonKey] = {};
    u.exerciseResults[lessonKey][exId] = {
      passed: passedAll,
      score: score,
      totalTests: items.length,
      passedCount: passedCount,
      failedTests: items.filter(i => !i.ok).map((it, i) => ({
        testIdx: i, input: '', expected: it.desc,
        actual: 'Chưa đạt — mở project kiểm tra lại khối này', hint: '', scratch: true
      })),
      compileError: null,
      scratch: true
    };
    const lessonResults = u.exerciseResults[lessonKey];
    let totalScore = 0, maxScore = 0;
    (EXERCISES[lessonKey] || []).forEach(e => {
      maxScore += e.points;
      if(lessonResults[e.id]) totalScore += lessonResults[e.id].score;
    });
    u.exerciseScores[lessonKey] = (totalScore / maxScore) * 10;
    const key = lessonKey + '_' + exId;
    if(passedAll && !u.scratchAwarded[key]){
      u.scratchAwarded[key] = 1;
      u.xp += ex.points;
    }
  });
  render();
}

async function handleSb3Files(file, exId){
  try{
    if(!/\.sb3$/i.test(file.name) && file.type !== 'application/zip'){
      alert('Hãy chọn đúng file Scratch (.sb3) — file bạn chọn là: ' + file.name);
      return;
    }
    const buf = await file.arrayBuffer();
    await gradeSb3ArrayBuffer(STATE.currentLesson, exId, buf);
  }catch(err){
    alert('Không chấm được file: ' + (err && err.message ? err.message : err));
  }
}

// ---- Rubric theo bài (Scratch 3.0 opcode) ----
const SCRATCH_RUBRICS = {
  '1.1_ex1': [
    { op:'event_whenflagclicked', desc:'Có khối "khi cờ xanh được bấm"' },
    { op:['looks_say','looks_sayforsecs'], desc:'Có khối nói (say)' },
    { op:['looks_say','looks_sayforsecs'], contains:'xin chao', desc:'Có nói dòng chữ chứa "Xin chao"' }
  ],
  '1.1_ex2': [
    { op:'event_whenflagclicked', desc:'Có khối "khi cờ xanh được bấm"' },
    { op:['looks_say','looks_sayforsecs'], min:3, desc:'Có ít nhất 3 khối nói (3 dòng thông tin)' },
    { op:['looks_say','looks_sayforsecs'], contains:'ho ten', desc:'Có dòng chứa "Ho ten"' },
    { op:['looks_say','looks_sayforsecs'], contains:'truong', desc:'Có dòng chứa "Truong"' }
  ],
  '1.1_ex3': [
    { op:'event_whenflagclicked', desc:'Có khối "khi cờ xanh được bấm"' },
    { op:'control_repeat', desc:'Có khối lặp lại (repeat)' },
    { op:['looks_say','looks_sayforsecs'], min:3, desc:'Có ít nhất 3 khối nói (3 dòng sao)' }
  ],
  '1.1_ex4': [
    { op:'event_whenflagclicked', desc:'Có khối "khi cờ xanh được bấm"' },
    { op:['looks_say','looks_sayforsecs'], min:2, desc:'Có ít nhất 2 khối nói (đối thoại)' },
    { op:'looks_think', desc:'Có khối suy nghĩ (think) cho phần nhắc nhớ' }
  ],
  '1.1_ex5': [
    { op:'event_whenflagclicked', desc:'Có khối "khi cờ xanh được bấm"' },
    { op:'operator_add', desc:'Có khối cộng hai số' },
    { op:['looks_say','looks_sayforsecs'], desc:'Có khối nói kết quả' }
  ],
  '1.1_ex6': [
    { op:'event_whenflagclicked', desc:'Có khối "khi cờ xanh được bấm"' },
    { op:'sensing_askandwait', desc:'Có khối hỏi (ask) để lấy tên/uớc mơ' },
    { op:'operator_join', desc:'Có khối nối chuỗi (join) ghép lời chào với câu trả lời' },
    { op:['looks_say','looks_sayforsecs'], desc:'Có khối nói thông điệp hoàn chỉnh' }
  ],
  '1.2_ex1': [
    { op:'event_whenflagclicked', desc:'Có khối "khi cờ xanh được bấm"' },
    { op:'sensing_askandwait', desc:'Có khối hỏi để nhập số' },
    { op:['looks_say','looks_sayforsecs'], contains:'answer', desc:'Có nói lại số vừa nhập (dùng answer)' }
  ],
  '1.2_ex2': [
    { op:'event_whenflagclicked', desc:'Có khối "khi cờ xanh được bấm"' },
    { op:'sensing_askandwait', min:2, desc:'Có 2 khối hỏi để nhập 2 số' },
    { op:'operator_add', desc:'Có khối cộng hai số' },
    { op:['looks_say','looks_sayforsecs'], desc:'Có khối nói tổng' }
  ],
  '1.2_ex3': [
    { op:'event_whenflagclicked', desc:'Có khối "khi cờ xanh được bấm"' },
    { op:'sensing_askandwait', min:2, desc:'Có 2 khối hỏi để nhập chiều dài, chiều rộng' },
    { op:'operator_add', desc:'Có khối cộng (tính (d + r) × 2)' },
    { op:'operator_multiply', desc:'Có khối nhân với 2' }
  ],
  '1.2_ex4': [
    { op:'event_whenflagclicked', desc:'Có khối "khi cờ xanh được bấm"' },
    { op:'sensing_askandwait', desc:'Có khối hỏi nhập số giây' },
    { op:'operator_divide', desc:'Có khối chia (đổi phút)' },
    { op:'operator_mod', desc:'Có khối chia lấy dư (số giây lẻ)' }
  ],
  '1.2_ex5': [
    { op:'event_whenflagclicked', desc:'Có khối "khi cờ xanh được bấm"' },
    { op:'sensing_askandwait', min:3, desc:'Có 3 khối hỏi để nhập 3 điểm' },
    { op:'operator_add', desc:'Có khối cộng 3 điểm' },
    { op:'operator_divide', desc:'Có khối chia 3 (trung bình cộng)' }
  ],
  '1.3_ex1': [
    { op:'event_whenflagclicked', desc:'Có khối "khi cờ xanh được bấm"' },
    { op:['looks_say','looks_sayforsecs'], desc:'Có khối nói' },
    { op:['control_repeat','control_if','control_if_else','control_forever'], desc:'Có ít nhất một khối điều khiển (lặp/điều kiện)' }
  ],
  '1.3_ex2': [
    { op:'event_whenflagclicked', desc:'Có khối "khi cờ xanh được bấm"' },
    { op:'sensing_askandwait', desc:'Có khối hỏi (tương tự phần nhập trong template)' },
    { op:['looks_say','looks_sayforsecs'], desc:'Có khối nói (tương tự phần xuất)' }
  ],
  '1.3_ex3': [
    { op:'event_whenflagclicked', desc:'Có khối "khi cờ xanh được bấm"' },
    { op:'data_setvariableto', desc:'Có khối đặt biến (gán giá trị có nghĩa)' },
    { op:['looks_say','looks_sayforsecs'], desc:'Có khối nói giá trị biến' }
  ],
  '1.3_ex4': [
    { op:'procedures_definition', desc:'Có khối tự tạo (My Block) — tương đương hàm solve()' },
    { op:'procedures_call', desc:'Có lời gọi khối tự tạo' },
    { op:'event_whenflagclicked', desc:'Có khối "khi cờ xanh được bấm" gọi chương trình' }
  ],
  '1.4_ex1': [
    { op:'event_whenflagclicked', desc:'Có khối "khi cờ xanh được bấm"' },
    { op:['looks_say','looks_sayforsecs'], desc:'Có khối nói (chương trình chạy được không lỗi)' }
  ],
  '1.4_ex2': [
    { op:'event_whenflagclicked', desc:'Có khối "khi cờ xanh được bấm"' },
    { op:['looks_say','looks_sayforsecs'], min:2, desc:'Có ít nhất 2 khối nói — một khối "debug" hiển thị giá trị trung gian' },
    { op:'operator_join', desc:'Có khối join ghép thông điệp debug' }
  ],
  '1.4_ex3': [
    { op:'event_whenflagclicked', desc:'Có khối "khi cờ xanh được bấm"' },
    { op:'operator_multiply', desc:'Có khối nhân (thử nhân số lớn)' },
    { op:['looks_say','looks_sayforsecs'], desc:'Có khối nói kết quả nhân' }
  ],
  '1.4_ex4': [
    { op:'event_whenflagclicked', desc:'Có khối "khi cờ xanh được bấm"' },
    { op:'operator_divide', desc:'Có khối chia' },
    { op:['control_if','control_if_else'], desc:'Có khối kiểm tra mẫu số trước khi chia' }
  ],
  '1.5_ex1': [
    { op:'event_whenflagclicked', desc:'Có khối "khi cờ xanh được bấm"' },
    { op:['looks_say','looks_sayforsecs'], contains:'hello', desc:'Có nói "Hello"' }
  ],
  '1.5_ex2': [
    { op:'event_whenflagclicked', desc:'Có khối "khi cờ xanh được bấm"' },
    { op:'control_repeat', desc:'Có khối repeat lặp 10 lần' },
    { op:'data_changevariableby', desc:'Có biến đếm tăng dần (change variable)' },
    { op:['looks_say','looks_sayforsecs'], desc:'Có khối nói số đang đếm' }
  ],
  '1.5_ex3': [
    { op:'event_whenflagclicked', desc:'Có khối "khi cờ xanh được bấm"' },
    { op:'sensing_askandwait', desc:'Có khối hỏi (nhập)' },
    { op:['looks_say','looks_sayforsecs'], desc:'Có khối nói (xuất)' },
    { op:['data_setvariableto','data_changevariableby'], desc:'Có dùng biến lưu dữ liệu' }
  ],
  '1.6_ex1': [
    { op:'event_whenflagclicked', desc:'Có khối "khi cờ xanh được bấm"' },
    { op:'sensing_askandwait', desc:'Có khối hỏi tên' },
    { op:'operator_join', desc:'Có khối join ghép lời chào với tên' },
    { op:['looks_say','looks_sayforsecs'], desc:'Có khối nói lời chào' }
  ],
  '1.6_ex2': [
    { op:'event_whenflagclicked', desc:'Có khối "khi cờ xanh được bấm"' },
    { op:'sensing_askandwait', desc:'Có khối hỏi số giây' },
    { op:'operator_divide', desc:'Có khối chia để đổi phút/giờ' },
    { op:'operator_mod', desc:'Có khối chia lấy dư lấy phần lẻ' }
  ],
  '1.6_ex3': [
    { op:'event_whenflagclicked', desc:'Có khối "khi cờ xanh được bấm"' },
    { op:'sensing_askandwait', min:3, desc:'Có 3 khối hỏi để nhập điểm' },
    { op:'operator_add', desc:'Có khối cộng điểm' },
    { op:'operator_divide', desc:'Có khối chia cho 3' }
  ],
  '1.6_ex4': [
    { op:'event_whenflagclicked', desc:'Có khối "khi cờ xanh được bấm"' },
    { op:'sensing_askandwait', min:2, desc:'Có ít nhất 2 khối hỏi (nhập dữ liệu)' },
    { op:['operator_add','operator_multiply'], desc:'Có khối tính toán' },
    { op:['looks_say','looks_sayforsecs'], min:2, desc:'Có ít nhất 2 khối nói kết quả' }
  ],
  '2.1_ex1': [
    { op:'event_whenflagclicked', desc:'Có khối "khi cờ xanh được bấm"' },
    { op:['looks_say','looks_sayforsecs'], min:2, desc:'Có ít nhất 2 khối nói thông tin về kiểu dữ liệu' },
    { op:['data_setvariableto','data_changevariableby'], desc:'Có dùng biến lưu thông tin' }
  ],
  '2.1_ex2': [
    { op:'event_whenflagclicked', desc:'Có khối "khi cờ xanh được bấm"' },
    { op:'operator_multiply', desc:'Có khối nhân hai số lớn' },
    { op:['looks_say','looks_sayforsecs'], desc:'Có khối nói kết quả (Python không tràn số)' }
  ],
  '2.1_ex3': [
    { op:'event_whenflagclicked', desc:'Có khối "khi cờ xanh được bấm"' },
    { op:'data_setvariableto', desc:'Có khối đặt biến PI (hằng số)' },
    { op:['looks_say','looks_sayforsecs'], desc:'Có khối nói giá trị PI' }
  ],
  '2.1_ex4': [
    { op:'event_whenflagclicked', desc:'Có khối "khi cờ xanh được bấm"' },
    { op:'sensing_askandwait', desc:'Có khối hỏi nhập giá trị' },
    { op:'operator_join', desc:'Có khối join ghép số với chữ (mô phỏng ép kiểu chuỗi)' },
    { op:['looks_say','looks_sayforsecs'], desc:'Có khối nói kết quả' }
  ],
  '2.1_ex5': [
    { op:'event_whenflagclicked', desc:'Có khối "khi cờ xanh được bấm"' },
    { op:'control_repeat', desc:'Có khối repeat từ 1 đến n' },
    { op:'operator_multiply', desc:'Có khối nhân tích lũy giai thừa' },
    { op:'data_setvariableto', desc:'Có khối đặt biến kết quả' }
  ],
  '2.2_ex1': [
    { op:'event_whenflagclicked', desc:'Có khối "khi cờ xanh được bấm"' },
    { op:'operator_divide', desc:'Có khối chia' },
    { op:'operator_mod', desc:'Có khối chia lấy dư (phần nguyên của phép chia)' },
    { op:['looks_say','looks_sayforsecs'], desc:'Có khối nói kết quả so sánh' }
  ],
  '2.2_ex2': [
    { op:'event_whenflagclicked', desc:'Có khối "khi cờ xanh được bấm"' },
    { op:'operator_mod', desc:'Có khối % lấy dư (kiểm tra chẵn/lẻ)' },
    { op:['control_if','control_if_else'], desc:'Có khối điều kiện rẽ nhánh' },
    { op:['looks_say','looks_sayforsecs'], desc:'Có khối nói "CHAN" hoặc "LE"' }
  ],
  '2.2_ex3': [
    { op:'event_whenflagclicked', desc:'Có khối "khi cờ xanh được bấm"' },
    { op:'operator_mod', min:2, desc:'Có 2 khối % (chia 4 và chia 100/400)' },
    { op:['operator_and','operator_or'], desc:'Có khối logic and/or' },
    { op:['looks_say','looks_sayforsecs'], desc:'Có khối nói kết luận nhuận/không nhuận' }
  ],
  '2.2_ex4': [
    { op:'event_whenflagclicked', desc:'Có khối "khi cờ xanh được bấm"' },
    { op:'operator_multiply', min:2, desc:'Có 2 khối nhân (bình phương 2 cạnh)' },
    { op:'operator_add', desc:'Có khối cộng hai bình phương' },
    { op:'operator_equals', desc:'Có khối so sánh với bình phương cạnh huyền' }
  ],
  '2.2_ex5': [
    { op:'event_whenflagclicked', desc:'Có khối "khi cờ xanh được bấm"' },
    { op:'operator_and', desc:'Có khối and' },
    { op:'operator_or', desc:'Có khối or' },
    { op:'operator_not', desc:'Có khối not' },
    { op:['looks_say','looks_sayforsecs'], desc:'Có khối nói kết quả kiểm tra' }
  ]
};
