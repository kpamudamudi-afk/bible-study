import { NextRequest, NextResponse } from 'next/server';
import db from '@/lib/db';
import { getCurrentUser } from '@/lib/auth';
import { generateId } from '@/lib/utils';
import { seedDatabase } from '@/lib/seed';

export async function GET(req: NextRequest) {
  try {
    seedDatabase();
    const { searchParams } = new URL(req.url);
    const topic = searchParams.get('topic');
    const level = searchParams.get('level');

    let query = `SELECT c.*, 
      u1.name as teacherName, u2.name as mentorName,
      (SELECT COUNT(*) FROM enrollments WHERE classId = c.id) as studentCount
      FROM classes c 
      LEFT JOIN users u1 ON c.teacherId = u1.id
      LEFT JOIN users u2 ON c.mentorId = u2.id
      WHERE c.isActive = 1`;
    const params: string[] = [];

    if (topic) { query += ' AND c.topic = ?'; params.push(topic); }
    if (level) { query += ' AND c.level = ?'; params.push(level); }

    query += ' ORDER BY c.createdAt DESC';
    const classes = db.prepare(query).all(...params);

    return NextResponse.json({ classes });
  } catch (error) {
    console.error('Get classes error:', error);
    return NextResponse.json({ error: 'Server error' }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const user = await getCurrentUser();
    if (!user || !['ADMIN', 'PENGAJAR'].includes(user.role)) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { title, description, topic, level, batch, community, schedule, startDate, endDate, maxStudents, teacherId, mentorId } = await req.json();

    if (!title || !topic || !level) {
      return NextResponse.json({ error: 'Judul, topik, dan level wajib diisi' }, { status: 400 });
    }

    const id = generateId();
    db.prepare(
      `INSERT INTO classes (id, title, description, topic, level, batch, community, schedule, startDate, endDate, maxStudents, teacherId, mentorId) 
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
    ).run(id, title, description || null, topic, level, batch || null, community || null, schedule || null, startDate || null, endDate || null, maxStudents || 50, teacherId || null, mentorId || null);

    return NextResponse.json({ id, message: 'Kelas berhasil dibuat' }, { status: 201 });
  } catch (error) {
    console.error('Create class error:', error);
    return NextResponse.json({ error: 'Server error' }, { status: 500 });
  }
}
