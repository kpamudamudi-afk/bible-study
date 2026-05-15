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

    const progress = db.prepare(
      'SELECT * FROM spiritual_progress WHERE userId = ? ORDER BY createdAt DESC LIMIT 30'
    ).all(user.id);

    const memorization = db.prepare(
      'SELECT * FROM memorization WHERE userId = ? ORDER BY createdAt DESC'
    ).all(user.id);

    const journal = db.prepare(
      'SELECT * FROM reflection_journal WHERE userId = ? ORDER BY createdAt DESC LIMIT 10'
    ).all(user.id);

    return NextResponse.json({ progress, memorization, journal });
  } catch (error) {
    console.error('Get spiritual progress error:', error);
    return NextResponse.json({ error: 'Server error' }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const user = await getCurrentUser();
    if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

    const { type, data } = await req.json();
    const id = generateId();

    if (type === 'devotion') {
      db.prepare(
        'INSERT INTO spiritual_progress (id, userId, type, date, completed) VALUES (?, ?, ?, ?, ?)'
      ).run(id, user.id, 'devotion', new Date().toISOString(), 1);
    } else if (type === 'bible-reading') {
      db.prepare(
        'INSERT INTO spiritual_progress (id, userId, type, date, completed, detail) VALUES (?, ?, ?, ?, ?, ?)'
      ).run(id, user.id, 'bible-reading', new Date().toISOString(), 1, data?.passage || '');
    } else if (type === 'memorization') {
      db.prepare(
        'INSERT INTO memorization (id, userId, verse, status) VALUES (?, ?, ?, ?)'
      ).run(id, user.id, data?.verse || '', data?.status || 'progress');
    } else if (type === 'journal') {
      db.prepare(
        'INSERT INTO reflection_journal (id, userId, content, verse, mood) VALUES (?, ?, ?, ?, ?)'
      ).run(id, user.id, data?.content || '', data?.verse || '', data?.mood || 'grateful');
    }

    return NextResponse.json({ id, message: 'Progress disimpan' }, { status: 201 });
  } catch (error) {
    console.error('Create spiritual progress error:', error);
    return NextResponse.json({ error: 'Server error' }, { status: 500 });
  }
}
