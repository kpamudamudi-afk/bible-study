import { NextRequest, NextResponse } from 'next/server';
import db from '@/lib/db';
import { getCurrentUser } from '@/lib/auth';
import { generateId } from '@/lib/utils';

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const classId = searchParams.get('classId');

    let query = 'SELECT * FROM quizzes WHERE isActive = 1';
    const params: string[] = [];
    if (classId) { query += ' AND classId = ?'; params.push(classId); }
    query += ' ORDER BY createdAt DESC';

    const quizzes = db.prepare(query).all(...params);
    return NextResponse.json({ quizzes });
  } catch (error) {
    console.error('Get quizzes error:', error);
    return NextResponse.json({ error: 'Server error' }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const user = await getCurrentUser();
    if (!user || !['ADMIN', 'PENGAJAR'].includes(user.role)) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { title, description, classId, passingScore, timeLimit, questions } = await req.json();
    if (!title || !classId) {
      return NextResponse.json({ error: 'Data tidak lengkap' }, { status: 400 });
    }

    const id = generateId();
    db.prepare(
      'INSERT INTO quizzes (id, title, description, classId, passingScore, timeLimit) VALUES (?, ?, ?, ?, ?, ?)'
    ).run(id, title, description || null, classId, passingScore || 70, timeLimit || null);

    // Insert questions if provided
    if (questions && Array.isArray(questions)) {
      const insertQ = db.prepare(
        'INSERT INTO quiz_questions (id, quizId, question, options, answer, points) VALUES (?, ?, ?, ?, ?, ?)'
      );
      for (const q of questions) {
        insertQ.run(generateId(), id, q.question, JSON.stringify(q.options), q.answer, q.points || 1);
      }
    }

    return NextResponse.json({ id, message: 'Kuis berhasil dibuat' }, { status: 201 });
  } catch (error) {
    console.error('Create quiz error:', error);
    return NextResponse.json({ error: 'Server error' }, { status: 500 });
  }
}
