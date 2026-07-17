'use client';

import { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { getLocalData } from '../lib/db';

export default function MerchantsPage() {
  const [merchants, setMerchants] = useState([]);
  const [products, setProducts] = useState([]);
  const [query, setQuery] = useState('');

  useEffect(() => {
    setMerchants(getLocalData('dl_merchants'));
    setProducts(getLocalData('dl_products'));
  }, []);

  const filtered = useMemo(() => {
    if (!query.trim()) return merchants;
    const q = query.toLowerCase();
    return merchants.filter(m => m.name.toLowerCase().includes(q) || (m.category || '').toLowerCase().includes(q));
  }, [merchants, query]);

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-4">
        <div>
          <span className="text-blue-600 font-bold text-xs uppercase tracking-wider">Direktori Bisnis</span>
          <h1 className="text-3xl font-extrabold text-blue-900 mt-1">UMKM Dayeuhluhur</h1>
          <p className="text-slate-500 mt-1">Daftar lengkap para pelaku usaha mikro lokal terverifikasi di wilayah Dayeuhluhur.</p>
        </div>
        <div className="relative max-w-sm w-full">
          <i className="fa-solid fa-magnifying-glass absolute left-3 top-3.5 text-slate-400"></i>
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Cari nama toko/usaha..."
            className="w-full bg-white border border-slate-200 pl-9 pr-4 py-2.5 rounded-xl text-sm outline-none focus:border-blue-500"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.map(m => {
          const count = products.filter(p => p.merchantId === m.id).length;
          const logoSrc = m.logo || `https://placehold.co/64x64/0284c7/ffffff?text=${encodeURIComponent((m.name || '?').slice(0,2))}`;
          const bannerSrc = m.banner || 'https://images.unsplash.com/photo-1528822855841-e8214f0f0f49?w=800';
          return (
            <div key={m.id} className="bg-white rounded-3xl border border-slate-100 shadow-sm overflow-hidden flex flex-col hover:shadow-md transition">
              <div className="h-32 bg-cover bg-center flex-shrink-0 relative" style={{ backgroundImage: `url('${bannerSrc}')` }}>
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
              </div>
              <div className="px-5 pt-0 pb-4 flex-grow flex flex-col">
                <div className="-mt-8 mb-3">
                  <img className="w-16 h-16 rounded-full border-4 border-white bg-white shadow-md object-cover" src={logoSrc} alt={m.name} />
                </div>
                <div className="flex items-start gap-1 flex-wrap">
                  <h3 className="font-bold text-slate-800 text-sm leading-tight">{m.name}</h3>
                  {m.verified && <span className="text-blue-600 text-xs ml-1"><i className="fa-solid fa-circle-check"></i></span>}
                </div>
                <span className="text-[10px] font-semibold text-blue-600 uppercase tracking-wider block mt-1">{m.category}</span>
                <p className="text-xs text-slate-500 mt-2 line-clamp-2 flex-grow">{m.desc || ''}</p>
                <div className="flex items-center gap-1 text-xs text-slate-400 mt-3">
                  <i className="fa-solid fa-box text-[10px]"></i>
                  <span>{count} Produk</span>
                  <span className="mx-1">•</span>
                  <i className="fa-solid fa-star text-amber-400 text-[10px]"></i>
                  <span>{m.rating || 4.5}</span>
                </div>
              </div>
              <div className="px-5 pb-5">
                <Link href={`/merchants/${m.id}`} className="w-full bg-slate-50 hover:bg-blue-600 hover:text-white text-blue-600 border border-slate-100 font-bold py-2.5 rounded-xl transition text-xs flex items-center justify-center gap-1.5">
                  <i className="fa-solid fa-store"></i> Kunjungi Toko
                </Link>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
