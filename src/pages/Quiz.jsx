import React, { useState, useEffect, useRef, useCallback } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  ChevronLeft, 
  Check, 
  X, 
  ArrowRight, 
  RotateCcw, 
  Clock, 
  Sparkles, 
  Award,
  BookOpen
} from 'lucide-react';
import { TOPICS, QUIZ_DATA } from '../data/content';
import { getProgress, addXP, saveQuizScore } from '../utils/progress';
import { playSuccess, playError, playCelebrate } from '../utils/sounds';
import { launchConfetti } from '../utils/confetti';

const TIMER_SECONDS = 30;

function MinimalTimer({ timeLeft, total }) {
  const radius = 20;
  const circumference = 2 * Math.PI * radius;
  const fraction = timeLeft / total;
  const offset = circumference * (1 - fraction);
  const isUrgent = timeLeft <= 5;

  return (
    <div className="relative w-12 h-12 flex items-center justify-center shrink-0">
      <svg width="48" height="48" className="rotate-[-90deg]">
        <circle cx="24" cy="24" r={radius} fill="none" stroke="#F1F5F9" strokeWidth="3.5" />
        <circle
          cx="24" cy="24" r={radius}
          fill="none"
          stroke={isUrgent ? '#EF4444' : '#4F46E5'}
          strokeWidth="3.5"
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          style={{ transition: 'stroke-dashoffset 1s linear, stroke 0.3s' }}
        />
      </svg>
      <span className={`absolute font-bold text-xs ${isUrgent ? 'text-rose-600' : 'text-slate-800'}`}>
        {timeLeft}s
      </span>
    </div>
  );
}

function ResultScreen({ score, total, questions, answers, topicId, onRestart }) {
  const correct = answers.filter((a, i) => a === questions[i].correct).length;
  const wrong = total - correct;
  const pct = Math.round((correct / total) * 100);

  let predicate = '';
  if (pct >= 90) predicate = 'Sempurna! Pemahaman Luar Biasa';
  else if (pct >= 70) predicate = 'Bagus! Pemahaman Sangat Baik';
  else if (pct >= 50) predicate = 'Cukup Baik! Terus Tingkatkan';
  else predicate = 'Perlu Belajar Lebih Lanjut';

  useEffect(() => {
    if (pct >= 70) {
      launchConfetti();
      playCelebrate();
    }
    saveQuizScore(topicId, score, total);
  }, []);

  return (
    <div className="max-w-xl mx-auto space-y-6">
      <div className="rounded-3xl bg-white border border-slate-200/90 p-6 sm:p-8 text-center shadow-xs">
        <div className="w-14 h-14 rounded-2xl bg-indigo-50 text-indigo-600 flex items-center justify-center mx-auto mb-4 border border-indigo-100">
          <Award size={28} strokeWidth={2} />
        </div>

        <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
          Hasil Kuis
        </span>
        <h2 className="text-2xl font-extrabold text-slate-900 mt-1 mb-1">
          {predicate}
        </h2>
        <p className="text-xs text-slate-500 mb-6">
          Anda telah menyelesaikan seluruh {total} soal kuis materi ini
        </p>

        <div className="grid grid-cols-3 gap-3 p-4 rounded-2xl bg-slate-50 border border-slate-100 mb-6 text-center">
          <div>
            <div className="text-2xl sm:text-3xl font-extrabold text-indigo-600 font-mono">+{score}</div>
            <div className="text-[11px] font-semibold text-slate-500 mt-0.5">Total XP</div>
          </div>
          <div className="border-x border-slate-200">
            <div className="text-2xl sm:text-3xl font-extrabold text-slate-900 font-mono">{pct}%</div>
            <div className="text-[11px] font-semibold text-slate-500 mt-0.5">Akurasi</div>
          </div>
          <div>
            <div className="text-2xl sm:text-3xl font-extrabold text-emerald-600 font-mono">{correct}/{total}</div>
            <div className="text-[11px] font-semibold text-slate-500 mt-0.5">Benar</div>
          </div>
        </div>

        {/* Breakdown of questions */}
        <div className="text-left space-y-2 mb-6">
          <div className="text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
            Ringkasan Jawaban:
          </div>
          <div className="space-y-1.5 max-h-56 overflow-y-auto pr-1">
            {questions.map((q, i) => {
              const isCorrect = answers[i] === q.correct;
              return (
                <div
                  key={i}
                  className={`flex items-start gap-2.5 p-2.5 rounded-xl border text-xs ${
                    isCorrect ? 'bg-emerald-50/60 border-emerald-200 text-emerald-900' : 'bg-rose-50/60 border-rose-200 text-rose-900'
                  }`}
                >
                  <span className="shrink-0 mt-0.5">
                    {isCorrect ? (
                      <Check size={14} className="text-emerald-600 font-bold" />
                    ) : (
                      <X size={14} className="text-rose-500 font-bold" />
                    )}
                  </span>
                  <span className="flex-1 truncate">
                    Soal {i + 1}: {q.question}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={onRestart}
            className="flex-1 rounded-xl py-3 px-4 bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold flex items-center justify-center gap-2 transition-colors btn-press"
          >
            <RotateCcw size={15} />
            <span>Ulangi Kuis</span>
          </button>
          <Link
            to={`/learn/${topicId}`}
            className="flex-1 rounded-xl py-3 px-4 bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold flex items-center justify-center gap-2 transition-colors shadow-xs btn-press"
          >
            <BookOpen size={15} />
            <span>Kembali ke Materi</span>
          </Link>
        </div>
      </div>
    </div>
  );
}

export default function Quiz() {
  const { topicId } = useParams();
  const topic = TOPICS.find(t => t.id === topicId);
  const questions = QUIZ_DATA[topicId] || [];

  const [current, setCurrent] = useState(0);
  const [selected, setSelected] = useState(null);
  const [answered, setAnswered] = useState(false);
  const [timeLeft, setTimeLeft] = useState(TIMER_SECONDS);
  const [score, setScore] = useState(0);
  const [answers, setAnswers] = useState([]);
  const [showFeedback, setShowFeedback] = useState(false);
  const [feedbackType, setFeedbackType] = useState(null);
  const [quizDone, setQuizDone] = useState(false);
  const [started, setStarted] = useState(false);
  const timerRef = useRef(null);

  const q = questions[current];

  const handleAnswer = useCallback((idx) => {
    if (answered) return;
    clearInterval(timerRef.current);
    setSelected(idx);
    setAnswered(true);

    const isCorrect = idx === q.correct;
    const timeBonus = isCorrect ? Math.floor(timeLeft * 1.5) : 0;
    const baseScore = isCorrect ? 100 : 0;
    const totalGain = baseScore + timeBonus;

    if (isCorrect) {
      playSuccess();
      setFeedbackType('correct');
      setScore(s => s + totalGain);
      addXP(totalGain);
    } else {
      playError();
      setFeedbackType('wrong');
    }

    setShowFeedback(true);
    setAnswers(prev => [...prev, idx]);
  }, [answered, q, timeLeft]);

  useEffect(() => {
    if (!started || answered) return;
    timerRef.current = setInterval(() => {
      setTimeLeft(t => {
        if (t <= 1) {
          clearInterval(timerRef.current);
          handleAnswer(-1);
          return 0;
        }
        return t - 1;
      });
    }, 1000);
    return () => clearInterval(timerRef.current);
  }, [current, started, answered, handleAnswer]);

  const handleNext = () => {
    if (current < questions.length - 1) {
      setCurrent(c => c + 1);
      setSelected(null);
      setAnswered(false);
      setShowFeedback(false);
      setTimeLeft(TIMER_SECONDS);
    } else {
      setQuizDone(true);
    }
  };

  const handleRestart = () => {
    setCurrent(0);
    setSelected(null);
    setAnswered(false);
    setShowFeedback(false);
    setTimeLeft(TIMER_SECONDS);
    setScore(0);
    setAnswers([]);
    setQuizDone(false);
    setStarted(false);
  };

  if (!topic) {
    return (
      <div className="text-center py-20">
        <p className="text-sm text-slate-500 mb-4">Materi kuis tidak ditemukan.</p>
        <Link to="/" className="text-xs font-bold text-indigo-600 underline">Kembali ke Beranda</Link>
      </div>
    );
  }

  if (quizDone) {
    return (
      <ResultScreen
        score={score}
        total={questions.length}
        questions={questions}
        answers={answers}
        topicId={topicId}
        onRestart={handleRestart}
      />
    );
  }

  // Pre-quiz briefing screen
  if (!started) {
    return (
      <div className="max-w-lg mx-auto space-y-6">
        <div className="rounded-3xl bg-white border border-slate-200/90 p-8 sm:p-10 text-center shadow-xs">
          <div className="w-14 h-14 rounded-2xl bg-indigo-50 text-indigo-600 flex items-center justify-center mx-auto mb-4 border border-indigo-100">
            <Sparkles size={28} />
          </div>

          <span className="text-xs font-bold uppercase tracking-wider text-indigo-600">
            Kuis Materi
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight mt-1 mb-2">
            {topic.title}
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 mb-6 max-w-sm mx-auto leading-relaxed">
            Uji pemahaman Anda dengan batas waktu 30 detik per soal. Jawaban cepat dan benar akan mendapatkan bonus skor!
          </p>

          <div className="grid grid-cols-3 gap-3 p-4 rounded-2xl bg-slate-50 border border-slate-100 mb-8">
            <div>
              <div className="text-xl font-extrabold text-slate-900 font-mono">{questions.length}</div>
              <div className="text-[11px] font-medium text-slate-500 mt-0.5">Jumlah Soal</div>
            </div>
            <div className="border-x border-slate-200">
              <div className="text-xl font-extrabold text-slate-900 font-mono">30s</div>
              <div className="text-[11px] font-medium text-slate-500 mt-0.5">Waktu / Soal</div>
            </div>
            <div>
              <div className="text-xl font-extrabold text-indigo-600 font-mono">+{questions.length * 100}</div>
              <div className="text-[11px] font-medium text-slate-500 mt-0.5">Max XP</div>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <Link
              to={`/learn/${topicId}`}
              className="flex-1 rounded-xl py-3 px-4 bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold text-center transition-colors btn-press"
            >
              Baca Materi Dulu
            </Link>
            <button
              onClick={() => setStarted(true)}
              className="flex-1 rounded-xl py-3 px-4 bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold flex items-center justify-center gap-2 transition-colors shadow-xs btn-press"
            >
              <span>Mulai Kuis Sekarang</span>
              <ArrowRight size={14} />
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-xl mx-auto space-y-5">
      {/* Quiz Header & Timer */}
      <div className="flex items-center justify-between pb-3 border-b border-slate-100">
        <Link
          to="/"
          className="p-2 rounded-xl border border-slate-200 text-slate-500 hover:bg-slate-50 transition-colors"
        >
          <ChevronLeft size={18} />
        </Link>
        <div className="flex-1 mx-4">
          <div className="flex items-center justify-between text-xs font-semibold text-slate-500 mb-1.5">
            <span>Soal {current + 1} dari {questions.length}</span>
            <span className="text-indigo-600 font-bold">{score} XP</span>
          </div>
          <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
            <div
              className="h-full bg-indigo-600 transition-all duration-300"
              style={{ width: `${((current) / questions.length) * 100}%` }}
            />
          </div>
        </div>
        <MinimalTimer timeLeft={timeLeft} total={TIMER_SECONDS} />
      </div>

      {/* Question Card */}
      <div className="rounded-3xl bg-white border border-slate-200/90 p-6 sm:p-7 shadow-xs">
        <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">
          Soal Pilihan Ganda
        </span>
        <h3 className="text-base sm:text-lg font-bold text-slate-900 mt-1 mb-5 leading-relaxed">
          {q.question}
        </h3>

        <div className="space-y-2.5">
          {q.options.map((opt, i) => {
            let btnClass = 'bg-slate-50 hover:bg-slate-100 border-slate-200 text-slate-800';

            if (answered) {
              if (i === q.correct) {
                btnClass = 'bg-emerald-600 border-emerald-600 text-white font-semibold';
              } else if (i === selected) {
                btnClass = 'bg-rose-50 border-rose-300 text-rose-700';
              } else {
                btnClass = 'bg-slate-50 border-slate-100 text-slate-400 opacity-50';
              }
            }

            return (
              <button
                key={i}
                onClick={() => handleAnswer(i)}
                disabled={answered}
                className={`w-full flex items-center justify-between p-4 rounded-xl border text-xs sm:text-sm text-left transition-all ${btnClass} btn-press`}
              >
                <div className="flex items-center gap-3">
                  <span className={`w-6 h-6 rounded-lg text-xs font-bold flex items-center justify-center shrink-0 ${
                    answered && i === q.correct ? 'bg-white/20 text-white' : 'bg-slate-200/80 text-slate-700'
                  }`}>
                    {String.fromCharCode(65 + i)}
                  </span>
                  <span>{opt}</span>
                </div>
                {answered && i === q.correct && (
                  <Check size={18} strokeWidth={2.5} className="text-white shrink-0" />
                )}
              </button>
            );
          })}
        </div>

        {/* Answer Feedback */}
        {showFeedback && (
          <motion.div
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            className={`mt-4 p-4 rounded-xl text-xs flex items-start gap-2.5 border ${
              feedbackType === 'correct'
                ? 'bg-emerald-50 border-emerald-200 text-emerald-800'
                : 'bg-rose-50 border-rose-200 text-rose-800'
            }`}
          >
            <div className="font-bold shrink-0">
              {feedbackType === 'correct' ? 'Benar (+100 XP + Bonus):' : selected === -1 ? 'Waktu Habis:' : 'Jawaban Salah:'}
            </div>
            <div>{q.explanation}</div>
          </motion.div>
        )}

        {answered && (
          <div className="mt-5 pt-4 border-t border-slate-100 flex justify-end">
            <button
              onClick={handleNext}
              className="rounded-xl px-5 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold flex items-center gap-2 btn-press transition-colors shadow-xs"
            >
              <span>{current < questions.length - 1 ? 'Soal Berikutnya' : 'Lihat Hasil Kuis'}</span>
              <ArrowRight size={14} />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
