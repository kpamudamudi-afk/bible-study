'use client';
import { useState } from 'react';

export default function PenilaianKarakterPage() {
  const [selectedPeserta, setSelectedPeserta] = useState('Budi Santoso');

  const criteria = [
    { name: 'Konsistensi', desc: 'Disiplin dalam mengikuti jadwal belajar', score: 4 },
    { name: 'Keaktifan', desc: 'Partisipasi dalam diskusi dan kegiatan', score: 3 },
    { name: 'Pelayanan', desc: 'Keterlibatan dalam pelayanan di gereja/komunitas', score: 4 },
    { name: 'Disiplin Saat Teduh', desc: 'Konsistensi waktu teduh harian', score: 3 },
    { name: 'Hafalan Ayat', desc: 'Progress menghafal ayat-ayat kunci', score: 2 },
  ];

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-serif font-bold text-gray-900">Penilaian Karakter & Pertumbuhan</h1>
        <p className="text-gray-600 mt-1">Evaluasi bukan hanya akademik, tapi juga pertumbuhan rohani</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        <div className="bg-white rounded-xl p-4 shadow-sm border">
          <h3 className="font-bold text-sm mb-3">Peserta</h3>
          <div className="space-y-2">
            {['Budi Santoso', 'Sari Dewi', 'Andi Prasetya', 'Rina M.', 'David L.'].map((name) => (
              <button key={name} onClick={() => setSelectedPeserta(name)}
                className={`w-full text-left px-3 py-2 rounded-lg text-sm ${selectedPeserta === name ? 'bg-purple-100 text-purple-700 font-medium' : 'hover:bg-gray-50'}`}>{name}</button>
            ))}
          </div>
        </div>

        <div className="lg:col-span-3">
          <div className="bg-white rounded-xl p-6 shadow-sm border mb-6">
            <h3 className="font-bold text-gray-900 mb-4">Evaluasi: {selectedPeserta}</h3>
            <div className="space-y-4">
              {criteria.map((c, idx) => (
                <div key={idx} className="border border-gray-100 rounded-lg p-4">
                  <div className="flex justify-between items-center mb-2">
                    <div><p className="font-medium text-gray-900">{c.name}</p><p className="text-xs text-gray-500">{c.desc}</p></div>
                    <div className="flex gap-1">
                      {[1, 2, 3, 4, 5].map(star => (
                        <button key={star} className={`w-8 h-8 rounded-full border-2 flex items-center justify-center text-sm ${star <= c.score ? 'bg-yellow-400 border-yellow-400 text-white' : 'border-gray-300 text-gray-400'}`}>
                          {star}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-6 pt-4 border-t">
              <label className="text-sm font-medium text-gray-700 block mb-2">Catatan Evaluasi</label>
              <textarea className="w-full px-4 py-3 border rounded-lg outline-none resize-none text-sm" rows={3} placeholder="Catatan tentang pertumbuhan karakter peserta..." />
              <button className="mt-3 px-6 py-3 bg-purple-600 text-white rounded-lg font-semibold hover:bg-purple-700">Simpan Evaluasi</button>
            </div>
          </div>

          {/* Summary */}
          <div className="bg-white rounded-xl p-6 shadow-sm border">
            <h3 className="font-bold text-gray-900 mb-4">Ringkasan Pertumbuhan</h3>
            <div className="grid grid-cols-5 gap-4 text-center">
              {criteria.map((c, idx) => (
                <div key={idx}>
                  <div className="w-16 h-16 rounded-full border-4 flex items-center justify-center mx-auto mb-2" style={{ borderColor: c.score >= 4 ? '#22c55e' : c.score >= 3 ? '#f59e0b' : '#ef4444' }}>
                    <span className="text-lg font-bold">{c.score}/5</span>
                  </div>
                  <p className="text-xs font-medium text-gray-700">{c.name}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
