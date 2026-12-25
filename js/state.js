// ============================================================
// STATE MANAGEMENT — tách từ index.html để quản lý riêng
// ============================================================
/* ============================================================
   STATE MANAGEMENT (No Auth)
   ============================================================ */
const STATE = {
  currentView: 'home',
  currentLesson: '1.1',
  entryAssessmentChap: null
};

const Progress = {
  data: JSON.parse(localStorage.getItem('cpp_progress') || '{}'),
  save(){
    localStorage.setItem('cpp_progress', JSON.stringify(this.data));
  },
  get(key){
    return this.data[key] || {};
  },
  update(key, updater){
    if(!this.data[key]) this.data[key] = {
      completedLessons: [],
      validatedLessons: [],
      validatedChapters: [],
      startChapter: null,
      entryAssessments: {},
      xp: 0,
      streak: 0,
      lastActive: '',
      exerciseScores: {},
      exerciseResults: {},
      codeStorage: {}
    };
    updater(this.data[key]);
    this.save();
  }
};

// Initialize default progress if empty
if(Object.keys(Progress.data).length === 0){
  Progress.update('default', u=>{});
}

function getProgress(){
  return Progress.get('default');
}

function updateStreak(){
  const today = new Date().toISOString().slice(0,10);
  Progress.update('default', u => {
    if(u.lastActive === today) return;
    const yesterday = new Date(Date.now()-86400000).toISOString().slice(0,10);
    if(u.lastActive === yesterday) u.streak++;
    else if(u.lastActive !== today) u.streak = 1;
    u.lastActive = today;
  });
}

/* ============================================================
   CHAPTER UNLOCK / VALIDATION HELPERS
   ============================================================ */
function getChapterLessons(chapId){
  const chap = CHAPTERS.find(c => c.id === chapId)
  if(!chap) return []
  return Array.from({length: chap.lessons}, (_, i) => chap.id + "." + (i+1))
}
function getChapterPoints(chapId){
  let total = 0
  const lessons = getChapterLessons(chapId)
  lessons.forEach(key => {
    const exs = EXERCISES[key] || []
    exs.forEach(e => { total += e.points || 0 })
  })
  return total
}
function isChapterValidated(chapId){
  const p = getProgress()
  return p.validatedChapters && p.validatedChapters.includes(chapId)
}
function isChapterUnlocked(chapId){
  const p = getProgress()
  if(chapId === 1) return true
  const prevLessons = getChapterLessons(chapId - 1)
  const done = p.completedLessons || []
  const validated = p.validatedLessons || []
  const prevAllDone = prevLessons.every(k => done.includes(k) || validated.includes(k))
  const prevValidated = p.validatedChapters && p.validatedChapters.includes(chapId - 1)
  return prevAllDone || prevValidated
}
function getChapterStatus(chapId){
  if(isChapterValidated(chapId)) return "validated"
  const lessons = getChapterLessons(chapId)
  const p = getProgress()
  const done = p.completedLessons || []
  const d = lessons.filter(k => done.includes(k)).length
  if(d === lessons.length) return "completed"
  if(isChapterUnlocked(chapId)) return "unlocked"
  return "locked"
}
function getFirstLockedChapter(){
  for(const chap of CHAPTERS){
    if(!isChapterUnlocked(chap.id)) return chap.id
  }
  return null
}
function getChaptersToUnlock(targetChapId){
  const toUnlock = []
  for(let i = 1; i < targetChapId; i++){
    if(!isChapterValidated(i)) toUnlock.push(i)
  }
  return toUnlock
}
function getEntryAssessment(chapId){
  if(chapId <= 1) return null
  const base = ENTRY_ASSESSMENTS[chapId] || null
  if(!base) return null
  const p = getProgress()
  const saved = (p.entryAssessments && p.entryAssessments["chap" + chapId]) || null
  if(saved) return Object.assign({}, base, { lastSaved: saved })
  return base
}
function saveEntryAssessment(chapId, result){
  Progress.update("default", u => {
    if(!u.entryAssessments) u.entryAssessments = {}
    u.entryAssessments["chap" + chapId] = {
      chapId: chapId,
      passed: result.passed,
      score: result.score,
      at: Date.now(),
      lang: (typeof getLang === "function" ? getLang() : "cpp")
    }
  })
}
function validateStartingChapter(targetChapId){
  const p = getProgress()
  const toUnlock = getChaptersToUnlock(targetChapId)
  let addedXP = 0
  const newlyValidated = []
  Progress.update("default", u => {
    if(!u.validatedChapters) u.validatedChapters = []
    if(!u.validatedLessons) u.validatedLessons = []
    toUnlock.forEach(cid => {
      if(!u.validatedChapters.includes(cid)){
        u.validatedChapters.push(cid)
        newlyValidated.push(cid)
        getChapterLessons(cid).forEach(k => {
          if(!u.validatedLessons.includes(k)) u.validatedLessons.push(k)
        })
        addedXP += getChapterPoints(cid)
      }
    })
    u.startChapter = targetChapId
    u.xp = (u.xp || 0) + addedXP
  })
  return { toUnlock: toUnlock, addedXP: addedXP, newlyValidated: newlyValidated }
}
