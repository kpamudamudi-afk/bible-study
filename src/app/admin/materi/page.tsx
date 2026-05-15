'use client';
import { useState } from 'react';

const materials = [
  { id: '1', title: 'Pengantar Iman Kristen', type: 'VIDEO', category: 'Doktrin', className: 'Dasar Iman', approved: true, createdAt: '2025-03-01' },
  { id: '2', title: 'Trinitas - Allah Tritunggal', type: 'VIDEO', category: 'Doktrin', className: 'Dasar Iman', approved: true, createdAt: '2025-03-05' },
  { id: '3', title: 'Kejadian 1-3: Penciptaan', type: 'PDF', category: 'Kitab Alkitab', className: 'Studi Kejadian', approved: true, createdAt: '2025-03-10' },
  { id: '4', title: 'Audio: Pemuridan Sesi 1', type: 'AUDIO', category: 'Pemuridan', className: 'Pemuridan L1', approved: false, createdAt: '2025-05-14' },
  { id: '5', title: 'Slide: Sejarah Patriark', type: 'SLIDE', category: 'Kitab Alkitab', className: 'Studi Kejadian', approved: false, createdAt: '2025-05-15' },
];

const typeIcons: Record<string, string> = { VIDEO: '🎬', PDF: '📄', AUDIO: '🎧', SLIDE: '📊', TEXT: '📖' };

export default function AdminMateriPage() {
  const [showUpload, setShowUpload] = useState(false);

  return (
    <div>
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-serif font-bold text-gray-900">Manajemen Materi</h1>
          <p className="text-gray-600 mt-1">Kelola materi pembelajaran: PDF, Video, Audio, Slide</p>
        </div>
        <button onClick={() => setShowUpload(!showUpload)} className="btn-primary text-sm">+ Upload Materi</button>
      </div>

      {/* Pending Approval */}
      <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-4 mb-6">
        <h3 className="font-bold text-yellow-800 mb-2">⚠️ Menunggu Persetujuan ({materials.filter(m => !m.approved).length})</h3>
        <div className="space-y-2">
          {materials.filter(m => !m.approved).map((mat) => (
            <div key={mat.id} className="flex items-center justify-between bg-white rounded-lg p-3">
              <div className="flex items-center gap-3">
                <span>{typeIcons[mat.type]}</span>
                <div>
                  <p className="text-sm font-medium">{mat.title}</p>
                  <p className="text-xs text-gray-500">{mat.className} | {mat.category}</p>
                </div>
              </div>
              <div className="flex gap-2">
                <button className="text-xs bg-green-100 text-green-700 px-3 py-1 rounded hover:bg-green-200">Setujui</button>
                <button className="text-xs bg-red-100 text-red-700 px-3 py-1 rounded hover:bg-red-200">Tolak</button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Upload Form */}
      {showUpload && (
        <div className="card mb-6">
          <h3 className="font-bold text-gray-900 mb-4">Upload Materi Baru</h3>
          <form className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <input type="text" placeholder="Judul Materi" className="input-field md:col-span-2" />
            <textarea placeholder="Deskripsi" className="input-field md:col-span-2 resize-none" rows={2}></textarea>
            <select className="input-field">
              <option value="">Tipe Materi...</option>
              <option value="PDF">PDF</option>
              <option value="VIDEO">Video</option>
              <option value="AUDIO">Audio</option>
              <option value="SLIDE">Slide</option>
              <option value="TEXT">Teks</option>
            </select>
            <select className="input-field">
              <option value="">Kategori...</option>
              <option value="Doktrin">Doktrin</option>
              <option value="Karakter Kristen">Karakter Kristen</option>
              <option value="Kitab Alkitab">Kitab Alkitab</option>
              <option value="Pemuridan">Pemuridan</option>
              <option value="Eschatology">Eschatology</option>
              <option value="Youth">Youth</option>
              <option value="Family">Family</option>
            </select>
            <select className="input-field">
              <option value="">Kelas...</option>
              <option value="1">Dasar-Dasar Iman Kristen</option>
              <option value="2">Studi Kitab Kejadian</option>
              <option value="3">Pemuridan Level 1</option>
            </select>
            <input type="number" placeholder="Urutan" className="input-field" />
            <input type="url" placeholder="URL File/Video (opsional)" className="input-field md:col-span-2" />
            <input type="number" placeholder="Durasi (menit)" className="input-field" />
            <div className="md:col-span-2 flex gap-2">
              <button type="submit" className="btn-primary text-sm">Upload</button>
              <button type="button" onClick={() => setShowUpload(false)} className="btn-outline text-sm">Batal</button>
            </div>
          </form>
        </div>
      )}

      {/* Materials Table */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        <table className="w-full">
          <thead>
            <tr className="bg-gray-50 border-b">
              <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase">Materi</th>
              <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase">Tipe</th>
              <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase">Kategori</th>
              <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase">Kelas</th>
              <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase">Status</th>
              <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase">Aksi</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-50">
            {materials.map((mat) => (
              <tr key={mat.id} className="hover:bg-gray-50">
                <td className="px-6 py-4 text-sm font-medium">{mat.title}</td>
                <td className="px-6 py-4 text-sm">{typeIcons[mat.type]} {mat.type}</td>
                <td className="px-6 py-4 text-sm text-gray-600">{mat.category}</td>
                <td className="px-6 py-4 text-sm text-gray-600">{mat.className}</td>
                <td className="px-6 py-4">
                  <span className={`text-xs px-2 py-1 rounded-full ${mat.approved ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'}`}>
                    {mat.approved ? 'Disetujui' : 'Pending'}
                  </span>
                </td>
                <td className="px-6 py-4">
                  <button className="text-xs text-blue-600 hover:underline mr-2">Edit</button>
                  <button className="text-xs text-red-600 hover:underline">Hapus</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
