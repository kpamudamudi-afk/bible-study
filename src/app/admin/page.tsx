'use client';
import Link from 'next/link';

export default function AdminDashboard() {
  const stats = [
    { label: 'Total User', value: '523', change: '+12', icon: '👥', color: 'bg-blue-100', href: '/admin/users' },
    { label: 'Kelas Aktif', value: '8', change: '+2', icon: '📚', color: 'bg-green-100', href: '/admin/kelas' },
    { label: 'Total Materi', value: '156', change: '+8', icon: '📖', color: 'bg-purple-100', href: '/admin/materi' },
    { label: 'Sertifikat', value: '89', change: '+5', icon: '🏆', color: 'bg-gold-100', href: '/admin/sertifikat' },
    { label: 'Permintaan Doa', value: '34', change: '+3', icon: '🙏', color: 'bg-pink-100', href: '/admin/doa' },
    { label: 'Diskusi', value: '67', change: '+7', icon: '💬', color: 'bg-indigo-100', href: '/admin/moderasi' },
  ];

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-serif font-bold text-gray-900">Dashboard Admin</h1>
        <p className="text-gray-600 mt-1">Kelola seluruh sistem LMS Bible Study</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
        {stats.map((stat) => (
          <Link key={stat.label} href={stat.href} className="stat-card hover:shadow-lg transition-shadow">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500">{stat.label}</p>
                <p className="text-3xl font-bold text-gray-900 mt-1">{stat.value}</p>
                <p className="text-xs text-green-600 mt-1">{stat.change} bulan ini</p>
              </div>
              <div className={`w-14 h-14 ${stat.color} rounded-xl flex items-center justify-center`}>
                <span className="text-2xl">{stat.icon}</span>
              </div>
            </div>
          </Link>
        ))}
      </div>

      {/* Charts & Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
        {/* User Growth Chart Placeholder */}
        <div className="card">
          <h3 className="font-bold text-gray-900 mb-4">Pertumbuhan Peserta</h3>
          <div className="h-48 bg-gradient-to-t from-primary-100 to-white rounded-lg flex items-end justify-between px-4 pb-4">
            {[30, 45, 55, 40, 65, 80, 95, 85, 100, 110, 120, 130].map((h, i) => (
              <div key={i} className="w-full mx-0.5">
                <div className="bg-primary-500 rounded-t" style={{ height: `${h * 0.4}%` }}></div>
              </div>
            ))}
          </div>
          <div className="flex justify-between text-xs text-gray-500 mt-2 px-4">
            <span>Jan</span><span>Feb</span><span>Mar</span><span>Apr</span><span>Mei</span><span>Jun</span>
            <span>Jul</span><span>Agu</span><span>Sep</span><span>Okt</span><span>Nov</span><span>Des</span>
          </div>
        </div>

        {/* Recent Activities */}
        <div className="card">
          <h3 className="font-bold text-gray-900 mb-4">Aktivitas Terbaru</h3>
          <div className="space-y-4">
            {[
              { text: 'Budi Santoso mendaftar kelas Dasar Iman', time: '5 menit lalu', type: 'join' },
              { text: 'Sari Dewi menyelesaikan kuis Bab 8', time: '15 menit lalu', type: 'quiz' },
              { text: 'Pdt. Yohanes mengupload materi baru', time: '1 jam lalu', type: 'material' },
              { text: 'Andi Prasetya mendapat sertifikat', time: '2 jam lalu', type: 'cert' },
              { text: 'Permintaan doa baru dari Rina M.', time: '3 jam lalu', type: 'prayer' },
              { text: '5 peserta baru bergabung hari ini', time: '5 jam lalu', type: 'join' },
            ].map((activity, idx) => (
              <div key={idx} className="flex items-center gap-3 pb-3 border-b border-gray-50 last:border-0">
                <div className={`w-2 h-2 rounded-full ${
                  activity.type === 'join' ? 'bg-green-500' :
                  activity.type === 'quiz' ? 'bg-blue-500' :
                  activity.type === 'material' ? 'bg-purple-500' :
                  activity.type === 'cert' ? 'bg-gold-500' : 'bg-pink-500'
                }`}></div>
                <div className="flex-1">
                  <p className="text-sm text-gray-700">{activity.text}</p>
                  <p className="text-xs text-gray-400">{activity.time}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="card">
        <h3 className="font-bold text-gray-900 mb-4">Aksi Cepat</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <Link href="/admin/users" className="p-4 bg-blue-50 rounded-xl text-center hover:bg-blue-100 transition-colors">
            <span className="text-2xl block mb-1">➕</span>
            <span className="text-sm font-medium text-blue-700">Tambah User</span>
          </Link>
          <Link href="/admin/kelas" className="p-4 bg-green-50 rounded-xl text-center hover:bg-green-100 transition-colors">
            <span className="text-2xl block mb-1">📚</span>
            <span className="text-sm font-medium text-green-700">Buat Kelas</span>
          </Link>
          <Link href="/admin/notifikasi" className="p-4 bg-purple-50 rounded-xl text-center hover:bg-purple-100 transition-colors">
            <span className="text-2xl block mb-1">📢</span>
            <span className="text-sm font-medium text-purple-700">Broadcast</span>
          </Link>
          <Link href="/admin/laporan" className="p-4 bg-gold-50 rounded-xl text-center hover:bg-gold-100 transition-colors">
            <span className="text-2xl block mb-1">📊</span>
            <span className="text-sm font-medium text-gold-700">Export Laporan</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
