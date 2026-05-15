'use client';
import Link from 'next/link';

export default function PembimbingDashboard() {
  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-serif font-bold text-gray-900">Dashboard Pembimbing</h1>
        <p className="text-gray-600 mt-1">Pemuridan, pendampingan rohani, dan monitoring spiritual growth</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        {[
          { label: 'Peserta Binaan', value: '15', icon: '👥', color: 'bg-purple-100' },
          { label: 'Sesi Mentoring', value: '8', icon: '💝', color: 'bg-pink-100' },
          { label: 'Prayer Requests', value: '5', icon: '🙏', color: 'bg-blue-100' },
          { label: 'Grup Pemuridan', value: '3', icon: '🤝', color: 'bg-green-100' },
        ].map((stat, idx) => (
          <div key={idx} className="bg-white rounded-xl p-6 shadow-sm border">
            <div className="flex items-center gap-3">
              <div className={`w-12 h-12 ${stat.color} rounded-lg flex items-center justify-center`}><span className="text-2xl">{stat.icon}</span></div>
              <div><p className="text-2xl font-bold text-gray-900">{stat.value}</p><p className="text-sm text-gray-500">{stat.label}</p></div>
            </div>
          </div>
        ))}
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <Link href="/pembimbing/monitoring" className="bg-white rounded-xl p-6 shadow-sm border hover:shadow-md transition-shadow">
          <h3 className="font-bold text-gray-900 mb-2">👁️ Monitoring Peserta</h3>
          <p className="text-sm text-gray-600">Pantau progress, kehadiran, dan aktivitas peserta binaan</p>
        </Link>
        <Link href="/pembimbing/konseling" className="bg-white rounded-xl p-6 shadow-sm border hover:shadow-md transition-shadow">
          <h3 className="font-bold text-gray-900 mb-2">💝 Konseling & Mentoring</h3>
          <p className="text-sm text-gray-600">Chat, jadwal mentoring, video call, prayer requests</p>
        </Link>
        <Link href="/pembimbing/grup" className="bg-white rounded-xl p-6 shadow-sm border hover:shadow-md transition-shadow">
          <h3 className="font-bold text-gray-900 mb-2">🤝 Grup Pemuridan</h3>
          <p className="text-sm text-gray-600">Small group, sharing kesaksian, prayer group</p>
        </Link>
      </div>

      {/* Peserta Perlu Perhatian */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-white rounded-xl p-6 shadow-sm border">
          <h3 className="font-bold text-red-800 mb-4">⚠️ Peserta Perlu Perhatian</h3>
          <div className="space-y-3">
            {[
              { name: 'David L.', issue: 'Tidak aktif 7 hari', indicator: 'red' },
              { name: 'Marta S.', issue: 'Progress tertinggal jauh', indicator: 'red' },
              { name: 'Petrus A.', issue: 'Belum submit tugas 2 minggu', indicator: 'yellow' },
            ].map((p, idx) => (
              <div key={idx} className="flex items-center justify-between py-2 border-b border-gray-50 last:border-0">
                <div className="flex items-center gap-3">
                  <div className={`w-3 h-3 rounded-full ${p.indicator === 'red' ? 'bg-red-500' : 'bg-yellow-500'}`}></div>
                  <div><p className="text-sm font-medium">{p.name}</p><p className="text-xs text-gray-500">{p.issue}</p></div>
                </div>
                <button className="text-xs bg-purple-100 text-purple-700 px-3 py-1 rounded hover:bg-purple-200">Hubungi</button>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-xl p-6 shadow-sm border">
          <h3 className="font-bold text-gray-900 mb-4">Jadwal Mentoring Minggu Ini</h3>
          <div className="space-y-3">
            {[
              { name: 'Budi S.', time: 'Senin, 10:00', type: 'Video Call', topic: 'Refleksi spiritual' },
              { name: 'Sari D.', time: 'Rabu, 14:00', type: 'Chat', topic: 'Progress pemuridan' },
              { name: 'Rina M.', time: 'Jumat, 09:00', type: 'Video Call', topic: 'Persiapan pelayanan' },
            ].map((s, idx) => (
              <div key={idx} className="flex items-center gap-3 py-2 border-b border-gray-50 last:border-0">
                <div className="w-10 h-10 bg-purple-100 rounded-full flex items-center justify-center"><span className="text-sm font-bold text-purple-700">{s.name[0]}</span></div>
                <div className="flex-1"><p className="text-sm font-medium">{s.name}</p><p className="text-xs text-gray-500">{s.time} | {s.type} | {s.topic}</p></div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Prayer Requests */}
      <div className="mt-8 bg-white rounded-xl p-6 shadow-sm border">
        <h3 className="font-bold text-gray-900 mb-4">🙏 Prayer Requests dari Peserta</h3>
        <div className="space-y-3">
          {[
            { name: 'Andi P.', request: 'Mohon didoakan untuk ujian semester dan kekuatan iman', time: '2 jam lalu' },
            { name: 'David L.', request: 'Pergumulan pekerjaan, butuh hikmat Tuhan', time: '1 hari lalu' },
            { name: 'Sari D.', request: 'Kesehatan orang tua yang sedang sakit', time: '2 hari lalu' },
          ].map((pr, idx) => (
            <div key={idx} className="bg-purple-50 rounded-lg p-3 border border-purple-100">
              <div className="flex justify-between items-start"><p className="text-sm font-medium text-purple-900">{pr.name}</p><span className="text-xs text-gray-400">{pr.time}</span></div>
              <p className="text-sm text-gray-700 mt-1">{pr.request}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
