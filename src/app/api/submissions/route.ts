import { NextRequest, NextResponse } from 'next/server';
import db from '@/lib/db';
import { getCurrentUser } from '@/lib/auth';
import { generateId } from '@/lib/utils';
import { seedDatabase } from '@/lib/seed';

export async function GET(req: NextRequest) {
  try {
    seedDatabase();
    const user = await getCurrentUser();
    if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

    const { searchParams } = new URL(req.url);
    const classId = searchParams.get('classId');

    let query: string;
    const params: string[] = [];

    if (['PENGAJAR', 'ADMIN'].includes(user.role)) {
      query = 'SELECT * FROM task_submissions WHERE 1=1';
      if (classId) { query += ' AND classId = ?'; params.push(classId); }
    } else {
      query = 'SELECT * FROM task_submissions WHERE userId = ?';
      params.push(user.id);
    }
    query += ' ORDER BY submittedAt DESC';

    const submissions = db.prepare(query).all(...params);
    return NextResponse.json({ submissions });
  } catch (error) {
    console.error('Get submissions error:', error);
    return NextResponse.json({ error: 'Server error' }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const user = await getCurrentUser();
    if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

    const { taskId, classId, content, fileUrl, type } = await req.json();
    if (!content && !fileUrl) {
      return NextResponse.json({ error: 'Konten atau file wajib diisi' }, { status: 400 });
    }

    const id = generateId();
    db.prepare(
      'INSERT INTO task_submissions (id, userId, taskId, classId, type, content, fileUrl, status, submittedAt) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)'
    ).run(id, user.id, taskId || '', classId || '', type || 'essay', content || '', fileUrl || '', 'submitted', new Date().toISOString());

    return NextResponse.json({ id, message: 'Tugas berhasil disubmit' }, { status: 201 });
  } catch (error) {
    console.error('Create submission error:', error);
    return NextResponse.json({ error: 'Server error' }, { status: 500 });
  }
}

export async function PUT(req: NextRequest) {
  try {
    const user = await getCurrentUser();
    if (!user || !['PENGAJAR', 'ADMIN'].includes(user.role)) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { id, score, feedback, developmentNote } = await req.json();
    if (!id) return NextResponse.json({ error: 'ID wajib' }, { status: 400 });

    db.prepare(
      `UPDATE task_submissions SET score = ?, feedback = ?, developmentNote = ?, status = 'graded', gradedAt = ? WHERE id = ?`
    ).run(score, feedback || '', developmentNote || '', new Date().toISOString(), id);

    return NextResponse.json({ message: 'Penilaian berhasil disimpan' });
  } catch (error) {
    console.error('Grade submission error:', error);
    return NextResponse.json({ error: 'Server error' }, { status: 500 });
  }
}
