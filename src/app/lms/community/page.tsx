'use client';
import { useState } from 'react';

export default function CommunityPage() {
  const [activeTab, setActiveTab] = useState<'forum' | 'tanya' | 'prayer' | 'testimony'>('forum');

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-serif font-bold text-gray-900">Komunitas</h1>
        <p className="text-gray-600 mt-1">Forum diskusi, tanya jawab, prayer request, dan sharing testimony</p>
      </div>

      <div className="flex flex-wrap gap-2 mb-6">
        {[
          { id: 'forum' as const, label: '💬 Forum Diskusi' },
          { id: 'tanya' as const, label: '❓ Tanya Jawab' },
          { id: 'prayer' as const, label: '🙏 Prayer Request' },
          { id: 'testimony' as const, label: '✨ Testimony' },
        ].map(tab => (
          <button key={tab.id} onClick={() => setActiveTab(tab.id)}
            className={`px-4 py-2 rounded-lg text-sm font-medium ${activeTab === tab.id ? 'bg-primary-600 text-white' : 'bg-gray-100 text-gray-700'}`}>{tab.label}</button>
        ))}
      </div>

      {activeTab === 'forum' && (
        <div className="space-y-4">
          <div className="bg-white rounded-xl p-4 shadow-sm border">
            <textarea placeholder="Mulai diskusi baru..." className="w-full px-3 py-2 border rounded-lg outline-none resize-none text-sm" rows={2} />
            <div className="flex justify-end mt-2"><button className="px-4 py-2 bg-primary-600 text-white rounded-lg text-sm">Posting</button></div>
          </div>
          {[
            { author: 'Budi S.', content: 'Bagaimana menerapkan Roma 12:2 dalam kehidupan sehari-hari?', replies: 8, time: '2 jam lalu', pinned: true },
            { author: 'Rina M.', content: 'Sharing: Metode SOAP untuk saat teduh yang lebih bermakna', replies: 12, time: '5 jam lalu', pinned: false },
            { author: 'Andi P.', content: 'Ada yang bisa jelaskan konteks historis Surat Efesus?', replies: 5, time: '1 hari lalu', pinned: false },
          ].map((post, idx) => (
            <div key={idx} className={`bg-white rounded-xl p-5 shadow-sm border ${post.pinned ? 'border-l-4 border-l-gold-500' : ''}`}>
              {post.pinned && <span className="text-xs bg-gold-100 text-gold-700 px-2 py-0.5 rounded mb-2 inline-block">📌 Pinned</span>}
              <div className="flex items-center gap-3 mb-2">
                <div className="w-8 h-8 bg-primary-100 rounded-full flex items-center justify-center"><span className="text-xs font-bold text-primary-700">{post.author[0]}</span></div>
                <div><p className="text-sm font-medium">{post.author}</p><p className="text-xs text-gray-400">{post.time}</p></div>
              </div>
              <p className="text-sm text-gray-700 mb-3">{post.content}</p>
              <div className="flex gap-3 text-xs text-gray-500"><span>💬 {post.replies} balasan</span><button className="hover:text-primary-600">Balas</button><button className="hover:text-primary-600">❤️ Amin</button></div>
            </div>
          ))}
        </div>
      )}

      {activeTab === 'tanya' && (
        <div className="space-y-4">
          <div className="bg-blue-50 rounded-xl p-4 border border-blue-200">
            <h4 className="font-medium text-blue-800 mb-2">Ajukan Pertanyaan</h4>
            <input type="text" placeholder="Tulis pertanyaan Anda..." className="w-full px-3 py-2 border rounded-lg text-sm outline-none mb-2" />
            <div className="flex justify-end"><button className="px-4 py-2 bg-blue-600 text-white rounded-lg text-sm">Tanya</button></div>
          </div>
          {[
            { question: 'Apa perbedaan antara pembenaran dan pengudusan?', author: 'Sari D.', answered: true, answeredBy: 'Pdt. Yohanes' },
            { question: 'Bagaimana cara efektif menghafal ayat Alkitab?', author: 'David L.', answered: true, answeredBy: 'Ibu Maria' },
            { question: 'Apa itu dispensasionalisme?', author: 'Andi P.', answered: false, answeredBy: '' },
          ].map((q, idx) => (
            <div key={idx} className="bg-white rounded-xl p-5 shadow-sm border">
              <div className="flex justify-between items-start mb-2">
                <h4 className="font-medium text-gray-900">{q.question}</h4>
                {q.answered ? <span className="text-xs bg-green-100 text-green-700 px-2 py-1 rounded-full">✓ Dijawab</span> : <span className="text-xs bg-yellow-100 text-yellow-700 px-2 py-1 rounded-full">Menunggu</span>}
              </div>
              <p className="text-xs text-gray-500">Ditanya oleh {q.author}{q.answered && ` | Dijawab oleh ${q.answeredBy}`}</p>
            </div>
          ))}
        </div>
      )}

      {activeTab === 'prayer' && (
        <div className="space-y-4">
          <div className="bg-purple-50 rounded-xl p-4 border border-purple-200">
            <h4 className="font-medium text-purple-800 mb-2">🙏 Sampaikan Pokok Doa</h4>
            <textarea placeholder="Bagikan pergumulan yang perlu didoakan..." className="w-full px-3 py-2 border rounded-lg text-sm outline-none resize-none mb-2" rows={2} />
            <div className="flex justify-end"><button className="px-4 py-2 bg-purple-600 text-white rounded-lg text-sm">Kirim</button></div>
          </div>
          {[
            { author: 'Andi P.', request: 'Mohon didoakan kekuatan iman dalam menghadapi tekanan di kampus', prayers: 12, time: '3 jam lalu' },
            { author: 'Sari D.', request: 'Kesembuhan orang tua yang sedang sakit', prayers: 18, time: '1 hari lalu' },
            { author: 'David L.', request: 'Hikmat dalam mencari pekerjaan baru', prayers: 8, time: '2 hari lalu' },
          ].map((pr, idx) => (
            <div key={idx} className="bg-white rounded-xl p-5 shadow-sm border">
              <div className="flex items-center gap-3 mb-2">
                <div className="w-8 h-8 bg-purple-100 rounded-full flex items-center justify-center"><span className="text-xs font-bold text-purple-700">{pr.author[0]}</span></div>
                <div><p className="text-sm font-medium">{pr.author}</p><p className="text-xs text-gray-400">{pr.time}</p></div>
              </div>
              <p className="text-sm text-gray-700 mb-3">{pr.request}</p>
              <button className="text-xs bg-purple-100 text-purple-700 px-3 py-1.5 rounded-lg hover:bg-purple-200">🙏 Doakan ({pr.prayers})</button>
            </div>
          ))}
        </div>
      )}

      {activeTab === 'testimony' && (
        <div className="space-y-4">
          <div className="bg-gold-50 rounded-xl p-4 border border-gold-200">
            <h4 className="font-medium text-gold-800 mb-2">✨ Bagikan Kesaksian</h4>
            <textarea placeholder="Ceritakan apa yang Tuhan kerjakan dalam hidup Anda..." className="w-full px-3 py-2 border rounded-lg text-sm outline-none resize-none mb-2" rows={3} />
            <div className="flex justify-end"><button className="px-4 py-2 bg-gold-500 text-white rounded-lg text-sm">Bagikan</button></div>
          </div>
          {[
            { author: 'Rina M.', content: 'Puji Tuhan! Setelah 6 bulan mengikuti Bible Study ini, hubungan saya dengan Tuhan semakin intim. Saat teduh menjadi waktu yang paling saya nantikan setiap hari.', time: '2 hari lalu', likes: 24 },
            { author: 'Budi S.', content: 'Melalui pemuridan ini, Tuhan memulihkan hubungan saya dengan keluarga yang sudah bertahun-tahun retak. Segala kemuliaan bagi Tuhan!', time: '5 hari lalu', likes: 31 },
          ].map((t, idx) => (
            <div key={idx} className="bg-white rounded-xl p-5 shadow-sm border border-gold-100">
              <div className="flex items-center gap-3 mb-2">
                <div className="w-8 h-8 bg-gold-100 rounded-full flex items-center justify-center"><span className="text-xs font-bold text-gold-700">{t.author[0]}</span></div>
                <div><p className="text-sm font-medium">{t.author}</p><p className="text-xs text-gray-400">{t.time}</p></div>
              </div>
              <p className="text-sm text-gray-700 mb-3">{t.content}</p>
              <button className="text-xs text-gold-600 hover:underline">❤️ {t.likes} Amin</button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
