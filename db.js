const Database = require('better-sqlite3');
const path = require('path');

const dbPath = path.resolve(__dirname, 'database.sqlite');
const db = new Database(dbPath);

const init = db.prepare(`
  CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    email TEXT NOT NULL UNIQUE,
    password_hash TEXT NOT NULL,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  )
`).run();

const createUser = (name, email, passwordHash) => {
  const stmt = db.prepare('INSERT INTO users (name, email, password_hash) VALUES (?, ?, ?)');
  const info = stmt.run(name, email, passwordHash);
  return findUserById(info.lastInsertRowid);
};

const findUserByEmail = (email) => {
  return db.prepare('SELECT id, name, email, password_hash, created_at FROM users WHERE email = ?').get(email);
};

const findUserById = (id) => {
  return db.prepare('SELECT id, name, email, created_at FROM users WHERE id = ?').get(id);
};

module.exports = {
  createUser,
  findUserByEmail,
  findUserById,
};
