'use client';
import Link from 'next/link';

const materials = [
  { id: '1', title: 'Pengantar: Apa itu Iman?', type: 'VIDEO', duration: '45 min', completed: true },
  { id: '2', title: 'Slide: Definisi Iman menurut Alkitab', type: 'SLIDE', duration: '15 min', completed: true },
  { id: '3', title: 'Bacaan: Ibrani 11 - Pahlawan Iman', type: 'PDF', duration: '30 min', completed: true },
  { id: '4', title: 'Video: Trinitas - Allah Tritunggal', type: 'VIDEO', duration: '60 min', completed: true },
  { id: '5', title: 'Audio: Diskusi Kelompok Sesi 1', type: 'AUDIO', duration: '45 min', completed: true },
  { id: '6', title: 'Kuis: Evaluasi Sesi 1-3', type: 'QUIZ', duration: '20 min', completed: true },
  { id: '7', title: 'Video: Keselamatan oleh Anugerah', type: 'VIDEO', duration: '50 min', completed: false },
  { id: '8', title: 'Bacaan: Roma 3-5', type: 'PDF', duration: '40 min', completed: false },
  { id: '9', title: 'Slide: Pembenaran & Pengudusan', type: 'SLIDE', duration: '20 min', completed: false },
  { id: '10', title: 'Tugas: Refleksi Keselamatan', type: 'ASSIGNMENT', duration: '60 min', completed: false },
];

const typeIcons: Record<string, string> = {
  VIDEO: '🎬', PDF: '📄', AUDIO: '🎧', SLIDE: '📊', QUIZ: '❓', ASSIGNMENT: '📝', TEXT: '📖'
};

export default function KelasDetailPage() {
  return (
    <div>
      {/* Breadcrumb */}
      <div className="flex items-center gap-2 text-sm text-gray-500 mb-6">
        <Link href="/lms/kelas" className="hover:text-primary-600">Kelas Saya</Link>
        <span>/</span>
        <span className="text-gray-900 font-medium">Dasar-Dasar Iman Kristen</span>
      </div>

      {/* Class Header */}
      <div className="bg-gradient-to-r from-primary-600 to-primary-800 rounded-2xl p-8 text-white mb-8">
        <div className="flex justify-between items-start">
          <div>
            <span className="bg-white/20 px-3 py-1 rounded-full text-sm">Pemula | Doktrin</span>
            <h1 className="text-3xl font-serif font-bold mt-3 mb-2">Dasar-Dasar Iman Kristen</h1>
            <p className="text-gray-200">Pengajar: Pdt. Yohanes | Pembimbing: Ibu Maria</p>
            <p className="text-sm text-gray-300 mt-1">Senin & Rabu, 19:00-21:00 WIB | Angkatan 1</p>
          </div>
          <div className="text-center bg-white/10 rounded-xl p-4">
            <p className="text-3xl font-bold">65%</p>
            <p className="text-sm">Progress</p>
          </div>
        </div>
        <div className="mt-4">
          <div className="w-full bg-white/20 rounded-full h-3">
            <div className="bg-gold-400 h-3 rounded-full" style={{ width: '65%' }}></div>
          </div>
          <p className="text-sm text-gray-300 mt-2">6 dari 10 materi selesai</p>
        </div>
      </div>

      {/* Content */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Materials List */}
        <div className="lg:col-span-2">
          <h2 className="text-xl font-bold text-gray-900 mb-4">Materi Pembelajaran</h2>
          <div className="space-y-3">
            {materials.map((material, idx) => (
              <div key={material.id} className={`bg-white rounded-xl p-4 border ${material.completed ? 'border-green-200' : 'border-gray-100'} flex items-center gap-4 hover:shadow-md transition-shadow cursor-pointer`}>
                <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${material.completed ? 'bg-green-100' : 'bg-gray-100'}`}>
                  {material.completed ? (
                    <svg className="w-5 h-5 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  ) : (
                    <span className="text-sm font-bold text-gray-500">{idx + 1}</span>
                  )}
                </div>
                <div className="flex-1">
                  <h3 className="font-medium text-gray-900 text-sm">{material.title}</h3>
                  <p className="text-xs text-gray-500">{typeIcons[material.type]} {material.type} • {material.duration}</p>
                </div>
                <button className={`px-3 py-1 rounded-lg text-xs font-medium ${
                  material.completed 
                    ? 'bg-green-100 text-green-700' 
                    : 'bg-primary-100 text-primary-700 hover:bg-primary-200'
                }`}>
                  {material.completed ? 'Selesai' : 'Mulai'}
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Sidebar */}
        <div>
          <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100 mb-6">
            <h3 className="font-bold text-gray-900 mb-4">Info Kelas</h3>
            <div className="space-y-3 text-sm">
              <div className="flex justify-between"><span className="text-gray-500">Topik</span><span className="font-medium">Doktrin</span></div>
              <div className="flex justify-between"><span className="text-gray-500">Level</span><span className="font-medium">Pemula</span></div>
              <div className="flex justify-between"><span className="text-gray-500">Angkatan</span><span className="font-medium">1</span></div>
              <div className="flex justify-between"><span className="text-gray-500">Peserta</span><span className="font-medium">45 orang</span></div>
              <div className="flex justify-between"><span className="text-gray-500">Total Materi</span><span className="font-medium">20 item</span></div>
            </div>
          </div>

          <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
            <h3 className="font-bold text-gray-900 mb-4">Diskusi Terbaru</h3>
            <div className="space-y-3">
              {[
                { title: 'Pertanyaan tentang Trinitas', replies: 5 },
                { title: 'Sharing sesi kemarin', replies: 3 },
                { title: 'Rekomendasi buku', replies: 8 },
              ].map((disc, idx) => (
                <div key={idx} className="py-2 border-b border-gray-50 last:border-0">
                  <p className="text-sm font-medium text-gray-700">{disc.title}</p>
                  <p className="text-xs text-gray-500">{disc.replies} balasan</p>
                </div>
              ))}
            </div>
            <Link href="/lms/diskusi" className="text-sm text-primary-600 font-medium mt-3 block hover:underline">
              Lihat Semua Diskusi →
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
