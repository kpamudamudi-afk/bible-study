'use client';

export default function AdminModerasiPage() {
  const reportedComments = [
    { id: '1', user: 'Anonymous', content: 'Konten yang tidak pantas...', reason: 'Spam', discussion: 'Forum Umum', date: '15 Mei 2026' },
    { id: '2', user: 'User123', content: 'Link promosi tidak relevan...', reason: 'Off-topic', discussion: 'Diskusi Doktrin', date: '14 Mei 2026' },
  ];

  const pendingComments = [
    { id: '3', user: 'Budi S.', content: 'Saya ingin sharing pengalaman...', discussion: 'Sharing & Testimony', date: '15 Mei 2026' },
    { id: '4', user: 'Sari D.', content: 'Ada pertanyaan tentang bagian ini...', discussion: 'Studi Kejadian', date: '15 Mei 2026' },
  ];

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-serif font-bold text-gray-900">Moderasi</h1>
        <p className="text-gray-600 mt-1">Moderasi forum diskusi, komentar, dan laporan</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="stat-card">
          <p className="text-sm text-gray-500">Laporan Pending</p>
          <p className="text-3xl font-bold text-red-600">{reportedComments.length}</p>
        </div>
        <div className="stat-card">
          <p className="text-sm text-gray-500">Komentar Pending</p>
          <p className="text-3xl font-bold text-yellow-600">{pendingComments.length}</p>
        </div>
        <div className="stat-card">
          <p className="text-sm text-gray-500">Total Moderasi Bulan Ini</p>
          <p className="text-3xl font-bold text-green-600">23</p>
        </div>
      </div>

      {/* Reported */}
      <div className="card mb-8">
        <h3 className="font-bold text-red-800 mb-4">🚨 Laporan (Report)</h3>
        <div className="space-y-4">
          {reportedComments.map((comment) => (
            <div key={comment.id} className="bg-red-50 rounded-lg p-4 border border-red-100">
              <div className="flex justify-between items-start mb-2">
                <div>
                  <p className="text-sm font-medium text-gray-900">{comment.user}</p>
                  <p className="text-xs text-gray-500">{comment.discussion} | {comment.date}</p>
                </div>
                <span className="text-xs bg-red-100 text-red-700 px-2 py-1 rounded">Alasan: {comment.reason}</span>
              </div>
              <p className="text-sm text-gray-700 bg-white rounded p-3 mb-3">{comment.content}</p>
              <div className="flex gap-2">
                <button className="text-xs bg-green-100 text-green-700 px-3 py-1.5 rounded hover:bg-green-200">Abaikan Laporan</button>
                <button className="text-xs bg-red-100 text-red-700 px-3 py-1.5 rounded hover:bg-red-200">Hapus Komentar</button>
                <button className="text-xs bg-gray-100 text-gray-700 px-3 py-1.5 rounded hover:bg-gray-200">Ban User</button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Pending Comments */}
      <div className="card">
        <h3 className="font-bold text-yellow-800 mb-4">⏳ Komentar Menunggu Moderasi</h3>
        <div className="space-y-4">
          {pendingComments.map((comment) => (
            <div key={comment.id} className="bg-yellow-50 rounded-lg p-4 border border-yellow-100">
              <div className="flex justify-between items-start mb-2">
                <div>
                  <p className="text-sm font-medium text-gray-900">{comment.user}</p>
                  <p className="text-xs text-gray-500">{comment.discussion} | {comment.date}</p>
                </div>
              </div>
              <p className="text-sm text-gray-700 bg-white rounded p-3 mb-3">{comment.content}</p>
              <div className="flex gap-2">
                <button className="text-xs bg-green-100 text-green-700 px-3 py-1.5 rounded hover:bg-green-200">Setujui</button>
                <button className="text-xs bg-red-100 text-red-700 px-3 py-1.5 rounded hover:bg-red-200">Tolak</button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
