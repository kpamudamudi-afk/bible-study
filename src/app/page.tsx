import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import Link from 'next/link';

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main>
        {/* Hero Section */}
        <section className="relative bg-gradient-to-br from-primary-900 via-primary-800 to-primary-700 text-white overflow-hidden">
          <div className="absolute inset-0 opacity-10">
            <div className="absolute top-20 left-10 w-72 h-72 bg-gold-400 rounded-full blur-3xl"></div>
            <div className="absolute bottom-10 right-10 w-96 h-96 bg-primary-400 rounded-full blur-3xl"></div>
          </div>
          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 md:py-32">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
              <div>
                <span className="badge bg-gold-500/20 text-gold-300 mb-4">Pendalaman Alkitab Online</span>
                <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold leading-tight mb-6">
                  Bertumbuh dalam <span className="text-gold-400">Pengenalan</span> akan Tuhan
                </h1>
                <p className="text-lg text-gray-200 mb-8 leading-relaxed">
                  Studi Alkitab yang sistematis dan mendalam bersama pengajar berpengalaman. 
                  Bergabung dengan komunitas yang bertumbuh dalam iman dan pengetahuan Firman Tuhan.
                </p>
                <div className="flex flex-wrap gap-4">
                  <Link href="/register" className="btn-secondary text-lg px-8 py-4">
                    Mulai Belajar
                  </Link>
                  <Link href="/program" className="btn-outline border-white text-white hover:bg-white hover:text-primary-800 text-lg px-8 py-4">
                    Lihat Program
                  </Link>
                </div>
                <div className="flex items-center gap-6 mt-8">
                  <div className="text-center">
                    <p className="text-2xl font-bold text-gold-400">500+</p>
                    <p className="text-sm text-gray-300">Peserta</p>
                  </div>
                  <div className="text-center">
                    <p className="text-2xl font-bold text-gold-400">20+</p>
                    <p className="text-sm text-gray-300">Kelas Aktif</p>
                  </div>
                  <div className="text-center">
                    <p className="text-2xl font-bold text-gold-400">15+</p>
                    <p className="text-sm text-gray-300">Pengajar</p>
                  </div>
                </div>
              </div>
              <div className="hidden md:flex justify-center">
                <div className="relative">
                  <div className="w-80 h-80 bg-gradient-to-br from-gold-400/30 to-primary-400/30 rounded-full flex items-center justify-center">
                    <div className="w-64 h-64 bg-gradient-to-br from-gold-400/50 to-primary-400/50 rounded-full flex items-center justify-center">
                      <div className="text-center">
                        <div className="text-6xl mb-2">📖</div>
                        <p className="text-lg font-serif font-bold">Firman Tuhan</p>
                        <p className="text-sm text-gray-300">Pelita bagi kakiku</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Visi Section */}
        <section className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="section-title">Visi Pelayanan Kami</h2>
              <p className="section-subtitle max-w-2xl mx-auto">
                Membawa setiap orang percaya kepada pengenalan yang lebih dalam akan Firman Tuhan
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="card text-center">
                <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-3xl">📚</span>
                </div>
                <h3 className="text-xl font-bold mb-2">Studi Sistematis</h3>
                <p className="text-gray-600">Kurikulum terstruktur dari pemula hingga lanjut dengan pendekatan eksegesis yang benar.</p>
              </div>
              <div className="card text-center">
                <div className="w-16 h-16 bg-gold-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-3xl">🙏</span>
                </div>
                <h3 className="text-xl font-bold mb-2">Pembimbingan Personal</h3>
                <p className="text-gray-600">Didampingi pembimbing berpengalaman untuk pertumbuhan rohani yang berkesinambungan.</p>
              </div>
              <div className="card text-center">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-3xl">🤝</span>
                </div>
                <h3 className="text-xl font-bold mb-2">Komunitas Bertumbuh</h3>
                <p className="text-gray-600">Bersama komunitas yang saling menguatkan dan membangun dalam kasih Kristus.</p>
              </div>
            </div>
          </div>
        </section>

        {/* Tujuan Section */}
        <section className="py-20 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="section-title mb-6">Tujuan Pendalaman Alkitab</h2>
                <div className="space-y-4">
                  {[
                    'Memahami kebenaran Firman Tuhan secara komprehensif',
                    'Membangun fondasi iman yang kokoh dan berbuah',
                    'Menghasilkan karakter Kristus dalam kehidupan sehari-hari',
                    'Memperlengkapi untuk pelayanan dan kesaksian',
                    'Memperdalam hubungan pribadi dengan Tuhan',
                  ].map((item, idx) => (
                    <div key={idx} className="flex items-start gap-3">
                      <div className="w-6 h-6 bg-green-500 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                        <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                      </div>
                      <p className="text-gray-700 text-lg">{item}</p>
                    </div>
                  ))}
                </div>
              </div>
              <div className="bg-gradient-to-br from-primary-100 to-gold-100 rounded-2xl p-8">
                <div className="text-center">
                  <div className="text-5xl mb-4">✝️</div>
                  <blockquote className="font-serif text-xl text-gray-800 italic mb-4">
                    &ldquo;Firman-Mu itu pelita bagi kakiku dan terang bagi jalanku.&rdquo;
                  </blockquote>
                  <cite className="text-gray-600 font-medium">— Mazmur 119:105</cite>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Featured Programs */}
        <section className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="section-title">Program Unggulan</h2>
              <p className="section-subtitle">Pilih jalur belajar sesuai kebutuhan rohani Anda</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                { title: 'Dasar Iman', topic: 'Doktrin', level: 'Pemula', color: 'from-blue-500 to-blue-700', icon: '📖' },
                { title: 'Studi Kitab', topic: 'Kitab Alkitab', level: 'Menengah', color: 'from-green-500 to-green-700', icon: '📜' },
                { title: 'Pemuridan', topic: 'Pemuridan', level: 'Pemula', color: 'from-purple-500 to-purple-700', icon: '🌱' },
                { title: 'Karakter Kristen', topic: 'Karakter', level: 'Lanjut', color: 'from-gold-500 to-gold-700', icon: '⭐' },
              ].map((program, idx) => (
                <div key={idx} className="card group cursor-pointer">
                  <div className={`w-12 h-12 rounded-lg bg-gradient-to-br ${program.color} flex items-center justify-center mb-4`}>
                    <span className="text-2xl">{program.icon}</span>
                  </div>
                  <h3 className="font-bold text-lg mb-1">{program.title}</h3>
                  <p className="text-sm text-gray-500 mb-3">{program.topic}</p>
                  <span className="badge-blue text-xs">{program.level}</span>
                </div>
              ))}
            </div>
            <div className="text-center mt-8">
              <Link href="/program" className="btn-primary">Lihat Semua Program</Link>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 bg-gradient-to-r from-primary-700 to-primary-900 text-white">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-3xl md:text-4xl font-serif font-bold mb-4">
              Siap Memulai Perjalanan Iman Anda?
            </h2>
            <p className="text-lg text-gray-200 mb-8">
              Daftar sekarang dan akses seluruh materi pendalaman Alkitab. 
              Gratis untuk memulai!
            </p>
            <Link href="/register" className="btn-secondary text-lg px-10 py-4">
              Mulai Belajar Sekarang
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
