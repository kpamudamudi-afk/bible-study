'use client';
import { useState } from 'react';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';

export default function DoaPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    content: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    try {
      const res = await fetch('/api/prayers', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });
      
      if (res.ok) {
        setIsSuccess(true);
        setFormData({ name: '', email: '', phone: '', subject: '', content: '' });
      }
    } catch (error) {
      console.error('Error submitting prayer:', error);
    }
    setIsSubmitting(false);
  };

  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-gray-50">
        {/* Header */}
        <section className="bg-gradient-to-r from-primary-700 to-primary-900 text-white py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h1 className="text-4xl font-serif font-bold mb-4">Permintaan Doa</h1>
            <p className="text-lg text-gray-200 max-w-2xl mx-auto">
              &ldquo;Bertolong-tolonglah menanggung bebanmu! Demikianlah kamu memenuhi hukum Kristus.&rdquo;
              <br /><span className="text-sm text-gray-300">— Galatia 6:2</span>
            </p>
          </div>
        </section>

        {/* Prayer Form */}
        <section className="py-16">
          <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
            {isSuccess ? (
              <div className="text-center py-12">
                <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                  <svg className="w-10 h-10 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <h2 className="text-2xl font-bold text-gray-900 mb-2">Terima Kasih</h2>
                <p className="text-gray-600 mb-6">
                  Permintaan doa Anda telah kami terima. Tim pelayanan kami akan mendoakan pergumulan Anda.
                </p>
                <button onClick={() => setIsSuccess(false)} className="btn-primary">
                  Kirim Permintaan Lain
                </button>
              </div>
            ) : (
              <div className="card">
                <div className="text-center mb-8">
                  <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="text-3xl">🙏</span>
                  </div>
                  <h2 className="text-xl font-bold text-gray-900">Sampaikan Pergumulan Anda</h2>
                  <p className="text-sm text-gray-600 mt-1">
                    Kami siap mendoakan dan mendampingi Anda. Semua informasi dijaga kerahasiaannya.
                  </p>
                </div>
                
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Nama Lengkap *</label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="input-field"
                      placeholder="Masukkan nama Anda"
                    />
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                      <input
                        type="email"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="input-field"
                        placeholder="email@contoh.com"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Telepon/WhatsApp</label>
                      <input
                        type="tel"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        className="input-field"
                        placeholder="08xx-xxxx-xxxx"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Subjek Doa *</label>
                    <select
                      required
                      value={formData.subject}
                      onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                      className="input-field"
                    >
                      <option value="">Pilih subjek...</option>
                      <option value="Kesehatan">Kesehatan</option>
                      <option value="Pekerjaan">Pekerjaan/Karir</option>
                      <option value="Keluarga">Keluarga</option>
                      <option value="Pelayanan">Pelayanan</option>
                      <option value="Pertumbuhan Iman">Pertumbuhan Iman</option>
                      <option value="Hubungan">Hubungan</option>
                      <option value="Keuangan">Keuangan</option>
                      <option value="Pendidikan">Pendidikan</option>
                      <option value="Lainnya">Lainnya</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Isi Permintaan Doa *</label>
                    <textarea
                      required
                      rows={5}
                      value={formData.content}
                      onChange={(e) => setFormData({ ...formData, content: e.target.value })}
                      className="input-field resize-none"
                      placeholder="Ceritakan pergumulan atau permintaan doa Anda..."
                    ></textarea>
                  </div>

                  <div className="bg-blue-50 rounded-lg p-4 text-sm text-blue-700">
                    <p>💡 Semua informasi yang Anda sampaikan bersifat rahasia dan hanya dibaca oleh tim pelayanan doa kami.</p>
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="btn-primary w-full disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {isSubmitting ? 'Mengirim...' : 'Kirim Permintaan Doa'}
                  </button>
                </form>
              </div>
            )}
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
