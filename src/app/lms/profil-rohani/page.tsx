'use client';
import { useState } from 'react';

export default function ProfilRohaniPage() {
  const [targetRohani, setTargetRohani] = useState('Menyelesaikan pembacaan Alkitab dalam 1 tahun');

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-serif font-bold text-gray-900">Profil Rohani</h1>
        <p className="text-gray-600 mt-1">Target rohani, ayat favorit, riwayat kelas, dan progress pertumbuhan</p>
      </div>

      {/* Profile Card */}
      <div className="bg-gradient-to-r from-primary-600 to-primary-800 rounded-2xl p-8 text-white mb-8">
        <div className="flex items-center gap-6">
          <div className="w-20 h-20 bg-white/20 rounded-full flex items-center justify-center">
            <span className="text-3xl font-bold">P</span>
          </div>
          <div>
            <h2 className="text-2xl font-bold">Peserta Demo</h2>
            <p className="text-primary-100">peserta@biblestudy.id | GBI Central Jakarta</p>
            <div className="flex gap-3 mt-2">
              <span className="bg-white/20 px-3 py-1 rounded-full text-sm">🔥 14 hari streak</span>
              <span className="bg-white/20 px-3 py-1 rounded-full text-sm">📚 3 kelas aktif</span>
              <span className="bg-white/20 px-3 py-1 rounded-full text-sm">🏆 1 sertifikat</span>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Target Rohani */}
        <div className="bg-white rounded-xl p-6 shadow-sm border">
          <h3 className="font-bold text-gray-900 mb-4">🎯 Target Rohani</h3>
          <div className="space-y-3 mb-4">
            <div className="bg-primary-50 rounded-lg p-3 border border-primary-100">
              <div className="flex justify-between items-center">
                <p className="text-sm font-medium text-primary-800">{targetRohani}</p>
                <button className="text-xs text-primary-600 hover:underline">Edit</button>
              </div>
            </div>
            <div className="space-y-2">
              {[
                { target: 'Saat teduh setiap hari', progress: 80 },
                { target: 'Hafal 10 ayat bulan ini', progress: 30 },
                { target: 'Ikut pelayanan 2x/bulan', progress: 50 },
                { target: 'Selesaikan kelas Dasar Iman', progress: 65 },
              ].map((t, idx) => (
                <div key={idx}>
                  <div className="flex justify-between text-sm mb-1"><span>{t.target}</span><span className="font-medium">{t.progress}%</span></div>
                  <div className="w-full bg-gray-200 rounded-full h-1.5"><div className="bg-green-500 h-1.5 rounded-full" style={{ width: `${t.progress}%` }}></div></div>
                </div>
              ))}
            </div>
          </div>
          <textarea value={targetRohani} onChange={(e) => setTargetRohani(e.target.value)} className="w-full px-3 py-2 border rounded-lg text-sm outline-none resize-none" rows={2} placeholder="Tambah target rohani baru..." />
          <button className="mt-2 px-4 py-2 bg-primary-600 text-white rounded-lg text-sm">Simpan Target</button>
        </div>

        {/* Ayat Favorit */}
        <div className="bg-white rounded-xl p-6 shadow-sm border">
          <h3 className="font-bold text-gray-900 mb-4">📖 Ayat Favorit</h3>
          <div className="space-y-3">
            {[
              { ref: 'Mazmur 23:1', text: 'TUHAN adalah gembalaku, takkan kekurangan aku.' },
              { ref: 'Yohanes 3:16', text: 'Karena begitu besar kasih Allah akan dunia ini...' },
              { ref: 'Filipi 4:13', text: 'Segala perkara dapat kutanggung di dalam Dia...' },
              { ref: 'Yeremia 29:11', text: 'Sebab Aku ini mengetahui rancangan-rancangan yang ada pada-Ku...' },
            ].map((v, idx) => (
              <div key={idx} className="bg-yellow-50 rounded-lg p-3 border border-yellow-200">
                <p className="text-xs font-bold text-yellow-700 mb-1">{v.ref}</p>
                <p className="text-sm text-gray-700 italic">{v.text}</p>
              </div>
            ))}
          </div>
          <button className="mt-3 text-sm text-primary-600 font-medium hover:underline">+ Tambah Ayat Favorit</button>
        </div>

        {/* Riwayat Kelas */}
        <div className="bg-white rounded-xl p-6 shadow-sm border">
          <h3 className="font-bold text-gray-900 mb-4">📚 Riwayat Kelas</h3>
          <div className="space-y-3">
            {[
              { title: 'Dasar-Dasar Iman Kristen', status: 'active', progress: 65, period: 'Jan - Jun 2026' },
              { title: 'Studi Kitab Kejadian', status: 'active', progress: 30, period: 'Mar - Jul 2026' },
              { title: 'Pemuridan Level 1', status: 'active', progress: 15, period: 'Apr - Sep 2026' },
              { title: 'Pengantar Alkitab (Angkatan Pilot)', status: 'completed', progress: 100, period: 'Sep - Des 2025' },
            ].map((c, idx) => (
              <div key={idx} className="flex items-center justify-between py-3 border-b border-gray-50 last:border-0">
                <div>
                  <p className="text-sm font-medium">{c.title}</p>
                  <p className="text-xs text-gray-500">{c.period}</p>
                </div>
                <div className="text-right">
                  <span className={`text-xs px-2 py-1 rounded-full ${c.status === 'completed' ? 'bg-green-100 text-green-700' : 'bg-blue-100 text-blue-700'}`}>
                    {c.status === 'completed' ? '✓ Selesai' : `${c.progress}%`}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Progress Pertumbuhan */}
        <div className="bg-white rounded-xl p-6 shadow-sm border">
          <h3 className="font-bold text-gray-900 mb-4">📈 Progress Pertumbuhan</h3>
          <div className="space-y-4">
            {[
              { area: 'Pengetahuan Firman', score: 4, max: 5 },
              { area: 'Kehidupan Doa', score: 3, max: 5 },
              { area: 'Karakter Kristus', score: 3, max: 5 },
              { area: 'Pelayanan', score: 2, max: 5 },
              { area: 'Komunitas/Fellowship', score: 4, max: 5 },
            ].map((p, idx) => (
              <div key={idx}>
                <div className="flex justify-between text-sm mb-1"><span>{p.area}</span><span className="font-medium">{p.score}/{p.max}</span></div>
                <div className="flex gap-1">
                  {Array.from({ length: p.max }, (_, i) => (
                    <div key={i} className={`h-3 flex-1 rounded ${i < p.score ? 'bg-primary-500' : 'bg-gray-200'}`}></div>
                  ))}
                </div>
              </div>
            ))}
          </div>
          <div className="mt-4 pt-4 border-t text-center">
            <p className="text-sm text-gray-500">Rata-rata Pertumbuhan</p>
            <p className="text-3xl font-bold text-primary-600">3.2 / 5</p>
            <p className="text-xs text-green-600">↑ +0.4 dari bulan lalu</p>
          </div>
        </div>
      </div>

      {/* Sertifikat */}
      <div className="mt-8 bg-white rounded-xl p-6 shadow-sm border">
        <h3 className="font-bold text-gray-900 mb-4">🏆 Sertifikat</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="bg-gradient-to-br from-gold-50 to-primary-50 rounded-xl p-6 border-2 border-gold-200 text-center">
            <div className="text-3xl mb-2">🏆</div>
            <h4 className="font-serif font-bold">Pengantar Alkitab</h4>
            <p className="text-xs text-gray-500">No: BS-2025-00089 | Des 2025</p>
            <button className="mt-3 text-xs bg-gold-100 text-gold-700 px-3 py-1.5 rounded-lg">📥 Download</button>
          </div>
          <div className="border-2 border-dashed border-gray-300 rounded-xl p-6 text-center flex flex-col items-center justify-center">
            <div className="text-3xl mb-2 opacity-30">🎯</div>
            <p className="text-sm text-gray-400">Selesaikan kelas lainnya untuk mendapatkan sertifikat</p>
          </div>
        </div>
      </div>
    </div>
  );
}
