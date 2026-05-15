'use client';

export default function PengajarStatistikPage() {
  const students = [
    { name: 'Rina M.', progress: 95, quizAvg: 96, materials: '19/20', lastActive: '5 menit lalu', streak: 30 },
    { name: 'Budi S.', progress: 85, quizAvg: 92, materials: '17/20', lastActive: '1 jam lalu', streak: 21 },
    { name: 'Sari D.', progress: 70, quizAvg: 88, materials: '14/20', lastActive: '2 jam lalu', streak: 14 },
    { name: 'Andi P.', progress: 55, quizAvg: 75, materials: '11/20', lastActive: '1 hari lalu', streak: 7 },
    { name: 'David L.', progress: 30, quizAvg: 68, materials: '6/20', lastActive: '3 hari lalu', streak: 2 },
  ];

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-serif font-bold text-gray-900">Statistik Kelas</h1>
        <p className="text-gray-600 mt-1">Pantau aktivitas dan progress peserta di semua kelas Anda</p>
      </div>

      {/* Overview */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
        <div className="bg-white rounded-xl p-5 shadow-sm border"><p className="text-sm text-gray-500">Peserta Aktif</p><p className="text-3xl font-bold text-green-600">98/120</p><p className="text-xs text-gray-400">82% aktif minggu ini</p></div>
        <div className="bg-white rounded-xl p-5 shadow-sm border"><p className="text-sm text-gray-500">Completion Rate</p><p className="text-3xl font-bold text-blue-600">67%</p><p className="text-xs text-gray-400">rata-rata semua kelas</p></div>
        <div className="bg-white rounded-xl p-5 shadow-sm border"><p className="text-sm text-gray-500">Nilai Rata-rata</p><p className="text-3xl font-bold text-purple-600">78.5</p><p className="text-xs text-gray-400">dari 100</p></div>
        <div className="bg-white rounded-xl p-5 shadow-sm border"><p className="text-sm text-gray-500">Diskusi Minggu Ini</p><p className="text-3xl font-bold text-gold-600">23</p><p className="text-xs text-gray-400">posting baru</p></div>
      </div>

      {/* Class Selector */}
      <div className="flex gap-2 mb-6">
        {['Semua Kelas', 'Dasar Iman', 'Studi Kejadian', 'Pemuridan L1', 'Karakter Kristus'].map((cls, idx) => (
          <button key={cls} className={`px-4 py-2 rounded-lg text-sm font-medium ${idx === 0 ? 'bg-blue-600 text-white' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'}`}>{cls}</button>
        ))}
      </div>

      {/* Leaderboard */}
      <div className="bg-white rounded-xl p-6 shadow-sm border mb-6">
        <h3 className="font-bold text-gray-900 mb-4">Peserta Paling Aktif</h3>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-gray-50 border-b">
                <th className="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase">#</th>
                <th className="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Peserta</th>
                <th className="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Progress</th>
                <th className="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Rata-rata Kuis</th>
                <th className="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Materi</th>
                <th className="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Streak</th>
                <th className="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Terakhir Aktif</th>
              </tr>
            </thead>
            <tbody className="divide-y">
              {students.map((s, idx) => (
                <tr key={idx} className="hover:bg-gray-50">
                  <td className="px-4 py-3 text-sm font-bold">{idx + 1}</td>
                  <td className="px-4 py-3 text-sm font-medium">{s.name}</td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2">
                      <div className="w-20 bg-gray-200 rounded-full h-2"><div className="bg-blue-500 h-2 rounded-full" style={{ width: `${s.progress}%` }}></div></div>
                      <span className="text-xs">{s.progress}%</span>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-sm font-medium">{s.quizAvg}</td>
                  <td className="px-4 py-3 text-sm">{s.materials}</td>
                  <td className="px-4 py-3 text-sm">🔥 {s.streak} hari</td>
                  <td className="px-4 py-3 text-xs text-gray-500">{s.lastActive}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-xl p-6 shadow-sm border">
          <h3 className="font-bold text-gray-900 mb-4">Tingkat Penyelesaian Materi</h3>
          <div className="space-y-3">
            {[
              { title: 'Modul 1: Pengantar', pct: 95 },
              { title: 'Modul 2: Trinitas', pct: 88 },
              { title: 'Modul 3: Keselamatan', pct: 72 },
              { title: 'Modul 4: Pengudusan', pct: 55 },
              { title: 'Modul 5: Eskatologi', pct: 30 },
            ].map((m, idx) => (
              <div key={idx}>
                <div className="flex justify-between text-sm mb-1"><span>{m.title}</span><span className="font-medium">{m.pct}%</span></div>
                <div className="w-full bg-gray-200 rounded-full h-2"><div className="bg-green-500 h-2 rounded-full" style={{ width: `${m.pct}%` }}></div></div>
              </div>
            ))}
          </div>
        </div>
        <div className="bg-white rounded-xl p-6 shadow-sm border">
          <h3 className="font-bold text-gray-900 mb-4">Aktivitas Mingguan</h3>
          <div className="h-48 flex items-end justify-between px-4 pb-2 bg-gradient-to-t from-blue-50 to-white rounded-lg">
            {['Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab', 'Min'].map((day, i) => {
              const heights = [60, 75, 50, 80, 45, 95, 70];
              return (
                <div key={day} className="text-center flex-1 mx-0.5">
                  <div className="bg-blue-500 rounded-t mx-auto w-6" style={{ height: `${heights[i]}%` }}></div>
                  <span className="text-xs text-gray-500 mt-1 block">{day}</span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
