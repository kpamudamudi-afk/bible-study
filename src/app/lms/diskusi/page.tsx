'use client';
import { useState } from 'react';

const discussions = [
  { id: '1', title: 'Pertanyaan tentang Trinitas', content: 'Bagaimana menjelaskan Trinitas kepada orang yang baru percaya?', author: 'Budi S.', date: '15 Mei 2026', replies: 5, className: 'Dasar Iman', pinned: true },
  { id: '2', title: 'Sharing: Pengalaman Doa', content: 'Ingin sharing tentang pengalaman doa yang luar biasa minggu lalu...', author: 'Sari D.', date: '14 Mei 2026', replies: 8, className: 'Pemuridan L1', pinned: false },
  { id: '3', title: 'Rekomendasi Buku Teologi', content: 'Ada yang punya rekomendasi buku tentang Reformed Theology?', author: 'Andi P.', date: '13 Mei 2026', replies: 12, className: 'Dasar Iman', pinned: false },
  { id: '4', title: 'Diskusi: Kejadian 3 - Kejatuhan Manusia', content: 'Mari kita diskusikan implikasi kejatuhan manusia dalam konteks masa kini.', author: 'Pdt. Daniel', date: '12 Mei 2026', replies: 15, className: 'Studi Kejadian', pinned: true },
  { id: '5', title: 'Cara Efektif Menghafal Ayat', content: 'Siapa yang punya tips untuk menghafal ayat Alkitab?', author: 'Rina M.', date: '11 Mei 2026', replies: 7, className: 'Pemuridan L1', pinned: false },
];

export default function DiskusiPage() {
  const [showForm, setShowForm] = useState(false);

  return (
    <div>
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-serif font-bold text-gray-900">Forum Diskusi</h1>
          <p className="text-gray-600 mt-1">Berdiskusi dan saling berbagi dengan sesama peserta</p>
        </div>
        <button onClick={() => setShowForm(!showForm)} className="btn-primary">
          + Diskusi Baru
        </button>
      </div>

      {/* New Discussion Form */}
      {showForm && (
        <div className="card mb-6">
          <h3 className="font-bold text-gray-900 mb-4">Buat Diskusi Baru</h3>
          <form className="space-y-4">
            <div>
              <input type="text" placeholder="Judul diskusi..." className="input-field" />
            </div>
            <div>
              <select className="input-field">
                <option value="">Pilih Kelas...</option>
                <option value="1">Dasar-Dasar Iman Kristen</option>
                <option value="2">Studi Kitab Kejadian</option>
                <option value="3">Pemuridan Level 1</option>
              </select>
            </div>
            <div>
              <textarea rows={4} placeholder="Tulis isi diskusi..." className="input-field resize-none"></textarea>
            </div>
            <div className="flex gap-2">
              <button type="submit" className="btn-primary text-sm">Kirim</button>
              <button type="button" onClick={() => setShowForm(false)} className="btn-outline text-sm">Batal</button>
            </div>
          </form>
        </div>
      )}

      {/* Discussions List */}
      <div className="space-y-4">
        {discussions.map((disc) => (
          <div key={disc.id} className="bg-white rounded-xl p-6 shadow-sm border border-gray-100 hover:shadow-md transition-shadow cursor-pointer">
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-2">
                  {disc.pinned && (
                    <span className="text-xs bg-gold-100 text-gold-700 px-2 py-0.5 rounded">📌 Disematkan</span>
                  )}
                  <span className="text-xs bg-gray-100 text-gray-600 px-2 py-0.5 rounded">{disc.className}</span>
                </div>
                <h3 className="font-bold text-lg text-gray-900 mb-1">{disc.title}</h3>
                <p className="text-sm text-gray-600 mb-3">{disc.content}</p>
                <div className="flex items-center gap-4 text-xs text-gray-500">
                  <span>Oleh: {disc.author}</span>
                  <span>{disc.date}</span>
                  <span className="flex items-center gap-1">💬 {disc.replies} balasan</span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
