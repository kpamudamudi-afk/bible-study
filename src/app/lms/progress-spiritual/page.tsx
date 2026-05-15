'use client';

export default function ProgressSpiritualPage() {
  const badges = [
    { icon: '🔥', name: 'Streak 7 Hari', desc: 'Baca Alkitab 7 hari berturut', earned: true },
    { icon: '📖', name: 'Bookworm', desc: 'Selesaikan 10 materi', earned: true },
    { icon: '🙏', name: 'Prayer Warrior', desc: 'Doa 30 hari berturut', earned: false },
    { icon: '🧠', name: 'Hafiz', desc: 'Hafal 10 ayat', earned: false },
    { icon: '💬', name: 'Komunitas Aktif', desc: 'Posting 20 diskusi', earned: true },
    { icon: '🏆', name: 'Lulus Pertama', desc: 'Selesaikan 1 kelas', earned: true },
  ];

  const memorizationProgress = [
    { verse: 'Yohanes 3:16', status: 'done' },
    { verse: 'Roma 8:28', status: 'done' },
    { verse: 'Mazmur 23:1', status: 'done' },
    { verse: 'Filipi 4:13', status: 'progress' },
    { verse: 'Yeremia 29:11', status: 'pending' },
  ];

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-serif font-bold text-gray-900">Progress Spiritual</h1>
        <p className="text-gray-600 mt-1">Streak membaca Alkitab, hafalan, statistik, dan pencapaian</p>
      </div>

      {/* Streak */}
      <div className="bg-gradient-to-r from-orange-500 to-red-500 rounded-2xl p-6 text-white mb-8">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-xl font-bold mb-1">🔥 Streak Membaca Alkitab</h2>
            <p className="text-orange-100">Tetap konsisten membaca Firman Tuhan setiap hari!</p>
          </div>
          <div className="text-center">
            <p className="text-5xl font-bold">14</p>
            <p className="text-sm text-orange-100">hari berturut</p>
          </div>
        </div>
        <div className="mt-4 flex gap-1">
          {Array.from({ length: 30 }, (_, i) => (
            <div key={i} className={`w-full h-3 rounded-sm ${i < 14 ? 'bg-yellow-300' : 'bg-white/20'}`}></div>
          ))}
        </div>
        <p className="text-xs text-orange-100 mt-2">Target: 30 hari | 14/30 tercapai</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
        {/* Memorization Progress */}
        <div className="bg-white rounded-xl p-6 shadow-sm border">
          <h3 className="font-bold text-gray-900 mb-4">Progress Hafalan Ayat</h3>
          <div className="space-y-3">
            {memorizationProgress.map((m, idx) => (
              <div key={idx} className="flex items-center justify-between py-2 border-b border-gray-50 last:border-0">
                <div className="flex items-center gap-3">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                    m.status === 'done' ? 'bg-green-100' : m.status === 'progress' ? 'bg-yellow-100' : 'bg-gray-100'
                  }`}>
                    {m.status === 'done' ? '✅' : m.status === 'progress' ? '📝' : '⬜'}
                  </div>
                  <span className="text-sm font-medium">{m.verse}</span>
                </div>
                <span className={`text-xs px-2 py-1 rounded-full ${
                  m.status === 'done' ? 'bg-green-100 text-green-700' : m.status === 'progress' ? 'bg-yellow-100 text-yellow-700' : 'bg-gray-100 text-gray-600'
                }`}>{m.status === 'done' ? 'Hafal' : m.status === 'progress' ? 'Sedang Proses' : 'Belum'}</span>
              </div>
            ))}
          </div>
          <p className="text-sm text-gray-500 mt-3">3/5 ayat sudah dihafal (60%)</p>
        </div>

        {/* Learning Stats */}
        <div className="bg-white rounded-xl p-6 shadow-sm border">
          <h3 className="font-bold text-gray-900 mb-4">Statistik Belajar</h3>
          <div className="grid grid-cols-2 gap-4 mb-4">
            <div className="bg-blue-50 rounded-lg p-4 text-center"><p className="text-2xl font-bold text-blue-600">45</p><p className="text-xs text-gray-500">Jam Belajar</p></div>
            <div className="bg-green-50 rounded-lg p-4 text-center"><p className="text-2xl font-bold text-green-600">22</p><p className="text-xs text-gray-500">Materi Selesai</p></div>
            <div className="bg-purple-50 rounded-lg p-4 text-center"><p className="text-2xl font-bold text-purple-600">8</p><p className="text-xs text-gray-500">Kuis Lulus</p></div>
            <div className="bg-gold-50 rounded-lg p-4 text-center"><p className="text-2xl font-bold text-gold-600">15</p><p className="text-xs text-gray-500">Diskusi</p></div>
          </div>
          <div className="h-32 bg-gradient-to-t from-blue-50 to-white rounded-lg flex items-end justify-around px-4 pb-2">
            {['Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab', 'Min'].map((d, i) => {
              const h = [40, 60, 30, 80, 50, 90, 70];
              return (
                <div key={d} className="text-center flex-1 mx-0.5">
                  <div className="bg-primary-500 rounded-t mx-auto w-5" style={{ height: `${h[i]}%` }}></div>
                  <span className="text-xs text-gray-400">{d}</span>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Badges */}
      <div className="bg-white rounded-xl p-6 shadow-sm border">
        <h3 className="font-bold text-gray-900 mb-4">Badge Achievement</h3>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {badges.map((b, idx) => (
            <div key={idx} className={`text-center p-4 rounded-xl border-2 ${b.earned ? 'border-gold-300 bg-gold-50' : 'border-gray-200 bg-gray-50 opacity-50'}`}>
              <span className="text-3xl block mb-2">{b.icon}</span>
              <p className="text-xs font-bold">{b.name}</p>
              <p className="text-xs text-gray-500 mt-1">{b.desc}</p>
              {b.earned && <span className="text-xs text-green-600 font-medium mt-1 block">✓ Earned</span>}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
