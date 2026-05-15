import { NextRequest, NextResponse } from 'next/server';
import db from '@/lib/db';
import { getCurrentUser } from '@/lib/auth';
import { generateId } from '@/lib/utils';

export async function GET() {
  try {
    const user = await getCurrentUser();
    if (!user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const notifications = db.prepare(
      `SELECT * FROM notifications WHERE targetId = ? OR type = 'GLOBAL' ORDER BY createdAt DESC LIMIT 50`
    ).all(user.id);

    return NextResponse.json({ notifications });
  } catch (error) {
    console.error('Get notifications error:', error);
    return NextResponse.json({ error: 'Server error' }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const user = await getCurrentUser();
    if (!user || user.role !== 'ADMIN') {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { title, message, type, targetId } = await req.json();
    if (!title || !message || !type) {
      return NextResponse.json({ error: 'Data tidak lengkap' }, { status: 400 });
    }

    const id = generateId();
    db.prepare(
      'INSERT INTO notifications (id, title, message, type, targetId) VALUES (?, ?, ?, ?, ?)'
    ).run(id, title, message, type, targetId || null);

    return NextResponse.json({ id, message: 'Notifikasi berhasil dikirim' }, { status: 201 });
  } catch (error) {
    console.error('Create notification error:', error);
    return NextResponse.json({ error: 'Server error' }, { status: 500 });
  }
}
