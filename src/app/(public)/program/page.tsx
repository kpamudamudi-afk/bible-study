import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import Link from 'next/link';

const programs = [
  { id: '1', title: 'Dasar-Dasar Iman Kristen', topic: 'Doktrin', level: 'Pemula', schedule: 'Senin & Rabu, 19:00 WIB', duration: '3 bulan', students: 45, description: 'Pendalaman doktrin dasar kekristenan' },
  { id: '2', title: 'Studi Kitab Kejadian', topic: 'Kitab Alkitab', level: 'Menengah', schedule: 'Selasa & Kamis, 19:00 WIB', duration: '4 bulan', students: 30, description: 'Mempelajari kitab Kejadian secara mendalam' },
  { id: '3', title: 'Pemuridan Level 1', topic: 'Pemuridan', level: 'Pemula', schedule: 'Sabtu, 09:00 WIB', duration: '6 bulan', students: 25, description: 'Program pemuridan untuk bertumbuh dalam Kristus' },
  { id: '4', title: 'Karakter Kristus', topic: 'Karakter Kristen', level: 'Lanjut', schedule: 'Minggu, 14:00 WIB', duration: '2 bulan', students: 20, description: 'Membangun karakter Kristen yang kuat' },
  { id: '5', title: 'Eskatologi: Akhir Zaman', topic: 'Eschatology', level: 'Lanjut', schedule: 'Jumat, 19:00 WIB', duration: '3 bulan', students: 15, description: 'Mempelajari nubuatan dan peristiwa akhir zaman' },
  { id: '6', title: 'Pemuda & Firman', topic: 'Youth', level: 'Pemula', schedule: 'Sabtu, 16:00 WIB', duration: '2 bulan', students: 35, description: 'Pendalaman Alkitab untuk generasi muda' },
  { id: '7', title: 'Keluarga Kristen', topic: 'Family', level: 'Menengah', schedule: 'Minggu, 10:00 WIB', duration: '3 bulan', students: 28, description: 'Membangun keluarga berdasarkan prinsip Firman' },
  { id: '8', title: 'Surat-Surat Paulus', topic: 'Kitab Alkitab', level: 'Menengah', schedule: 'Rabu, 19:00 WIB', duration: '5 bulan', students: 22, description: 'Studi mendalam surat-surat Rasul Paulus' },
];

const levelColors: Record<string, string> = {
  'Pemula': 'badge-green',
  'Menengah': 'badge-blue',
  'Lanjut': 'badge-gold',
};

const learningPaths = [
  { title: 'Jalur Pemula', description: 'Untuk yang baru mengenal Alkitab', steps: ['Dasar Iman', 'Pemuridan L1', 'Studi Kitab Dasar'], color: 'from-green-500 to-emerald-600' },
  { title: 'Jalur Menengah', description: 'Untuk yang ingin lebih dalam', steps: ['Studi Kitab', 'Surat Paulus', 'Karakter Kristen'], color: 'from-blue-500 to-indigo-600' },
  { title: 'Jalur Lanjut', description: 'Untuk pemimpin & pelayan', steps: ['Karakter Kristus', 'Eskatologi', 'Teologi Sistematika'], color: 'from-gold-500 to-amber-600' },
];

export default function ProgramPage() {
  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-gray-50">
        {/* Header */}
        <section className="bg-gradient-to-r from-primary-700 to-primary-900 text-white py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h1 className="text-4xl font-serif font-bold mb-4">Program & Kelas</h1>
            <p className="text-lg text-gray-200 max-w-2xl">
              Temukan kelas yang tepat untuk perjalanan iman Anda. Setiap program dirancang 
              dengan kurikulum yang sistematis dan pendampingan personal.
            </p>
          </div>
        </section>

        {/* Learning Paths */}
        <section className="py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="section-title text-center mb-10">Jalur Belajar</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
              {learningPaths.map((path, idx) => (
                <div key={idx} className="card relative overflow-hidden">
                  <div className={`absolute top-0 left-0 right-0 h-2 bg-gradient-to-r ${path.color}`}></div>
                  <h3 className="text-xl font-bold mt-2 mb-1">{path.title}</h3>
                  <p className="text-sm text-gray-500 mb-4">{path.description}</p>
                  <div className="space-y-2">
                    {path.steps.map((step, sIdx) => (
                      <div key={sIdx} className="flex items-center gap-2">
                        <div className="w-6 h-6 rounded-full bg-gray-100 flex items-center justify-center text-xs font-bold text-gray-600">
                          {sIdx + 1}
                        </div>
                        <span className="text-sm text-gray-700">{step}</span>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            {/* Class List */}
            <h2 className="section-title text-center mb-10">Daftar Kelas Aktif</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {programs.map((program) => (
                <div key={program.id} className="card">
                  <div className="flex justify-between items-start mb-3">
                    <span className={levelColors[program.level]}>{program.level}</span>
                    <span className="text-xs text-gray-500">{program.students} peserta</span>
                  </div>
                  <h3 className="font-bold text-lg mb-2">{program.title}</h3>
                  <p className="text-sm text-gray-600 mb-4">{program.description}</p>
                  <div className="space-y-2 text-sm text-gray-500 mb-4">
                    <div className="flex items-center gap-2">
                      <span>📅</span> {program.schedule}
                    </div>
                    <div className="flex items-center gap-2">
                      <span>⏱️</span> {program.duration}
                    </div>
                    <div className="flex items-center gap-2">
                      <span>📂</span> {program.topic}
                    </div>
                  </div>
                  <Link href="/register" className="btn-primary text-sm w-full text-center block">
                    Daftar Kelas
                  </Link>
                </div>
              ))}
            </div>

            {/* Schedule */}
            <div className="mt-16">
              <h2 className="section-title text-center mb-10">Jadwal Mingguan</h2>
              <div className="bg-white rounded-xl shadow-lg overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="bg-primary-50">
                        <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">Hari</th>
                        <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">Waktu</th>
                        <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">Kelas</th>
                        <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">Pengajar</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100">
                      <tr className="hover:bg-gray-50"><td className="px-6 py-3">Senin</td><td className="px-6 py-3">19:00-21:00</td><td className="px-6 py-3">Dasar-Dasar Iman</td><td className="px-6 py-3">Pdt. Yohanes</td></tr>
                      <tr className="hover:bg-gray-50"><td className="px-6 py-3">Selasa</td><td className="px-6 py-3">19:00-21:00</td><td className="px-6 py-3">Studi Kitab Kejadian</td><td className="px-6 py-3">Pdt. Daniel</td></tr>
                      <tr className="hover:bg-gray-50"><td className="px-6 py-3">Rabu</td><td className="px-6 py-3">19:00-21:00</td><td className="px-6 py-3">Surat-Surat Paulus</td><td className="px-6 py-3">Ibu Esther</td></tr>
                      <tr className="hover:bg-gray-50"><td className="px-6 py-3">Kamis</td><td className="px-6 py-3">19:00-21:00</td><td className="px-6 py-3">Studi Kitab Kejadian</td><td className="px-6 py-3">Pdt. Daniel</td></tr>
                      <tr className="hover:bg-gray-50"><td className="px-6 py-3">Jumat</td><td className="px-6 py-3">19:00-21:00</td><td className="px-6 py-3">Eskatologi</td><td className="px-6 py-3">Pdt. Yohanes</td></tr>
                      <tr className="hover:bg-gray-50"><td className="px-6 py-3">Sabtu</td><td className="px-6 py-3">09:00-12:00</td><td className="px-6 py-3">Pemuridan Level 1</td><td className="px-6 py-3">Ibu Maria</td></tr>
                      <tr className="hover:bg-gray-50"><td className="px-6 py-3">Minggu</td><td className="px-6 py-3">14:00-16:00</td><td className="px-6 py-3">Karakter Kristus</td><td className="px-6 py-3">Pdt. Yohanes</td></tr>
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
