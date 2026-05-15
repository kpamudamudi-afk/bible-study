'use client';
import { useState } from 'react';

export default function PengajarForumPage() {
  const [showCreate, setShowCreate] = useState(false);

  const discussions = [
    { id: '1', title: 'Pertanyaan: Bagaimana memahami Trinitas?', author: 'Budi S.', class: 'Dasar Iman', replies: 5, date: '15 Mei 2026', highlighted: false, answered: false },
    { id: '2', title: 'Diskusi: Konteks historis Kejadian 1', author: 'Rina M.', class: 'Studi Kejadian', replies: 8, date: '14 Mei 2026', highlighted: false, answered: true },
    { id: '3', title: 'Sharing: Pengalaman menerapkan Roma 12', author: 'Andi P.', class: 'Dasar Iman', replies: 12, date: '13 Mei 2026', highlighted: true, answered: true },
    { id: '4', title: 'Tanya: Perbedaan hukum moral dan seremonial?', author: 'Sari D.', class: 'Studi Kejadian', replies: 3, date: '12 Mei 2026', highlighted: false, answered: false },
  ];

  return (
    <div>
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-serif font-bold text-gray-900">Forum Diskusi</h1>
          <p className="text-gray-600 mt-1">Buat topik, jawab pertanyaan, dan highlight jawaban terbaik</p>
        </div>
        <button onClick={() => setShowCreate(!showCreate)} className="px-4 py-2 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700">+ Buat Topik Baru</button>
      </div>

      {showCreate && (
        <div className="bg-white rounded-xl p-6 shadow-sm border mb-6">
          <h3 className="font-bold mb-4">Buat Topik Diskusi</h3>
          <input type="text" placeholder="Judul diskusi..." className="w-full px-4 py-3 border rounded-lg outline-none mb-3" />
          <select className="w-full px-4 py-3 border rounded-lg outline-none mb-3">
            <option value="">Pilih Kelas...</option>
            <option>Dasar-Dasar Iman Kristen</option>
            <option>Studi Kitab Kejadian</option>
          </select>
          <textarea placeholder="Isi diskusi/pertanyaan..." className="w-full px-4 py-3 border rounded-lg outline-none resize-none mb-3" rows={4} />
          <div className="flex gap-2">
            <button className="px-4 py-2 bg-blue-600 text-white rounded-lg text-sm font-medium">Publish</button>
            <button onClick={() => setShowCreate(false)} className="px-4 py-2 bg-gray-200 text-gray-700 rounded-lg text-sm">Batal</button>
          </div>
        </div>
      )}

      {/* Discussion List */}
      <div className="space-y-4">
        {discussions.map((disc) => (
          <div key={disc.id} className={`bg-white rounded-xl p-5 shadow-sm border ${disc.highlighted ? 'border-yellow-300 bg-yellow-50' : 'border-gray-100'}`}>
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  {disc.highlighted && <span className="text-xs bg-yellow-200 text-yellow-800 px-2 py-0.5 rounded">⭐ Highlighted</span>}
                  <span className="text-xs bg-gray-100 text-gray-600 px-2 py-0.5 rounded">{disc.class}</span>
                  {disc.answered && <span className="text-xs bg-green-100 text-green-700 px-2 py-0.5 rounded">✓ Dijawab</span>}
                </div>
                <h3 className="font-bold text-gray-900 mb-1">{disc.title}</h3>
                <p className="text-xs text-gray-500">Oleh {disc.author} | {disc.date} | {disc.replies} balasan</p>
              </div>
              <div className="flex gap-2">
                <button className="text-xs bg-blue-100 text-blue-700 px-3 py-1.5 rounded hover:bg-blue-200">Jawab</button>
                <button className="text-xs bg-yellow-100 text-yellow-700 px-3 py-1.5 rounded hover:bg-yellow-200">{disc.highlighted ? 'Unhighlight' : 'Highlight'}</button>
                <button className="text-xs bg-gray-100 text-gray-700 px-3 py-1.5 rounded hover:bg-gray-200">Pin</button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
