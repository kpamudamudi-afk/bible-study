import { NextRequest, NextResponse } from 'next/server';
import db from '@/lib/db';
import { getCurrentUser } from '@/lib/auth';
import { generateId } from '@/lib/utils';

export async function GET() {
  try {
    const testimonies = db.prepare(
      `SELECT t.*, u.name as userName FROM testimonies t 
       LEFT JOIN users u ON t.userId = u.id 
       WHERE t.isApproved = 1 ORDER BY t.createdAt DESC`
    ).all();
    return NextResponse.json({ testimonies });
  } catch (error) {
    console.error('Get testimonies error:', error);
    return NextResponse.json({ error: 'Server error' }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const user = await getCurrentUser();
    if (!user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { content } = await req.json();
    if (!content) {
      return NextResponse.json({ error: 'Konten wajib diisi' }, { status: 400 });
    }

    const id = generateId();
    db.prepare('INSERT INTO testimonies (id, userId, content) VALUES (?, ?, ?)').run(id, user.id, content);

    return NextResponse.json({ id, message: 'Testimoni berhasil dikirim, menunggu persetujuan' }, { status: 201 });
  } catch (error) {
    console.error('Create testimony error:', error);
    return NextResponse.json({ error: 'Server error' }, { status: 500 });
  }
}
