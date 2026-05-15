import { NextRequest, NextResponse } from 'next/server';
import db from '@/lib/db';
import { getCurrentUser } from '@/lib/auth';
import { generateId } from '@/lib/utils';
import { seedDatabase } from '@/lib/seed';

export async function GET(req: NextRequest) {
  try {
    seedDatabase();
    const { searchParams } = new URL(req.url);
    const classId = searchParams.get('classId');

    let query = `SELECT d.*, u.name as userName, c.title as className,
      (SELECT COUNT(*) FROM comments WHERE discussionId = d.id) as commentCount
      FROM discussions d 
      LEFT JOIN users u ON d.userId = u.id
      LEFT JOIN classes c ON d.classId = c.id
      WHERE 1=1`;
    const params: string[] = [];

    if (classId) { query += ' AND d.classId = ?'; params.push(classId); }

    query += ' ORDER BY d.isPinned DESC, d.createdAt DESC';
    const discussions = db.prepare(query).all(...params);

    return NextResponse.json({ discussions });
  } catch (error) {
    console.error('Get discussions error:', error);
    return NextResponse.json({ error: 'Server error' }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const user = await getCurrentUser();
    if (!user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { title, content, classId } = await req.json();
    if (!title || !content || !classId) {
      return NextResponse.json({ error: 'Judul, konten, dan kelas wajib diisi' }, { status: 400 });
    }

    const id = generateId();
    db.prepare(
      'INSERT INTO discussions (id, title, content, classId, userId) VALUES (?, ?, ?, ?, ?)'
    ).run(id, title, content, classId, user.id);

    return NextResponse.json({ id, message: 'Diskusi berhasil dibuat' }, { status: 201 });
  } catch (error) {
    console.error('Create discussion error:', error);
    return NextResponse.json({ error: 'Server error' }, { status: 500 });
  }
}
