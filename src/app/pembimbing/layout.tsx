'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

const menuItems = [
  { href: '/pembimbing', label: 'Dashboard', icon: '🏠' },
  { href: '/pembimbing/monitoring', label: 'Monitoring Peserta', icon: '👁️' },
  { href: '/pembimbing/catatan', label: 'Catatan Pembimbingan', icon: '📋' },
  { href: '/pembimbing/konseling', label: 'Konseling & Mentoring', icon: '💝' },
  { href: '/pembimbing/penilaian-karakter', label: 'Penilaian Karakter', icon: '⭐' },
  { href: '/pembimbing/reminder', label: 'Reminder Rohani', icon: '🔔' },
  { href: '/pembimbing/grup', label: 'Grup Pemuridan', icon: '🤝' },
];

export default function PembimbingLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  return (
    <div className="flex min-h-screen bg-gray-50">
      <aside className="w-64 bg-white border-r border-gray-200 min-h-screen fixed left-0 top-0 pt-4 overflow-y-auto">
        <div className="px-6 mb-6">
          <Link href="/pembimbing" className="flex items-center gap-2">
            <div className="w-8 h-8 bg-gradient-to-br from-purple-600 to-pink-600 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-sm">B</span>
            </div>
            <div>
              <span className="font-serif font-bold text-lg text-gray-900">Pembimbing</span>
              <span className="text-xs text-gray-500 block -mt-1">Bible Study</span>
            </div>
          </Link>
        </div>
        <div className="px-6 mb-6 py-3 bg-purple-50 mx-3 rounded-lg">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-purple-200 rounded-full flex items-center justify-center">
              <span className="text-purple-700 font-bold">M</span>
            </div>
            <div>
              <p className="text-sm font-semibold text-gray-900">Ibu Maria</p>
              <p className="text-xs text-gray-500">Pembimbing</p>
            </div>
          </div>
        </div>
        <nav className="px-3 space-y-1">
          {menuItems.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link key={item.href} href={item.href}
                className={isActive
                  ? 'flex items-center gap-3 px-4 py-3 rounded-lg bg-purple-100 text-purple-700 font-semibold'
                  : 'flex items-center gap-3 px-4 py-3 rounded-lg text-gray-700 hover:bg-purple-50 hover:text-purple-700 transition-all'
                }>
                <span className="text-lg">{item.icon}</span>
                <span className="text-sm">{item.label}</span>
              </Link>
            );
          })}
        </nav>
        <div className="px-3 mt-8 pt-4 border-t border-gray-200">
          <Link href="/" className="flex items-center gap-3 px-4 py-3 rounded-lg text-gray-700 hover:bg-gray-50 text-sm"><span>🌐</span><span>Ke Website</span></Link>
          <Link href="/lms/dashboard" className="flex items-center gap-3 px-4 py-3 rounded-lg text-gray-700 hover:bg-gray-50 text-sm"><span>📖</span><span>Ke LMS</span></Link>
        </div>
      </aside>
      <main className="flex-1 ml-64 p-8">{children}</main>
    </div>
  );
}
