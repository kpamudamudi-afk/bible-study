import { NextRequest, NextResponse } from 'next/server';
import db from '@/lib/db';
import { getCurrentUser } from '@/lib/auth';
import { generateId } from '@/lib/utils';
import { seedDatabase } from '@/lib/seed';

export async function GET(req: NextRequest) {
  try {
    seedDatabase();
    const { searchParams } = new URL(req.url);
    const type = searchParams.get('type');

    let query = 'SELECT * FROM content_items WHERE isPublished = 1';
    const params: string[] = [];

    if (type) { query += ' AND type = ?'; params.push(type); }
    query += ' ORDER BY createdAt DESC';

    const items = db.prepare(query).all(...params);
    return NextResponse.json({ items });
  } catch (error) {
    console.error('Get content error:', error);
    return NextResponse.json({ error: 'Server error' }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const user = await getCurrentUser();
    if (!user || !['ADMIN', 'PENGAJAR'].includes(user.role)) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { title, type, content, mediaUrl, thumbnail, author } = await req.json();
    if (!title || !type) {
      return NextResponse.json({ error: 'Judul dan tipe wajib' }, { status: 400 });
    }

    const id = generateId();
    db.prepare(
      'INSERT INTO content_items (id, title, type, content, mediaUrl, thumbnail, author) VALUES (?, ?, ?, ?, ?, ?, ?)'
    ).run(id, title, type, content || null, mediaUrl || null, thumbnail || null, author || user.name);

    return NextResponse.json({ id, message: 'Konten berhasil ditambahkan' }, { status: 201 });
  } catch (error) {
    console.error('Create content error:', error);
    return NextResponse.json({ error: 'Server error' }, { status: 500 });
  }
}
