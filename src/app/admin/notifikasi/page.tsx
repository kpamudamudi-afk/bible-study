'use client';
import { useState } from 'react';

export default function AdminNotifikasiPage() {
  const [notifType, setNotifType] = useState('GLOBAL');

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-serif font-bold text-gray-900">Notifikasi & Broadcast</h1>
        <p className="text-gray-600 mt-1">Kirim pengumuman, reminder, dan broadcast ke peserta</p>
      </div>

      {/* Send Notification */}
      <div className="card mb-8">
        <h3 className="font-bold text-gray-900 mb-4">Kirim Notifikasi</h3>
        <form className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Tipe Notifikasi</label>
              <select value={notifType} onChange={(e) => setNotifType(e.target.value)} className="input-field">
                <option value="GLOBAL">Pengumuman Global</option>
                <option value="BROADCAST">Email Blast</option>
                <option value="REMINDER">Reminder Belajar</option>
                <option value="PERSONAL">Personal</option>
              </select>
            </div>
            {notifType === 'PERSONAL' && (
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Penerima</label>
                <select className="input-field">
                  <option value="">Pilih User...</option>
                  <option value="4">Budi Santoso</option>
                  <option value="5">Sari Dewi</option>
                </select>
              </div>
            )}
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Judul</label>
            <input type="text" className="input-field" placeholder="Judul notifikasi" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Pesan</label>
            <textarea rows={4} className="input-field resize-none" placeholder="Tulis pesan..."></textarea>
          </div>
          <button type="submit" className="btn-primary">Kirim Notifikasi</button>
        </form>
      </div>

      {/* Recent Notifications */}
      <div className="card">
        <h3 className="font-bold text-gray-900 mb-4">Notifikasi Terakhir</h3>
        <div className="space-y-4">
          {[
            { title: 'Pendaftaran Angkatan 3', message: 'Pendaftaran dibuka mulai 1 Juni 2026', type: 'GLOBAL', date: '15 Mei 2026', read: 450 },
            { title: 'Reminder: Kuis Bab 8', message: 'Jangan lupa selesaikan kuis sebelum Jumat!', type: 'REMINDER', date: '14 Mei 2026', read: 120 },
            { title: 'Jadwal Retreat Tahunan', message: 'Info lengkap retreat 20-22 Juni 2026', type: 'BROADCAST', date: '10 Mei 2026', read: 380 },
            { title: 'Selamat! Sertifikat Tersedia', message: 'Sertifikat Anda sudah bisa diunduh', type: 'PERSONAL', date: '8 Mei 2026', read: 1 },
          ].map((notif, idx) => (
            <div key={idx} className="flex items-start gap-4 pb-4 border-b border-gray-50 last:border-0">
              <div className={`w-10 h-10 rounded-lg flex items-center justify-center text-white text-xs font-bold ${
                notif.type === 'GLOBAL' ? 'bg-blue-500' :
                notif.type === 'BROADCAST' ? 'bg-purple-500' :
                notif.type === 'REMINDER' ? 'bg-gold-500' : 'bg-green-500'
              }`}>
                {notif.type === 'GLOBAL' ? '🌐' : notif.type === 'BROADCAST' ? '📧' : notif.type === 'REMINDER' ? '⏰' : '👤'}
              </div>
              <div className="flex-1">
                <div className="flex justify-between items-start">
                  <div>
                    <h4 className="text-sm font-medium text-gray-900">{notif.title}</h4>
                    <p className="text-xs text-gray-600">{notif.message}</p>
                  </div>
                  <span className="text-xs text-gray-400">{notif.date}</span>
                </div>
                <p className="text-xs text-gray-400 mt-1">Dibaca: {notif.read} orang</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
