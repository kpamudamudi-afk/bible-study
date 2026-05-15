'use client';
import { useState } from 'react';

export default function PembimbingGrupPage() {
  const [activeTab, setActiveTab] = useState<'groups' | 'sharing' | 'prayer'>('groups');

  const groups = [
    { id: '1', name: 'Kelompok Kecil - Pemuridan A', members: 5, nextMeeting: 'Rabu, 19:00', topic: 'Roma 12: Hidup Berkenan' },
    { id: '2', name: 'Kelompok Kecil - Pemuridan B', members: 5, nextMeeting: 'Kamis, 19:00', topic: 'Filipi 2: Kerendahan Hati' },
    { id: '3', name: 'Prayer Group Wanita', members: 8, nextMeeting: 'Jumat, 06:00', topic: 'Mendoakan Keluarga' },
  ];

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-serif font-bold text-gray-900">Grup Pemuridan</h1>
        <p className="text-gray-600 mt-1">Small group, diskusi kelompok, sharing kesaksian, dan prayer group</p>
      </div>

      <div className="flex gap-2 mb-6">
        {[
          { id: 'groups' as const, label: 'Small Groups' },
          { id: 'sharing' as const, label: 'Sharing Kesaksian' },
          { id: 'prayer' as const, label: 'Prayer Group' },
        ].map(tab => (
          <button key={tab.id} onClick={() => setActiveTab(tab.id)}
            className={`px-4 py-2 rounded-lg text-sm font-medium ${activeTab === tab.id ? 'bg-purple-600 text-white' : 'bg-gray-100 text-gray-700'}`}>{tab.label}</button>
        ))}
      </div>

      {activeTab === 'groups' && (
        <div className="space-y-6">
          {groups.map(group => (
            <div key={group.id} className="bg-white rounded-xl p-6 shadow-sm border">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h3 className="font-bold text-gray-900">{group.name}</h3>
                  <p className="text-sm text-gray-500">{group.members} anggota | Pertemuan: {group.nextMeeting}</p>
                  <p className="text-sm text-purple-600 mt-1">Topik: {group.topic}</p>
                </div>
                <button className="text-xs bg-purple-100 text-purple-700 px-3 py-1.5 rounded-lg">Kelola</button>
              </div>
              <div className="flex gap-2">
                <button className="text-xs bg-green-100 text-green-700 px-3 py-1.5 rounded-lg">Mulai Diskusi</button>
                <button className="text-xs bg-blue-100 text-blue-700 px-3 py-1.5 rounded-lg">Kirim Materi</button>
                <button className="text-xs bg-gray-100 text-gray-700 px-3 py-1.5 rounded-lg">Anggota</button>
              </div>
            </div>
          ))}
          <button className="w-full py-4 border-2 border-dashed border-purple-300 rounded-xl text-purple-600 font-medium hover:bg-purple-50">+ Buat Grup Baru</button>
        </div>
      )}

      {activeTab === 'sharing' && (
        <div className="space-y-4">
          <div className="bg-purple-50 rounded-xl p-4 border border-purple-200 mb-4">
            <h4 className="font-medium text-purple-800 mb-2">Bagikan Kesaksian</h4>
            <textarea placeholder="Bagikan apa yang Tuhan kerjakan dalam hidup Anda..." className="w-full px-3 py-2 border rounded-lg text-sm outline-none resize-none mb-2" rows={3} />
            <button className="px-4 py-2 bg-purple-600 text-white rounded-lg text-sm">Bagikan</button>
          </div>
          {[
            { author: 'Rina M.', content: 'Tuhan menjawab doa saya! Setelah 3 bulan menunggu, akhirnya mendapat pekerjaan yang sesuai.', date: '14 Mei 2026', likes: 8 },
            { author: 'Budi S.', content: 'Puji Tuhan, hubungan dengan keluarga dipulihkan setelah bertahun-tahun.', date: '12 Mei 2026', likes: 12 },
            { author: 'Sari D.', content: 'Melalui pemuridan ini saya belajar mendisiplinkan diri dalam saat teduh.', date: '10 Mei 2026', likes: 6 },
          ].map((s, idx) => (
            <div key={idx} className="bg-white rounded-xl p-5 shadow-sm border">
              <div className="flex justify-between items-start mb-2">
                <div className="flex items-center gap-3"><div className="w-8 h-8 bg-purple-100 rounded-full flex items-center justify-center"><span className="text-xs font-bold text-purple-700">{s.author[0]}</span></div><p className="font-medium text-sm">{s.author}</p></div>
                <span className="text-xs text-gray-400">{s.date}</span>
              </div>
              <p className="text-sm text-gray-700 mb-3">{s.content}</p>
              <div className="flex gap-3 text-xs text-gray-500">
                <button className="hover:text-purple-600">❤️ {s.likes} Amin</button>
                <button className="hover:text-purple-600">💬 Respon</button>
              </div>
            </div>
          ))}
        </div>
      )}

      {activeTab === 'prayer' && (
        <div className="space-y-4">
          <div className="bg-white rounded-xl p-6 shadow-sm border">
            <h3 className="font-bold text-gray-900 mb-4">🙏 Prayer Group - Doa Bersama</h3>
            <p className="text-sm text-gray-600 mb-4">Kumpulkan pokok doa dan doakan bersama dalam kelompok.</p>
            <div className="space-y-3">
              {[
                { topic: 'Doa untuk Bangsa & Pemimpin', participants: 15, time: 'Setiap Senin, 06:00' },
                { topic: 'Doa untuk Keluarga', participants: 8, time: 'Setiap Rabu, 06:00' },
                { topic: 'Doa untuk Pelayanan', participants: 10, time: 'Setiap Jumat, 06:00' },
              ].map((pg, idx) => (
                <div key={idx} className="flex items-center justify-between p-4 bg-purple-50 rounded-lg border border-purple-100">
                  <div><p className="font-medium text-sm">{pg.topic}</p><p className="text-xs text-gray-500">{pg.participants} peserta | {pg.time}</p></div>
                  <button className="text-xs bg-purple-600 text-white px-3 py-1.5 rounded-lg">Gabung</button>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
