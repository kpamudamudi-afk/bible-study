'use client';
import { useState } from 'react';

export default function PengajarPenilaianPage() {
  const [selectedStudent, setSelectedStudent] = useState<string | null>(null);

  const submissions = [
    { id: '1', student: 'Budi Santoso', task: 'Jurnal Refleksi - Kejadian 12', type: 'jurnal', submitted: '15 Mei 2026', score: null, feedback: null },
    { id: '2', student: 'Sari Dewi', task: 'Essay: Makna Penebusan', type: 'essay', submitted: '14 Mei 2026', score: null, feedback: null },
    { id: '3', student: 'Andi Prasetya', task: 'Ringkasan Kitab Roma', type: 'ringkasan', submitted: '13 Mei 2026', score: 85, feedback: 'Ringkasan sangat baik!' },
    { id: '4', student: 'Rina Margaretha', task: 'Video Kesaksian Pribadi', type: 'video', submitted: '13 Mei 2026', score: 90, feedback: 'Powerful testimony!' },
    { id: '5', student: 'David L.', task: 'Hafalan Mazmur 23', type: 'hafalan', submitted: '12 Mei 2026', score: null, feedback: null },
  ];

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-serif font-bold text-gray-900">Penilaian</h1>
        <p className="text-gray-600 mt-1">Koreksi tugas, beri feedback rohani, dan catat perkembangan peserta</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
        <div className="bg-white rounded-xl p-4 shadow-sm border">
          <p className="text-sm text-gray-500">Perlu Dinilai</p>
          <p className="text-2xl font-bold text-red-600">3</p>
        </div>
        <div className="bg-white rounded-xl p-4 shadow-sm border">
          <p className="text-sm text-gray-500">Sudah Dinilai</p>
          <p className="text-2xl font-bold text-green-600">47</p>
        </div>
        <div className="bg-white rounded-xl p-4 shadow-sm border">
          <p className="text-sm text-gray-500">Rata-rata Nilai</p>
          <p className="text-2xl font-bold text-blue-600">82.5</p>
        </div>
        <div className="bg-white rounded-xl p-4 shadow-sm border">
          <p className="text-sm text-gray-500">Feedback Dikirim</p>
          <p className="text-2xl font-bold text-purple-600">45</p>
        </div>
      </div>

      {/* Submissions */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="p-4 border-b bg-gray-50">
          <div className="flex gap-4">
            <select className="px-3 py-2 border rounded-lg text-sm outline-none">
              <option value="">Semua Tugas</option>
              <option>Jurnal Refleksi</option>
              <option>Essay</option>
              <option>Hafalan Ayat</option>
            </select>
            <select className="px-3 py-2 border rounded-lg text-sm outline-none">
              <option value="">Semua Status</option>
              <option>Belum Dinilai</option>
              <option>Sudah Dinilai</option>
            </select>
          </div>
        </div>

        <div className="divide-y">
          {submissions.map((sub) => (
            <div key={sub.id} className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium text-gray-900">{sub.student}</p>
                  <p className="text-sm text-gray-500">{sub.task} | Submitted: {sub.submitted}</p>
                </div>
                <div className="flex items-center gap-3">
                  {sub.score !== null ? (
                    <span className="text-sm font-bold text-green-600">Nilai: {sub.score}</span>
                  ) : (
                    <span className="text-xs bg-yellow-100 text-yellow-700 px-2 py-1 rounded">Belum dinilai</span>
                  )}
                  <button onClick={() => setSelectedStudent(selectedStudent === sub.id ? null : sub.id)}
                    className="text-xs bg-blue-100 text-blue-700 px-3 py-1.5 rounded-lg hover:bg-blue-200">
                    {sub.score !== null ? 'Edit' : 'Nilai'}
                  </button>
                </div>
              </div>

              {selectedStudent === sub.id && (
                <div className="mt-4 pt-4 border-t border-gray-100 space-y-3">
                  <div className="bg-gray-50 p-3 rounded-lg">
                    <p className="text-xs font-medium text-gray-500 mb-1">Jawaban Peserta:</p>
                    <p className="text-sm text-gray-700">Lorem ipsum dolor sit amet, refleksi tentang kasih Tuhan yang nyata dalam kehidupan sehari-hari...</p>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="text-sm font-medium text-gray-700 block mb-1">Nilai (0-100)</label>
                      <input type="number" defaultValue={sub.score || ''} placeholder="0-100" className="w-full px-3 py-2 border rounded-lg text-sm outline-none" />
                    </div>
                    <div>
                      <label className="text-sm font-medium text-gray-700 block mb-1">Catatan Perkembangan</label>
                      <select className="w-full px-3 py-2 border rounded-lg text-sm outline-none">
                        <option>Sangat Berkembang</option>
                        <option>Berkembang Baik</option>
                        <option>Perlu Bimbingan</option>
                        <option>Perlu Perhatian Khusus</option>
                      </select>
                    </div>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-gray-700 block mb-1">Feedback Rohani</label>
                    <textarea placeholder="Berikan feedback yang membangun dan mendorong pertumbuhan rohani..." className="w-full px-3 py-2 border rounded-lg text-sm outline-none resize-none" rows={3} />
                  </div>
                  <div className="flex gap-2">
                    <button className="px-4 py-2 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700">Simpan Penilaian</button>
                    <button onClick={() => setSelectedStudent(null)} className="px-4 py-2 bg-gray-200 text-gray-700 rounded-lg text-sm">Batal</button>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
