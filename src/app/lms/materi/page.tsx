'use client';

const materials = [
  { id: '1', title: 'Pengantar Iman Kristen', type: 'VIDEO', className: 'Dasar Iman', duration: '45 min', category: 'Doktrin', completed: true },
  { id: '2', title: 'Trinitas - Allah Tritunggal', type: 'VIDEO', className: 'Dasar Iman', duration: '60 min', category: 'Doktrin', completed: true },
  { id: '3', title: 'Ibrani 11 - Pahlawan Iman', type: 'PDF', className: 'Dasar Iman', duration: '30 min', category: 'Doktrin', completed: true },
  { id: '4', title: 'Kejadian 1-3: Penciptaan', type: 'VIDEO', className: 'Studi Kejadian', duration: '55 min', category: 'Kitab Alkitab', completed: false },
  { id: '5', title: 'Slide: Sejarah Patriark', type: 'SLIDE', className: 'Studi Kejadian', duration: '20 min', category: 'Kitab Alkitab', completed: false },
  { id: '6', title: 'Audio: Pemuridan Sesi 1', type: 'AUDIO', className: 'Pemuridan L1', duration: '40 min', category: 'Pemuridan', completed: false },
  { id: '7', title: 'Keselamatan oleh Anugerah', type: 'VIDEO', className: 'Dasar Iman', duration: '50 min', category: 'Doktrin', completed: false },
  { id: '8', title: 'Bacaan: Roma 3-5', type: 'PDF', className: 'Dasar Iman', duration: '40 min', category: 'Doktrin', completed: false },
];

const typeIcons: Record<string, string> = {
  VIDEO: '🎬', PDF: '📄', AUDIO: '🎧', SLIDE: '📊', QUIZ: '❓', TEXT: '📖'
};

const categories = ['Semua', 'Doktrin', 'Kitab Alkitab', 'Pemuridan', 'Karakter Kristen'];

export default function MateriPage() {
  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-serif font-bold text-gray-900">Materi Pembelajaran</h1>
        <p className="text-gray-600 mt-1">Akses semua materi dari kelas yang Anda ikuti</p>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap gap-2 mb-6">
        {categories.map((cat, idx) => (
          <button
            key={cat}
            className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
              idx === 0 ? 'bg-primary-600 text-white' : 'bg-white text-gray-700 hover:bg-primary-50 border border-gray-200'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Search */}
      <div className="mb-6">
        <input type="text" placeholder="Cari materi..." className="input-field max-w-md" />
      </div>

      {/* Materials Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {materials.map((mat) => (
          <div key={mat.id} className="card cursor-pointer hover:border-primary-200">
            <div className="flex items-center gap-2 mb-3">
              <span className="text-2xl">{typeIcons[mat.type]}</span>
              <span className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded">{mat.type}</span>
              {mat.completed && (
                <span className="text-xs bg-green-100 text-green-700 px-2 py-1 rounded ml-auto">Selesai</span>
              )}
            </div>
            <h3 className="font-bold text-gray-900 mb-1">{mat.title}</h3>
            <p className="text-sm text-gray-500 mb-2">{mat.className}</p>
            <div className="flex items-center justify-between text-xs text-gray-500">
              <span>{mat.category}</span>
              <span>⏱️ {mat.duration}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
