'use client';

export default function AdminLaporanPage() {
  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-serif font-bold text-gray-900">Laporan & Analytics</h1>
        <p className="text-gray-600 mt-1">Statistik lengkap dan export laporan</p>
      </div>

      {/* Summary Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <div className="stat-card"><p className="text-sm text-gray-500">Total Peserta</p><p className="text-3xl font-bold text-blue-600">523</p></div>
        <div className="stat-card"><p className="text-sm text-gray-500">Completion Rate</p><p className="text-3xl font-bold text-green-600">67%</p></div>
        <div className="stat-card"><p className="text-sm text-gray-500">Rata-rata Nilai</p><p className="text-3xl font-bold text-gold-600">78.5</p></div>
        <div className="stat-card"><p className="text-sm text-gray-500">Total Sertifikat</p><p className="text-3xl font-bold text-purple-600">89</p></div>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
        <div className="card">
          <h3 className="font-bold text-gray-900 mb-4">Pertumbuhan Peserta</h3>
          <div className="h-48 bg-gradient-to-t from-blue-50 to-white rounded-lg flex items-end justify-between px-4 pb-4 border border-gray-100">
            {[120, 145, 180, 210, 250, 280, 310, 350, 390, 430, 480, 523].map((val, i) => (
              <div key={i} className="w-full mx-0.5 text-center">
                <div className="bg-primary-500 rounded-t mx-auto w-6" style={{ height: `${(val / 523) * 100}%` }}></div>
              </div>
            ))}
          </div>
          <div className="flex justify-between text-xs text-gray-500 mt-2">
            {['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'].map(m => (
              <span key={m}>{m}</span>
            ))}
          </div>
        </div>

        <div className="card">
          <h3 className="font-bold text-gray-900 mb-4">Distribusi per Topik</h3>
          <div className="space-y-4">
            {[
              { topic: 'Doktrin', count: 150, color: 'bg-blue-500' },
              { topic: 'Kitab Alkitab', count: 120, color: 'bg-green-500' },
              { topic: 'Pemuridan', count: 100, color: 'bg-purple-500' },
              { topic: 'Karakter Kristen', count: 80, color: 'bg-gold-500' },
              { topic: 'Youth', count: 50, color: 'bg-pink-500' },
              { topic: 'Family', count: 23, color: 'bg-indigo-500' },
            ].map((item) => (
              <div key={item.topic}>
                <div className="flex justify-between text-sm mb-1">
                  <span className="text-gray-700">{item.topic}</span>
                  <span className="font-medium">{item.count} peserta</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div className={`${item.color} h-2 rounded-full`} style={{ width: `${(item.count / 150) * 100}%` }}></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Class Performance */}
      <div className="card mb-8">
        <div className="flex justify-between items-center mb-4">
          <h3 className="font-bold text-gray-900">Performa per Kelas</h3>
          <div className="flex gap-2">
            <button className="text-xs bg-green-100 text-green-700 px-3 py-1.5 rounded hover:bg-green-200">📥 Export PDF</button>
            <button className="text-xs bg-blue-100 text-blue-700 px-3 py-1.5 rounded hover:bg-blue-200">📊 Export Excel</button>
          </div>
        </div>
        <table className="w-full">
          <thead>
            <tr className="border-b border-gray-100">
              <th className="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Kelas</th>
              <th className="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Peserta</th>
              <th className="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Rata-rata Progress</th>
              <th className="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Completion</th>
              <th className="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Avg Kuis</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-50">
            {[
              { name: 'Dasar-Dasar Iman', students: 45, progress: 72, completion: 34, quiz: 82 },
              { name: 'Studi Kejadian', students: 30, progress: 55, completion: 18, quiz: 76 },
              { name: 'Pemuridan L1', students: 25, progress: 48, completion: 12, quiz: 79 },
              { name: 'Karakter Kristus', students: 20, progress: 35, completion: 8, quiz: 74 },
            ].map((kelas, idx) => (
              <tr key={idx} className="hover:bg-gray-50">
                <td className="px-4 py-3 text-sm font-medium">{kelas.name}</td>
                <td className="px-4 py-3 text-sm">{kelas.students}</td>
                <td className="px-4 py-3 text-sm">
                  <div className="flex items-center gap-2">
                    <div className="w-16 bg-gray-200 rounded-full h-1.5"><div className="bg-primary-500 h-1.5 rounded-full" style={{ width: `${kelas.progress}%` }}></div></div>
                    <span>{kelas.progress}%</span>
                  </div>
                </td>
                <td className="px-4 py-3 text-sm">{kelas.completion} orang</td>
                <td className="px-4 py-3 text-sm font-medium">{kelas.quiz}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
