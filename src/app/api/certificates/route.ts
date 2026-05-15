import { NextRequest, NextResponse } from 'next/server';
import db from '@/lib/db';
import { getCurrentUser } from '@/lib/auth';
import { generateId, generateCertificateNo } from '@/lib/utils';

export async function GET() {
  try {
    const user = await getCurrentUser();
    if (!user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    let certificates;
    if (user.role === 'ADMIN') {
      certificates = db.prepare(
        `SELECT cert.*, u.name as userName, c.title as className FROM certificates cert
         LEFT JOIN users u ON cert.userId = u.id
         LEFT JOIN classes c ON cert.classId = c.id
         ORDER BY cert.issuedAt DESC`
      ).all();
    } else {
      certificates = db.prepare(
        `SELECT cert.*, c.title as className FROM certificates cert
         LEFT JOIN classes c ON cert.classId = c.id
         WHERE cert.userId = ? ORDER BY cert.issuedAt DESC`
      ).all(user.id);
    }

    return NextResponse.json({ certificates });
  } catch (error) {
    console.error('Get certificates error:', error);
    return NextResponse.json({ error: 'Server error' }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const user = await getCurrentUser();
    if (!user || user.role !== 'ADMIN') {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { userId, classId, template } = await req.json();
    if (!userId || !classId) {
      return NextResponse.json({ error: 'userId dan classId wajib' }, { status: 400 });
    }

    const id = generateId();
    const certificateNo = generateCertificateNo();

    db.prepare(
      'INSERT INTO certificates (id, userId, classId, certificateNo, template) VALUES (?, ?, ?, ?, ?)'
    ).run(id, userId, classId, certificateNo, template || 'default');

    return NextResponse.json({ id, certificateNo, message: 'Sertifikat berhasil dibuat' }, { status: 201 });
  } catch (error) {
    console.error('Create certificate error:', error);
    return NextResponse.json({ error: 'Server error' }, { status: 500 });
  }
}
