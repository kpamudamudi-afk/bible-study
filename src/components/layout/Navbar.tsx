'use client';
import Link from 'next/link';
import { useState } from 'react';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="bg-white/95 backdrop-blur-md shadow-sm sticky top-0 z-50 border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2">
            <div className="w-10 h-10 bg-gradient-to-br from-primary-600 to-primary-800 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-lg">B</span>
            </div>
            <span className="font-serif font-bold text-xl text-gray-900">Bible Study</span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-6">
            <Link href="/" className="text-gray-700 hover:text-primary-600 font-medium transition-colors">Beranda</Link>
            <Link href="/program" className="text-gray-700 hover:text-primary-600 font-medium transition-colors">Program</Link>
            <Link href="/konten" className="text-gray-700 hover:text-primary-600 font-medium transition-colors">Konten</Link>
            <Link href="/komunitas" className="text-gray-700 hover:text-primary-600 font-medium transition-colors">Komunitas</Link>
            <Link href="/doa" className="text-gray-700 hover:text-primary-600 font-medium transition-colors">Doa</Link>
            <Link href="/login" className="btn-outline text-sm px-4 py-2">Masuk</Link>
            <Link href="/register" className="btn-primary text-sm px-4 py-2">Daftar</Link>
          </div>

          {/* Mobile menu button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-2 rounded-lg hover:bg-gray-100"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {isOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile Navigation */}
      {isOpen && (
        <div className="md:hidden bg-white border-t border-gray-100 py-4">
          <div className="flex flex-col gap-2 px-4">
            <Link href="/" className="py-2 text-gray-700 hover:text-primary-600 font-medium">Beranda</Link>
            <Link href="/program" className="py-2 text-gray-700 hover:text-primary-600 font-medium">Program</Link>
            <Link href="/konten" className="py-2 text-gray-700 hover:text-primary-600 font-medium">Konten</Link>
            <Link href="/komunitas" className="py-2 text-gray-700 hover:text-primary-600 font-medium">Komunitas</Link>
            <Link href="/doa" className="py-2 text-gray-700 hover:text-primary-600 font-medium">Doa</Link>
            <div className="flex gap-2 mt-2">
              <Link href="/login" className="btn-outline text-sm px-4 py-2 flex-1 text-center">Masuk</Link>
              <Link href="/register" className="btn-primary text-sm px-4 py-2 flex-1 text-center">Daftar</Link>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}
