'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import { getLocalData } from '../lib/db';

export default function CatalogClient({ initialSearchParams }) {
  const [products] = useState(() => getLocalData('dl_products'));
  const [merchants] = useState(() => getLocalData('dl_merchants'));
  const [selectedCategories, setSelectedCategories] = useState(() => initialSearchParams?.category ? [initialSearchParams.category] : []);
  const [sortVal, setSortVal] = useState('default');
  const [search, setSearch] = useState(initialSearchParams?.search || '');

  const categories = ['Makanan & Minuman', 'Fashion', 'Kerajinan', 'Pertanian', 'Jasa', 'Elektronik'];

  const filtered = useMemo(() => {
    let items = [...products];
    if (selectedCategories.length) items = items.filter(p => selectedCategories.includes(p.category));
    if (search.trim()) {
      const q = search.toLowerCase();
      items = items.filter(p => p.name.toLowerCase().includes(q) || p.category.toLowerCase().includes(q));
    }
    if (sortVal === 'cheap') items.sort((a, b) => a.price - b.price);
    if (sortVal === 'expensive') items.sort((a, b) => b.price - a.price);
    return items;
  }, [products, selectedCategories, search, sortVal]);

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="flex flex-col lg:flex-row gap-8">
        <aside className="w-full lg:w-1/4 bg-white p-6 rounded-3xl border border-slate-100 shadow-sm h-fit">
          <div className="flex justify-between items-center mb-6">
            <h3 className="font-bold text-slate-800">Filter Pencarian</h3>
            <button onClick={() => { setSelectedCategories([]); setSortVal('default'); setSearch(''); }} className="text-xs text-red-500 hover:underline">Reset</button>
          </div>
          <div className="mb-6">
            <span className="block text-sm font-semibold text-slate-700 mb-3">Kategori</span>
            <div className="space-y-2 text-sm">
              {categories.map(cat => (
                <label key={cat} className="flex items-center gap-2 text-slate-600 cursor-pointer py-1">
                  <input type="checkbox" checked={selectedCategories.includes(cat)} onChange={(e) => setSelectedCategories(prev => e.target.checked ? [...prev, cat] : prev.filter(x => x !== cat))} className="rounded text-blue-600 focus:ring-blue-500" />
                  <span>{cat}</span>
                </label>
              ))}
            </div>
          </div>
          <div>
            <span className="block text-sm font-semibold text-slate-700 mb-3">Urutkan</span>
            <select value={sortVal} onChange={(e) => setSortVal(e.target.value)} className="w-full bg-slate-50 border border-slate-200 p-2.5 rounded-xl text-sm outline-none">
              <option value="default">Rekomendasi</option>
              <option value="cheap">Harga Terendah</option>
              <option value="expensive">Harga Tertinggi</option>
            </select>
          </div>
        </aside>

        <div className="w-full lg:w-3/4">
          <div className="flex justify-between items-end mb-6 gap-3">
            <div>
              <h1 className="text-3xl font-extrabold text-blue-900">Katalog Produk</h1>
              <p className="text-sm text-slate-500">Menampilkan {filtered.length} produk</p>
            </div>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
            {filtered.map(prod => {
              const merchant = merchants.find(m => m.id === prod.merchantId);
              return (
                <Link key={prod.id} href={`/products/${prod.id}`} className="bg-white rounded-3xl overflow-hidden border border-slate-100 shadow-sm hover:shadow-md transition flex flex-col justify-between">
                  <div className="h-44 bg-slate-100 relative overflow-hidden">
                    <img src={prod.image} alt={prod.name} className="w-full h-full object-cover" />
                    <span className="absolute top-2 right-2 bg-white/95 text-blue-900 text-[10px] font-bold px-2 py-0.5 rounded-full shadow-sm"><i className="fa-solid fa-star text-amber-400 mr-0.5"></i>{prod.rating}</span>
                  </div>
                  <div className="p-4">
                    <span className="text-[10px] uppercase tracking-wider font-semibold text-slate-400">{prod.category}</span>
                    <h3 className="font-bold text-slate-800 text-sm mt-1 line-clamp-2 hover:text-blue-600 transition" title={prod.name}>{prod.name}</h3>
                    <p className="text-xs text-slate-500 mt-1"><i className="fa-solid fa-store text-[10px] mr-1"></i>{merchant?.name || 'UMKM Lokal'}</p>
                  </div>
                  <div className="px-4 pb-4 flex items-center justify-between">
                    <span className="font-bold text-blue-900 text-base">Rp {prod.price.toLocaleString('id-ID')}</span>
                    <span className="bg-blue-600 hover:bg-blue-700 text-white p-2 px-3 rounded-xl text-xs font-semibold transition">Beli</span>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
