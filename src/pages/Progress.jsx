import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  Compass, 
  Layers, 
  Award, 
  Flame, 
  Zap, 
  Sparkles, 
  Crown, 
  RotateCcw, 
  Check, 
  ArrowRight,
  BarChart3,
  BookOpen
} from 'lucide-react';
import { TOPICS } from '../data/content';
import { getProgress, getOverallProgress, BADGE_INFO, resetProgress } from '../utils/progress';

const BADGE_ICONS = {
  Compass: Compass,
  Layers: Layers,
  Award: Award,
  Flame: Flame,
  Zap: Zap,
  Sparkles: Sparkles,
  Crown: Crown,
};

function LevelProgressCard({ xp }) {
  const levels = [
    { name: 'Pemula', min: 0, max: 300, levelNum: 1 },
    { name: 'Pelajar Aktif', min: 300, max: 700, levelNum: 2 },
    { name: 'Mahir Matematika', min: 700, max: 1200, levelNum: 3 },
    { name: 'Ahli Analisis', min: 1200, max: 2000, levelNum: 4 },
    { name: 'Master MathQuest', min: 2000, max: Infinity, levelNum: 5 },
  ];
  const levelIndex = levels.findIndex(l => xp >= l.min && xp < l.max);
  const current = levels[levelIndex] || levels[levels.length - 1];
  const next = levels[levelIndex + 1];
  const pct = next ? Math.min(100, Math.round(((xp - current.min) / (next.min - current.min)) * 100)) : 100;

  return (
    <div className="rounded-3xl bg-slate-50 border border-slate-200/90 p-6 sm:p-7 shadow-xs">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-5 pb-5 border-b border-slate-200/80">
        <div>
          <span className="text-xs font-bold text-indigo-600 uppercase tracking-wider">
            Tingkat Kecakapan (Level {current.levelNum})
          </span>
          <h3 className="text-xl sm:text-2xl font-extrabold text-slate-900 mt-0.5">
            {current.name}
          </h3>
        </div>
        <div className="text-left sm:text-right">
          <span className="text-xs font-medium text-slate-400">Total Poin Diperoleh</span>
          <div className="text-2xl sm:text-3xl font-extrabold font-mono text-indigo-600">
            {xp} <span className="text-xs text-slate-500 font-semibold font-sans">XP</span>
          </div>
        </div>
      </div>

      <div>
        <div className="flex justify-between text-xs font-semibold text-slate-600 mb-1.5">
          <span>Target Level Berikutnya</span>
          <span className="text-indigo-600">
            {next ? `${next.min - xp} XP lagi menuju Level ${next.levelNum}` : 'Taraf Maksimum Tercapai'}
          </span>
        </div>
        <div className="w-full h-2.5 bg-white border border-slate-200 rounded-full overflow-hidden">
          <div
            className="h-full bg-indigo-600 rounded-full transition-all duration-700"
            style={{ width: `${pct}%` }}
          />
        </div>
        <div className="flex justify-between text-xs text-slate-400 font-medium mt-2">
          <span>{current.min} XP</span>
          {next && <span>{next.min} XP</span>}
        </div>
      </div>
    </div>
  );
}

function TopicRow({ topic, progress }) {
  const topicSteps = Array.from({ length: 4 }, (_, i) => `${topic.id}_step_${i}`);
  const completedSteps = topicSteps.filter(s => progress.completedLessons.includes(s));
  const pct = Math.round((completedSteps.length / 4) * 100);
  const quizData = progress.quizScores[topic.id];
  const stepLabels = ['Pengenalan', 'Rumus', 'Contoh', 'Latihan'];

  return (
    <div className="p-5 rounded-2xl bg-white border border-slate-200/90 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-5 card-interactive">
      <div className="max-w-xs">
        <span className="text-xs font-bold text-indigo-600 uppercase tracking-wider">{topic.category}</span>
        <h4 className="text-base font-bold text-slate-900 mt-0.5 mb-1">{topic.title}</h4>
        <div className="text-xs text-slate-500 leading-relaxed">{topic.subtitle}</div>
      </div>

      <div className="flex-1 max-w-sm">
        <div className="grid grid-cols-4 gap-2 mb-2">
          {stepLabels.map((lbl, idx) => {
            const isDone = completedSteps.includes(topicSteps[idx]);
            return (
              <div key={idx} className="text-center">
                <div
                  className={`w-7 h-7 mx-auto rounded-lg flex items-center justify-center mb-1 text-xs font-bold transition-colors ${
                    isDone ? 'bg-emerald-600 text-white' : 'bg-slate-100 text-slate-400 border border-slate-200'
                  }`}
                >
                  {isDone ? <Check size={14} strokeWidth={2.5} /> : idx + 1}
                </div>
                <div className="text-[11px] font-medium text-slate-500">{lbl}</div>
              </div>
            );
          })}
        </div>
      </div>

      <div className="flex items-center gap-2.5 shrink-0">
        {quizData ? (
          <div className="px-3.5 py-1.5 rounded-xl bg-indigo-50 border border-indigo-100 text-xs text-indigo-700 font-semibold">
            Kuis: <span className="font-bold text-indigo-900">{quizData.score} XP</span>
          </div>
        ) : (
          <Link
            to={`/quiz/${topic.id}`}
            className="rounded-xl px-3.5 py-2 bg-slate-100 hover:bg-slate-200 text-xs font-bold text-slate-700 transition-colors"
          >
            Ikuti Kuis
          </Link>
        )}
        <Link
          to={`/learn/${topic.id}`}
          className="rounded-xl p-2 bg-indigo-600 hover:bg-indigo-700 text-white transition-colors shadow-xs"
          title="Buka Materi"
        >
          <ArrowRight size={16} />
        </Link>
      </div>
    </div>
  );
}

export default function Progress() {
  const [progress, setProgress] = useState(getProgress());
  const [confirmReset, setConfirmReset] = useState(false);
  const overall = getOverallProgress(progress);

  const handleReset = () => {
    if (confirmReset) {
      const fresh = resetProgress();
      setProgress(fresh);
      setConfirmReset(false);
    } else {
      setConfirmReset(true);
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-4 border-b border-slate-100">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-indigo-600">
            Rekapitulasi
          </span>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight mt-1">
            Progres Belajar & Lencana
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            {overall}% dari seluruh materi dan latihan telah selesai dikerjakan
          </p>
        </div>

        <button
          onClick={handleReset}
          className={`flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-semibold transition-colors btn-press ${
            confirmReset
              ? 'bg-rose-50 text-rose-700 border border-rose-200'
              : 'bg-slate-100 text-slate-600 hover:bg-slate-200 border border-slate-200'
          }`}
        >
          <RotateCcw size={13} />
          <span>{confirmReset ? 'Konfirmasi Reset Data' : 'Reset Progres'}</span>
        </button>
      </div>

      {/* Level Card */}
      <section>
        <LevelProgressCard xp={progress.xp} />
      </section>

      {/* Quick Metrics */}
      <section className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="p-5 rounded-2xl bg-white border border-slate-200/90 shadow-xs">
          <div className="text-xs font-semibold text-slate-500 mb-1">Streak Belajar</div>
          <div className="text-2xl font-bold font-mono text-amber-600">{progress.streak} Hari</div>
          <div className="text-xs text-slate-400 mt-1">Konsistensi belajar harian</div>
        </div>

        <div className="p-5 rounded-2xl bg-white border border-slate-200/90 shadow-xs">
          <div className="text-xs font-semibold text-slate-500 mb-1">Tahap Pembelajaran</div>
          <div className="text-2xl font-bold font-mono text-indigo-600">{progress.completedLessons.length} / 12</div>
          <div className="text-xs text-slate-400 mt-1">Pelajaran yang diselesaikan</div>
        </div>

        <div className="p-5 rounded-2xl bg-white border border-slate-200/90 shadow-xs">
          <div className="text-xs font-semibold text-slate-500 mb-1">Lencana Diraih</div>
          <div className="text-2xl font-bold font-mono text-emerald-600">
            {progress.badges?.length || 0} / {Object.keys(BADGE_INFO).length}
          </div>
          <div className="text-xs text-slate-400 mt-1">Pencapaian terverifikasi</div>
        </div>
      </section>

      {/* Topics Progress List */}
      <section className="space-y-3">
        <div className="text-xs font-bold text-slate-600 uppercase tracking-wider">
          Rincian Progres per Materi
        </div>
        <div className="space-y-3">
          {TOPICS.map(topic => (
            <TopicRow key={topic.id} topic={topic} progress={progress} />
          ))}
        </div>
      </section>

      {/* Badges Collection */}
      <section className="space-y-4 pt-4 border-t border-slate-100">
        <div>
          <span className="text-xs font-bold text-indigo-600 uppercase tracking-wider">
            Pencapaian
          </span>
          <h2 className="text-xl font-bold text-slate-900 mt-0.5">
            Koleksi Lencana Prestasi
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3.5">
          {Object.entries(BADGE_INFO).map(([key, info]) => {
            const earned = (progress.badges || []).includes(key);
            const IconComp = BADGE_ICONS[info.icon] || Award;

            return (
              <div
                key={key}
                className={`p-5 rounded-2xl border transition-all ${
                  earned
                    ? 'bg-white border-slate-200 shadow-xs'
                    : 'bg-slate-50/70 border-slate-200/60 opacity-40'
                }`}
              >
                <div className="flex items-center justify-between mb-3">
                  <div
                    className={`w-10 h-10 rounded-xl flex items-center justify-center ${
                      earned ? 'bg-indigo-50 text-indigo-600 border border-indigo-100' : 'bg-slate-200 text-slate-400'
                    }`}
                  >
                    <IconComp size={18} strokeWidth={2} />
                  </div>
                  {earned && (
                    <span className="px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 text-[10px] font-bold border border-emerald-100">
                      Diraih
                    </span>
                  )}
                </div>
                <div className="text-sm font-bold text-slate-900 mb-1">{info.name}</div>
                <div className="text-xs text-slate-500 leading-snug">{info.desc}</div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
