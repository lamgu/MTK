import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  TrendingUp, 
  Spline, 
  Boxes, 
  Sparkles, 
  Flame, 
  Check, 
  ArrowRight, 
  Award, 
  BarChart3,
  Calendar,
  CheckCircle2
} from 'lucide-react';
import { getProgress, addXP, getOverallProgress, completeDailyChallenge } from '../utils/progress';
import { TOPICS, DAILY_CHALLENGES } from '../data/content';
import { playSuccess, playError } from '../utils/sounds';
import { launchConfetti } from '../utils/confetti';

const TOPIC_CONFIG = {
  statistika: {
    icon: TrendingUp,
    accent: 'indigo',
    badgeBg: 'bg-indigo-50 text-indigo-700 border-indigo-100',
    barColor: 'bg-indigo-600',
    btnColor: 'bg-indigo-600 hover:bg-indigo-700 text-white',
  },
  transformasi: {
    icon: Spline,
    accent: 'sky',
    badgeBg: 'bg-sky-50 text-sky-700 border-sky-100',
    barColor: 'bg-sky-600',
    btnColor: 'bg-sky-600 hover:bg-sky-700 text-white',
  },
  pencacahan: {
    icon: Boxes,
    accent: 'emerald',
    badgeBg: 'bg-emerald-50 text-emerald-700 border-emerald-100',
    barColor: 'bg-emerald-600',
    btnColor: 'bg-emerald-600 hover:bg-emerald-700 text-white',
  },
};

function DailyChallengeSection() {
  const [progress, setProgress] = useState(getProgress());
  const [selected, setSelected] = useState(null);
  const [answered, setAnswered] = useState(false);
  const today = new Date().toDateString();
  const alreadyDone = progress.dailyChallengeDate === today;

  const challengeIdx = new Date().getDate() % DAILY_CHALLENGES.length;
  const challenge = DAILY_CHALLENGES[challengeIdx];

  const handleAnswer = (idx) => {
    if (answered || alreadyDone) return;
    setSelected(idx);
    setAnswered(true);
    if (idx === challenge.correct) {
      playSuccess();
      launchConfetti();
      const updated = addXP(50);
      completeDailyChallenge();
      setProgress(updated);
    } else {
      playError();
    }
  };

  if (alreadyDone) {
    return (
      <div className="rounded-2xl p-5 bg-emerald-50/60 border border-emerald-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3.5">
          <div className="w-10 h-10 rounded-xl bg-emerald-600 text-white flex items-center justify-center shrink-0">
            <CheckCircle2 size={20} strokeWidth={2.5} />
          </div>
          <div>
            <div className="text-xs font-semibold text-emerald-800 uppercase tracking-wider">
              Tantangan Harian Selesai
            </div>
            <p className="text-sm text-emerald-700 mt-0.5">
              Jawaban Anda tersimpan. Kembali besok untuk rotasi soal berikutnya!
            </p>
          </div>
        </div>
        <div className="px-3.5 py-1.5 rounded-full bg-white border border-emerald-200 text-xs font-semibold text-emerald-700 shrink-0 self-start sm:self-auto">
          +50 XP Berhasil Diklaim
        </div>
      </div>
    );
  }

  return (
    <div className="rounded-2xl bg-white border border-slate-200/90 shadow-xs p-5 sm:p-6 card-interactive">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-amber-50 text-amber-600 flex items-center justify-center">
            <Calendar size={16} />
          </div>
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-amber-700">
              Tantangan Hari Ini
            </span>
            <span className="text-xs text-slate-400 ml-2">· +50 XP</span>
          </div>
        </div>
        <span className="px-2.5 py-1 rounded-full bg-slate-100 text-slate-600 text-xs font-medium">
          {challenge.topic}
        </span>
      </div>

      <p className="text-base sm:text-lg font-semibold text-slate-900 mb-5 leading-snug">
        {challenge.question}
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
        {challenge.options.map((opt, i) => {
          let btnStyle = 'bg-slate-50 hover:bg-slate-100 border-slate-200 text-slate-800';

          if (answered) {
            if (i === challenge.correct) {
              btnStyle = 'bg-emerald-600 border-emerald-600 text-white font-semibold';
            } else if (i === selected) {
              btnStyle = 'bg-rose-50 border-rose-300 text-rose-700';
            } else {
              btnStyle = 'bg-slate-50 border-slate-100 text-slate-400 opacity-50';
            }
          }

          return (
            <button
              key={i}
              onClick={() => handleAnswer(i)}
              disabled={answered}
              className={`flex items-center justify-between px-4 py-3 rounded-xl border text-sm font-medium transition-all text-left ${btnStyle} btn-press`}
            >
              <div className="flex items-center gap-3">
                <span className={`w-6 h-6 rounded-lg text-xs font-bold flex items-center justify-center ${
                  answered && i === challenge.correct ? 'bg-white/20 text-white' : 'bg-slate-200/80 text-slate-600'
                }`}>
                  {String.fromCharCode(65 + i)}
                </span>
                <span>{opt}</span>
              </div>
              {answered && i === challenge.correct && (
                <Check size={18} strokeWidth={2.5} className="text-white" />
              )}
            </button>
          );
        })}
      </div>

      {answered && (
        <motion.div
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          className={`mt-4 p-4 rounded-xl text-xs flex items-start gap-3 border ${
            selected === challenge.correct
              ? 'bg-emerald-50 border-emerald-200 text-emerald-800'
              : 'bg-rose-50 border-rose-200 text-rose-800'
          }`}
        >
          <div className="mt-0.5 font-bold">
            {selected === challenge.correct ? 'Tepat!' : 'Penyelesaian:'}
          </div>
          <div>{challenge.explanation}</div>
        </motion.div>
      )}
    </div>
  );
}

function TopicCard({ topic, progress }) {
  const cfg = TOPIC_CONFIG[topic.id] || TOPIC_CONFIG.statistika;
  const Icon = cfg.icon;

  const topicProgress = progress.completedLessons.filter(l => l.startsWith(topic.id)).length;
  const totalLessons = 4;
  const pct = Math.round((topicProgress / totalLessons) * 100);
  const quizDone = !!progress.quizScores[topic.id];
  const quizScore = progress.quizScores[topic.id];

  return (
    <div className="rounded-2xl bg-white border border-slate-200/90 shadow-xs p-6 flex flex-col justify-between card-interactive h-full">
      <div>
        {/* Header */}
        <div className="flex items-center justify-between mb-4">
          <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${cfg.badgeBg} border`}>
            <Icon size={22} strokeWidth={2} />
          </div>
          <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-slate-100 text-slate-600">
            {topic.category}
          </span>
        </div>

        {/* Title & Desc */}
        <h3 className="text-lg font-bold text-slate-900 mb-1">
          {topic.title}
        </h3>
        <p className="text-xs text-slate-500 leading-relaxed mb-5">
          {topic.desc}
        </p>
      </div>

      <div>
        {/* Progress Bar */}
        <div className="mb-5 pt-4 border-t border-slate-100">
          <div className="flex items-center justify-between text-xs font-medium mb-1.5">
            <span className="text-slate-500">Progres Pembelajaran</span>
            <span className="font-bold text-slate-800">{pct}%</span>
          </div>
          <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
            <div
              className={`h-full rounded-full transition-all duration-500 ${cfg.barColor}`}
              style={{ width: `${pct}%` }}
            />
          </div>
        </div>

        {/* Quiz badge if completed */}
        {quizDone && (
          <div className="flex items-center justify-between px-3 py-2 rounded-xl bg-slate-50 border border-slate-200/80 mb-4 text-xs">
            <span className="text-slate-600 font-medium">Nilai Kuis</span>
            <span className="font-bold text-slate-900">
              {quizScore.score} / {quizScore.total * 100} XP
            </span>
          </div>
        )}

        {/* Buttons */}
        <div className="flex items-center gap-2">
          <Link
            to={`/learn/${topic.id}`}
            className={`flex-1 py-2.5 px-4 rounded-xl text-xs font-bold tracking-tight text-center flex items-center justify-center gap-1.5 transition-colors ${cfg.btnColor} btn-press shadow-xs`}
          >
            <span>Mulai Belajar</span>
            <ArrowRight size={14} />
          </Link>
          <Link
            to={`/quiz/${topic.id}`}
            className="py-2.5 px-4 rounded-xl text-xs font-bold text-slate-700 bg-slate-100 hover:bg-slate-200/80 transition-colors btn-press"
          >
            Kuis
          </Link>
        </div>
      </div>
    </div>
  );
}

export default function Dashboard() {
  const [progress, setProgress] = useState(getProgress());

  useEffect(() => {
    setProgress(getProgress());
  }, []);

  const overall = getOverallProgress(progress);

  return (
    <div className="space-y-8">
      {/* Welcome & Progress Overview Banner */}
      <section className="rounded-3xl bg-slate-50 border border-slate-200/80 p-6 sm:p-8">
        <div className="max-w-2xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-slate-200 text-xs font-semibold text-slate-600 mb-4 shadow-2xs">
            <span className="w-2 h-2 rounded-full bg-indigo-600 inline-block" />
            <span>Matematika Interaktif SMA / SMK</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight mb-2">
            Selamat Datang di MathQuest
          </h1>
          <p className="text-sm sm:text-base text-slate-600 leading-relaxed font-normal mb-6">
            Pahami konsep matematika secara visual, interaktif, dan bertahap. Tiga materi utama siap dipelajari dengan simulasi grafik dan kuis langsung.
          </p>

          {/* Overall Progress Progress Bar */}
          <div className="bg-white rounded-2xl p-4 border border-slate-200/80 shadow-2xs">
            <div className="flex items-center justify-between text-xs font-semibold mb-2">
              <span className="text-slate-600">Progres Belajar Keseluruhan</span>
              <span className="text-indigo-600 font-bold">{overall}% Selesai</span>
            </div>
            <div className="w-full h-2.5 bg-slate-100 rounded-full overflow-hidden">
              <div 
                className="h-full bg-indigo-600 rounded-full transition-all duration-700" 
                style={{ width: `${overall}%` }} 
              />
            </div>
            <div className="text-[11px] text-slate-400 mt-2 font-medium">
              {progress.completedLessons.length} dari 12 tahapan materi telah diselesaikan
            </div>
          </div>
        </div>
      </section>

      {/* Metrics Row (4 Cards) */}
      <section className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
        <div className="rounded-2xl bg-white border border-slate-200/90 p-4 sm:p-5 shadow-xs">
          <div className="flex items-center justify-between text-slate-400 mb-2">
            <span className="text-xs font-semibold text-slate-500">Total Poin</span>
            <div className="w-8 h-8 rounded-lg bg-indigo-50 text-indigo-600 flex items-center justify-center">
              <Sparkles size={16} />
            </div>
          </div>
          <div className="text-2xl sm:text-3xl font-extrabold text-slate-900 font-mono tracking-tight">
            {progress.xp}
          </div>
          <div className="text-xs text-slate-400 mt-1 font-medium">XP Terkumpul</div>
        </div>

        <div className="rounded-2xl bg-white border border-slate-200/90 p-4 sm:p-5 shadow-xs">
          <div className="flex items-center justify-between text-slate-400 mb-2">
            <span className="text-xs font-semibold text-slate-500">Kelengkapan</span>
            <div className="w-8 h-8 rounded-lg bg-sky-50 text-sky-600 flex items-center justify-center">
              <BarChart3 size={16} />
            </div>
          </div>
          <div className="text-2xl sm:text-3xl font-extrabold text-slate-900 font-mono tracking-tight">
            {overall}%
          </div>
          <div className="text-xs text-slate-400 mt-1 font-medium">Kurikulum Selesai</div>
        </div>

        <div className="rounded-2xl bg-white border border-slate-200/90 p-4 sm:p-5 shadow-xs">
          <div className="flex items-center justify-between text-slate-400 mb-2">
            <span className="text-xs font-semibold text-slate-500">Streak Harian</span>
            <div className="w-8 h-8 rounded-lg bg-amber-50 text-amber-600 flex items-center justify-center">
              <Flame size={16} />
            </div>
          </div>
          <div className="text-2xl sm:text-3xl font-extrabold text-slate-900 font-mono tracking-tight">
            {progress.streak}
          </div>
          <div className="text-xs text-slate-400 mt-1 font-medium">Hari Berturut-turut</div>
        </div>

        <div className="rounded-2xl bg-white border border-slate-200/90 p-4 sm:p-5 shadow-xs">
          <div className="flex items-center justify-between text-slate-400 mb-2">
            <span className="text-xs font-semibold text-slate-500">Pencapaian</span>
            <div className="w-8 h-8 rounded-lg bg-emerald-50 text-emerald-600 flex items-center justify-center">
              <Award size={16} />
            </div>
          </div>
          <div className="text-2xl sm:text-3xl font-extrabold text-slate-900 font-mono tracking-tight">
            {progress.badges?.length || 0}
          </div>
          <div className="text-xs text-slate-400 mt-1 font-medium">Lencana Diraih</div>
        </div>
      </section>

      {/* Daily Challenge Card */}
      <section>
        <DailyChallengeSection />
      </section>

      {/* 3 Core Material Cards */}
      <section className="space-y-4">
        <div className="flex items-center justify-between border-b border-slate-100 pb-3">
          <div>
            <h2 className="text-xl font-bold text-slate-900">
              Materi Pembelajaran Utama
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              Pilih materi untuk memulai pembelajaran bertahap dan simulasi interaktif
            </p>
          </div>
          <span className="text-xs font-semibold px-3 py-1 rounded-full bg-slate-100 text-slate-600 hidden sm:inline-block">
            3 Materi Lengkap
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {TOPICS.map(topic => (
            <TopicCard key={topic.id} topic={topic} progress={progress} />
          ))}
        </div>
      </section>
    </div>
  );
}
