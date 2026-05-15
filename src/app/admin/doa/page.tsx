'use client';
import { useState } from 'react';

const prayers = [
  { id: '1', name: 'Rina M.', email: 'rina@email.com', subject: 'Kesehatan', content: 'Mohon didoakan untuk kesembuhan ibu saya yang sedang sakit...', isRead: false, createdAt: '15 Mei 2026 10:30', response: null },
  { id: '2', name: 'David L.', email: 'david@email.com', subject: 'Pekerjaan', content: 'Sedang mencari pekerjaan, mohon didoakan agar diberi jalan...', isRead: false, createdAt: '14 Mei 2026 15:20', response: null },
  { id: '3', name: 'Sari D.', email: 'sari@email.com', subject: 'Keluarga', content: 'Mohon didoakan untuk pemulihan hubungan keluarga...', isRead: true, createdAt: '13 Mei 2026 09:15', response: 'Kami sudah mendoakan. Tuhan memberkati keluarga Anda.' },
  { id: '4', name: 'Budi S.', email: 'budi@email.com', subject: 'Pertumbuhan Iman', content: 'Mohon didoakan agar saya semakin bertumbuh dalam iman...', isRead: true, createdAt: '12 Mei 2026 14:00', response: 'Puji Tuhan! Teruslah belajar Firman-Nya.' },
];

export default function AdminDoaPage() {
  const [selectedPrayer, setSelectedPrayer] = useState<string | null>(null);

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-serif font-bold text-gray-900">Permintaan Doa</h1>
        <p className="text-gray-600 mt-1">Kelola permintaan doa dari jemaat</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="stat-card">
          <p className="text-sm text-gray-500">Total Permintaan</p>
          <p className="text-3xl font-bold text-primary-600">{prayers.length}</p>
        </div>
        <div className="stat-card">
          <p className="text-sm text-gray-500">Belum Dibaca</p>
          <p className="text-3xl font-bold text-red-600">{prayers.filter(p => !p.isRead).length}</p>
        </div>
        <div className="stat-card">
          <p className="text-sm text-gray-500">Sudah Direspon</p>
          <p className="text-3xl font-bold text-green-600">{prayers.filter(p => p.response).length}</p>
        </div>
      </div>

      {/* Prayer Requests */}
      <div className="space-y-4">
        {prayers.map((prayer) => (
          <div key={prayer.id} className={`card ${!prayer.isRead ? 'border-l-4 border-l-primary-500' : ''}`}>
            <div className="flex justify-between items-start mb-3">
              <div className="flex items-center gap-3">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center ${!prayer.isRead ? 'bg-primary-100' : 'bg-gray-100'}`}>
                  <span className="text-sm font-bold">{prayer.name.charAt(0)}</span>
                </div>
                <div>
                  <h3 className="font-bold text-gray-900">{prayer.name}</h3>
                  <p className="text-xs text-gray-500">{prayer.email} | {prayer.createdAt}</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <span className="badge-blue text-xs">{prayer.subject}</span>
                {!prayer.isRead && <span className="w-2 h-2 bg-red-500 rounded-full"></span>}
              </div>
            </div>
            
            <p className="text-sm text-gray-700 bg-gray-50 rounded-lg p-4 mb-3">{prayer.content}</p>

            {prayer.response && (
              <div className="bg-green-50 rounded-lg p-3 mb-3 border border-green-100">
                <p className="text-xs font-medium text-green-800 mb-1">Respon:</p>
                <p className="text-sm text-green-700">{prayer.response}</p>
              </div>
            )}

            <div className="flex gap-2">
              {!prayer.isRead && (
                <button className="text-xs bg-blue-50 text-blue-700 px-3 py-1.5 rounded hover:bg-blue-100">Tandai Dibaca</button>
              )}
              <button onClick={() => setSelectedPrayer(selectedPrayer === prayer.id ? null : prayer.id)} className="text-xs bg-green-50 text-green-700 px-3 py-1.5 rounded hover:bg-green-100">
                {prayer.response ? 'Edit Respon' : 'Beri Respon'}
              </button>
            </div>

            {selectedPrayer === prayer.id && (
              <div className="mt-4 pt-4 border-t border-gray-100">
                <textarea rows={3} className="input-field resize-none mb-2" placeholder="Tulis respon / catatan..."></textarea>
                <div className="flex gap-2">
                  <button className="btn-primary text-sm">Simpan Respon</button>
                  <button onClick={() => setSelectedPrayer(null)} className="btn-outline text-sm">Batal</button>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
