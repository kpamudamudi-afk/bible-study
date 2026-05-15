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
    const category = searchParams.get('category');

    let query = `SELECT m.*, c.title as className FROM materials m 
      LEFT JOIN classes c ON m.classId = c.id WHERE 1=1`;
    const params: string[] = [];

    if (classId) { query += ' AND m.classId = ?'; params.push(classId); }
    if (category) { query += ' AND m.category = ?'; params.push(category); }

    query += ' ORDER BY m.orderNum ASC, m.createdAt DESC';
    const materials = db.prepare(query).all(...params);

    return NextResponse.json({ materials });
  } catch (error) {
    console.error('Get materials error:', error);
    return NextResponse.json({ error: 'Server error' }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const user = await getCurrentUser();
    if (!user || !['ADMIN', 'PENGAJAR'].includes(user.role)) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { title, description, type, content, fileUrl, category, classId, order, duration } = await req.json();

    if (!title || !type || !category || !classId) {
      return NextResponse.json({ error: 'Data tidak lengkap' }, { status: 400 });
    }

    const id = generateId();
    db.prepare(
      `INSERT INTO materials (id, title, description, type, content, fileUrl, category, classId, orderNum, duration, isApproved)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
    ).run(id, title, description || null, type, content || null, fileUrl || null, category, classId, order || 0, duration || null, user.role === 'ADMIN' ? 1 : 0);

    return NextResponse.json({ id, message: 'Materi berhasil ditambahkan' }, { status: 201 });
  } catch (error) {
    console.error('Create material error:', error);
    return NextResponse.json({ error: 'Server error' }, { status: 500 });
  }
}
