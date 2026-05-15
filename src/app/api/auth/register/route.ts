import { NextRequest, NextResponse } from 'next/server';
import db from '@/lib/db';
import { hashPassword, generateToken } from '@/lib/auth';
import { generateId } from '@/lib/utils';
import { seedDatabase } from '@/lib/seed';

export async function POST(req: NextRequest) {
  try {
    seedDatabase();
    const { name, email, password, phone, church } = await req.json();

    if (!name || !email || !password) {
      return NextResponse.json({ error: 'Nama, email, dan password wajib diisi' }, { status: 400 });
    }

    // Check existing user
    const existing = db.prepare('SELECT id FROM users WHERE email = ?').get(email);
    if (existing) {
      return NextResponse.json({ error: 'Email sudah terdaftar' }, { status: 400 });
    }

    const id = generateId();
    const hashedPassword = await hashPassword(password);

    db.prepare(
      'INSERT INTO users (id, email, password, name, role, phone, church, verified) VALUES (?, ?, ?, ?, ?, ?, ?, ?)'
    ).run(id, email, hashedPassword, name, 'PESERTA', phone || null, church || null, 0);

    const token = generateToken({ id, email, name, role: 'PESERTA' });

    const response = NextResponse.json({
      user: { id, email, name, role: 'PESERTA' },
      message: 'Pendaftaran berhasil'
    });
    
    response.cookies.set('token', token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      maxAge: 60 * 60 * 24 * 7, // 7 days
    });

    return response;
  } catch (error) {
    console.error('Register error:', error);
    return NextResponse.json({ error: 'Terjadi kesalahan server' }, { status: 500 });
  }
}
