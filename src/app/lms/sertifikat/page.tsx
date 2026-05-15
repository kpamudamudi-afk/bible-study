'use client';

const certificates = [
  { id: '1', className: 'Dasar-Dasar Iman Kristen (Angkatan 1)', certificateNo: 'BS-2026-00012', issuedAt: '30 April 2026', template: 'default' },
];

export default function SertifikatPage() {
  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-serif font-bold text-gray-900">Sertifikat</h1>
        <p className="text-gray-600 mt-1">Sertifikat penyelesaian kelas pendalaman Alkitab</p>
      </div>

      {certificates.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {certificates.map((cert) => (
            <div key={cert.id} className="bg-gradient-to-br from-gold-50 to-primary-50 rounded-2xl p-8 border-2 border-gold-200 relative overflow-hidden">
              {/* Decorative */}
              <div className="absolute top-0 right-0 w-32 h-32 bg-gold-200/30 rounded-full -translate-y-1/2 translate-x-1/2"></div>
              
              <div className="relative text-center">
                <div className="text-4xl mb-4">🏆</div>
                <h3 className="text-sm text-gold-700 font-medium uppercase tracking-wider mb-2">Sertifikat Penyelesaian</h3>
                <h2 className="text-xl font-serif font-bold text-gray-900 mb-4">{cert.className}</h2>
                
                <div className="space-y-1 text-sm text-gray-600 mb-6">
                  <p>No. Sertifikat: <span className="font-mono font-bold">{cert.certificateNo}</span></p>
                  <p>Diterbitkan: {cert.issuedAt}</p>
                </div>

                <div className="flex gap-2 justify-center">
                  <button className="bg-white text-primary-700 px-4 py-2 rounded-lg text-sm font-medium border border-primary-200 hover:bg-primary-50">
                    📥 Unduh PDF
                  </button>
                  <button className="bg-white text-gray-700 px-4 py-2 rounded-lg text-sm font-medium border border-gray-200 hover:bg-gray-50">
                    🔗 Verifikasi QR
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="text-center py-16">
          <div className="text-5xl mb-4">🎯</div>
          <h3 className="text-xl font-bold text-gray-900 mb-2">Belum Ada Sertifikat</h3>
          <p className="text-gray-600">Selesaikan kelas pendalaman untuk mendapatkan sertifikat.</p>
        </div>
      )}

      {/* Info */}
      <div className="mt-10 bg-blue-50 rounded-xl p-6 border border-blue-100">
        <h3 className="font-bold text-blue-900 mb-2">ℹ️ Tentang Sertifikat</h3>
        <ul className="text-sm text-blue-800 space-y-1">
          <li>• Sertifikat diterbitkan otomatis setelah menyelesaikan semua materi dan lulus kuis akhir.</li>
          <li>• Setiap sertifikat memiliki QR Code untuk verifikasi keaslian.</li>
          <li>• Sertifikat dapat diunduh dalam format PDF.</li>
        </ul>
      </div>
    </div>
  );
}
