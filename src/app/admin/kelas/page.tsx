'use client';
import { useState } from 'react';

const classes = [
  { id: '1', title: 'Dasar-Dasar Iman Kristen', topic: 'Doktrin', level: 'Pemula', batch: 'Angkatan 1', teacher: 'Pdt. Yohanes', mentor: 'Ibu Maria', students: 45, isActive: true },
  { id: '2', title: 'Studi Kitab Kejadian', topic: 'Kitab Alkitab', level: 'Menengah', batch: 'Angkatan 1', teacher: 'Pdt. Daniel', mentor: 'Ibu Maria', students: 30, isActive: true },
  { id: '3', title: 'Pemuridan Level 1', topic: 'Pemuridan', level: 'Pemula', batch: 'Angkatan 2', teacher: 'Ibu Maria', mentor: 'Kak Ruth', students: 25, isActive: true },
  { id: '4', title: 'Karakter Kristus', topic: 'Karakter Kristen', level: 'Lanjut', batch: 'Angkatan 1', teacher: 'Pdt. Yohanes', mentor: 'Pdt. Samuel', students: 20, isActive: true },
];

export default function AdminKelasPage() {
  const [showForm, setShowForm] = useState(false);

  return (
    <div>
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-serif font-bold text-gray-900">Manajemen Kelas</h1>
          <p className="text-gray-600 mt-1">Buat dan kelola kelas pendalaman Alkitab</p>
        </div>
        <button onClick={() => setShowForm(!showForm)} className="btn-primary text-sm">+ Buat Kelas Baru</button>
      </div>

      {/* Create Class Form */}
      {showForm && (
        <div className="card mb-6">
          <h3 className="font-bold text-gray-900 mb-4">Buat Kelas Baru</h3>
          <form className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <input type="text" placeholder="Judul Kelas" className="input-field md:col-span-2" />
            <textarea placeholder="Deskripsi kelas" className="input-field md:col-span-2 resize-none" rows={3}></textarea>
            <select className="input-field">
              <option value="">Pilih Topik...</option>
              <option value="Doktrin">Doktrin</option>
              <option value="Karakter Kristen">Karakter Kristen</option>
              <option value="Kitab Alkitab">Kitab Alkitab</option>
              <option value="Pemuridan">Pemuridan</option>
              <option value="Eschatology">Eschatology</option>
              <option value="Youth">Youth</option>
              <option value="Family">Family</option>
            </select>
            <select className="input-field">
              <option value="">Pilih Tingkatan...</option>
              <option value="Pemula">Pemula</option>
              <option value="Menengah">Menengah</option>
              <option value="Lanjut">Lanjut</option>
            </select>
            <input type="text" placeholder="Angkatan" className="input-field" />
            <input type="text" placeholder="Gereja/Komunitas" className="input-field" />
            <input type="text" placeholder="Jadwal (contoh: Senin & Rabu 19:00)" className="input-field" />
            <input type="number" placeholder="Maks Peserta" className="input-field" defaultValue={50} />
            <select className="input-field">
              <option value="">Pilih Pengajar...</option>
              <option value="1">Pdt. Yohanes</option>
              <option value="2">Pdt. Daniel</option>
              <option value="3">Ibu Esther</option>
            </select>
            <select className="input-field">
              <option value="">Pilih Pembimbing...</option>
              <option value="1">Ibu Maria</option>
              <option value="2">Pdt. Samuel</option>
              <option value="3">Kak Ruth</option>
            </select>
            <div className="md:col-span-2 flex gap-2">
              <button type="submit" className="btn-primary text-sm">Buat Kelas</button>
              <button type="button" onClick={() => setShowForm(false)} className="btn-outline text-sm">Batal</button>
            </div>
          </form>
        </div>
      )}

      {/* Classes Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {classes.map((kelas) => (
          <div key={kelas.id} className="card">
            <div className="flex justify-between items-start mb-3">
              <div>
                <h3 className="font-bold text-lg text-gray-900">{kelas.title}</h3>
                <p className="text-sm text-gray-500">{kelas.topic} | {kelas.level} | {kelas.batch}</p>
              </div>
              <span className={`text-xs px-2 py-1 rounded-full ${kelas.isActive ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                {kelas.isActive ? 'Aktif' : 'Nonaktif'}
              </span>
            </div>
            <div className="grid grid-cols-2 gap-2 text-sm text-gray-600 mb-4">
              <div>👨‍🏫 {kelas.teacher}</div>
              <div>🧑‍🤝‍🧑 {kelas.mentor}</div>
              <div>👥 {kelas.students} peserta</div>
            </div>
            <div className="flex gap-2">
              <button className="text-xs bg-blue-50 text-blue-700 px-3 py-1.5 rounded-lg hover:bg-blue-100">Edit</button>
              <button className="text-xs bg-purple-50 text-purple-700 px-3 py-1.5 rounded-lg hover:bg-purple-100">Materi</button>
              <button className="text-xs bg-green-50 text-green-700 px-3 py-1.5 rounded-lg hover:bg-green-100">Peserta</button>
              <button className="text-xs bg-red-50 text-red-700 px-3 py-1.5 rounded-lg hover:bg-red-100">Nonaktifkan</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
