import { NextRequest, NextResponse } from 'next/server';
import db from '@/lib/db';
import { getCurrentUser } from '@/lib/auth';
import { generateId } from '@/lib/utils';

export async function GET() {
  try {
    const user = await getCurrentUser();
    if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

    const reminders = db.prepare(
      'SELECT * FROM reminders WHERE targetId = ? OR sentBy = ? ORDER BY createdAt DESC LIMIT 20'
    ).all(user.id, user.id);

    return NextResponse.json({ reminders });
  } catch (error) {
    console.error('Get reminders error:', error);
    return NextResponse.json({ error: 'Server error' }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const user = await getCurrentUser();
    if (!user || !['PEMBIMBING', 'PENGAJAR', 'ADMIN'].includes(user.role)) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { targetId, type, message, scheduledAt } = await req.json();
    if (!type || !message) {
      return NextResponse.json({ error: 'Tipe dan pesan wajib' }, { status: 400 });
    }

    const id = generateId();
    db.prepare(
      'INSERT INTO reminders (id, sentBy, targetId, type, message, scheduledAt, status) VALUES (?, ?, ?, ?, ?, ?, ?)'
    ).run(id, user.id, targetId || 'all', type, message, scheduledAt || new Date().toISOString(), 'sent');

    return NextResponse.json({ id, message: 'Reminder berhasil dikirim' }, { status: 201 });
  } catch (error) {
    console.error('Create reminder error:', error);
    return NextResponse.json({ error: 'Server error' }, { status: 500 });
  }
}
