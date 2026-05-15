'use client';
import { useState } from 'react';

export default function PembimbingKonselingPage() {
  const [activeTab, setActiveTab] = useState<'chat' | 'jadwal' | 'prayer'>('chat');

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-serif font-bold text-gray-900">Konseling & Mentoring</h1>
        <p className="text-gray-600 mt-1">Chat pribadi, jadwal mentoring, video call, dan prayer request</p>
      </div>

      <div className="flex gap-2 mb-6">
        {[
          { id: 'chat' as const, label: 'Chat Pribadi', icon: '💬' },
          { id: 'jadwal' as const, label: 'Jadwal Mentoring', icon: '📅' },
          { id: 'prayer' as const, label: 'Prayer Requests', icon: '🙏' },
        ].map(tab => (
          <button key={tab.id} onClick={() => setActiveTab(tab.id)}
            className={`px-4 py-2 rounded-lg text-sm font-medium ${activeTab === tab.id ? 'bg-purple-600 text-white' : 'bg-gray-100 text-gray-700'}`}>
            {tab.icon} {tab.label}
          </button>
        ))}
      </div>

      {activeTab === 'chat' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="bg-white rounded-xl shadow-sm border overflow-hidden">
            <div className="p-3 border-b bg-gray-50"><input type="text" placeholder="Cari peserta..." className="w-full px-3 py-2 border rounded-lg text-sm outline-none" /></div>
            <div className="divide-y max-h-96 overflow-y-auto">
              {['Budi Santoso', 'Sari Dewi', 'Andi Prasetya', 'Rina M.', 'David L.'].map((name, idx) => (
                <div key={idx} className={`p-3 hover:bg-gray-50 cursor-pointer ${idx === 0 ? 'bg-purple-50' : ''}`}>
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 bg-purple-100 rounded-full flex items-center justify-center"><span className="text-xs font-bold text-purple-700">{name[0]}</span></div>
                    <div><p className="text-sm font-medium">{name}</p><p className="text-xs text-gray-400">Terakhir: 2 jam lalu</p></div>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="lg:col-span-2 bg-white rounded-xl shadow-sm border flex flex-col h-96">
            <div className="p-4 border-b flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 bg-purple-100 rounded-full flex items-center justify-center"><span className="text-xs font-bold text-purple-700">B</span></div>
                <div><p className="text-sm font-medium">Budi Santoso</p><p className="text-xs text-green-500">Online</p></div>
              </div>
              <button className="text-xs bg-blue-100 text-blue-700 px-3 py-1.5 rounded-lg">📹 Video Call</button>
            </div>
            <div className="flex-1 p-4 overflow-y-auto space-y-3 bg-gray-50">
              <div className="flex justify-start"><div className="bg-white rounded-lg p-3 max-w-xs shadow-sm"><p className="text-sm">Ibu, saya ingin sharing tentang pergumulan saya...</p><p className="text-xs text-gray-400 mt-1">10:30</p></div></div>
              <div className="flex justify-end"><div className="bg-purple-600 text-white rounded-lg p-3 max-w-xs"><p className="text-sm">Tentu, saya siap mendengarkan. Ceritakan saja.</p><p className="text-xs text-purple-200 mt-1">10:32</p></div></div>
              <div className="flex justify-start"><div className="bg-white rounded-lg p-3 max-w-xs shadow-sm"><p className="text-sm">Saya merasa sulit konsisten dalam saat teduh...</p><p className="text-xs text-gray-400 mt-1">10:35</p></div></div>
            </div>
            <div className="p-4 border-t">
              <div className="flex gap-2">
                <input type="text" placeholder="Ketik pesan..." className="flex-1 px-4 py-2 border rounded-lg text-sm outline-none" />
                <button className="px-4 py-2 bg-purple-600 text-white rounded-lg text-sm">Kirim</button>
              </div>
            </div>
          </div>
        </div>
      )}

      {activeTab === 'jadwal' && (
        <div className="space-y-6">
          <div className="bg-white rounded-xl p-6 shadow-sm border">
            <div className="flex justify-between items-center mb-4">
              <h3 className="font-bold text-gray-900">Jadwal Mentoring</h3>
              <button className="px-4 py-2 bg-purple-600 text-white rounded-lg text-sm">+ Jadwalkan Sesi</button>
            </div>
            <div className="space-y-3">
              {[
                { name: 'Budi S.', date: 'Senin, 19 Mei', time: '10:00-11:00', type: 'Video Call', topic: 'Refleksi spiritual & konsistensi saat teduh' },
                { name: 'Sari D.', date: 'Rabu, 21 Mei', time: '14:00-15:00', type: 'Chat', topic: 'Evaluasi progress pemuridan' },
                { name: 'David L.', date: 'Kamis, 22 Mei', time: '09:00-10:00', type: 'Video Call', topic: 'Recovery plan - kembali aktif belajar' },
                { name: 'Rina M.', date: 'Jumat, 23 Mei', time: '09:00-10:00', type: 'Video Call', topic: 'Persiapan pelayanan' },
              ].map((s, idx) => (
                <div key={idx} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-purple-100 rounded-full flex items-center justify-center"><span className="text-sm font-bold text-purple-700">{s.name[0]}</span></div>
                    <div><p className="text-sm font-medium">{s.name}</p><p className="text-xs text-gray-500">{s.date} | {s.time} | {s.type}</p><p className="text-xs text-gray-400">Topik: {s.topic}</p></div>
                  </div>
                  <div className="flex gap-2">
                    <button className="text-xs bg-green-100 text-green-700 px-3 py-1 rounded">Mulai</button>
                    <button className="text-xs bg-gray-100 text-gray-700 px-3 py-1 rounded">Reschedule</button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {activeTab === 'prayer' && (
        <div className="space-y-4">
          {[
            { name: 'Andi P.', request: 'Mohon didoakan untuk ujian dan kekuatan iman di kampus', date: '15 Mei 2026', status: 'active' },
            { name: 'David L.', request: 'Pergumulan pekerjaan, butuh hikmat Tuhan dalam keputusan karir', date: '14 Mei 2026', status: 'active' },
            { name: 'Sari D.', request: 'Kesehatan orang tua', date: '12 Mei 2026', status: 'prayed' },
            { name: 'Budi S.', request: 'Konsistensi dalam kehidupan doa dan saat teduh', date: '10 Mei 2026', status: 'answered' },
          ].map((pr, idx) => (
            <div key={idx} className={`bg-white rounded-xl p-5 shadow-sm border ${pr.status === 'active' ? 'border-l-4 border-l-purple-500' : ''}`}>
              <div className="flex justify-between items-start mb-2">
                <div><p className="font-medium text-gray-900">{pr.name}</p><p className="text-xs text-gray-400">{pr.date}</p></div>
                <span className={`text-xs px-2 py-1 rounded-full ${pr.status === 'active' ? 'bg-purple-100 text-purple-700' : pr.status === 'prayed' ? 'bg-blue-100 text-blue-700' : 'bg-green-100 text-green-700'}`}>
                  {pr.status === 'active' ? 'Butuh Doa' : pr.status === 'prayed' ? 'Sedang Didoakan' : 'Dijawab'}
                </span>
              </div>
              <p className="text-sm text-gray-700 mb-3">{pr.request}</p>
              <div className="flex gap-2">
                <button className="text-xs bg-purple-100 text-purple-700 px-3 py-1 rounded hover:bg-purple-200">🙏 Doakan</button>
                <button className="text-xs bg-blue-100 text-blue-700 px-3 py-1 rounded hover:bg-blue-200">💬 Respon</button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
