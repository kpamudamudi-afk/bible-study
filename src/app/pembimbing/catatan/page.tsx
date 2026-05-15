'use client';
import { useState } from 'react';

export default function PembimbingCatatanPage() {
  const [selectedPeserta, setSelectedPeserta] = useState('Budi Santoso');

  const notes = [
    { date: '15 Mei 2026', category: 'Kondisi Rohani', content: 'Budi menunjukkan pertumbuhan yang signifikan dalam kehidupan doa. Sudah konsisten saat teduh selama 3 minggu.', evaluation: 'Berkembang Baik' },
    { date: '8 Mei 2026', category: 'Evaluasi Progress', content: 'Progress belajar baik, namun perlu didorong untuk lebih aktif dalam diskusi kelompok.', evaluation: 'Perlu Peningkatan' },
    { date: '1 Mei 2026', category: 'Catatan Personal', content: 'Sedang menghadapi tekanan pekerjaan. Perlu pendampingan ekstra dalam hal iman di tempat kerja.', evaluation: 'Perlu Bimbingan' },
  ];

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-serif font-bold text-gray-900">Catatan Pembimbingan</h1>
        <p className="text-gray-600 mt-1">Catatan pribadi, kondisi rohani, dan evaluasi perkembangan peserta</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Peserta List */}
        <div className="bg-white rounded-xl p-4 shadow-sm border">
          <h3 className="font-bold text-sm text-gray-900 mb-3">Peserta Binaan</h3>
          <div className="space-y-2">
            {['Budi Santoso', 'Sari Dewi', 'Andi Prasetya', 'Rina Margaretha', 'David L.'].map((name) => (
              <button key={name} onClick={() => setSelectedPeserta(name)}
                className={`w-full text-left px-3 py-2 rounded-lg text-sm ${selectedPeserta === name ? 'bg-purple-100 text-purple-700 font-medium' : 'hover:bg-gray-50'}`}>
                {name}
              </button>
            ))}
          </div>
        </div>

        {/* Notes */}
        <div className="lg:col-span-3 space-y-6">
          <div className="bg-white rounded-xl p-6 shadow-sm border">
            <div className="flex justify-between items-center mb-4">
              <h3 className="font-bold text-gray-900">Catatan untuk: {selectedPeserta}</h3>
              <button className="px-4 py-2 bg-purple-600 text-white rounded-lg text-sm font-medium hover:bg-purple-700">+ Tambah Catatan</button>
            </div>

            {/* Add Note Form */}
            <div className="bg-purple-50 rounded-lg p-4 border border-purple-100 mb-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-3">
                <select className="px-3 py-2 border rounded-lg text-sm outline-none">
                  <option>Kondisi Rohani</option>
                  <option>Evaluasi Progress</option>
                  <option>Catatan Personal</option>
                  <option>Masalah/Pergumulan</option>
                  <option>Pencapaian</option>
                </select>
                <select className="px-3 py-2 border rounded-lg text-sm outline-none">
                  <option>Sangat Berkembang</option>
                  <option>Berkembang Baik</option>
                  <option>Stabil</option>
                  <option>Perlu Peningkatan</option>
                  <option>Perlu Bimbingan</option>
                </select>
              </div>
              <textarea placeholder="Tulis catatan pembimbingan..." className="w-full px-3 py-2 border rounded-lg text-sm outline-none resize-none mb-3" rows={3} />
              <button className="px-4 py-2 bg-purple-600 text-white rounded-lg text-sm">Simpan</button>
            </div>

            {/* Existing Notes */}
            <div className="space-y-4">
              {notes.map((note, idx) => (
                <div key={idx} className="border border-gray-100 rounded-lg p-4">
                  <div className="flex justify-between items-center mb-2">
                    <div className="flex items-center gap-2">
                      <span className="text-xs bg-purple-100 text-purple-700 px-2 py-0.5 rounded">{note.category}</span>
                      <span className={`text-xs px-2 py-0.5 rounded ${
                        note.evaluation === 'Berkembang Baik' ? 'bg-green-100 text-green-700' :
                        note.evaluation === 'Perlu Peningkatan' ? 'bg-yellow-100 text-yellow-700' : 'bg-red-100 text-red-700'
                      }`}>{note.evaluation}</span>
                    </div>
                    <span className="text-xs text-gray-400">{note.date}</span>
                  </div>
                  <p className="text-sm text-gray-700">{note.content}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
