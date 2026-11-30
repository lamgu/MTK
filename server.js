// SQLite-backed progress server for MathQuest
// Run with: node server.js
// API available at http://localhost:3001/api/progress

import Database from 'better-sqlite3';
import { createServer } from 'http';
import { readFileSync } from 'fs';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const DB_PATH = join(__dirname, 'mathquest.db');

// Initialize database
const db = new Database(DB_PATH);

db.exec(`
  CREATE TABLE IF NOT EXISTS progress (
    id INTEGER PRIMARY KEY DEFAULT 1,
    xp INTEGER DEFAULT 0,
    streak INTEGER DEFAULT 0,
    last_study_date TEXT,
    completed_lessons TEXT DEFAULT '[]',
    quiz_scores TEXT DEFAULT '{}',
    badges TEXT DEFAULT '[]',
    daily_challenge_date TEXT,
    daily_challenge_completed INTEGER DEFAULT 0,
    updated_at TEXT DEFAULT (datetime('now'))
  );

  INSERT OR IGNORE INTO progress (id) VALUES (1);
`);

// CORS headers
function setCORS(res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, PUT, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  res.setHeader('Content-Type', 'application/json');
}

const server = createServer((req, res) => {
  setCORS(res);

  if (req.method === 'OPTIONS') {
    res.writeHead(204);
    res.end();
    return;
  }

  const url = new URL(req.url, `http://localhost:3001`);

  // GET /api/progress
  if (req.method === 'GET' && url.pathname === '/api/progress') {
    const row = db.prepare('SELECT * FROM progress WHERE id = 1').get();
    res.writeHead(200);
    res.end(JSON.stringify({
      xp: row.xp,
      streak: row.streak,
      lastStudyDate: row.last_study_date,
      completedLessons: JSON.parse(row.completed_lessons),
      quizScores: JSON.parse(row.quiz_scores),
      badges: JSON.parse(row.badges),
      dailyChallengeDate: row.daily_challenge_date,
      dailyChallengeCompleted: Boolean(row.daily_challenge_completed),
    }));
    return;
  }

  // PUT /api/progress
  if (req.method === 'PUT' && url.pathname === '/api/progress') {
    let body = '';
    req.on('data', chunk => body += chunk);
    req.on('end', () => {
      try {
        const data = JSON.parse(body);
        const stmt = db.prepare(`
          UPDATE progress SET
            xp = ?,
            streak = ?,
            last_study_date = ?,
            completed_lessons = ?,
            quiz_scores = ?,
            badges = ?,
            daily_challenge_date = ?,
            daily_challenge_completed = ?,
            updated_at = datetime('now')
          WHERE id = 1
        `);
        stmt.run(
          data.xp || 0,
          data.streak || 0,
          data.lastStudyDate || null,
          JSON.stringify(data.completedLessons || []),
          JSON.stringify(data.quizScores || {}),
          JSON.stringify(data.badges || []),
          data.dailyChallengeDate || null,
          data.dailyChallengeCompleted ? 1 : 0,
        );
        res.writeHead(200);
        res.end(JSON.stringify({ success: true }));
      } catch (e) {
        res.writeHead(400);
        res.end(JSON.stringify({ error: e.message }));
      }
    });
    return;
  }

  // POST /api/reset
  if (req.method === 'POST' && url.pathname === '/api/reset') {
    db.prepare(`UPDATE progress SET
      xp=0, streak=0, last_study_date=NULL,
      completed_lessons='[]', quiz_scores='{}', badges='[]',
      daily_challenge_date=NULL, daily_challenge_completed=0
      WHERE id=1`).run();
    res.writeHead(200);
    res.end(JSON.stringify({ success: true }));
    return;
  }

  res.writeHead(404);
  res.end(JSON.stringify({ error: 'Not found' }));
});

server.listen(3001, () => {
  console.log('🗄️  MathQuest SQLite server running at http://localhost:3001');
  console.log('📊  Database:', DB_PATH);
});
