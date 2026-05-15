'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

const menuItems = [
  { href: '/lms/dashboard', label: 'Dashboard', icon: '🏠' },
  { href: '/lms/kelas', label: 'Kelas Saya', icon: '📚' },
  { href: '/lms/materi', label: 'Materi', icon: '📖' },
  { href: '/lms/diskusi', label: 'Diskusi', icon: '💬' },
  { href: '/lms/sertifikat', label: 'Sertifikat', icon: '🏆' },
  { href: '/lms/profil', label: 'Profil', icon: '👤' },
];

export default function LMSSidebar() {
  const pathname = usePathname();

  return (
    <aside className="w-64 bg-white border-r border-gray-200 min-h-screen fixed left-0 top-0 pt-4 overflow-y-auto">
      {/* Logo */}
      <div className="px-6 mb-6">
        <Link href="/lms/dashboard" className="flex items-center gap-2">
          <div className="w-8 h-8 bg-gradient-to-br from-gold-500 to-gold-700 rounded-lg flex items-center justify-center">
            <span className="text-white font-bold text-sm">L</span>
          </div>
          <div>
            <span className="font-serif font-bold text-lg text-gray-900">LMS</span>
            <span className="text-xs text-gray-500 block -mt-1">Bible Study</span>
          </div>
        </Link>
      </div>

      {/* User Info */}
      <div className="px-6 mb-6 py-3 bg-primary-50 mx-3 rounded-lg">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-primary-200 rounded-full flex items-center justify-center">
            <span className="text-primary-700 font-bold">P</span>
          </div>
          <div>
            <p className="text-sm font-semibold text-gray-900">Peserta</p>
            <p className="text-xs text-gray-500">Level: Pemula</p>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="px-3 space-y-1">
        {menuItems.map((item) => {
          const isActive = pathname === item.href || pathname.startsWith(item.href + '/');
          return (
            <Link
              key={item.href}
              href={item.href}
              className={isActive ? 'sidebar-link-active' : 'sidebar-link'}
            >
              <span className="text-lg">{item.icon}</span>
              <span className="text-sm">{item.label}</span>
            </Link>
          );
        })}
      </nav>

      {/* Progress */}
      <div className="px-6 mt-8 pt-4 border-t border-gray-200">
        <p className="text-xs text-gray-500 mb-2">Progress Keseluruhan</p>
        <div className="w-full bg-gray-200 rounded-full h-2">
          <div className="bg-primary-600 h-2 rounded-full" style={{ width: '35%' }}></div>
        </div>
        <p className="text-xs text-gray-500 mt-1">35% selesai</p>
      </div>

      {/* Bottom Links */}
      <div className="px-3 mt-4 pt-4 border-t border-gray-200">
        <Link href="/" className="sidebar-link text-sm">
          <span>🌐</span>
          <span>Ke Website</span>
        </Link>
      </div>
    </aside>
  );
}
