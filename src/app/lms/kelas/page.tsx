'use client';
import Link from 'next/link';

const myClasses = [
  { id: '1', title: 'Dasar-Dasar Iman Kristen', topic: 'Doktrin', level: 'Pemula', progress: 65, teacher: 'Pdt. Yohanes', schedule: 'Senin & Rabu 19:00', totalMaterials: 20, completedMaterials: 13 },
  { id: '2', title: 'Studi Kitab Kejadian', topic: 'Kitab Alkitab', level: 'Menengah', progress: 30, teacher: 'Pdt. Daniel', schedule: 'Selasa & Kamis 19:00', totalMaterials: 24, completedMaterials: 7 },
  { id: '3', title: 'Pemuridan Level 1', topic: 'Pemuridan', level: 'Pemula', progress: 15, teacher: 'Ibu Maria', schedule: 'Sabtu 09:00', totalMaterials: 16, completedMaterials: 2 },
];

const availableClasses = [
  { id: '4', title: 'Karakter Kristus', topic: 'Karakter Kristen', level: 'Lanjut', teacher: 'Pdt. Yohanes', students: 20, schedule: 'Minggu 14:00' },
  { id: '5', title: 'Eskatologi: Akhir Zaman', topic: 'Eschatology', level: 'Lanjut', teacher: 'Pdt. Yohanes', students: 15, schedule: 'Jumat 19:00' },
  { id: '6', title: 'Pemuda & Firman', topic: 'Youth', level: 'Pemula', teacher: 'Kak Ruth', students: 35, schedule: 'Sabtu 16:00' },
];

export default function KelasPage() {
  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-serif font-bold text-gray-900">Kelas Saya</h1>
        <p className="text-gray-600 mt-1">Kelola dan akses kelas pendalaman Alkitab Anda</p>
      </div>

      {/* Enrolled Classes */}
      <div className="mb-10">
        <h2 className="text-xl font-bold text-gray-900 mb-4">Kelas yang Diikuti</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {myClasses.map((kelas) => (
            <Link key={kelas.id} href={`/lms/kelas/${kelas.id}`} className="card group">
              <div className="flex justify-between items-start mb-3">
                <span className={`text-xs px-2 py-1 rounded-full font-medium ${
                  kelas.level === 'Pemula' ? 'bg-green-100 text-green-700' :
                  kelas.level === 'Menengah' ? 'bg-blue-100 text-blue-700' : 'bg-gold-100 text-gold-700'
                }`}>{kelas.level}</span>
                <span className="text-xs text-gray-500">{kelas.topic}</span>
              </div>
              <h3 className="font-bold text-lg mb-2 group-hover:text-primary-600 transition-colors">{kelas.title}</h3>
              <p className="text-sm text-gray-500 mb-3">Pengajar: {kelas.teacher}</p>
              <p className="text-xs text-gray-500 mb-4">📅 {kelas.schedule}</p>
              
              <div className="mb-2 flex justify-between text-xs text-gray-500">
                <span>{kelas.completedMaterials}/{kelas.totalMaterials} materi</span>
                <span className="font-bold text-primary-600">{kelas.progress}%</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div className="bg-primary-600 h-2 rounded-full transition-all" style={{ width: `${kelas.progress}%` }}></div>
              </div>
            </Link>
          ))}
        </div>
      </div>

      {/* Available Classes */}
      <div>
        <h2 className="text-xl font-bold text-gray-900 mb-4">Kelas Tersedia</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {availableClasses.map((kelas) => (
            <div key={kelas.id} className="card">
              <div className="flex justify-between items-start mb-3">
                <span className={`text-xs px-2 py-1 rounded-full font-medium ${
                  kelas.level === 'Pemula' ? 'bg-green-100 text-green-700' :
                  kelas.level === 'Menengah' ? 'bg-blue-100 text-blue-700' : 'bg-gold-100 text-gold-700'
                }`}>{kelas.level}</span>
                <span className="text-xs text-gray-500">{kelas.students} peserta</span>
              </div>
              <h3 className="font-bold text-lg mb-2">{kelas.title}</h3>
              <p className="text-sm text-gray-500 mb-1">Pengajar: {kelas.teacher}</p>
              <p className="text-xs text-gray-500 mb-4">📅 {kelas.schedule}</p>
              <button className="btn-primary text-sm w-full">Daftar Kelas</button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
