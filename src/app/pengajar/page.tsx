'use client';
import Link from 'next/link';

export default function PengajarDashboard() {
  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-serif font-bold text-gray-900">Dashboard Pengajar</h1>
        <p className="text-gray-600 mt-1">Kelola pembelajaran dan pantau perkembangan peserta</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        {[
          { label: 'Kelas Diampu', value: '4', icon: '📚', color: 'bg-blue-100' },
          { label: 'Total Peserta', value: '120', icon: '👥', color: 'bg-green-100' },
          { label: 'Materi Diupload', value: '48', icon: '📝', color: 'bg-purple-100' },
          { label: 'Kuis Aktif', value: '12', icon: '❓', color: 'bg-gold-100' },
        ].map((stat, idx) => (
          <div key={idx} className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
            <div className="flex items-center gap-3">
              <div className={`w-12 h-12 ${stat.color} rounded-lg flex items-center justify-center`}>
                <span className="text-2xl">{stat.icon}</span>
              </div>
              <div>
                <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
                <p className="text-sm text-gray-500">{stat.label}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <Link href="/pengajar/materi" className="bg-white rounded-xl p-6 shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
          <h3 className="font-bold text-gray-900 mb-2">📝 Buat Materi Baru</h3>
          <p className="text-sm text-gray-600">Buat modul, upload video/audio, sisipkan ayat Alkitab</p>
        </Link>
        <Link href="/pengajar/kuis" className="bg-white rounded-xl p-6 shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
          <h3 className="font-bold text-gray-900 mb-2">❓ Buat Kuis/Tugas</h3>
          <p className="text-sm text-gray-600">Pilihan ganda, essay, matching ayat, jurnal refleksi</p>
        </Link>
        <Link href="/pengajar/live-teaching" className="bg-white rounded-xl p-6 shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
          <h3 className="font-bold text-gray-900 mb-2">🎥 Jadwalkan Live Class</h3>
          <p className="text-sm text-gray-600">Zoom/Google Meet, jadwal, absensi otomatis</p>
        </Link>
      </div>

      {/* Recent Activity & Upcoming */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
          <h3 className="font-bold text-gray-900 mb-4">Tugas Perlu Dinilai</h3>
          <div className="space-y-3">
            {[
              { student: 'Budi S.', task: 'Jurnal Refleksi - Kejadian 12', submitted: '2 jam lalu' },
              { student: 'Sari D.', task: 'Essay: Makna Penebusan', submitted: '5 jam lalu' },
              { student: 'Andi P.', task: 'Ringkasan Kitab Roma', submitted: '1 hari lalu' },
              { student: 'Rina M.', task: 'Video Kesaksian Pribadi', submitted: '1 hari lalu' },
              { student: 'David L.', task: 'Hafalan Mazmur 23', submitted: '2 hari lalu' },
            ].map((item, idx) => (
              <div key={idx} className="flex items-center justify-between py-2 border-b border-gray-50 last:border-0">
                <div>
                  <p className="text-sm font-medium text-gray-900">{item.student}</p>
                  <p className="text-xs text-gray-500">{item.task}</p>
                </div>
                <div className="text-right">
                  <p className="text-xs text-gray-400">{item.submitted}</p>
                  <Link href="/pengajar/penilaian" className="text-xs text-blue-600 hover:underline">Nilai</Link>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
          <h3 className="font-bold text-gray-900 mb-4">Jadwal Mendatang</h3>
          <div className="space-y-3">
            {[
              { title: 'Live Class: Doktrin Sesi 8', time: 'Senin, 19:00 WIB', type: 'live', platform: 'Zoom' },
              { title: 'Live Class: Kejadian Bab 15', time: 'Selasa, 19:00 WIB', type: 'live', platform: 'Google Meet' },
              { title: 'Deadline: Kuis Bab 7', time: 'Rabu, 23:59 WIB', type: 'deadline', platform: '' },
              { title: 'Live Class: Doktrin Sesi 9', time: 'Rabu, 19:00 WIB', type: 'live', platform: 'Zoom' },
            ].map((item, idx) => (
              <div key={idx} className="flex items-center gap-3 py-2 border-b border-gray-50 last:border-0">
                <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${item.type === 'live' ? 'bg-red-100' : 'bg-yellow-100'}`}>
                  <span className="text-sm">{item.type === 'live' ? '🔴' : '⏰'}</span>
                </div>
                <div className="flex-1">
                  <p className="text-sm font-medium text-gray-900">{item.title}</p>
                  <p className="text-xs text-gray-500">{item.time} {item.platform && `| ${item.platform}`}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Forum Questions */}
      <div className="mt-8 bg-white rounded-xl p-6 shadow-sm border border-gray-100">
        <div className="flex justify-between items-center mb-4">
          <h3 className="font-bold text-gray-900">Pertanyaan Terbaru dari Peserta</h3>
          <Link href="/pengajar/forum" className="text-sm text-blue-600 hover:underline">Lihat Semua</Link>
        </div>
        <div className="space-y-3">
          {[
            { student: 'Budi S.', question: 'Bagaimana memahami konteks historis Kejadian 1?', time: '30 menit lalu', answered: false },
            { student: 'Rina M.', question: 'Apa perbedaan pembenaran dan pengudusan?', time: '2 jam lalu', answered: false },
            { student: 'Andi P.', question: 'Rekomendasi buku tentang Trinitas?', time: '5 jam lalu', answered: true },
          ].map((item, idx) => (
            <div key={idx} className="flex items-center justify-between py-2 border-b border-gray-50 last:border-0">
              <div>
                <p className="text-sm font-medium text-gray-900">{item.question}</p>
                <p className="text-xs text-gray-500">dari {item.student} | {item.time}</p>
              </div>
              <span className={`text-xs px-2 py-1 rounded-full ${item.answered ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'}`}>
                {item.answered ? 'Dijawab' : 'Belum dijawab'}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
