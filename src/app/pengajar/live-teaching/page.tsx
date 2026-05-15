'use client';
import { useState } from 'react';

export default function LiveTeachingPage() {
  const [showCreate, setShowCreate] = useState(false);

  return (
    <div>
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-serif font-bold text-gray-900">Live Teaching</h1>
          <p className="text-gray-600 mt-1">Jadwalkan dan kelola kelas live via Zoom/Google Meet</p>
        </div>
        <button onClick={() => setShowCreate(!showCreate)} className="px-4 py-2 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700">+ Jadwalkan Live Class</button>
      </div>

      {showCreate && (
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100 mb-6">
          <h3 className="font-bold text-gray-900 mb-4">Jadwalkan Kelas Live Baru</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <input type="text" placeholder="Judul Sesi" className="w-full px-4 py-3 border border-gray-300 rounded-lg outline-none" />
            <select className="w-full px-4 py-3 border border-gray-300 rounded-lg outline-none">
              <option value="">Pilih Kelas...</option>
              <option>Dasar-Dasar Iman Kristen</option>
              <option>Studi Kitab Kejadian</option>
              <option>Pemuridan Level 1</option>
            </select>
            <select className="w-full px-4 py-3 border border-gray-300 rounded-lg outline-none">
              <option value="">Platform...</option>
              <option value="zoom">Zoom Meeting</option>
              <option value="gmeet">Google Meet</option>
            </select>
            <input type="url" placeholder="Link Meeting (Zoom/Google Meet)" className="w-full px-4 py-3 border border-gray-300 rounded-lg outline-none" />
            <input type="datetime-local" className="w-full px-4 py-3 border border-gray-300 rounded-lg outline-none" />
            <input type="number" placeholder="Durasi (menit)" defaultValue={120} className="w-full px-4 py-3 border border-gray-300 rounded-lg outline-none" />
            <textarea placeholder="Deskripsi/materi yang akan dibahas" className="w-full px-4 py-3 border border-gray-300 rounded-lg outline-none resize-none md:col-span-2" rows={2} />
          </div>
          <div className="flex gap-2 mt-4">
            <button className="px-6 py-3 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700">Simpan Jadwal</button>
            <button onClick={() => setShowCreate(false)} className="px-6 py-3 bg-gray-200 text-gray-700 rounded-lg font-semibold">Batal</button>
          </div>
        </div>
      )}

      {/* Upcoming Sessions */}
      <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100 mb-6">
        <h3 className="font-bold text-gray-900 mb-4">Jadwal Mendatang</h3>
        <div className="space-y-4">
          {[
            { title: 'Doktrin Keselamatan - Sesi 8', class: 'Dasar Iman', date: 'Senin, 19 Mei 2026', time: '19:00-21:00 WIB', platform: 'Zoom', link: '#', registered: 42 },
            { title: 'Kejadian Bab 15 - Perjanjian Abraham', class: 'Studi Kejadian', date: 'Selasa, 20 Mei 2026', time: '19:00-21:00 WIB', platform: 'Google Meet', link: '#', registered: 28 },
            { title: 'Pemuridan - Sesi Doa', class: 'Pemuridan L1', date: 'Sabtu, 24 Mei 2026', time: '09:00-12:00 WIB', platform: 'Zoom', link: '#', registered: 22 },
          ].map((session, idx) => (
            <div key={idx} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg border border-gray-100">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center">
                  <span className="text-xl">🔴</span>
                </div>
                <div>
                  <h4 className="font-medium text-gray-900">{session.title}</h4>
                  <p className="text-xs text-gray-500">{session.class} | {session.date} | {session.time}</p>
                  <p className="text-xs text-blue-600 mt-0.5">{session.platform} | {session.registered} peserta terdaftar</p>
                </div>
              </div>
              <div className="flex gap-2">
                <button className="text-xs bg-green-100 text-green-700 px-3 py-1.5 rounded-lg hover:bg-green-200">Mulai</button>
                <button className="text-xs bg-blue-100 text-blue-700 px-3 py-1.5 rounded-lg hover:bg-blue-200">Edit</button>
                <button className="text-xs bg-gray-100 text-gray-700 px-3 py-1.5 rounded-lg hover:bg-gray-200">Absensi</button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Attendance System */}
      <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
        <h3 className="font-bold text-gray-900 mb-4">Riwayat Kehadiran</h3>
        <table className="w-full">
          <thead>
            <tr className="bg-gray-50 border-b">
              <th className="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Sesi</th>
              <th className="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Tanggal</th>
              <th className="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Hadir</th>
              <th className="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Tidak Hadir</th>
              <th className="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase">%</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-50">
            {[
              { session: 'Doktrin Sesi 7', date: '12 Mei 2026', present: 38, absent: 7, pct: 84 },
              { session: 'Kejadian Bab 14', date: '13 Mei 2026', present: 25, absent: 5, pct: 83 },
              { session: 'Pemuridan Sesi 2', date: '10 Mei 2026', present: 20, absent: 5, pct: 80 },
            ].map((row, idx) => (
              <tr key={idx} className="hover:bg-gray-50">
                <td className="px-4 py-3 text-sm">{row.session}</td>
                <td className="px-4 py-3 text-sm text-gray-600">{row.date}</td>
                <td className="px-4 py-3 text-sm text-green-600 font-medium">{row.present}</td>
                <td className="px-4 py-3 text-sm text-red-600">{row.absent}</td>
                <td className="px-4 py-3 text-sm font-bold">{row.pct}%</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
