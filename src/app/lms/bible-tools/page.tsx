'use client';
import { useState } from 'react';

export default function BibleToolsPage() {
  const [activeTab, setActiveTab] = useState<'search' | 'parallel' | 'map' | 'timeline' | 'characters'>('search');
  const [searchQuery, setSearchQuery] = useState('');

  const bibleBooks = ['Kejadian', 'Keluaran', 'Imamat', 'Bilangan', 'Ulangan', 'Yosua', 'Hakim-Hakim', 'Rut', 'Mazmur', 'Amsal', 'Yesaya', 'Yeremia', 'Matius', 'Markus', 'Lukas', 'Yohanes', 'Kisah Rasul', 'Roma', 'Korintus', 'Galatia', 'Efesus', 'Filipi', 'Kolose', 'Wahyu'];

  const characters = [
    { name: 'Abraham', period: 'Bapa Leluhur', desc: 'Bapa orang beriman, dipanggil Tuhan dari Ur-Kasdim', books: 'Kejadian 12-25' },
    { name: 'Musa', period: 'Keluaran', desc: 'Pemimpin Israel keluar dari Mesir, menerima 10 Perintah Allah', books: 'Keluaran - Ulangan' },
    { name: 'Daud', period: 'Kerajaan', desc: 'Raja Israel, penulis Mazmur, "seorang yang berkenan di hati Allah"', books: '1-2 Samuel, Mazmur' },
    { name: 'Elia', period: 'Nabi', desc: 'Nabi besar yang melawan nabi-nabi Baal di Gunung Karmel', books: '1-2 Raja-raja' },
    { name: 'Yesus Kristus', period: 'Perjanjian Baru', desc: 'Anak Allah, Juruselamat dunia', books: 'Matius - Wahyu' },
    { name: 'Paulus', period: 'Rasul', desc: 'Rasul untuk bangsa-bangsa lain, penulis 13 surat PB', books: 'Kisah Rasul, Surat-surat' },
  ];

  const timeline = [
    { era: 'Penciptaan', year: '~4000 SM', event: 'Allah menciptakan langit dan bumi', color: 'bg-green-500' },
    { era: 'Air Bah', year: '~2300 SM', event: 'Nuh dan air bah besar', color: 'bg-blue-500' },
    { era: 'Bapa Leluhur', year: '~2000 SM', event: 'Abraham dipanggil Allah', color: 'bg-yellow-500' },
    { era: 'Keluaran', year: '~1450 SM', event: 'Israel keluar dari Mesir', color: 'bg-red-500' },
    { era: 'Kerajaan', year: '~1000 SM', event: 'Daud menjadi raja Israel', color: 'bg-purple-500' },
    { era: 'Pembuangan', year: '586 SM', event: 'Yerusalem dihancurkan Babel', color: 'bg-gray-500' },
    { era: 'Kelahiran Kristus', year: '~4 SM', event: 'Yesus lahir di Betlehem', color: 'bg-gold-500' },
    { era: 'Salib & Kebangkitan', year: '~30 M', event: 'Yesus disalibkan dan bangkit', color: 'bg-red-600' },
    { era: 'Gereja Mula-mula', year: '~33 M', event: 'Hari Pentakosta, lahirnya gereja', color: 'bg-indigo-500' },
  ];

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-serif font-bold text-gray-900">Bible Study Tools</h1>
        <p className="text-gray-600 mt-1">Alat bantu pendalaman Alkitab: search, parallel, peta, timeline, tokoh</p>
      </div>

      {/* Tabs */}
      <div className="flex flex-wrap gap-2 mb-6">
        {[
          { id: 'search' as const, label: '🔍 Cari Ayat', },
          { id: 'parallel' as const, label: '📖 Parallel Bible' },
          { id: 'map' as const, label: '🗺️ Peta Alkitab' },
          { id: 'timeline' as const, label: '📅 Timeline' },
          { id: 'characters' as const, label: '👤 Tokoh Alkitab' },
        ].map(tab => (
          <button key={tab.id} onClick={() => setActiveTab(tab.id)}
            className={`px-4 py-2 rounded-lg text-sm font-medium ${activeTab === tab.id ? 'bg-primary-600 text-white' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'}`}>{tab.label}</button>
        ))}
      </div>

      {activeTab === 'search' && (
        <div className="space-y-6">
          <div className="bg-white rounded-xl p-6 shadow-sm border">
            <h3 className="font-bold text-gray-900 mb-4">Cari Ayat Alkitab</h3>
            <div className="flex gap-2 mb-4">
              <input type="text" value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} placeholder="Ketik referensi (Yohanes 3:16) atau kata kunci..." className="flex-1 px-4 py-3 border rounded-lg outline-none focus:ring-2 focus:ring-primary-500" />
              <button className="px-6 py-3 bg-primary-600 text-white rounded-lg font-medium hover:bg-primary-700">Cari</button>
            </div>
            <div className="flex flex-wrap gap-2 mb-4">
              <p className="text-xs text-gray-500 w-full">Kitab Populer:</p>
              {bibleBooks.slice(0, 12).map(b => (
                <button key={b} className="text-xs px-2 py-1 bg-gray-100 rounded-full hover:bg-primary-100">{b}</button>
              ))}
            </div>
            {/* Sample Result */}
            <div className="bg-yellow-50 rounded-lg p-4 border border-yellow-200">
              <p className="text-xs text-yellow-600 mb-1">Yohanes 3:16 (TB)</p>
              <p className="text-gray-800 font-serif">&ldquo;Karena begitu besar kasih Allah akan dunia ini, sehingga Ia telah mengaruniakan Anak-Nya yang tunggal, supaya setiap orang yang percaya kepada-Nya tidak binasa, melainkan beroleh hidup yang kekal.&rdquo;</p>
              <div className="mt-2 flex gap-2">
                <button className="text-xs bg-yellow-200 text-yellow-800 px-2 py-1 rounded">📌 Bookmark</button>
                <button className="text-xs bg-yellow-200 text-yellow-800 px-2 py-1 rounded">📝 Catatan</button>
                <button className="text-xs bg-yellow-200 text-yellow-800 px-2 py-1 rounded">🔗 Tafsiran</button>
              </div>
            </div>
          </div>

          {/* Simple Commentary */}
          <div className="bg-white rounded-xl p-6 shadow-sm border">
            <h3 className="font-bold text-gray-900 mb-3">Tafsiran Sederhana</h3>
            <div className="bg-blue-50 rounded-lg p-4 border border-blue-100">
              <p className="text-sm text-gray-700"><strong>Yohanes 3:16</strong> — Ayat ini sering disebut "Injil dalam miniatur". Menjelaskan motivasi Allah (kasih), tindakan-Nya (mengaruniakan Anak), syaratnya (percaya), dan hasilnya (hidup kekal). Konteks: percakapan Yesus dengan Nikodemus tentang kelahiran baru.</p>
            </div>
          </div>
        </div>
      )}

      {activeTab === 'parallel' && (
        <div className="bg-white rounded-xl p-6 shadow-sm border">
          <h3 className="font-bold text-gray-900 mb-4">Parallel Bible - Bandingkan Terjemahan</h3>
          <div className="flex gap-4 mb-4">
            <select className="px-3 py-2 border rounded-lg text-sm outline-none"><option>TB (Terjemahan Baru)</option><option>BIS</option><option>KJV</option><option>NIV</option></select>
            <select className="px-3 py-2 border rounded-lg text-sm outline-none"><option>BIS (Bahasa Indonesia Sehari-hari)</option><option>TB</option><option>KJV</option><option>NIV</option></select>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-gray-50 rounded-lg p-4 border">
              <p className="text-xs font-bold text-gray-500 mb-2">TB - Yohanes 3:16</p>
              <p className="text-sm font-serif">&ldquo;Karena begitu besar kasih Allah akan dunia ini, sehingga Ia telah mengaruniakan Anak-Nya yang tunggal, supaya setiap orang yang percaya kepada-Nya tidak binasa, melainkan beroleh hidup yang kekal.&rdquo;</p>
            </div>
            <div className="bg-gray-50 rounded-lg p-4 border">
              <p className="text-xs font-bold text-gray-500 mb-2">BIS - Yohanes 3:16</p>
              <p className="text-sm font-serif">&ldquo;Sebab Allah begitu mengasihi manusia di dunia ini, sehingga Ia memberikan Anak-Nya yang tunggal, supaya setiap orang yang percaya kepada-Nya tidak binasa, melainkan mendapat hidup sejati dan kekal.&rdquo;</p>
            </div>
          </div>
        </div>
      )}

      {activeTab === 'map' && (
        <div className="bg-white rounded-xl p-6 shadow-sm border">
          <h3 className="font-bold text-gray-900 mb-4">Peta Alkitab</h3>
          <div className="bg-gradient-to-br from-yellow-50 to-blue-50 rounded-xl p-8 border border-gray-200 text-center min-h-[400px] flex flex-col items-center justify-center">
            <span className="text-6xl mb-4">🗺️</span>
            <h4 className="text-xl font-bold text-gray-900 mb-2">Peta Tanah Perjanjian</h4>
            <p className="text-sm text-gray-600 max-w-md">Wilayah penting: Yerusalem, Betlehem, Nazaret, Kapernaum, Galilea, Samaria, Yordan, Laut Mati, Gunung Sinai</p>
            <div className="grid grid-cols-3 gap-3 mt-6 text-xs">
              {['Yerusalem', 'Betlehem', 'Nazaret', 'Kapernaum', 'Galilea', 'Samaria', 'Sungai Yordan', 'Laut Mati', 'Gunung Sinai'].map(place => (
                <span key={place} className="bg-white px-3 py-2 rounded-lg border shadow-sm">{place}</span>
              ))}
            </div>
          </div>
        </div>
      )}

      {activeTab === 'timeline' && (
        <div className="bg-white rounded-xl p-6 shadow-sm border">
          <h3 className="font-bold text-gray-900 mb-6">Timeline Alkitab</h3>
          <div className="relative">
            <div className="absolute left-6 top-0 bottom-0 w-0.5 bg-gray-200"></div>
            <div className="space-y-6">
              {timeline.map((item, idx) => (
                <div key={idx} className="flex items-start gap-4 ml-2">
                  <div className={`w-9 h-9 ${item.color} rounded-full flex items-center justify-center flex-shrink-0 z-10 border-4 border-white shadow`}>
                    <span className="text-white text-xs font-bold">{idx + 1}</span>
                  </div>
                  <div className="bg-gray-50 rounded-lg p-4 border flex-1">
                    <div className="flex justify-between items-center mb-1">
                      <span className="font-bold text-gray-900 text-sm">{item.era}</span>
                      <span className="text-xs text-gray-500">{item.year}</span>
                    </div>
                    <p className="text-sm text-gray-600">{item.event}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {activeTab === 'characters' && (
        <div className="bg-white rounded-xl p-6 shadow-sm border">
          <h3 className="font-bold text-gray-900 mb-4">Tokoh-Tokoh Alkitab</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {characters.map((c, idx) => (
              <div key={idx} className="border rounded-xl p-4 hover:shadow-md transition-shadow">
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-10 h-10 bg-primary-100 rounded-full flex items-center justify-center"><span className="font-bold text-primary-700">{c.name[0]}</span></div>
                  <div><p className="font-bold text-sm">{c.name}</p><p className="text-xs text-gray-500">{c.period}</p></div>
                </div>
                <p className="text-sm text-gray-600 mb-2">{c.desc}</p>
                <p className="text-xs text-primary-600">📖 {c.books}</p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
