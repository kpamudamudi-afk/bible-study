'use client';

export default function PembimbingReminderPage() {
  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-serif font-bold text-gray-900">Reminder Rohani</h1>
        <p className="text-gray-600 mt-1">Kirim pengingat doa, saat teduh, dan membaca Alkitab</p>
      </div>

      {/* Quick Send */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        {[
          { icon: '🙏', title: 'Pengingat Doa', desc: 'Ingatkan peserta untuk berdoa', color: 'bg-blue-50 border-blue-200', btnColor: 'bg-blue-600' },
          { icon: '📖', title: 'Pengingat Saat Teduh', desc: 'Dorong konsistensi saat teduh', color: 'bg-purple-50 border-purple-200', btnColor: 'bg-purple-600' },
          { icon: '📚', title: 'Pengingat Baca Alkitab', desc: 'Ingatkan jadwal membaca', color: 'bg-green-50 border-green-200', btnColor: 'bg-green-600' },
        ].map((r, idx) => (
          <div key={idx} className={`rounded-xl p-6 border ${r.color}`}>
            <span className="text-3xl block mb-2">{r.icon}</span>
            <h3 className="font-bold text-gray-900 mb-1">{r.title}</h3>
            <p className="text-sm text-gray-600 mb-4">{r.desc}</p>
            <button className={`px-4 py-2 ${r.btnColor} text-white rounded-lg text-sm font-medium hover:opacity-90`}>Kirim ke Semua Binaan</button>
          </div>
        ))}
      </div>

      {/* Custom Reminder */}
      <div className="bg-white rounded-xl p-6 shadow-sm border mb-8">
        <h3 className="font-bold text-gray-900 mb-4">Buat Reminder Kustom</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
          <select className="w-full px-4 py-3 border rounded-lg outline-none">
            <option value="">Kirim ke...</option>
            <option value="all">Semua Peserta Binaan</option>
            <option>Budi Santoso</option>
            <option>Sari Dewi</option>
            <option>Andi Prasetya</option>
            <option>Rina M.</option>
            <option>David L.</option>
          </select>
          <select className="w-full px-4 py-3 border rounded-lg outline-none">
            <option value="">Tipe Reminder...</option>
            <option>Pengingat Doa</option>
            <option>Pengingat Saat Teduh</option>
            <option>Pengingat Membaca Alkitab</option>
            <option>Pengingat Tugas</option>
            <option>Dorongan Rohani</option>
          </select>
        </div>
        <textarea placeholder="Tulis pesan reminder... (Anda bisa menyertakan ayat Alkitab)" className="w-full px-4 py-3 border rounded-lg outline-none resize-none mb-4" rows={3} />
        <div className="flex items-center gap-4 mb-4">
          <label className="text-sm font-medium text-gray-700">Jadwal Kirim:</label>
          <label className="flex items-center gap-2 text-sm"><input type="radio" name="schedule" defaultChecked /> Sekarang</label>
          <label className="flex items-center gap-2 text-sm"><input type="radio" name="schedule" /> Terjadwal</label>
          <input type="datetime-local" className="px-3 py-2 border rounded-lg text-sm outline-none" />
        </div>
        <button className="px-6 py-3 bg-purple-600 text-white rounded-lg font-semibold hover:bg-purple-700">Kirim Reminder</button>
      </div>

      {/* History */}
      <div className="bg-white rounded-xl p-6 shadow-sm border">
        <h3 className="font-bold text-gray-900 mb-4">Riwayat Reminder</h3>
        <div className="space-y-3">
          {[
            { type: '🙏 Doa', message: 'Jangan lupa berdoa hari ini. "Berdoalah dengan tidak jemu-jemu" - 1 Tes 5:17', to: 'Semua', date: '15 Mei 2026, 06:00', read: 12 },
            { type: '📖 Saat Teduh', message: 'Waktunya saat teduh! Bacaan hari ini: Mazmur 119:105-112', to: 'Semua', date: '14 Mei 2026, 05:30', read: 10 },
            { type: '📚 Baca Alkitab', message: 'Sudahkah membaca Kejadian 15 untuk persiapan kelas besok?', to: 'David L.', date: '13 Mei 2026, 18:00', read: 1 },
          ].map((r, idx) => (
            <div key={idx} className="flex items-start gap-3 py-3 border-b border-gray-50 last:border-0">
              <span className="text-lg">{r.type.split(' ')[0]}</span>
              <div className="flex-1">
                <p className="text-sm text-gray-700">{r.message}</p>
                <p className="text-xs text-gray-400 mt-1">Ke: {r.to} | {r.date} | Dibaca: {r.read}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
