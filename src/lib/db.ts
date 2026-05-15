import Database from 'better-sqlite3';
import path from 'path';

const dbPath = path.join(process.cwd(), 'prisma', 'dev.db');
const db = new Database(dbPath);

// Enable WAL mode for better performance
db.pragma('journal_mode = WAL');
db.pragma('foreign_keys = ON');

// Initialize database tables
db.exec(`
  CREATE TABLE IF NOT EXISTS users (
    id TEXT PRIMARY KEY,
    email TEXT UNIQUE NOT NULL,
    password TEXT NOT NULL,
    name TEXT NOT NULL,
    role TEXT DEFAULT 'PESERTA',
    avatar TEXT,
    phone TEXT,
    church TEXT,
    bio TEXT,
    verified INTEGER DEFAULT 0,
    createdAt TEXT DEFAULT (datetime('now')),
    updatedAt TEXT DEFAULT (datetime('now'))
  );

  CREATE TABLE IF NOT EXISTS classes (
    id TEXT PRIMARY KEY,
    title TEXT NOT NULL,
    description TEXT,
    topic TEXT NOT NULL,
    level TEXT NOT NULL,
    batch TEXT,
    community TEXT,
    schedule TEXT,
    startDate TEXT,
    endDate TEXT,
    maxStudents INTEGER DEFAULT 50,
    isActive INTEGER DEFAULT 1,
    thumbnail TEXT,
    teacherId TEXT,
    mentorId TEXT,
    createdAt TEXT DEFAULT (datetime('now')),
    updatedAt TEXT DEFAULT (datetime('now')),
    FOREIGN KEY (teacherId) REFERENCES users(id),
    FOREIGN KEY (mentorId) REFERENCES users(id)
  );

  CREATE TABLE IF NOT EXISTS enrollments (
    id TEXT PRIMARY KEY,
    userId TEXT NOT NULL,
    classId TEXT NOT NULL,
    progress REAL DEFAULT 0,
    status TEXT DEFAULT 'ACTIVE',
    joinedAt TEXT DEFAULT (datetime('now')),
    FOREIGN KEY (userId) REFERENCES users(id),
    FOREIGN KEY (classId) REFERENCES classes(id),
    UNIQUE(userId, classId)
  );

  CREATE TABLE IF NOT EXISTS materials (
    id TEXT PRIMARY KEY,
    title TEXT NOT NULL,
    description TEXT,
    type TEXT NOT NULL,
    content TEXT,
    fileUrl TEXT,
    category TEXT NOT NULL,
    orderNum INTEGER DEFAULT 0,
    isApproved INTEGER DEFAULT 0,
    duration INTEGER,
    classId TEXT NOT NULL,
    createdAt TEXT DEFAULT (datetime('now')),
    updatedAt TEXT DEFAULT (datetime('now')),
    FOREIGN KEY (classId) REFERENCES classes(id)
  );

  CREATE TABLE IF NOT EXISTS material_progress (
    id TEXT PRIMARY KEY,
    userId TEXT NOT NULL,
    materialId TEXT NOT NULL,
    completed INTEGER DEFAULT 0,
    timeSpent INTEGER DEFAULT 0,
    lastAccess TEXT DEFAULT (datetime('now')),
    FOREIGN KEY (materialId) REFERENCES materials(id),
    UNIQUE(userId, materialId)
  );

  CREATE TABLE IF NOT EXISTS quizzes (
    id TEXT PRIMARY KEY,
    title TEXT NOT NULL,
    description TEXT,
    classId TEXT NOT NULL,
    passingScore REAL DEFAULT 70,
    timeLimit INTEGER,
    isActive INTEGER DEFAULT 1,
    createdAt TEXT DEFAULT (datetime('now')),
    FOREIGN KEY (classId) REFERENCES classes(id)
  );

  CREATE TABLE IF NOT EXISTS quiz_questions (
    id TEXT PRIMARY KEY,
    quizId TEXT NOT NULL,
    question TEXT NOT NULL,
    options TEXT NOT NULL,
    answer TEXT NOT NULL,
    points INTEGER DEFAULT 1,
    FOREIGN KEY (quizId) REFERENCES quizzes(id)
  );

  CREATE TABLE IF NOT EXISTS quiz_submissions (
    id TEXT PRIMARY KEY,
    quizId TEXT NOT NULL,
    userId TEXT NOT NULL,
    answers TEXT NOT NULL,
    score REAL NOT NULL,
    passed INTEGER NOT NULL,
    submittedAt TEXT DEFAULT (datetime('now')),
    FOREIGN KEY (quizId) REFERENCES quizzes(id),
    FOREIGN KEY (userId) REFERENCES users(id)
  );

  CREATE TABLE IF NOT EXISTS certificates (
    id TEXT PRIMARY KEY,
    userId TEXT NOT NULL,
    classId TEXT NOT NULL,
    certificateNo TEXT UNIQUE NOT NULL,
    qrCode TEXT,
    issuedAt TEXT DEFAULT (datetime('now')),
    template TEXT DEFAULT 'default',
    FOREIGN KEY (userId) REFERENCES users(id)
  );

  CREATE TABLE IF NOT EXISTS discussions (
    id TEXT PRIMARY KEY,
    title TEXT NOT NULL,
    content TEXT NOT NULL,
    classId TEXT NOT NULL,
    userId TEXT NOT NULL,
    isPinned INTEGER DEFAULT 0,
    isLocked INTEGER DEFAULT 0,
    createdAt TEXT DEFAULT (datetime('now')),
    updatedAt TEXT DEFAULT (datetime('now')),
    FOREIGN KEY (classId) REFERENCES classes(id),
    FOREIGN KEY (userId) REFERENCES users(id)
  );

  CREATE TABLE IF NOT EXISTS comments (
    id TEXT PRIMARY KEY,
    content TEXT NOT NULL,
    discussionId TEXT NOT NULL,
    userId TEXT NOT NULL,
    isApproved INTEGER DEFAULT 1,
    isReported INTEGER DEFAULT 0,
    reportReason TEXT,
    createdAt TEXT DEFAULT (datetime('now')),
    FOREIGN KEY (discussionId) REFERENCES discussions(id),
    FOREIGN KEY (userId) REFERENCES users(id)
  );

  CREATE TABLE IF NOT EXISTS prayers (
    id TEXT PRIMARY KEY,
    name TEXT NOT NULL,
    email TEXT,
    phone TEXT,
    subject TEXT NOT NULL,
    content TEXT NOT NULL,
    isRead INTEGER DEFAULT 0,
    response TEXT,
    userId TEXT,
    createdAt TEXT DEFAULT (datetime('now')),
    FOREIGN KEY (userId) REFERENCES users(id)
  );

  CREATE TABLE IF NOT EXISTS notifications (
    id TEXT PRIMARY KEY,
    title TEXT NOT NULL,
    message TEXT NOT NULL,
    type TEXT NOT NULL,
    targetId TEXT,
    isRead INTEGER DEFAULT 0,
    createdAt TEXT DEFAULT (datetime('now')),
    FOREIGN KEY (targetId) REFERENCES users(id)
  );

  CREATE TABLE IF NOT EXISTS pages (
    id TEXT PRIMARY KEY,
    slug TEXT UNIQUE NOT NULL,
    title TEXT NOT NULL,
    content TEXT NOT NULL,
    section TEXT NOT NULL,
    isPublished INTEGER DEFAULT 1,
    orderNum INTEGER DEFAULT 0,
    createdAt TEXT DEFAULT (datetime('now')),
    updatedAt TEXT DEFAULT (datetime('now'))
  );

  CREATE TABLE IF NOT EXISTS testimonies (
    id TEXT PRIMARY KEY,
    userId TEXT NOT NULL,
    content TEXT NOT NULL,
    isApproved INTEGER DEFAULT 0,
    createdAt TEXT DEFAULT (datetime('now')),
    FOREIGN KEY (userId) REFERENCES users(id)
  );

  CREATE TABLE IF NOT EXISTS content_items (
    id TEXT PRIMARY KEY,
    title TEXT NOT NULL,
    type TEXT NOT NULL,
    content TEXT,
    mediaUrl TEXT,
    thumbnail TEXT,
    author TEXT,
    isPublished INTEGER DEFAULT 1,
    createdAt TEXT DEFAULT (datetime('now')),
    updatedAt TEXT DEFAULT (datetime('now'))
  );
`);

export default db;
