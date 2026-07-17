'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function Header() {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const isActive = (path) => {
    return pathname === path ? 'text-blue-600 border-b-2 border-blue-600' : 'text-slate-600 hover:text-blue-600';
  };

  const navLinks = [
    { href: '/', label: 'Beranda' },
    { href: '/catalog', label: 'Produk' },
    { href: '/merchants', label: 'UMKM' },
    { href: '/services', label: 'Layanan Digital' },
    { href: '/about', label: 'Tentang Kami' },
    { href: '/contact', label: 'Hubungi Kami' }
  ];

  return (
    <header className="bg-white shadow-sm sticky top-0 z-40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo & Tagline */}
          <Link href="/" className="flex items-center cursor-pointer">
            <div className="bg-blue-600 text-white p-3 rounded-xl mr-3 flex items-center justify-center shadow-md">
              <i className="fa-solid fa-store text-xl"></i>
            </div>
            <div>
              <span className="text-xl font-bold text-blue-900 tracking-tight">
                Plaza<span className="text-amber-500">Dayeuhluhur</span>.com
              </span>
              <p className="text-[10px] text-slate-500 hidden sm:block font-bold tracking-widest uppercase">
                Dari Relawan Untuk UMKM Naik Kelas
              </p>
            </div>
          </Link>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center space-x-6 text-sm font-semibold">
            {navLinks.map((link) => (
              <Link key={link.href} href={link.href} className={`py-2 px-1 transition ${isActive(link.href)}`}>
                {link.label}
              </Link>
            ))}
            <Link href="/partnership" className="py-2 px-3 bg-amber-500/10 text-amber-700 hover:bg-amber-500 hover:text-slate-900 rounded-xl transition">
              Dukung Kami 🤝
            </Link>
          </nav>

          {/* Right Action Buttons */}
          <div className="hidden lg:flex items-center space-x-3">
            <Link href="/register" className="bg-amber-500 text-slate-900 px-4 py-2.5 rounded-xl hover:bg-amber-400 transition font-bold text-xs shadow-sm">
              Daftar UMKM
            </Link>
            <Link href="/dashboard" className="bg-blue-600 text-white px-4 py-2.5 rounded-xl hover:bg-blue-700 transition flex items-center gap-1.5 text-xs shadow-sm">
              <i className="fa-solid fa-gauge-high"></i> Dashboard
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <div className="lg:hidden flex items-center gap-2">
            <Link href="/dashboard" className="bg-blue-600 text-white p-2.5 rounded-lg text-sm">
              <i className="fa-solid fa-gauge-high"></i>
            </Link>
            <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="text-slate-600 hover:text-blue-600 focus:outline-none">
              <i className={`fa-solid ${mobileMenuOpen ? 'fa-xmark' : 'fa-bars'} text-2xl`}></i>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-white border-t border-slate-100 px-4 py-3 space-y-2 shadow-inner">
          {navLinks.map((link) => (
            <Link 
              key={link.href} 
              href={link.href} 
              onClick={() => setMobileMenuOpen(false)}
              className="block w-full text-left py-2 px-3 text-slate-600 font-medium rounded-lg hover:bg-slate-50"
            >
              {link.label}
            </Link>
          ))}
          <Link 
            href="/partnership" 
            onClick={() => setMobileMenuOpen(false)}
            className="block w-full text-left py-2 px-3 text-amber-700 font-bold bg-amber-50 rounded-lg hover:bg-amber-100"
          >
            Dukung Kami 🤝
          </Link>
          <div className="grid grid-cols-2 gap-2 pt-3 border-t border-slate-100">
            <Link 
              href="/register" 
              onClick={() => setMobileMenuOpen(false)}
              className="block w-full text-center bg-amber-500 text-slate-900 py-2.5 rounded-xl font-bold text-xs"
            >
              Daftar UMKM
            </Link>
            <Link 
              href="/dashboard" 
              onClick={() => setMobileMenuOpen(false)}
              className="block w-full text-center bg-blue-600 text-white py-2.5 rounded-xl font-bold text-xs"
            >
              Dashboard
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
