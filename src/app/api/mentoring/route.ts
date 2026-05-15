import { NextRequest, NextResponse } from 'next/server';
import db from '@/lib/db';
import { getCurrentUser } from '@/lib/auth';
import { generateId } from '@/lib/utils';
import { seedDatabase } from '@/lib/seed';

export async function GET() {
  try {
    seedDatabase();
    const user = await getCurrentUser();
    if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

    const sessions = db.prepare(
      `SELECT * FROM mentoring_sessions WHERE mentorId = ? OR pesertaId = ? ORDER BY scheduledAt DESC`
    ).all(user.id, user.id);

    const notes = db.prepare(
      `SELECT * FROM mentoring_notes WHERE mentorId = ? ORDER BY createdAt DESC`
    ).all(user.id);

    return NextResponse.json({ sessions, notes });
  } catch (error) {
    console.error('Get mentoring error:', error);
    return NextResponse.json({ error: 'Server error' }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const user = await getCurrentUser();
    if (!user || !['PEMBIMBING', 'ADMIN'].includes(user.role)) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { pesertaId, type, scheduledAt, topic, note, category } = await req.json();

    if (note) {
      // Create mentoring note
      const id = generateId();
      db.prepare(
        'INSERT INTO mentoring_notes (id, mentorId, pesertaId, category, content, evaluation) VALUES (?, ?, ?, ?, ?, ?)'
      ).run(id, user.id, pesertaId, category || 'general', note, 'pending');
      return NextResponse.json({ id, message: 'Catatan berhasil disimpan' }, { status: 201 });
    } else {
      // Create mentoring session
      const id = generateId();
      db.prepare(
        'INSERT INTO mentoring_sessions (id, mentorId, pesertaId, type, scheduledAt, topic, status) VALUES (?, ?, ?, ?, ?, ?, ?)'
      ).run(id, user.id, pesertaId, type || 'video-call', scheduledAt, topic || '', 'scheduled');
      return NextResponse.json({ id, message: 'Sesi mentoring dijadwalkan' }, { status: 201 });
    }
  } catch (error) {
    console.error('Create mentoring error:', error);
    return NextResponse.json({ error: 'Server error' }, { status: 500 });
  }
}
