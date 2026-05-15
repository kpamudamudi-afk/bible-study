import { NextResponse } from 'next/server';
import db from '@/lib/db';
import { getCurrentUser } from '@/lib/auth';
import { seedDatabase } from '@/lib/seed';

export async function GET() {
  try {
    seedDatabase();
    const user = await getCurrentUser();
    if (!user || user.role !== 'ADMIN') {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const totalUsers = (db.prepare('SELECT COUNT(*) as count FROM users').get() as Record<string, number>).count;
    const totalClasses = (db.prepare('SELECT COUNT(*) as count FROM classes WHERE isActive = 1').get() as Record<string, number>).count;
    const totalEnrollments = (db.prepare('SELECT COUNT(*) as count FROM enrollments').get() as Record<string, number>).count;
    const totalMaterials = (db.prepare('SELECT COUNT(*) as count FROM materials').get() as Record<string, number>).count;
    const totalCertificates = (db.prepare('SELECT COUNT(*) as count FROM certificates').get() as Record<string, number>).count;
    const totalPrayers = (db.prepare('SELECT COUNT(*) as count FROM prayers').get() as Record<string, number>).count;
    const unreadPrayers = (db.prepare('SELECT COUNT(*) as count FROM prayers WHERE isRead = 0').get() as Record<string, number>).count;
    const totalDiscussions = (db.prepare('SELECT COUNT(*) as count FROM discussions').get() as Record<string, number>).count;

    const usersByRole = db.prepare('SELECT role, COUNT(*) as count FROM users GROUP BY role').all();
    const classesByTopic = db.prepare('SELECT topic, COUNT(*) as count FROM classes WHERE isActive = 1 GROUP BY topic').all();
    const recentUsers = db.prepare('SELECT id, name, email, role, createdAt FROM users ORDER BY createdAt DESC LIMIT 5').all();

    return NextResponse.json({
      stats: {
        totalUsers,
        totalClasses,
        totalEnrollments,
        totalMaterials,
        totalCertificates,
        totalPrayers,
        unreadPrayers,
        totalDiscussions,
      },
      usersByRole,
      classesByTopic,
      recentUsers,
    });
  } catch (error) {
    console.error('Analytics error:', error);
    return NextResponse.json({ error: 'Server error' }, { status: 500 });
  }
}
