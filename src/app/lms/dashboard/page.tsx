'use client';
import Link from 'next/link';

export default function LMSDashboard() {
  return (
    <div>
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-serif font-bold text-gray-900">Dashboard</h1>
        <p className="text-gray-600 mt-1">Selamat datang di LMS Bible Study</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <div className="stat-card">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
              <span className="text-2xl">📚</span>
            </div>
            <div>
              <p className="text-2xl font-bold text-gray-900">3</p>
              <p className="text-sm text-gray-500">Kelas Aktif</p>
            </div>
          </div>
        </div>
        <div className="stat-card">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
              <span className="text-2xl">📖</span>
            </div>
            <div>
              <p className="text-2xl font-bold text-gray-900">12</p>
              <p className="text-sm text-gray-500">Materi Selesai</p>
            </div>
          </div>
        </div>
        <div className="stat-card">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-gold-100 rounded-lg flex items-center justify-center">
              <span className="text-2xl">🏆</span>
            </div>
            <div>
              <p className="text-2xl font-bold text-gray-900">1</p>
              <p className="text-sm text-gray-500">Sertifikat</p>
            </div>
          </div>
        </div>
        <div className="stat-card">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
              <span className="text-2xl">💬</span>
            </div>
            <div>
              <p className="text-2xl font-bold text-gray-900">5</p>
              <p className="text-sm text-gray-500">Diskusi</p>
            </div>
          </div>
        </div>
      </div>

      {/* Current Classes */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
        <div className="lg:col-span-2">
          <h2 className="text-xl font-bold text-gray-900 mb-4">Kelas Saya</h2>
          <div className="space-y-4">
            {[
              { title: 'Dasar-Dasar Iman Kristen', progress: 65, teacher: 'Pdt. Yohanes', nextClass: 'Senin, 19:00 WIB' },
              { title: 'Studi Kitab Kejadian', progress: 30, teacher: 'Pdt. Daniel', nextClass: 'Selasa, 19:00 WIB' },
              { title: 'Pemuridan Level 1', progress: 15, teacher: 'Ibu Maria', nextClass: 'Sabtu, 09:00 WIB' },
            ].map((kelas, idx) => (
              <div key={idx} className="bg-white rounded-xl p-5 shadow-sm border border-gray-100">
                <div className="flex justify-between items-start mb-3">
                  <div>
                    <h3 className="font-bold text-gray-900">{kelas.title}</h3>
                    <p className="text-sm text-gray-500">Pengajar: {kelas.teacher}</p>
                  </div>
                  <span className="badge-blue text-xs">{kelas.progress}%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2 mb-2">
                  <div className="bg-primary-600 h-2 rounded-full" style={{ width: `${kelas.progress}%` }}></div>
                </div>
                <p className="text-xs text-gray-500">Kelas berikutnya: {kelas.nextClass}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Upcoming Activities */}
        <div>
          <h2 className="text-xl font-bold text-gray-900 mb-4">Jadwal Mendatang</h2>
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-4">
            <div className="space-y-4">
              {[
                { day: 'Senin', time: '19:00', title: 'Dasar Iman - Sesi 8', type: 'Kelas' },
                { day: 'Selasa', time: '19:00', title: 'Kejadian - Bab 12', type: 'Kelas' },
                { day: 'Rabu', time: '23:59', title: 'Tugas: Esai Pemuridan', type: 'Tugas' },
                { day: 'Sabtu', time: '09:00', title: 'Pemuridan - Sesi 3', type: 'Kelas' },
              ].map((item, idx) => (
                <div key={idx} className="flex items-center gap-3 py-2 border-b border-gray-50 last:border-0">
                  <div className="w-10 h-10 bg-primary-50 rounded-lg flex flex-col items-center justify-center">
                    <span className="text-xs font-bold text-primary-700">{item.day.substring(0, 3)}</span>
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-medium text-gray-900">{item.title}</p>
                    <p className="text-xs text-gray-500">{item.time} WIB</p>
                  </div>
                  <span className={`text-xs px-2 py-1 rounded ${item.type === 'Tugas' ? 'bg-red-100 text-red-700' : 'bg-blue-100 text-blue-700'}`}>
                    {item.type}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Notifications */}
          <h2 className="text-xl font-bold text-gray-900 mt-6 mb-4">Notifikasi</h2>
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-4">
            <div className="space-y-3">
              {[
                { title: 'Materi baru tersedia', message: 'Video Sesi 8 sudah diupload', time: '2 jam lalu' },
                { title: 'Pengumuman', message: 'Jadwal retreat tahunan', time: '1 hari lalu' },
                { title: 'Kuis baru', message: 'Kuis Bab 11 sudah tersedia', time: '2 hari lalu' },
              ].map((notif, idx) => (
                <div key={idx} className="py-2 border-b border-gray-50 last:border-0">
                  <p className="text-sm font-medium text-gray-900">{notif.title}</p>
                  <p className="text-xs text-gray-500">{notif.message}</p>
                  <p className="text-xs text-gray-400 mt-1">{notif.time}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <Link href="/lms/kelas" className="card text-center hover:border-primary-300 cursor-pointer">
          <span className="text-2xl block mb-2">📚</span>
          <span className="text-sm font-medium">Lihat Kelas</span>
        </Link>
        <Link href="/lms/materi" className="card text-center hover:border-primary-300 cursor-pointer">
          <span className="text-2xl block mb-2">📖</span>
          <span className="text-sm font-medium">Materi</span>
        </Link>
        <Link href="/lms/diskusi" className="card text-center hover:border-primary-300 cursor-pointer">
          <span className="text-2xl block mb-2">💬</span>
          <span className="text-sm font-medium">Forum Diskusi</span>
        </Link>
        <Link href="/lms/sertifikat" className="card text-center hover:border-primary-300 cursor-pointer">
          <span className="text-2xl block mb-2">🏆</span>
          <span className="text-sm font-medium">Sertifikat</span>
        </Link>
      </div>
    </div>
  );
}
