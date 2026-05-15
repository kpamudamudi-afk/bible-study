import { NextRequest, NextResponse } from 'next/server';
import db from '@/lib/db';
import { getCurrentUser } from '@/lib/auth';
import { generateId } from '@/lib/utils';

export async function GET(req: NextRequest) {
  try {
    const user = await getCurrentUser();
    if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

    const { searchParams } = new URL(req.url);
    const pesertaId = searchParams.get('pesertaId');

    let query = 'SELECT * FROM character_assessments WHERE 1=1';
    const params: string[] = [];

    if (pesertaId) { query += ' AND pesertaId = ?'; params.push(pesertaId); }
    if (user.role === 'PEMBIMBING') { query += ' AND mentorId = ?'; params.push(user.id); }
    query += ' ORDER BY createdAt DESC';

    const assessments = db.prepare(query).all(...params);
    return NextResponse.json({ assessments });
  } catch (error) {
    console.error('Get assessments error:', error);
    return NextResponse.json({ error: 'Server error' }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const user = await getCurrentUser();
    if (!user || !['PEMBIMBING', 'ADMIN'].includes(user.role)) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { pesertaId, consistency, activity, service, devotion, memorization, notes } = await req.json();
    if (!pesertaId) return NextResponse.json({ error: 'pesertaId wajib' }, { status: 400 });

    const id = generateId();
    db.prepare(
      `INSERT INTO character_assessments (id, mentorId, pesertaId, consistency, activity, service, devotion, memorization, notes) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`
    ).run(id, user.id, pesertaId, consistency || 0, activity || 0, service || 0, devotion || 0, memorization || 0, notes || '');

    return NextResponse.json({ id, message: 'Penilaian karakter berhasil disimpan' }, { status: 201 });
  } catch (error) {
    console.error('Create assessment error:', error);
    return NextResponse.json({ error: 'Server error' }, { status: 500 });
  }
}
