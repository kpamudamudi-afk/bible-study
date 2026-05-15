'use client';
import { useState } from 'react';

const users = [
  { id: '1', name: 'Administrator', email: 'admin@biblestudy.id', role: 'ADMIN', church: 'GBI Central', verified: true, createdAt: '2025-01-01' },
  { id: '2', name: 'Pdt. Yohanes', email: 'pengajar@biblestudy.id', role: 'PENGAJAR', church: 'GBI Central', verified: true, createdAt: '2025-01-15' },
  { id: '3', name: 'Ibu Maria', email: 'pembimbing@biblestudy.id', role: 'PEMBIMBING', church: 'GPIB Immanuel', verified: true, createdAt: '2025-02-01' },
  { id: '4', name: 'Budi Santoso', email: 'budi@email.com', role: 'PESERTA', church: 'GBI Jakarta', verified: true, createdAt: '2025-03-15' },
  { id: '5', name: 'Sari Dewi', email: 'sari@email.com', role: 'PESERTA', church: 'HKBP Rawamangun', verified: true, createdAt: '2025-04-01' },
  { id: '6', name: 'Andi Prasetya', email: 'andi@email.com', role: 'PESERTA', church: 'GKI Menteng', verified: false, createdAt: '2025-05-01' },
];

const roleColors: Record<string, string> = {
  ADMIN: 'bg-red-100 text-red-700',
  PENGAJAR: 'bg-blue-100 text-blue-700',
  PEMBIMBING: 'bg-purple-100 text-purple-700',
  PESERTA: 'bg-green-100 text-green-700',
};

export default function AdminUsersPage() {
  const [showForm, setShowForm] = useState(false);
  const [filterRole, setFilterRole] = useState('');

  return (
    <div>
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-serif font-bold text-gray-900">Manajemen User</h1>
          <p className="text-gray-600 mt-1">Kelola akun pengguna sistem LMS</p>
        </div>
        <div className="flex gap-2">
          <button className="btn-outline text-sm">📥 Import CSV</button>
          <button onClick={() => setShowForm(!showForm)} className="btn-primary text-sm">+ Tambah User</button>
        </div>
      </div>

      {/* Add User Form */}
      {showForm && (
        <div className="card mb-6">
          <h3 className="font-bold text-gray-900 mb-4">Tambah User Baru</h3>
          <form className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <input type="text" placeholder="Nama lengkap" className="input-field" />
            <input type="email" placeholder="Email" className="input-field" />
            <input type="password" placeholder="Password" className="input-field" />
            <select className="input-field">
              <option value="PESERTA">Peserta</option>
              <option value="PENGAJAR">Pengajar</option>
              <option value="PEMBIMBING">Pembimbing</option>
              <option value="ADMIN">Admin</option>
            </select>
            <input type="tel" placeholder="No. Telepon" className="input-field" />
            <input type="text" placeholder="Gereja/Komunitas" className="input-field" />
            <div className="md:col-span-2 flex gap-2">
              <button type="submit" className="btn-primary text-sm">Simpan</button>
              <button type="button" onClick={() => setShowForm(false)} className="btn-outline text-sm">Batal</button>
            </div>
          </form>
        </div>
      )}

      {/* Filters */}
      <div className="flex items-center gap-4 mb-6">
        <input type="text" placeholder="Cari user..." className="input-field max-w-xs" />
        <select value={filterRole} onChange={(e) => setFilterRole(e.target.value)} className="input-field max-w-[160px]">
          <option value="">Semua Role</option>
          <option value="ADMIN">Admin</option>
          <option value="PENGAJAR">Pengajar</option>
          <option value="PEMBIMBING">Pembimbing</option>
          <option value="PESERTA">Peserta</option>
        </select>
      </div>

      {/* Users Table */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-gray-50 border-b border-gray-100">
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase">Nama</th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase">Email</th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase">Role</th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase">Gereja</th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase">Status</th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {users.map((user) => (
                <tr key={user.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 bg-primary-100 rounded-full flex items-center justify-center">
                        <span className="text-xs font-bold text-primary-700">{user.name.charAt(0)}</span>
                      </div>
                      <span className="font-medium text-sm text-gray-900">{user.name}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-600">{user.email}</td>
                  <td className="px-6 py-4">
                    <span className={`text-xs px-2 py-1 rounded-full font-medium ${roleColors[user.role]}`}>
                      {user.role}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-600">{user.church}</td>
                  <td className="px-6 py-4">
                    <span className={`text-xs px-2 py-1 rounded-full ${user.verified ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'}`}>
                      {user.verified ? 'Verified' : 'Pending'}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex gap-2">
                      <button className="text-xs text-blue-600 hover:underline">Edit</button>
                      <button className="text-xs text-red-600 hover:underline">Hapus</button>
                      {!user.verified && (
                        <button className="text-xs text-green-600 hover:underline">Verifikasi</button>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
