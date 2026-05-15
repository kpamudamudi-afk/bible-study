'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

const menuItems = [
  { href: '/pengajar', label: 'Dashboard', icon: '🏠' },
  { href: '/pengajar/materi', label: 'Kelola Materi', icon: '📝' },
  { href: '/pengajar/kuis', label: 'Kuis & Tugas', icon: '❓' },
  { href: '/pengajar/live-teaching', label: 'Live Teaching', icon: '🎥' },
  { href: '/pengajar/penilaian', label: 'Penilaian', icon: '✅' },
  { href: '/pengajar/forum', label: 'Forum Diskusi', icon: '💬' },
  { href: '/pengajar/statistik', label: 'Statistik Kelas', icon: '📊' },
];

export default function PengajarLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  return (
    <div className="flex min-h-screen bg-gray-50">
      <aside className="w-64 bg-white border-r border-gray-200 min-h-screen fixed left-0 top-0 pt-4 overflow-y-auto">
        <div className="px-6 mb-6">
          <Link href="/pengajar" className="flex items-center gap-2">
            <div className="w-8 h-8 bg-gradient-to-br from-blue-600 to-indigo-700 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-sm">P</span>
            </div>
            <div>
              <span className="font-serif font-bold text-lg text-gray-900">Pengajar</span>
              <span className="text-xs text-gray-500 block -mt-1">Bible Study</span>
            </div>
          </Link>
        </div>

        <div className="px-6 mb-6 py-3 bg-blue-50 mx-3 rounded-lg">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-blue-200 rounded-full flex items-center justify-center">
              <span className="text-blue-700 font-bold">Y</span>
            </div>
            <div>
              <p className="text-sm font-semibold text-gray-900">Pdt. Yohanes</p>
              <p className="text-xs text-gray-500">Pengajar</p>
            </div>
          </div>
        </div>

        <nav className="px-3 space-y-1">
          {menuItems.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={isActive
                  ? 'flex items-center gap-3 px-4 py-3 rounded-lg bg-blue-100 text-blue-700 font-semibold'
                  : 'flex items-center gap-3 px-4 py-3 rounded-lg text-gray-700 hover:bg-blue-50 hover:text-blue-700 transition-all'
                }
              >
                <span className="text-lg">{item.icon}</span>
                <span className="text-sm">{item.label}</span>
              </Link>
            );
          })}
        </nav>

        <div className="px-3 mt-8 pt-4 border-t border-gray-200">
          <Link href="/" className="flex items-center gap-3 px-4 py-3 rounded-lg text-gray-700 hover:bg-gray-50 text-sm">
            <span>🌐</span><span>Ke Website</span>
          </Link>
          <Link href="/lms/dashboard" className="flex items-center gap-3 px-4 py-3 rounded-lg text-gray-700 hover:bg-gray-50 text-sm">
            <span>📖</span><span>Ke LMS</span>
          </Link>
        </div>
      </aside>
      <main className="flex-1 ml-64 p-8">
        {children}
      </main>
    </div>
  );
}
