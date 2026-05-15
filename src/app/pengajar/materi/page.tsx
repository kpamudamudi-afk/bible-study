'use client';
import { useState } from 'react';

export default function PengajarMateriPage() {
  const [activeTab, setActiveTab] = useState<'list' | 'create'>('list');
  const [editorContent, setEditorContent] = useState('');

  const bibleVerses = [
    'Yohanes 3:16', 'Roma 8:28', 'Mazmur 23:1', 'Filipi 4:13', 'Yeremia 29:11',
    'Amsal 3:5-6', 'Yesaya 40:31', 'Matius 11:28', '2 Timotius 1:7', 'Ibrani 11:1'
  ];

  const materials = [
    { id: '1', title: 'Pengantar Iman Kristen', type: 'VIDEO', status: 'published', views: 234, class: 'Dasar Iman' },
    { id: '2', title: 'Trinitas - Allah Tritunggal', type: 'VIDEO', status: 'published', views: 198, class: 'Dasar Iman' },
    { id: '3', title: 'Audio: Renungan Mazmur 23', type: 'AUDIO', status: 'published', views: 156, class: 'Dasar Iman' },
    { id: '4', title: 'Kejadian 1-3: Penciptaan', type: 'VIDEO', status: 'draft', views: 0, class: 'Studi Kejadian' },
    { id: '5', title: 'Slide: Sejarah Patriark', type: 'SLIDE', status: 'review', views: 0, class: 'Studi Kejadian' },
  ];

  return (
    <div>
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-serif font-bold text-gray-900">Kelola Materi</h1>
          <p className="text-gray-600 mt-1">Buat modul pembelajaran dengan rich editor, video, audio, dan ayat Alkitab</p>
        </div>
        <div className="flex gap-2">
          <button onClick={() => setActiveTab('list')} className={`px-4 py-2 rounded-lg text-sm font-medium ${activeTab === 'list' ? 'bg-blue-600 text-white' : 'bg-gray-100 text-gray-700'}`}>
            Daftar Materi
          </button>
          <button onClick={() => setActiveTab('create')} className={`px-4 py-2 rounded-lg text-sm font-medium ${activeTab === 'create' ? 'bg-blue-600 text-white' : 'bg-gray-100 text-gray-700'}`}>
            + Buat Baru
          </button>
        </div>
      </div>

      {activeTab === 'create' ? (
        <div className="space-y-6">
          {/* Module Creator */}
          <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
            <h3 className="font-bold text-gray-900 mb-4">Buat Modul Pembelajaran</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
              <input type="text" placeholder="Judul Materi" className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none" />
              <select className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none">
                <option value="">Pilih Kelas...</option>
                <option>Dasar-Dasar Iman Kristen</option>
                <option>Studi Kitab Kejadian</option>
                <option>Pemuridan Level 1</option>
                <option>Karakter Kristus</option>
              </select>
              <select className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none">
                <option value="">Tipe Materi...</option>
                <option value="VIDEO">Video Pembelajaran</option>
                <option value="AUDIO">Audio Renungan</option>
                <option value="PDF">Dokumen PDF</option>
                <option value="SLIDE">Slide Presentasi</option>
                <option value="TEXT">Teks/Artikel</option>
              </select>
              <select className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none">
                <option value="">Kategori...</option>
                <option>Doktrin</option>
                <option>Karakter Kristen</option>
                <option>Kitab Alkitab</option>
                <option>Pemuridan</option>
                <option>Eschatology</option>
                <option>Youth</option>
                <option>Family</option>
              </select>
            </div>

            {/* Rich Text Editor */}
            <div className="border border-gray-300 rounded-lg overflow-hidden mb-4">
              <div className="bg-gray-50 px-4 py-2 border-b border-gray-200 flex flex-wrap gap-2">
                <button className="px-2 py-1 text-sm font-bold hover:bg-gray-200 rounded">B</button>
                <button className="px-2 py-1 text-sm italic hover:bg-gray-200 rounded">I</button>
                <button className="px-2 py-1 text-sm underline hover:bg-gray-200 rounded">U</button>
                <span className="border-l border-gray-300 mx-1"></span>
                <button className="px-2 py-1 text-sm hover:bg-gray-200 rounded">H1</button>
                <button className="px-2 py-1 text-sm hover:bg-gray-200 rounded">H2</button>
                <button className="px-2 py-1 text-sm hover:bg-gray-200 rounded">H3</button>
                <span className="border-l border-gray-300 mx-1"></span>
                <button className="px-2 py-1 text-sm hover:bg-gray-200 rounded">📋 List</button>
                <button className="px-2 py-1 text-sm hover:bg-gray-200 rounded">🔗 Link</button>
                <button className="px-2 py-1 text-sm hover:bg-gray-200 rounded">🖼️ Gambar</button>
                <span className="border-l border-gray-300 mx-1"></span>
                <button className="px-2 py-1 text-sm hover:bg-gray-200 rounded bg-yellow-50 text-yellow-800 font-medium">📖 Sisipkan Ayat</button>
                <button className="px-2 py-1 text-sm hover:bg-gray-200 rounded bg-blue-50 text-blue-800 font-medium">📚 Referensi</button>
              </div>
              <textarea
                value={editorContent}
                onChange={(e) => setEditorContent(e.target.value)}
                className="w-full p-4 min-h-[300px] outline-none resize-none"
                placeholder="Tulis konten materi di sini...

Anda bisa:
- Mengetik teks dengan formatting
- Menyisipkan ayat Alkitab otomatis
- Menambahkan referensi
- Menyisipkan gambar dan link"
              />
            </div>

            {/* Bible Verse Inserter */}
            <div className="bg-yellow-50 rounded-lg p-4 border border-yellow-200 mb-4">
              <h4 className="font-medium text-yellow-800 mb-2">📖 Sisipkan Ayat Alkitab</h4>
              <div className="flex gap-2 mb-2">
                <input type="text" placeholder="Cari ayat (contoh: Yohanes 3:16)" className="flex-1 px-3 py-2 border border-yellow-300 rounded-lg text-sm outline-none focus:ring-2 focus:ring-yellow-400" />
                <button className="px-4 py-2 bg-yellow-600 text-white rounded-lg text-sm font-medium hover:bg-yellow-700">Cari & Sisipkan</button>
              </div>
              <div className="flex flex-wrap gap-2">
                {bibleVerses.map(v => (
                  <button key={v} className="text-xs px-2 py-1 bg-white border border-yellow-300 rounded-full hover:bg-yellow-100">{v}</button>
                ))}
              </div>
            </div>

            {/* Upload Section */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
              <div className="border-2 border-dashed border-blue-300 rounded-lg p-6 text-center bg-blue-50">
                <span className="text-3xl block mb-2">🎬</span>
                <p className="text-sm font-medium text-blue-700">Upload Video Pembelajaran</p>
                <p className="text-xs text-blue-500 mt-1">MP4, WebM (max 500MB)</p>
                <input type="file" accept="video/*" className="mt-2 text-sm" />
              </div>
              <div className="border-2 border-dashed border-green-300 rounded-lg p-6 text-center bg-green-50">
                <span className="text-3xl block mb-2">🎧</span>
                <p className="text-sm font-medium text-green-700">Upload Audio Renungan</p>
                <p className="text-xs text-green-500 mt-1">MP3, WAV (max 100MB)</p>
                <input type="file" accept="audio/*" className="mt-2 text-sm" />
              </div>
            </div>

            {/* Reference */}
            <div className="bg-blue-50 rounded-lg p-4 border border-blue-200 mb-4">
              <h4 className="font-medium text-blue-800 mb-2">📚 Tambah Referensi</h4>
              <div className="space-y-2">
                <div className="flex gap-2">
                  <input type="text" placeholder="Judul buku/sumber" className="flex-1 px-3 py-2 border border-blue-300 rounded-lg text-sm outline-none" />
                  <input type="text" placeholder="Penulis" className="w-40 px-3 py-2 border border-blue-300 rounded-lg text-sm outline-none" />
                  <button className="px-3 py-2 bg-blue-600 text-white rounded-lg text-sm">+ Tambah</button>
                </div>
              </div>
            </div>

            <div className="flex gap-2">
              <button className="px-6 py-3 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700">Publish Materi</button>
              <button className="px-6 py-3 bg-gray-200 text-gray-700 rounded-lg font-semibold hover:bg-gray-300">Simpan Draft</button>
            </div>
          </div>
        </div>
      ) : (
        <div>
          {/* Filter */}
          <div className="flex gap-4 mb-6">
            <input type="text" placeholder="Cari materi..." className="flex-1 max-w-xs px-4 py-2 border border-gray-300 rounded-lg text-sm outline-none focus:ring-2 focus:ring-blue-500" />
            <select className="px-4 py-2 border border-gray-300 rounded-lg text-sm outline-none">
              <option value="">Semua Kelas</option>
              <option>Dasar Iman</option>
              <option>Studi Kejadian</option>
            </select>
            <select className="px-4 py-2 border border-gray-300 rounded-lg text-sm outline-none">
              <option value="">Semua Status</option>
              <option>Published</option>
              <option>Draft</option>
              <option>Review</option>
            </select>
          </div>

          {/* Materials Table */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
            <table className="w-full">
              <thead>
                <tr className="bg-gray-50 border-b">
                  <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase">Materi</th>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase">Tipe</th>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase">Kelas</th>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase">Views</th>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase">Status</th>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase">Aksi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {materials.map((mat) => (
                  <tr key={mat.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 text-sm font-medium">{mat.title}</td>
                    <td className="px-6 py-4 text-sm">{mat.type}</td>
                    <td className="px-6 py-4 text-sm text-gray-600">{mat.class}</td>
                    <td className="px-6 py-4 text-sm">{mat.views}</td>
                    <td className="px-6 py-4">
                      <span className={`text-xs px-2 py-1 rounded-full ${
                        mat.status === 'published' ? 'bg-green-100 text-green-700' :
                        mat.status === 'draft' ? 'bg-gray-100 text-gray-700' : 'bg-yellow-100 text-yellow-700'
                      }`}>{mat.status}</span>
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
      )}
    </div>
  );
}
