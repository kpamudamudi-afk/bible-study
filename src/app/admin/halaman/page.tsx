'use client';
import { useState } from 'react';

const pages = [
  { id: '1', slug: 'beranda-hero', title: 'Hero Section', section: 'beranda', isPublished: true },
  { id: '2', slug: 'beranda-visi', title: 'Visi Pelayanan', section: 'beranda', isPublished: true },
  { id: '3', slug: 'beranda-tujuan', title: 'Tujuan Pendalaman', section: 'beranda', isPublished: true },
  { id: '4', slug: 'program-overview', title: 'Program Overview', section: 'program', isPublished: true },
];

export default function AdminHalamanPage() {
  const [editingId, setEditingId] = useState<string | null>(null);

  return (
    <div>
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-serif font-bold text-gray-900">CMS Halaman</h1>
          <p className="text-gray-600 mt-1">Edit konten halaman publik website</p>
        </div>
        <button className="btn-primary text-sm">+ Tambah Halaman</button>
      </div>

      {/* Sections */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
        {['beranda', 'program', 'konten', 'komunitas'].map((section) => (
          <div key={section} className="bg-white rounded-xl p-4 shadow-sm border border-gray-100 text-center">
            <p className="text-2xl mb-1">{section === 'beranda' ? '🏠' : section === 'program' ? '📚' : section === 'konten' ? '📖' : '🤝'}</p>
            <p className="text-sm font-medium capitalize">{section}</p>
            <p className="text-xs text-gray-500">{pages.filter(p => p.section === section).length} halaman</p>
          </div>
        ))}
      </div>

      {/* Pages List */}
      <div className="space-y-4">
        {pages.map((page) => (
          <div key={page.id} className="card">
            <div className="flex justify-between items-center">
              <div>
                <h3 className="font-bold text-gray-900">{page.title}</h3>
                <p className="text-sm text-gray-500">
                  Slug: <code className="bg-gray-100 px-2 py-0.5 rounded text-xs">{page.slug}</code>
                  <span className="ml-2">| Seksi: <span className="capitalize">{page.section}</span></span>
                </p>
              </div>
              <div className="flex items-center gap-3">
                <span className={`text-xs px-2 py-1 rounded-full ${page.isPublished ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-700'}`}>
                  {page.isPublished ? 'Published' : 'Draft'}
                </span>
                <button onClick={() => setEditingId(editingId === page.id ? null : page.id)} className="text-xs bg-blue-50 text-blue-700 px-3 py-1.5 rounded hover:bg-blue-100">
                  {editingId === page.id ? 'Tutup' : 'Edit'}
                </button>
                <button className="text-xs bg-red-50 text-red-700 px-3 py-1.5 rounded hover:bg-red-100">Hapus</button>
              </div>
            </div>

            {/* Inline Editor */}
            {editingId === page.id && (
              <div className="mt-4 pt-4 border-t border-gray-100">
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Judul</label>
                    <input type="text" defaultValue={page.title} className="input-field" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Konten (HTML)</label>
                    <textarea rows={6} className="input-field resize-none font-mono text-sm" 
                      defaultValue="<h2>Visi Kami</h2><p>Membawa setiap orang percaya...</p>"></textarea>
                  </div>
                  <div className="flex gap-2">
                    <button className="btn-primary text-sm">Simpan</button>
                    <button className="btn-outline text-sm" onClick={() => setEditingId(null)}>Batal</button>
                  </div>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
