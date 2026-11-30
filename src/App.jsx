import React from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import Dashboard from './pages/Dashboard';
import Learn from './pages/Learn';
import Quiz from './pages/Quiz';
import Progress from './pages/Progress';
import Navbar from './components/Navbar';
import './index.css';

function AppRoutes() {
  const location = useLocation();
  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<Dashboard />} />
        <Route path="/learn/:topicId" element={<Learn />} />
        <Route path="/quiz/:topicId" element={<Quiz />} />
        <Route path="/progress" element={<Progress />} />
      </Routes>
    </AnimatePresence>
  );
}

export default function App() {
  return (
    <div className="min-h-screen bg-white text-slate-900 flex flex-col">
      <BrowserRouter>
        <Navbar />
        <main className="flex-1 w-full max-w-5xl mx-auto px-4 sm:px-6 py-6 sm:py-8">
          <AppRoutes />
        </main>
      </BrowserRouter>
    </div>
  );
}
