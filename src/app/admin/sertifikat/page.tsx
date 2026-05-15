'use client';
import { useState } from 'react';

const certificates = [
  { id: '1', userName: 'Rina Margaretha', className: 'Dasar-Dasar Iman Kristen', certificateNo: 'BS-2026-00012', issuedAt: '30 April 2026' },
  { id: '2', userName: 'Budi Santoso', className: 'Dasar-Dasar Iman Kristen', certificateNo: 'BS-2026-00011', issuedAt: '28 April 2026' },
  { id: '3', userName: 'Sari Dewi', className: 'Pemuridan Level 1', certificateNo: 'BS-2026-00010', issuedAt: '25 April 2026' },
];

export default function AdminSertifikatPage() {
  const [showGenerate, setShowGenerate] = useState(false);

  return (
    <div>
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-serif font-bold text-gray-900">Sistem Sertifikat</h1>
          <p className="text-gray-600 mt-1">Generate dan kelola sertifikat penyelesaian</p>
        </div>
        <button onClick={() => setShowGenerate(!showGenerate)} className="btn-primary text-sm">+ Generate Sertifikat</button>
      </div>

      {/* Generate Form */}
      {showGenerate && (
        <div className="card mb-6">
          <h3 className="font-bold text-gray-900 mb-4">Generate Sertifikat</h3>
          <form className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <select className="input-field">
              <option value="">Pilih Peserta...</option>
              <option value="4">Budi Santoso</option>
              <option value="5">Sari Dewi</option>
              <option value="6">Andi Prasetya</option>
            </select>
            <select className="input-field">
              <option value="">Pilih Kelas...</option>
              <option value="1">Dasar-Dasar Iman Kristen</option>
              <option value="2">Studi Kitab Kejadian</option>
              <option value="3">Pemuridan Level 1</option>
            </select>
            <select className="input-field">
              <option value="default">Template Default</option>
              <option value="gold">Template Gold</option>
              <option value="premium">Template Premium</option>
            </select>
            <div className="flex gap-2 items-end">
              <button type="submit" className="btn-primary text-sm">Generate</button>
              <button type="button" onClick={() => setShowGenerate(false)} className="btn-outline text-sm">Batal</button>
            </div>
          </form>
        </div>
      )}

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="stat-card">
          <p className="text-sm text-gray-500">Total Sertifikat</p>
          <p className="text-3xl font-bold text-primary-600">89</p>
        </div>
        <div className="stat-card">
          <p className="text-sm text-gray-500">Bulan Ini</p>
          <p className="text-3xl font-bold text-green-600">12</p>
        </div>
        <div className="stat-card">
          <p className="text-sm text-gray-500">Template Aktif</p>
          <p className="text-3xl font-bold text-gold-600">3</p>
        </div>
      </div>

      {/* Certificates Table */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        <table className="w-full">
          <thead>
            <tr className="bg-gray-50 border-b">
              <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase">No. Sertifikat</th>
              <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase">Peserta</th>
              <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase">Kelas</th>
              <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase">Tanggal</th>
              <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase">Aksi</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-50">
            {certificates.map((cert) => (
              <tr key={cert.id} className="hover:bg-gray-50">
                <td className="px-6 py-4 text-sm font-mono font-medium">{cert.certificateNo}</td>
                <td className="px-6 py-4 text-sm">{cert.userName}</td>
                <td className="px-6 py-4 text-sm text-gray-600">{cert.className}</td>
                <td className="px-6 py-4 text-sm text-gray-600">{cert.issuedAt}</td>
                <td className="px-6 py-4">
                  <button className="text-xs text-blue-600 hover:underline mr-2">Lihat</button>
                  <button className="text-xs text-green-600 hover:underline mr-2">QR Code</button>
                  <button className="text-xs text-red-600 hover:underline">Revoke</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
