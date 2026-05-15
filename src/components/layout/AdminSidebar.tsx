'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

const menuItems = [
  { href: '/admin', label: 'Dashboard', icon: '📊' },
  { href: '/admin/users', label: 'Manajemen User', icon: '👥' },
  { href: '/admin/kelas', label: 'Manajemen Kelas', icon: '📚' },
  { href: '/admin/materi', label: 'Manajemen Materi', icon: '📝' },
  { href: '/admin/monitoring', label: 'Monitoring', icon: '📈' },
  { href: '/admin/sertifikat', label: 'Sertifikat', icon: '🏆' },
  { href: '/admin/notifikasi', label: 'Notifikasi', icon: '🔔' },
  { href: '/admin/moderasi', label: 'Moderasi', icon: '🛡️' },
  { href: '/admin/laporan', label: 'Laporan', icon: '📋' },
  { href: '/admin/halaman', label: 'CMS Halaman', icon: '🌐' },
  { href: '/admin/doa', label: 'Permintaan Doa', icon: '🙏' },
];

export default function AdminSidebar() {
  const pathname = usePathname();

  return (
    <aside className="w-64 bg-white border-r border-gray-200 min-h-screen fixed left-0 top-0 pt-4 overflow-y-auto">
      {/* Logo */}
      <div className="px-6 mb-6">
        <Link href="/admin" className="flex items-center gap-2">
          <div className="w-8 h-8 bg-gradient-to-br from-primary-600 to-primary-800 rounded-lg flex items-center justify-center">
            <span className="text-white font-bold text-sm">B</span>
          </div>
          <div>
            <span className="font-serif font-bold text-lg text-gray-900">Admin</span>
            <span className="text-xs text-gray-500 block -mt-1">Bible Study</span>
          </div>
        </Link>
      </div>

      {/* Navigation */}
      <nav className="px-3 space-y-1">
        {menuItems.map((item) => {
          const isActive = pathname === item.href;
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

      {/* Bottom Links */}
      <div className="px-3 mt-8 pt-4 border-t border-gray-200">
        <Link href="/" className="sidebar-link text-sm">
          <span>🏠</span>
          <span>Ke Website</span>
        </Link>
        <Link href="/lms/dashboard" className="sidebar-link text-sm">
          <span>📖</span>
          <span>Ke LMS</span>
        </Link>
      </div>
    </aside>
  );
}
