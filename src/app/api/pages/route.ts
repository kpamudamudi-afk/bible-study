import { NextRequest, NextResponse } from 'next/server';
import db from '@/lib/db';
import { getCurrentUser } from '@/lib/auth';
import { generateId } from '@/lib/utils';
import { seedDatabase } from '@/lib/seed';

export async function GET(req: NextRequest) {
  try {
    seedDatabase();
    const { searchParams } = new URL(req.url);
    const section = searchParams.get('section');

    let query = 'SELECT * FROM pages WHERE isPublished = 1';
    const params: string[] = [];

    if (section) { query += ' AND section = ?'; params.push(section); }
    query += ' ORDER BY orderNum ASC';

    const pages = db.prepare(query).all(...params);
    return NextResponse.json({ pages });
  } catch (error) {
    console.error('Get pages error:', error);
    return NextResponse.json({ error: 'Server error' }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const user = await getCurrentUser();
    if (!user || user.role !== 'ADMIN') {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { slug, title, content, section, order } = await req.json();
    if (!slug || !title || !content || !section) {
      return NextResponse.json({ error: 'Data tidak lengkap' }, { status: 400 });
    }

    const id = generateId();
    db.prepare(
      'INSERT INTO pages (id, slug, title, content, section, orderNum) VALUES (?, ?, ?, ?, ?, ?)'
    ).run(id, slug, title, content, section, order || 0);

    return NextResponse.json({ id, message: 'Halaman berhasil dibuat' }, { status: 201 });
  } catch (error) {
    console.error('Create page error:', error);
    return NextResponse.json({ error: 'Server error' }, { status: 500 });
  }
}

export async function PUT(req: NextRequest) {
  try {
    const user = await getCurrentUser();
    if (!user || user.role !== 'ADMIN') {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { id, title, content, section, isPublished, order } = await req.json();
    if (!id) {
      return NextResponse.json({ error: 'ID wajib' }, { status: 400 });
    }

    db.prepare(
      `UPDATE pages SET title = COALESCE(?, title), content = COALESCE(?, content), 
       section = COALESCE(?, section), isPublished = COALESCE(?, isPublished), 
       orderNum = COALESCE(?, orderNum), updatedAt = datetime('now') WHERE id = ?`
    ).run(title, content, section, isPublished, order, id);

    return NextResponse.json({ message: 'Halaman berhasil diperbarui' });
  } catch (error) {
    console.error('Update page error:', error);
    return NextResponse.json({ error: 'Server error' }, { status: 500 });
  }
}
