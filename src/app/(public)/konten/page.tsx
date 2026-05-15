import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';

const contentItems = [
  { id: '1', title: 'Renungan: Kasih yang Sempurna', type: 'renungan', excerpt: '1 Korintus 13:4 - Kasih itu sabar, kasih itu murah hati...', author: 'Pdt. Yohanes', date: '15 Mei 2026', icon: '🙏' },
  { id: '2', title: 'Memahami Pengampunan Ilahi', type: 'artikel', excerpt: 'Pengampunan adalah inti dari Injil Kristus yang membawa pemulihan...', author: 'Ibu Maria', date: '14 Mei 2026', icon: '📝' },
  { id: '3', title: 'Sejarah Gereja Mula-mula', type: 'video', excerpt: 'Video pembelajaran tentang lahirnya gereja dan penyebaran Injil di abad pertama.', author: 'Tim Bible Study', date: '13 Mei 2026', icon: '🎬' },
  { id: '4', title: 'Doa & Penyembahan', type: 'audio', excerpt: 'Audio teaching tentang prinsip doa yang efektif dan penyembahan sejati.', author: 'Tim Worship', date: '12 Mei 2026', icon: '🎧' },
  { id: '5', title: 'Peta Perjalanan Paulus', type: 'bacaan', excerpt: 'Rasul Paulus melakukan tiga perjalanan misi yang mengubah dunia...', author: 'Pdt. Yohanes', date: '11 Mei 2026', icon: '📖' },
  { id: '6', title: 'Renungan: Iman Abraham', type: 'renungan', excerpt: 'Kejadian 15:6 - Abraham percaya kepada TUHAN, lalu hal itu diperhitungkan kepadanya sebagai kebenaran.', author: 'Pdt. Daniel', date: '10 Mei 2026', icon: '🙏' },
  { id: '7', title: 'Buah Roh Kudus', type: 'artikel', excerpt: 'Galatia 5:22-23 mengajarkan tentang buah Roh yang harus nampak dalam kehidupan orang percaya.', author: 'Ibu Esther', date: '9 Mei 2026', icon: '📝' },
  { id: '8', title: 'Khotbah di Bukit', type: 'video', excerpt: 'Video penjelasan mendalam tentang Khotbah di Bukit (Matius 5-7).', author: 'Pdt. Yohanes', date: '8 Mei 2026', icon: '🎬' },
];

const filterTypes = ['Semua', 'Renungan', 'Artikel', 'Video', 'Audio', 'Bacaan'];

export default function KontenPage() {
  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-gray-50">
        {/* Header */}
        <section className="bg-gradient-to-r from-primary-700 to-primary-900 text-white py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h1 className="text-4xl font-serif font-bold mb-4">Konten Rohani</h1>
            <p className="text-lg text-gray-200 max-w-2xl">
              Renungan harian, artikel rohani, video, audio, dan bahan bacaan untuk 
              memperkaya kehidupan rohani Anda setiap hari.
            </p>
          </div>
        </section>

        {/* Content Grid */}
        <section className="py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            {/* Filter Tabs */}
            <div className="flex flex-wrap gap-2 mb-8">
              {filterTypes.map((type, idx) => (
                <button
                  key={type}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                    idx === 0 
                      ? 'bg-primary-600 text-white' 
                      : 'bg-white text-gray-700 hover:bg-primary-50 border border-gray-200'
                  }`}
                >
                  {type}
                </button>
              ))}
            </div>

            {/* Featured Content */}
            <div className="bg-gradient-to-r from-primary-50 to-gold-50 rounded-2xl p-8 mb-10 border border-primary-100">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
                <div>
                  <span className="badge-gold text-xs mb-2">Renungan Hari Ini</span>
                  <h2 className="text-2xl font-serif font-bold text-gray-900 mt-2 mb-3">
                    Kasih yang Sempurna
                  </h2>
                  <p className="text-gray-600 mb-4">
                    &ldquo;Kasih itu sabar; kasih itu murah hati; ia tidak cemburu. Ia tidak memegahkan diri 
                    dan tidak sombong.&rdquo; — 1 Korintus 13:4
                  </p>
                  <p className="text-sm text-gray-500">Oleh Pdt. Yohanes | 15 Mei 2026</p>
                </div>
                <div className="flex justify-center">
                  <div className="w-48 h-48 bg-gradient-to-br from-primary-200 to-gold-200 rounded-full flex items-center justify-center">
                    <span className="text-6xl">❤️</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Content Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {contentItems.map((item) => (
                <article key={item.id} className="card group cursor-pointer">
                  <div className="flex items-center gap-2 mb-3">
                    <span className="text-2xl">{item.icon}</span>
                    <span className="text-xs text-gray-500 capitalize bg-gray-100 px-2 py-1 rounded">{item.type}</span>
                  </div>
                  <h3 className="font-bold text-lg mb-2 group-hover:text-primary-600 transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-sm text-gray-600 mb-4 line-clamp-2">{item.excerpt}</p>
                  <div className="flex items-center justify-between text-xs text-gray-500">
                    <span>{item.author}</span>
                    <span>{item.date}</span>
                  </div>
                </article>
              ))}
            </div>

            {/* Load More */}
            <div className="text-center mt-10">
              <button className="btn-outline">Muat Lebih Banyak</button>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
