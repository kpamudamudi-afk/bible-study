'use client';
import { useState } from 'react';

export default function ProfilPage() {
  const [profile, setProfile] = useState({
    name: 'Peserta Demo',
    email: 'peserta@biblestudy.id',
    phone: '081234567890',
    church: 'GBI Central Jakarta',
    bio: 'Saya ingin lebih mengenal Tuhan melalui pendalaman Alkitab.',
  });

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-serif font-bold text-gray-900">Profil Saya</h1>
        <p className="text-gray-600 mt-1">Kelola informasi akun Anda</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Profile Card */}
        <div className="lg:col-span-1">
          <div className="card text-center">
            <div className="w-24 h-24 bg-gradient-to-br from-primary-200 to-primary-400 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-3xl font-bold text-primary-800">{profile.name.charAt(0)}</span>
            </div>
            <h2 className="text-xl font-bold text-gray-900">{profile.name}</h2>
            <p className="text-sm text-gray-500">{profile.email}</p>
            <span className="badge-blue mt-2">Peserta</span>
            
            <div className="mt-6 pt-4 border-t border-gray-100 text-sm text-left">
              <div className="flex justify-between py-2">
                <span className="text-gray-500">Bergabung</span>
                <span className="font-medium">1 Januari 2026</span>
              </div>
              <div className="flex justify-between py-2">
                <span className="text-gray-500">Kelas Diikuti</span>
                <span className="font-medium">3 kelas</span>
              </div>
              <div className="flex justify-between py-2">
                <span className="text-gray-500">Sertifikat</span>
                <span className="font-medium">1</span>
              </div>
            </div>
          </div>
        </div>

        {/* Edit Form */}
        <div className="lg:col-span-2">
          <div className="card">
            <h3 className="text-xl font-bold text-gray-900 mb-6">Edit Profil</h3>
            <form className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Nama Lengkap</label>
                <input
                  type="text"
                  value={profile.name}
                  onChange={(e) => setProfile({ ...profile, name: e.target.value })}
                  className="input-field"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                <input
                  type="email"
                  value={profile.email}
                  disabled
                  className="input-field bg-gray-50 cursor-not-allowed"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">No. Telepon</label>
                <input
                  type="tel"
                  value={profile.phone}
                  onChange={(e) => setProfile({ ...profile, phone: e.target.value })}
                  className="input-field"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Gereja/Komunitas</label>
                <input
                  type="text"
                  value={profile.church}
                  onChange={(e) => setProfile({ ...profile, church: e.target.value })}
                  className="input-field"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Bio</label>
                <textarea
                  rows={3}
                  value={profile.bio}
                  onChange={(e) => setProfile({ ...profile, bio: e.target.value })}
                  className="input-field resize-none"
                ></textarea>
              </div>
              <button type="submit" className="btn-primary">Simpan Perubahan</button>
            </form>
          </div>

          {/* Change Password */}
          <div className="card mt-6">
            <h3 className="text-xl font-bold text-gray-900 mb-6">Ganti Password</h3>
            <form className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Password Lama</label>
                <input type="password" className="input-field" placeholder="Masukkan password lama" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Password Baru</label>
                <input type="password" className="input-field" placeholder="Min. 6 karakter" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Konfirmasi Password</label>
                <input type="password" className="input-field" placeholder="Ulangi password baru" />
              </div>
              <button type="submit" className="btn-primary">Ganti Password</button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
