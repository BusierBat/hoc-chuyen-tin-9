// ============================================================
// STATE MANAGEMENT — tách từ index.html để quản lý riêng
// ============================================================
/* ============================================================
   STATE MANAGEMENT (No Auth)
   ============================================================ */
const STATE = {
  currentView: 'home',
  currentLesson: '1.1'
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
