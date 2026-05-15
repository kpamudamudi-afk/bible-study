'use client';
import { useState } from 'react';

export default function TugasPage() {
  const [activeTab, setActiveTab] = useState<'pending' | 'submitted' | 'journal'>('pending');

  const tasks = [
    { id: '1', title: 'Jurnal Refleksi: Kejadian 15', type: 'jurnal', class: 'Studi Kejadian', deadline: '20 Mei 2026', status: 'pending' },
    { id: '2', title: 'Hafalan: Filipi 4:13', type: 'hafalan', class: 'Pemuridan L1', deadline: '22 Mei 2026', status: 'pending' },
    { id: '3', title: 'Essay: Makna Anugerah', type: 'essay', class: 'Dasar Iman', deadline: '18 Mei 2026', status: 'submitted', score: 88, feedback: 'Sangat baik! Pemahaman yang mendalam.' },
    { id: '4', title: 'Ringkasan Kitab Roma 1-4', type: 'ringkasan', class: 'Dasar Iman', deadline: '12 Mei 2026', status: 'graded', score: 85, feedback: 'Ringkasan rapi, tambahkan lebih banyak ayat pendukung.' },
  ];

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-serif font-bold text-gray-900">Tugas & Kuis</h1>
        <p className="text-gray-600 mt-1">Submit tugas, lihat nilai, dan tulis reflection journal</p>
      </div>

      <div className="flex gap-2 mb-6">
        {[
          { id: 'pending' as const, label: 'Belum Dikerjakan', count: 2 },
          { id: 'submitted' as const, label: 'Sudah Submit', count: 2 },
          { id: 'journal' as const, label: 'Reflection Journal', count: 0 },
        ].map(tab => (
          <button key={tab.id} onClick={() => setActiveTab(tab.id)}
            className={`px-4 py-2 rounded-lg text-sm font-medium ${activeTab === tab.id ? 'bg-primary-600 text-white' : 'bg-gray-100 text-gray-700'}`}>
            {tab.label} {tab.count > 0 && <span className="ml-1 bg-white/20 px-1.5 py-0.5 rounded text-xs">{tab.count}</span>}
          </button>
        ))}
      </div>

      {activeTab === 'pending' && (
        <div className="space-y-4">
          {tasks.filter(t => t.status === 'pending').map(task => (
            <div key={task.id} className="bg-white rounded-xl p-6 shadow-sm border border-l-4 border-l-yellow-500">
              <div className="flex justify-between items-start mb-3">
                <div>
                  <h3 className="font-bold text-gray-900">{task.title}</h3>
                  <p className="text-sm text-gray-500">{task.class} | Deadline: {task.deadline}</p>
                </div>
                <span className="text-xs bg-yellow-100 text-yellow-700 px-2 py-1 rounded-full">Belum dikerjakan</span>
              </div>
              <div className="bg-gray-50 rounded-lg p-4 mb-4">
                <textarea placeholder="Tulis jawaban/submit tugas Anda di sini..." className="w-full px-3 py-2 border rounded-lg outline-none resize-none text-sm" rows={4} />
                <div className="flex justify-between items-center mt-2">
                  <input type="file" className="text-xs" />
                  <button className="px-4 py-2 bg-primary-600 text-white rounded-lg text-sm font-medium hover:bg-primary-700">Submit Tugas</button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {activeTab === 'submitted' && (
        <div className="space-y-4">
          {tasks.filter(t => t.status !== 'pending').map(task => (
            <div key={task.id} className={`bg-white rounded-xl p-6 shadow-sm border ${task.status === 'graded' ? 'border-l-4 border-l-green-500' : 'border-l-4 border-l-blue-500'}`}>
              <div className="flex justify-between items-start mb-3">
                <div>
                  <h3 className="font-bold text-gray-900">{task.title}</h3>
                  <p className="text-sm text-gray-500">{task.class} | Deadline: {task.deadline}</p>
                </div>
                <div className="text-right">
                  {task.score && <p className="text-lg font-bold text-green-600">{task.score}/100</p>}
                  <span className={`text-xs px-2 py-1 rounded-full ${task.status === 'graded' ? 'bg-green-100 text-green-700' : 'bg-blue-100 text-blue-700'}`}>
                    {task.status === 'graded' ? 'Dinilai' : 'Menunggu Penilaian'}
                  </span>
                </div>
              </div>
              {task.feedback && (
                <div className="bg-green-50 rounded-lg p-3 border border-green-100">
                  <p className="text-xs font-medium text-green-800 mb-1">Feedback Pengajar:</p>
                  <p className="text-sm text-green-700">{task.feedback}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      )}

      {activeTab === 'journal' && (
        <div className="space-y-6">
          <div className="bg-white rounded-xl p-6 shadow-sm border">
            <h3 className="font-bold text-gray-900 mb-4">📔 Reflection Journal</h3>
            <p className="text-sm text-gray-600 mb-4">Tulis refleksi spiritual harian Anda. Ini adalah ruang pribadi untuk mencatat apa yang Tuhan ajarkan.</p>
            <div className="bg-yellow-50 rounded-lg p-4 border border-yellow-200 mb-4">
              <textarea placeholder="Apa yang Tuhan ajarkan hari ini? Bagaimana Firman-Nya menyentuh hati Anda?..." className="w-full px-3 py-2 border border-yellow-300 rounded-lg outline-none resize-none text-sm bg-white" rows={5} />
              <div className="flex justify-between mt-2">
                <input type="text" placeholder="Tag ayat (contoh: Mazmur 23:1)" className="px-3 py-2 border rounded-lg text-sm outline-none" />
                <button className="px-4 py-2 bg-gold-500 text-white rounded-lg text-sm font-medium hover:bg-gold-600">Simpan Jurnal</button>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl p-6 shadow-sm border">
            <h3 className="font-bold text-gray-900 mb-4">Jurnal Sebelumnya</h3>
            <div className="space-y-3">
              {[
                { date: '14 Mei 2026', content: 'Hari ini saya belajar tentang kasih Tuhan yang tidak bersyarat. Roma 5:8 sangat menyentuh hati.', verse: 'Roma 5:8' },
                { date: '13 Mei 2026', content: 'Tuhan mengingatkan saya untuk sabar dalam pergumulan. Seperti Abraham yang menanti janji-Nya.', verse: 'Kejadian 15:6' },
              ].map((j, idx) => (
                <div key={idx} className="border rounded-lg p-4">
                  <div className="flex justify-between text-xs text-gray-400 mb-2"><span>{j.date}</span><span className="text-primary-600">📖 {j.verse}</span></div>
                  <p className="text-sm text-gray-700">{j.content}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
