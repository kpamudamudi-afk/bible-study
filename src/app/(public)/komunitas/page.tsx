import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';

const mentors = [
  { name: 'Pdt. Yohanes', role: 'Pengajar Utama', church: 'GBI Central', bio: 'Pendeta & pengajar Alkitab berpengalaman 15 tahun', speciality: 'Doktrin & Eskatologi' },
  { name: 'Ibu Maria', role: 'Pembimbing', church: 'GPIB Immanuel', bio: 'Pembimbing kelompok kecil & konselor rohani', speciality: 'Pemuridan & Konseling' },
  { name: 'Pdt. Daniel', role: 'Pengajar', church: 'HKBP Rawamangun', bio: 'Pengajar studi Perjanjian Lama', speciality: 'Kitab-Kitab PL' },
  { name: 'Ibu Esther', role: 'Pengajar', church: 'GBI Central', bio: 'Pengajar surat-surat Perjanjian Baru', speciality: 'Surat-Surat PB' },
  { name: 'Pdt. Samuel', role: 'Pembimbing', church: 'GKRI Jakarta', bio: 'Konselor & pembimbing keluarga Kristen', speciality: 'Keluarga & Youth' },
  { name: 'Kak Ruth', role: 'Mentor Youth', church: 'GBI Central', bio: 'Pelayan pemuda & mentor generasi muda', speciality: 'Youth Ministry' },
];

const testimonies = [
  { name: 'Budi Santoso', content: 'Melalui Bible Study ini, saya menemukan makna yang lebih dalam dari setiap ayat yang saya baca. Pengajar sangat sabar dan menjelaskan dengan jelas.', date: 'Mei 2026' },
  { name: 'Sari Dewi', content: 'Program pemuridan benar-benar mengubah cara saya berdoa dan menjalani hidup sebagai orang Kristen. Terima kasih untuk bimbingan yang luar biasa!', date: 'April 2026' },
  { name: 'Andi Prasetya', content: 'Saya yang awalnya tidak mengerti bagaimana membaca Alkitab dengan benar, sekarang sudah bisa melakukan pendalaman sendiri. Metode yang diajarkan sangat efektif.', date: 'Maret 2026' },
  { name: 'Rina Margaretha', content: 'Komunitas yang hangat dan supportive. Bukan hanya belajar Firman tapi juga saling menguatkan dalam perjalanan iman.', date: 'Februari 2026' },
];

const announcements = [
  { title: 'Pendaftaran Angkatan 3 Dibuka', content: 'Pendaftaran untuk angkatan 3 sudah dibuka. Kelas dimulai Juni 2026.', date: '15 Mei 2026', type: 'info' },
  { title: 'Retreat Tahunan 2026', content: 'Retreat tahunan akan diadakan 20-22 Juni 2026 di Puncak, Bogor.', date: '10 Mei 2026', type: 'event' },
  { title: 'Jadwal Baru Kelas Eskatologi', content: 'Kelas Eskatologi dipindah ke hari Jumat pukul 19:00 WIB mulai minggu depan.', date: '8 Mei 2026', type: 'update' },
  { title: 'Wisuda Angkatan 1', content: 'Wisuda dan pemberian sertifikat angkatan 1 akan diadakan 30 Mei 2026.', date: '5 Mei 2026', type: 'event' },
];

export default function KomunitasPage() {
  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-gray-50">
        {/* Header */}
        <section className="bg-gradient-to-r from-primary-700 to-primary-900 text-white py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h1 className="text-4xl font-serif font-bold mb-4">Komunitas</h1>
            <p className="text-lg text-gray-200 max-w-2xl">
              Bergabung dengan komunitas yang saling menguatkan dan bertumbuh 
              bersama dalam pengenalan akan Tuhan.
            </p>
          </div>
        </section>

        {/* Mentors */}
        <section className="py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="section-title text-center mb-10">Pengajar & Pembimbing</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {mentors.map((mentor, idx) => (
                <div key={idx} className="card text-center">
                  <div className="w-20 h-20 bg-gradient-to-br from-primary-200 to-primary-400 rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="text-2xl font-bold text-primary-800">{mentor.name.charAt(0)}</span>
                  </div>
                  <h3 className="font-bold text-lg">{mentor.name}</h3>
                  <p className="text-sm text-primary-600 font-medium">{mentor.role}</p>
                  <p className="text-sm text-gray-500 mt-1">{mentor.church}</p>
                  <p className="text-sm text-gray-600 mt-2">{mentor.bio}</p>
                  <div className="mt-3">
                    <span className="badge-blue text-xs">{mentor.speciality}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Testimonies */}
        <section className="py-16 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="section-title text-center mb-10">Testimoni</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {testimonies.map((testimony, idx) => (
                <div key={idx} className="card">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-gold-100 rounded-full flex items-center justify-center flex-shrink-0">
                      <span className="text-gold-700 font-bold">{testimony.name.charAt(0)}</span>
                    </div>
                    <div>
                      <p className="text-gray-700 italic mb-3">&ldquo;{testimony.content}&rdquo;</p>
                      <div className="flex items-center justify-between">
                        <p className="font-semibold text-sm text-gray-900">{testimony.name}</p>
                        <p className="text-xs text-gray-500">{testimony.date}</p>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Announcements */}
        <section className="py-16 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="section-title text-center mb-10">Pengumuman</h2>
            <div className="space-y-4 max-w-3xl mx-auto">
              {announcements.map((ann, idx) => (
                <div key={idx} className="bg-white rounded-xl p-6 shadow-sm border border-gray-100 flex items-start gap-4">
                  <div className={`w-3 h-3 rounded-full mt-1.5 flex-shrink-0 ${
                    ann.type === 'info' ? 'bg-blue-500' : ann.type === 'event' ? 'bg-green-500' : 'bg-gold-500'
                  }`}></div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-1">
                      <h3 className="font-bold text-gray-900">{ann.title}</h3>
                      <span className="text-xs text-gray-500">{ann.date}</span>
                    </div>
                    <p className="text-sm text-gray-600">{ann.content}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
