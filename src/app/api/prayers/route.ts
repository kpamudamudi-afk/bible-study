import { NextRequest, NextResponse } from 'next/server';
import db from '@/lib/db';
import { generateId } from '@/lib/utils';
import { getCurrentUser } from '@/lib/auth';
import { seedDatabase } from '@/lib/seed';

export async function GET() {
  try {
    seedDatabase();
    const user = await getCurrentUser();
    if (!user || user.role !== 'ADMIN') {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const prayers = db.prepare('SELECT * FROM prayers ORDER BY createdAt DESC').all();
    return NextResponse.json({ prayers });
  } catch (error) {
    console.error('Get prayers error:', error);
    return NextResponse.json({ error: 'Server error' }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    seedDatabase();
    const { name, email, phone, subject, content } = await req.json();

    if (!name || !subject || !content) {
      return NextResponse.json({ error: 'Nama, subjek, dan isi doa wajib diisi' }, { status: 400 });
    }

    const user = await getCurrentUser();
    const id = generateId();

    db.prepare(
      'INSERT INTO prayers (id, name, email, phone, subject, content, userId) VALUES (?, ?, ?, ?, ?, ?, ?)'
    ).run(id, name, email || null, phone || null, subject, content, user?.id || null);

    return NextResponse.json({ message: 'Permintaan doa berhasil dikirim', id }, { status: 201 });
  } catch (error) {
    console.error('Create prayer error:', error);
    return NextResponse.json({ error: 'Server error' }, { status: 500 });
  }
}
