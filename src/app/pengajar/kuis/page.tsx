'use client';
import { useState } from 'react';

export default function PengajarKuisPage() {
  const [activeTab, setActiveTab] = useState<'kuis' | 'tugas'>('kuis');
  const [quizType, setQuizType] = useState('pilihan-ganda');

  return (
    <div>
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-serif font-bold text-gray-900">Kuis & Tugas</h1>
          <p className="text-gray-600 mt-1">Buat evaluasi pembelajaran untuk peserta</p>
        </div>
        <div className="flex gap-2">
          <button onClick={() => setActiveTab('kuis')} className={`px-4 py-2 rounded-lg text-sm font-medium ${activeTab === 'kuis' ? 'bg-blue-600 text-white' : 'bg-gray-100'}`}>Buat Kuis</button>
          <button onClick={() => setActiveTab('tugas')} className={`px-4 py-2 rounded-lg text-sm font-medium ${activeTab === 'tugas' ? 'bg-blue-600 text-white' : 'bg-gray-100'}`}>Buat Tugas</button>
        </div>
      </div>

      {activeTab === 'kuis' ? (
        <div className="space-y-6">
          <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
            <h3 className="font-bold text-gray-900 mb-4">Buat Kuis Baru</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
              <input type="text" placeholder="Judul Kuis" className="w-full px-4 py-3 border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-blue-500" />
              <select className="w-full px-4 py-3 border border-gray-300 rounded-lg outline-none">
                <option value="">Pilih Kelas...</option>
                <option>Dasar-Dasar Iman Kristen</option>
                <option>Studi Kitab Kejadian</option>
                <option>Pemuridan Level 1</option>
              </select>
              <input type="number" placeholder="Passing Score (%)" defaultValue={70} className="w-full px-4 py-3 border border-gray-300 rounded-lg outline-none" />
              <input type="number" placeholder="Batas Waktu (menit)" className="w-full px-4 py-3 border border-gray-300 rounded-lg outline-none" />
            </div>

            <h4 className="font-semibold text-gray-800 mb-3">Jenis Kuis</h4>
            <div className="grid grid-cols-2 md:grid-cols-5 gap-3 mb-6">
              {[
                { id: 'pilihan-ganda', label: 'Pilihan Ganda', icon: '🔘' },
                { id: 'essay', label: 'Essay Refleksi', icon: '📝' },
                { id: 'benar-salah', label: 'Benar/Salah', icon: '✅' },
                { id: 'matching', label: 'Matching Ayat', icon: '🔗' },
                { id: 'tebak-tokoh', label: 'Tebak Tokoh', icon: '👤' },
              ].map(type => (
                <button key={type.id} onClick={() => setQuizType(type.id)}
                  className={`p-3 rounded-lg text-center border-2 transition-all ${quizType === type.id ? 'border-blue-500 bg-blue-50' : 'border-gray-200 hover:border-blue-300'}`}>
                  <span className="text-2xl block mb-1">{type.icon}</span>
                  <span className="text-xs font-medium">{type.label}</span>
                </button>
              ))}
            </div>

            {/* Question Builder */}
            <div className="border border-gray-200 rounded-lg p-4 mb-4">
              <div className="flex justify-between items-center mb-3">
                <h4 className="font-medium text-gray-800">Soal #1</h4>
                <span className="text-xs bg-blue-100 text-blue-700 px-2 py-1 rounded">{quizType === 'pilihan-ganda' ? 'Pilihan Ganda' : quizType === 'essay' ? 'Essay' : quizType === 'benar-salah' ? 'Benar/Salah' : quizType === 'matching' ? 'Matching Ayat' : 'Tebak Tokoh'}</span>
              </div>
              <textarea placeholder="Tulis pertanyaan..." className="w-full px-4 py-3 border border-gray-300 rounded-lg outline-none mb-3 resize-none" rows={2} />
              
              {quizType === 'pilihan-ganda' && (
                <div className="space-y-2">
                  {['A', 'B', 'C', 'D'].map(opt => (
                    <div key={opt} className="flex items-center gap-2">
                      <input type="radio" name="answer" className="w-4 h-4" />
                      <span className="text-sm font-medium w-6">{opt}.</span>
                      <input type="text" placeholder={`Opsi ${opt}`} className="flex-1 px-3 py-2 border border-gray-300 rounded-lg text-sm outline-none" />
                    </div>
                  ))}
                </div>
              )}
              {quizType === 'benar-salah' && (
                <div className="flex gap-4">
                  <label className="flex items-center gap-2"><input type="radio" name="tf" /> <span>Benar</span></label>
                  <label className="flex items-center gap-2"><input type="radio" name="tf" /> <span>Salah</span></label>
                </div>
              )}
              {quizType === 'matching' && (
                <div className="grid grid-cols-2 gap-4">
                  <div><p className="text-xs font-medium mb-2">Ayat</p><input placeholder="Yohanes 3:16" className="w-full px-3 py-2 border rounded-lg text-sm outline-none mb-2" /><input placeholder="Roma 8:28" className="w-full px-3 py-2 border rounded-lg text-sm outline-none" /></div>
                  <div><p className="text-xs font-medium mb-2">Isi Ayat</p><input placeholder="Karena begitu besar kasih Allah..." className="w-full px-3 py-2 border rounded-lg text-sm outline-none mb-2" /><input placeholder="Kita tahu sekarang, bahwa Allah turut bekerja..." className="w-full px-3 py-2 border rounded-lg text-sm outline-none" /></div>
                </div>
              )}
              {quizType === 'tebak-tokoh' && (
                <div className="space-y-2">
                  <textarea placeholder="Deskripsi/petunjuk tokoh Alkitab..." className="w-full px-3 py-2 border rounded-lg text-sm outline-none resize-none" rows={2} />
                  <input type="text" placeholder="Jawaban: (nama tokoh)" className="w-full px-3 py-2 border rounded-lg text-sm outline-none" />
                </div>
              )}
              {quizType === 'essay' && (
                <div className="bg-gray-50 p-3 rounded-lg text-sm text-gray-600">
                  <p>Peserta akan menulis jawaban essay. Anda bisa memberi panduan:</p>
                  <input type="text" placeholder="Petunjuk untuk peserta (opsional)" className="w-full px-3 py-2 border rounded-lg text-sm outline-none mt-2" />
                  <input type="number" placeholder="Minimum kata" className="w-full px-3 py-2 border rounded-lg text-sm outline-none mt-2" />
                </div>
              )}
            </div>

            <button className="text-sm text-blue-600 font-medium hover:underline mb-4">+ Tambah Soal Lain</button>

            <div className="flex gap-2">
              <button className="px-6 py-3 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700">Simpan Kuis</button>
              <button className="px-6 py-3 bg-gray-200 text-gray-700 rounded-lg font-semibold hover:bg-gray-300">Preview</button>
            </div>
          </div>
        </div>
      ) : (
        <div className="space-y-6">
          <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
            <h3 className="font-bold text-gray-900 mb-4">Buat Tugas Baru</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
              <input type="text" placeholder="Judul Tugas" className="w-full px-4 py-3 border border-gray-300 rounded-lg outline-none" />
              <select className="w-full px-4 py-3 border border-gray-300 rounded-lg outline-none">
                <option value="">Pilih Kelas...</option>
                <option>Dasar-Dasar Iman Kristen</option>
                <option>Studi Kitab Kejadian</option>
              </select>
            </div>

            <h4 className="font-semibold text-gray-800 mb-3">Jenis Tugas</h4>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-6">
              {[
                { id: 'jurnal', label: 'Jurnal Refleksi', icon: '📔', desc: 'Peserta menulis refleksi pribadi' },
                { id: 'ringkasan', label: 'Ringkasan Kitab', icon: '📖', desc: 'Merangkum isi kitab Alkitab' },
                { id: 'hafalan', label: 'Hafalan Ayat', icon: '🧠', desc: 'Menghafal ayat-ayat pilihan' },
                { id: 'video', label: 'Video Kesaksian', icon: '🎬', desc: 'Merekam kesaksian pribadi' },
              ].map(type => (
                <div key={type.id} className="p-4 rounded-lg border-2 border-gray-200 hover:border-blue-300 cursor-pointer text-center">
                  <span className="text-3xl block mb-2">{type.icon}</span>
                  <p className="text-sm font-medium">{type.label}</p>
                  <p className="text-xs text-gray-500 mt-1">{type.desc}</p>
                </div>
              ))}
            </div>

            <textarea placeholder="Deskripsi tugas dan instruksi untuk peserta..." className="w-full px-4 py-3 border border-gray-300 rounded-lg outline-none resize-none mb-4" rows={4} />
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
              <div>
                <label className="text-sm font-medium text-gray-700 block mb-1">Deadline</label>
                <input type="datetime-local" className="w-full px-4 py-3 border border-gray-300 rounded-lg outline-none" />
              </div>
              <div>
                <label className="text-sm font-medium text-gray-700 block mb-1">Poin Maksimal</label>
                <input type="number" defaultValue={100} className="w-full px-4 py-3 border border-gray-300 rounded-lg outline-none" />
              </div>
            </div>

            <div className="flex gap-2">
              <button className="px-6 py-3 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700">Publish Tugas</button>
              <button className="px-6 py-3 bg-gray-200 text-gray-700 rounded-lg font-semibold hover:bg-gray-300">Simpan Draft</button>
            </div>
          </div>
        </div>
      )}

      {/* Existing Quizzes */}
      <div className="mt-8 bg-white rounded-xl p-6 shadow-sm border border-gray-100">
        <h3 className="font-bold text-gray-900 mb-4">Kuis & Tugas Aktif</h3>
        <div className="space-y-3">
          {[
            { title: 'Kuis Bab 7: Doktrin Keselamatan', type: 'Pilihan Ganda', class: 'Dasar Iman', submissions: 38, deadline: '20 Mei 2026' },
            { title: 'Essay: Refleksi Kejadian 12', type: 'Essay Refleksi', class: 'Studi Kejadian', submissions: 22, deadline: '18 Mei 2026' },
            { title: 'Hafalan: Mazmur 23', type: 'Hafalan Ayat', class: 'Pemuridan L1', submissions: 15, deadline: '22 Mei 2026' },
            { title: 'Matching: Ayat & Tokoh PL', type: 'Matching', class: 'Studi Kejadian', submissions: 28, deadline: '19 Mei 2026' },
          ].map((item, idx) => (
            <div key={idx} className="flex items-center justify-between py-3 border-b border-gray-50 last:border-0">
              <div>
                <p className="text-sm font-medium text-gray-900">{item.title}</p>
                <p className="text-xs text-gray-500">{item.type} | {item.class} | Deadline: {item.deadline}</p>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-xs bg-blue-100 text-blue-700 px-2 py-1 rounded">{item.submissions} submit</span>
                <button className="text-xs text-blue-600 hover:underline">Edit</button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
