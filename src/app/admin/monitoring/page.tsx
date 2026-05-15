'use client';

export default function AdminMonitoringPage() {
  const activeStudents = [
    { name: 'Budi Santoso', className: 'Dasar Iman', progress: 85, lastActive: '5 menit lalu', quizScore: 92 },
    { name: 'Sari Dewi', className: 'Pemuridan L1', progress: 70, lastActive: '1 jam lalu', quizScore: 88 },
    { name: 'Andi Prasetya', className: 'Studi Kejadian', progress: 45, lastActive: '2 jam lalu', quizScore: 75 },
    { name: 'Rina Margaretha', className: 'Dasar Iman', progress: 95, lastActive: '3 jam lalu', quizScore: 96 },
    { name: 'Yohanes K.', className: 'Karakter Kristus', progress: 30, lastActive: '1 hari lalu', quizScore: 68 },
  ];

  const laggingStudents = [
    { name: 'David L.', className: 'Studi Kejadian', progress: 10, lastActive: '7 hari lalu', behindDays: 7 },
    { name: 'Marta S.', className: 'Pemuridan L1', progress: 5, lastActive: '10 hari lalu', behindDays: 10 },
    { name: 'Petrus A.', className: 'Dasar Iman', progress: 20, lastActive: '5 hari lalu', behindDays: 5 },
  ];

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-serif font-bold text-gray-900">Monitoring Aktivitas</h1>
        <p className="text-gray-600 mt-1">Pantau progress dan aktivitas peserta</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <div className="stat-card">
          <p className="text-sm text-gray-500">Peserta Aktif</p>
          <p className="text-3xl font-bold text-green-600">423</p>
          <p className="text-xs text-gray-400">dari 523 total</p>
        </div>
        <div className="stat-card">
          <p className="text-sm text-gray-500">Rata-rata Progress</p>
          <p className="text-3xl font-bold text-blue-600">52%</p>
          <p className="text-xs text-gray-400">semua kelas</p>
        </div>
        <div className="stat-card">
          <p className="text-sm text-gray-500">Rata-rata Nilai Kuis</p>
          <p className="text-3xl font-bold text-gold-600">78.5</p>
          <p className="text-xs text-gray-400">dari 100</p>
        </div>
        <div className="stat-card">
          <p className="text-sm text-gray-500">Peserta Tertinggal</p>
          <p className="text-3xl font-bold text-red-600">12</p>
          <p className="text-xs text-gray-400">perlu perhatian</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Active Students */}
        <div className="card">
          <h3 className="font-bold text-gray-900 mb-4">Peserta Paling Aktif</h3>
          <div className="space-y-4">
            {activeStudents.map((student, idx) => (
              <div key={idx} className="flex items-center gap-4 pb-3 border-b border-gray-50 last:border-0">
                <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center">
                  <span className="text-xs font-bold text-green-700">{idx + 1}</span>
                </div>
                <div className="flex-1">
                  <p className="text-sm font-medium text-gray-900">{student.name}</p>
                  <p className="text-xs text-gray-500">{student.className} | Aktif: {student.lastActive}</p>
                </div>
                <div className="text-right">
                  <p className="text-sm font-bold text-primary-600">{student.progress}%</p>
                  <p className="text-xs text-gray-500">Kuis: {student.quizScore}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Lagging Students */}
        <div className="card">
          <h3 className="font-bold text-red-800 mb-4">⚠️ Peserta Tertinggal</h3>
          <div className="space-y-4">
            {laggingStudents.map((student, idx) => (
              <div key={idx} className="flex items-center gap-4 pb-3 border-b border-gray-50 last:border-0">
                <div className="w-8 h-8 bg-red-100 rounded-full flex items-center justify-center">
                  <span className="text-xs font-bold text-red-700">!</span>
                </div>
                <div className="flex-1">
                  <p className="text-sm font-medium text-gray-900">{student.name}</p>
                  <p className="text-xs text-gray-500">{student.className} | Terakhir aktif: {student.lastActive}</p>
                </div>
                <div className="text-right">
                  <p className="text-sm font-bold text-red-600">{student.progress}%</p>
                  <button className="text-xs text-blue-600 hover:underline">Kirim Reminder</button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Time Spent */}
      <div className="card mt-8">
        <h3 className="font-bold text-gray-900 mb-4">Waktu Belajar (Rata-rata per Minggu)</h3>
        <div className="h-32 bg-gradient-to-t from-blue-100 to-white rounded-lg flex items-end justify-around px-8 pb-4">
          {['Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab', 'Min'].map((day, i) => {
            const heights = [60, 75, 50, 80, 45, 95, 70];
            return (
              <div key={day} className="text-center">
                <div className="bg-primary-500 rounded-t w-8 mx-auto mb-1" style={{ height: `${heights[i]}%` }}></div>
                <span className="text-xs text-gray-500">{day}</span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
