import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Sparkles, Flame, LayoutDashboard, Award, Menu, X, ChevronRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { getProgress } from '../utils/progress';

export default function Navbar() {
  const location = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [progress, setProgress] = useState(getProgress());

  useEffect(() => {
    const handleStorage = () => setProgress(getProgress());
    window.addEventListener('storage', handleStorage);
    const interval = setInterval(handleStorage, 1000);
    return () => {
      window.removeEventListener('storage', handleStorage);
      clearInterval(interval);
    };
  }, []);

  const navLinks = [
    { to: '/', label: 'Beranda', icon: LayoutDashboard },
    { to: '/progress', label: 'Progres & Lencana', icon: Award },
  ];

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-slate-100 shadow-[0_1px_3px_rgba(0,0,0,0.03)]">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
        
        {/* Brand Logo */}
        <Link to="/" className="flex items-center gap-3 group">
          <div className="w-9 h-9 rounded-xl bg-indigo-600 text-white flex items-center justify-center font-bold text-sm shadow-sm group-hover:bg-indigo-700 transition-colors">
            MQ
          </div>
          <div className="flex flex-col">
            <span className="font-bold text-base tracking-tight text-slate-900 group-hover:text-indigo-600 transition-colors">
              MathQuest
            </span>
            <span className="text-[11px] text-slate-400 font-medium">Pembelajaran SMA/SMK</span>
          </div>
        </Link>

        {/* Desktop Navigation Links */}
        <nav className="hidden md:flex items-center gap-1">
          {navLinks.map(({ to, label, icon: Icon }) => {
            const isActive = location.pathname === to;
            return (
              <Link
                key={to}
                to={to}
                className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-semibold transition-all ${
                  isActive
                    ? 'text-indigo-600 bg-indigo-50/80 font-bold'
                    : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
                }`}
              >
                <Icon size={15} strokeWidth={isActive ? 2.5 : 2} className={isActive ? 'text-indigo-600' : 'text-slate-400'} />
                {label}
              </Link>
            );
          })}
        </nav>

        {/* Stats & Gamification Badges */}
        <div className="hidden sm:flex items-center gap-2.5">
          {/* Streak */}
          <div 
            title="Streak Belajar Harian"
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-amber-50 border border-amber-200/80 text-amber-800 text-xs font-semibold shadow-xs"
          >
            <Flame size={15} className="text-amber-500 fill-amber-500" />
            <span>{progress.streak} Hari</span>
          </div>

          {/* XP */}
          <div 
            title="Total Skor XP"
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-indigo-50 border border-indigo-200/80 text-indigo-700 text-xs font-semibold shadow-xs"
          >
            <Sparkles size={15} className="text-indigo-600 fill-indigo-200" />
            <span>{progress.xp} XP</span>
          </div>
        </div>

        {/* Mobile Toggle */}
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="md:hidden p-2 rounded-xl text-slate-600 hover:bg-slate-100 transition-colors"
          aria-label="Menu"
        >
          {mobileOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="md:hidden border-t border-slate-100 bg-white px-4 py-3 space-y-2 overflow-hidden shadow-lg"
          >
            {navLinks.map(({ to, label, icon: Icon }) => (
              <Link
                key={to}
                to={to}
                onClick={() => setMobileOpen(false)}
                className={`flex items-center justify-between p-3 rounded-xl text-sm font-semibold transition-colors ${
                  location.pathname === to
                    ? 'bg-indigo-50 text-indigo-600'
                    : 'text-slate-700 hover:bg-slate-50'
                }`}
              >
                <div className="flex items-center gap-3">
                  <Icon size={18} className={location.pathname === to ? 'text-indigo-600' : 'text-slate-400'} />
                  {label}
                </div>
                <ChevronRight size={16} className="text-slate-300" />
              </Link>
            ))}

            <div className="pt-2 border-t border-slate-100 flex items-center gap-2">
              <div className="flex-1 flex items-center justify-center gap-2 py-2 rounded-xl bg-amber-50 text-amber-800 text-xs font-semibold">
                <Flame size={15} className="text-amber-500 fill-amber-500" />
                <span>{progress.streak} Hari Berturut</span>
              </div>
              <div className="flex-1 flex items-center justify-center gap-2 py-2 rounded-xl bg-indigo-50 text-indigo-700 text-xs font-semibold">
                <Sparkles size={15} className="text-indigo-600" />
                <span>{progress.xp} XP</span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
