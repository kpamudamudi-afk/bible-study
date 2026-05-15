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

    let query = 'SELECT * FROM live_sessions WHERE 1=1';
    const params: string[] = [];
    if (classId) { query += ' AND classId = ?'; params.push(classId); }
    query += ' ORDER BY scheduledAt DESC';

    const sessions = db.prepare(query).all(...params);
    return NextResponse.json({ sessions });
  } catch (error) {
    console.error('Get live sessions error:', error);
    return NextResponse.json({ error: 'Server error' }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const user = await getCurrentUser();
    if (!user || !['PENGAJAR', 'ADMIN'].includes(user.role)) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { title, classId, platform, meetingLink, scheduledAt, duration, description } = await req.json();
    if (!title || !classId || !platform) {
      return NextResponse.json({ error: 'Data tidak lengkap' }, { status: 400 });
    }

    const id = generateId();
    db.prepare(
      'INSERT INTO live_sessions (id, title, classId, teacherId, platform, meetingLink, scheduledAt, duration, description, status) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)'
    ).run(id, title, classId, user.id, platform, meetingLink || '', scheduledAt || '', duration || 120, description || '', 'scheduled');

    return NextResponse.json({ id, message: 'Live session dijadwalkan' }, { status: 201 });
  } catch (error) {
    console.error('Create live session error:', error);
    return NextResponse.json({ error: 'Server error' }, { status: 500 });
  }
}
