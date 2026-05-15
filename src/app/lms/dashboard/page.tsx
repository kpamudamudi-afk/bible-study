'use client';
import Link from 'next/link';

const dailyVerses = [
  '"Firman-Mu itu pelita bagi kakiku dan terang bagi jalanku." — Mazmur 119:105',
  '"Percayalah kepada TUHAN dengan segenap hatimu." — Amsal 3:5',
  '"Segala perkara dapat kutanggung di dalam Dia yang memberi kekuatan kepadaku." — Filipi 4:13',
];

export default function LMSDashboard() {
  const verse = dailyVerses[new Date().getDay() % dailyVerses.length];

  return (
    <div>
      {/* Greeting & Verse */}
      <div className="bg-gradient-to-r from-primary-600 to-primary-800 rounded-2xl p-8 text-white mb-8">
        <h1 className="text-2xl font-serif font-bold mb-1">Shalom, Peserta!</h1>
        <p className="text-primary-100 text-sm mb-4">Selamat datang di LMS Bible Study</p>
        <div className="bg-white/10 rounded-xl p-4">
          <p className="text-xs text-primary-200 mb-1">Ayat Hari Ini:</p>
          <p className="font-serif italic">{verse}</p>
        </div>
        <div className="mt-4 flex items-center gap-4 text-sm">
          <span className="bg-white/20 px-3 py-1 rounded-full">⏰ Reminder: Saat Teduh 05:30</span>
          <span className="bg-white/20 px-3 py-1 rounded-full">🔥 Streak: 14 hari</span>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        {[
          { label: 'Kelas Aktif', value: '3', icon: '📚', color: 'bg-blue-100' },
          { label: 'Materi Selesai', value: '22/60', icon: '📖', color: 'bg-green-100' },
          { label: 'Sertifikat', value: '1', icon: '🏆', color: 'bg-gold-100' },
          { label: 'Streak Alkitab', value: '14 hari', icon: '🔥', color: 'bg-red-100' },
        ].map((stat, idx) => (
          <div key={idx} className="bg-white rounded-xl p-5 shadow-sm border border-gray-100">
            <div className="flex items-center gap-3">
              <div className={`w-12 h-12 ${stat.color} rounded-lg flex items-center justify-center`}><span className="text-2xl">{stat.icon}</span></div>
              <div><p className="text-xl font-bold text-gray-900">{stat.value}</p><p className="text-sm text-gray-500">{stat.label}</p></div>
            </div>
          </div>
        ))}
      </div>

      {/* Progress & Schedule */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
        <div className="lg:col-span-2">
          <h2 className="text-xl font-bold text-gray-900 mb-4">Progress Belajar</h2>
          <div className="space-y-4">
            {[
              { title: 'Dasar-Dasar Iman Kristen', progress: 65, teacher: 'Pdt. Yohanes', nextClass: 'Senin, 19:00' },
              { title: 'Studi Kitab Kejadian', progress: 30, teacher: 'Pdt. Daniel', nextClass: 'Selasa, 19:00' },
              { title: 'Pemuridan Level 1', progress: 15, teacher: 'Ibu Maria', nextClass: 'Sabtu, 09:00' },
            ].map((kelas, idx) => (
              <Link key={idx} href="/lms/kelas" className="block bg-white rounded-xl p-5 shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
                <div className="flex justify-between items-start mb-3">
                  <div><h3 className="font-bold text-gray-900">{kelas.title}</h3><p className="text-sm text-gray-500">Pengajar: {kelas.teacher}</p></div>
                  <span className="text-sm font-bold text-primary-600">{kelas.progress}%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2 mb-2">
                  <div className="bg-primary-600 h-2 rounded-full" style={{ width: `${kelas.progress}%` }}></div>
                </div>
                <p className="text-xs text-gray-500">Kelas berikutnya: {kelas.nextClass} WIB</p>
              </Link>
            ))}
          </div>
        </div>

        {/* Right Sidebar */}
        <div className="space-y-6">
          {/* Today Schedule */}
          <div className="bg-white rounded-xl p-5 shadow-sm border">
            <h3 className="font-bold text-gray-900 mb-3">Jadwal Hari Ini</h3>
            <div className="space-y-3">
              {[
                { time: '05:30', title: 'Saat Teduh', icon: '🙏' },
                { time: '19:00', title: 'Live Class: Doktrin Sesi 8', icon: '🎥' },
                { time: '21:00', title: 'Baca Alkitab: Kejadian 15', icon: '📖' },
              ].map((s, idx) => (
                <div key={idx} className="flex items-center gap-3">
                  <span className="text-lg">{s.icon}</span>
                  <div><p className="text-sm font-medium">{s.title}</p><p className="text-xs text-gray-400">{s.time} WIB</p></div>
                </div>
              ))}
            </div>
          </div>

          {/* Weekly Target */}
          <div className="bg-white rounded-xl p-5 shadow-sm border">
            <h3 className="font-bold text-gray-900 mb-3">Target Mingguan</h3>
            <div className="space-y-3">
              {[
                { target: 'Baca 5 bab Alkitab', done: 3, total: 5 },
                { target: 'Selesaikan 2 materi', done: 1, total: 2 },
                { target: 'Saat teduh 7x', done: 5, total: 7 },
                { target: 'Hafal 1 ayat', done: 0, total: 1 },
              ].map((t, idx) => (
                <div key={idx}>
                  <div className="flex justify-between text-sm mb-1"><span>{t.target}</span><span className="font-medium">{t.done}/{t.total}</span></div>
                  <div className="w-full bg-gray-200 rounded-full h-1.5"><div className="bg-green-500 h-1.5 rounded-full" style={{ width: `${(t.done / t.total) * 100}%` }}></div></div>
                </div>
              ))}
            </div>
          </div>

          {/* Reminder */}
          <div className="bg-yellow-50 rounded-xl p-5 border border-yellow-200">
            <h3 className="font-bold text-yellow-800 mb-2">⏰ Reminder</h3>
            <p className="text-sm text-yellow-700">Tugas Jurnal Refleksi deadline besok!</p>
            <Link href="/lms/tugas" className="text-xs text-yellow-800 font-medium hover:underline mt-2 block">Kerjakan Sekarang →</Link>
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
        {[
          { href: '/lms/kelas', icon: '📚', label: 'Kelas' },
          { href: '/lms/materi', icon: '📖', label: 'Materi' },
          { href: '/lms/bible-tools', icon: '✝️', label: 'Bible Tools' },
          { href: '/lms/progress-spiritual', icon: '🔥', label: 'Progress' },
          { href: '/lms/community', icon: '🤝', label: 'Komunitas' },
        ].map((a, idx) => (
          <Link key={idx} href={a.href} className="bg-white rounded-xl p-4 shadow-sm border text-center hover:shadow-md transition-shadow">
            <span className="text-2xl block mb-1">{a.icon}</span>
            <span className="text-xs font-medium">{a.label}</span>
          </Link>
        ))}
      </div>
    </div>
  );
}
