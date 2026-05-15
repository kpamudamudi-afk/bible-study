'use client';

export default function PembimbingMonitoringPage() {
  const peserta = [
    { name: 'Budi Santoso', progress: 85, lastActive: '1 jam lalu', attendance: '12/14', pendingMaterials: 3, class: 'Dasar Iman', status: 'active' },
    { name: 'Sari Dewi', progress: 70, lastActive: '3 jam lalu', attendance: '11/14', pendingMaterials: 5, class: 'Pemuridan L1', status: 'active' },
    { name: 'Andi Prasetya', progress: 55, lastActive: '1 hari lalu', attendance: '9/14', pendingMaterials: 8, class: 'Studi Kejadian', status: 'warning' },
    { name: 'Rina Margaretha', progress: 95, lastActive: '30 menit lalu', attendance: '14/14', pendingMaterials: 1, class: 'Dasar Iman', status: 'active' },
    { name: 'David L.', progress: 25, lastActive: '7 hari lalu', attendance: '5/14', pendingMaterials: 14, class: 'Pemuridan L1', status: 'danger' },
  ];

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-serif font-bold text-gray-900">Monitoring Peserta</h1>
        <p className="text-gray-600 mt-1">Pantau progress, aktivitas harian, dan kehadiran peserta binaan</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
        <div className="bg-white rounded-xl p-4 shadow-sm border"><p className="text-sm text-gray-500">Total Binaan</p><p className="text-2xl font-bold">15</p></div>
        <div className="bg-white rounded-xl p-4 shadow-sm border"><p className="text-sm text-gray-500">Aktif Hari Ini</p><p className="text-2xl font-bold text-green-600">12</p></div>
        <div className="bg-white rounded-xl p-4 shadow-sm border"><p className="text-sm text-gray-500">Perlu Perhatian</p><p className="text-2xl font-bold text-red-600">3</p></div>
        <div className="bg-white rounded-xl p-4 shadow-sm border"><p className="text-sm text-gray-500">Rata-rata Progress</p><p className="text-2xl font-bold text-blue-600">66%</p></div>
      </div>

      {/* Student Cards */}
      <div className="space-y-4">
        {peserta.map((p, idx) => (
          <div key={idx} className={`bg-white rounded-xl p-5 shadow-sm border ${p.status === 'danger' ? 'border-l-4 border-l-red-500' : p.status === 'warning' ? 'border-l-4 border-l-yellow-500' : 'border-l-4 border-l-green-500'}`}>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center">
                  <span className="font-bold text-purple-700">{p.name[0]}</span>
                </div>
                <div>
                  <h3 className="font-bold text-gray-900">{p.name}</h3>
                  <p className="text-xs text-gray-500">{p.class} | Terakhir aktif: {p.lastActive}</p>
                </div>
              </div>
              <div className="flex items-center gap-6 text-sm">
                <div className="text-center"><p className="font-bold text-blue-600">{p.progress}%</p><p className="text-xs text-gray-500">Progress</p></div>
                <div className="text-center"><p className="font-bold">{p.attendance}</p><p className="text-xs text-gray-500">Kehadiran</p></div>
                <div className="text-center"><p className={`font-bold ${p.pendingMaterials > 10 ? 'text-red-600' : 'text-gray-700'}`}>{p.pendingMaterials}</p><p className="text-xs text-gray-500">Belum Selesai</p></div>
                <button className="text-xs bg-purple-100 text-purple-700 px-3 py-1.5 rounded-lg hover:bg-purple-200">Detail</button>
              </div>
            </div>
            <div className="mt-3">
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div className={`h-2 rounded-full ${p.progress > 70 ? 'bg-green-500' : p.progress > 40 ? 'bg-yellow-500' : 'bg-red-500'}`} style={{ width: `${p.progress}%` }}></div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
