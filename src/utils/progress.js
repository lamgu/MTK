// LocalStorage and SQLite state manager (No emojis, editorial grade)
const STORAGE_KEY = 'mathquest_progress_v2';
const API_URL = 'http://localhost:3001/api/progress';
let serverAvailable = false;

// Check backend server quietly
async function checkServer() {
  try {
    const r = await fetch(API_URL, { signal: AbortSignal.timeout(400) });
    serverAvailable = r.ok;
  } catch {
    serverAvailable = false;
  }
}
checkServer();

const initialState = {
  xp: 0,
  streak: 0,
  lastStudyDate: null,
  completedLessons: [],
  quizScores: {},
  badges: [],
  dailyChallengeCompleted: false,
  dailyChallengeDate: null,
  practiceScores: {},
};

export function getProgress() {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (!stored) return { ...initialState };
    return { ...initialState, ...JSON.parse(stored) };
  } catch {
    return { ...initialState };
  }
}

export function saveProgress(data) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    if (serverAvailable) {
      fetch(API_URL, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      }).catch(() => { });
    }
  } catch (e) {
    console.error('Failed to persist progress', e);
  }
}

export function addXP(amount) {
  const progress = getProgress();
  progress.xp += amount;

  const today = new Date().toDateString();
  if (progress.lastStudyDate !== today) {
    const yesterday = new Date(Date.now() - 86400000).toDateString();
    if (progress.lastStudyDate === yesterday) {
      progress.streak += 1;
    } else {
      progress.streak = 1;
    }
    progress.lastStudyDate = today;
  }

  checkBadges(progress);
  saveProgress(progress);
  return progress;
}

export function completeLesson(lessonId) {
  const progress = getProgress();
  if (!progress.completedLessons.includes(lessonId)) {
    progress.completedLessons.push(lessonId);
  }
  checkBadges(progress);
  saveProgress(progress);
  return progress;
}

export function saveQuizScore(materiId, score, total) {
  const progress = getProgress();
  const existing = progress.quizScores[materiId];
  if (!existing || score > existing.score) {
    progress.quizScores[materiId] = { score, total, date: new Date().toISOString() };
  }
  checkBadges(progress);
  saveProgress(progress);
  return progress;
}

export function completeDailyChallenge() {
  const progress = getProgress();
  const today = new Date().toDateString();
  progress.dailyChallengeCompleted = true;
  progress.dailyChallengeDate = today;
  checkBadges(progress);
  saveProgress(progress);
  return progress;
}

function checkBadges(progress) {
  const badges = [...(progress.badges || [])];

  if (progress.xp > 0 && !badges.includes('initiation')) {
    badges.push('initiation');
  }
  if (Object.keys(progress.quizScores).length >= 1 && !badges.includes('scholar')) {
    badges.push('scholar');
  }
  const quizIds = ['statistika', 'transformasi', 'pencacahan'];
  const allMastered = quizIds.every(id => {
    const q = progress.quizScores[id];
    return q && (q.score / (q.total * 100)) >= 0.8;
  });
  if (allMastered && !badges.includes('polymath')) {
    badges.push('polymath');
  }
  if (progress.streak >= 3 && !badges.includes('consistency_3')) badges.push('consistency_3');
  if (progress.streak >= 7 && !badges.includes('consistency_7')) badges.push('consistency_7');
  if (progress.xp >= 500 && !badges.includes('cadence_500')) badges.push('cadence_500');
  if (progress.xp >= 1000 && !badges.includes('mastery_1000')) badges.push('mastery_1000');

  progress.badges = badges;
}

export function getOverallProgress(progress) {
  const totalLessons = 12;
  const completed = progress.completedLessons.length;
  return Math.min(100, Math.round((completed / totalLessons) * 100));
}

export function resetProgress() {
  localStorage.removeItem(STORAGE_KEY);
  if (serverAvailable) {
    fetch('http://localhost:3001/api/reset', { method: 'POST' }).catch(() => { });
  }
  return { ...initialState };
}

export const BADGE_INFO = {
  initiation: {
    name: 'Analisis Pertama',
    code: 'INIT-01',
    desc: 'Menuntaskan evaluasi interaktif perdana.',
    icon: 'Compass',
  },
  scholar: {
    name: 'Eksplorasi Kurikulum',
    code: 'CURR-02',
    desc: 'Menyelesaikan modul kuis komprehensif pertama.',
    icon: 'Layers',
  },
  polymath: {
    name: 'Sertifikasi Keahlian',
    code: 'MAST-03',
    desc: 'Mencapai akurasi minimal 80% pada seluruh topik.',
    icon: 'Award',
  },
  consistency_3: {
    name: 'Ritme Tiga Hari',
    code: 'STRK-03',
    desc: 'Mempertahankan aktivitas belajar 3 hari berturut-turut.',
    icon: 'Flame',
  },
  consistency_7: {
    name: 'Dedikasi Mingguan',
    code: 'STRK-07',
    desc: 'Menjaga konsistensi belajar penuh selama 7 hari.',
    icon: 'Zap',
  },
  cadence_500: {
    name: 'Taraf 500 Poin',
    code: 'VAL-500',
    desc: 'Mengumpulkan akumulasi 500 skor kecakapan kuantitatif.',
    icon: 'Sparkles',
  },
  mastery_1000: {
    name: 'Taraf 1000 Poin',
    code: 'VAL-1000',
    desc: 'Melampaui 1000 skor kecakapan matematika tingkat lanjut.',
    icon: 'Crown',
  },
};
