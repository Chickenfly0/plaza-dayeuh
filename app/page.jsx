'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { getLocalData } from './lib/db';

export default function Home() {
  const router = useRouter();
  const [merchants, setMerchants] = useState([]);
  const [products, setProducts] = useState([]);
  const [promos, setPromos] = useState([]);
  const [news, setNews] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    setMerchants(getLocalData('dl_merchants'));
    setProducts(getLocalData('dl_products'));
    setPromos(getLocalData('plaza_promos'));
    setNews(getLocalData('plaza_news'));
  }, []);

  // Slider auto-rotate
  useEffect(() => {
    if (promos.length === 0) return;
    const timer = setInterval(() => {
      setCurrentSlide(prev => (prev + 1) % promos.length);
    }, 4500);
    return () => clearInterval(timer);
  }, [promos]);

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim() !== '') {
      router.push(`/catalog?search=${encodeURIComponent(searchQuery)}`);
    }
  };

  const getNewestProducts = () => {
    return [...products].sort((a, b) => b.id - a.id).slice(0, 4);
  };

  const getFeaturedProducts = () => {
    return products.filter(p => p.rating >= 4.8).slice(0, 4);
  };

  const getMerchantName = (merchantId) => {
    const m = merchants.find(item => item.id === merchantId);
    return m ? m.name : 'UMKM Dayeuhluhur';
  };

  return (
    <section className="page-section">
      {/* FLASHNEWS TICKER BAR */}
      <div className="bg-blue-900 border-b border-blue-800 text-white text-xs py-2.5 relative overflow-hidden z-20 shadow-inner">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center gap-3">
          <span className="bg-amber-500 text-slate-900 font-extrabold px-3 py-1 rounded-full uppercase tracking-wider shrink-0 flex items-center gap-1">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-500 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-red-600"></span>
            </span>
            Sekilas Info
          </span>
          <div className="w-full overflow-hidden relative h-5 flex items-center">
            <div className="animate-marquee whitespace-nowrap flex gap-12 text-slate-100 cursor-pointer">
              <span>🔥 <strong>PROMO BULAN INI:</strong> Nikmati potongan langsung up to 15% untuk pemesanan anyaman Bingkeng langsung ke WA Pengrajin!</span>
              <span>📢 <strong>LITERASI DIGITAL:</strong> Pelatihan pembuatan kemasan menarik dan foto produk gratis di Pendopo Kecamatan tgl 25 Juli 2026.</span>
              <span>🌟 <strong>UPDATE SISTEM:</strong> Telah bergabung 5 UMKM Batik Tulis baru dengan motif kembang Wijayakusuma otentik!</span>
              <span>🤝 <strong>DUKUNG KAMI:</strong> Buka peluang kolaborasi CSR & logo banner bagi instansi/pihak ketiga pada menu &apos;Dukung Kami&apos;.</span>
            </div>
          </div>
        </div>
      </div>

      {/* SLIDER PROMOTION */}
      <div className="relative bg-blue-950 overflow-hidden h-[300px] sm:h-[480px]">
        {promos.length > 0 && (
          <div className="relative w-full h-full">
            {promos.map((slide, idx) => (
              <div 
                key={idx} 
                className={`slide-fade absolute inset-0 transition-opacity duration-700 ${
                  idx === currentSlide ? 'opacity-100 z-10' : 'opacity-0 z-0'
                }`}
              >
                <div 
                  className="absolute inset-0 bg-cover bg-center" 
                  style={{ backgroundImage: `url('${slide.image || slide.bg}')` }}
                ></div>
                <div className="absolute inset-0 bg-gradient-to-r from-blue-950 via-blue-950/70 to-transparent"></div>
                <div className="relative max-w-7xl mx-auto px-6 sm:px-12 h-full flex flex-col justify-center text-white z-10">
                  <span className="text-amber-400 font-bold text-xs uppercase tracking-wider mb-2">Promo Unggulan</span>
                  <h1 className="text-xl sm:text-4xl font-extrabold tracking-tight max-w-2xl leading-tight mb-3">
                    {slide.title}
                  </h1>
                  <p className="text-xs sm:text-sm text-slate-300 max-w-lg mb-6">
                    {slide.description || slide.desc}
                  </p>
                  <div>
                    <Link 
                      href={slide.button_link || slide.buttonLink || '/catalog'} 
                      className="bg-amber-500 hover:bg-amber-400 text-slate-900 font-bold px-6 py-2.5 rounded-xl text-xs transition shadow-md inline-block"
                    >
                      Buka Katalog
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
        
        {/* Navigation Arrows */}
        <button 
          onClick={() => setCurrentSlide(prev => (prev - 1 + promos.length) % promos.length)}
          className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/30 hover:bg-black/50 text-white flex items-center justify-center transition z-20"
        >
          <i className="fa-solid fa-chevron-left"></i>
        </button>
        <button 
          onClick={() => setCurrentSlide(prev => (prev + 1) % promos.length)}
          className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/30 hover:bg-black/50 text-white flex items-center justify-center transition z-20"
        >
          <i className="fa-solid fa-chevron-right"></i>
        </button>

        {/* Indicator Dots */}
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex space-x-2 z-20">
          {promos.map((_, idx) => (
            <button 
              key={idx} 
              onClick={() => setCurrentSlide(idx)}
              className={`w-2.5 h-2.5 rounded-full transition duration-300 ${
                idx === currentSlide ? 'bg-amber-500 scale-125' : 'bg-white/40'
              }`}
            ></button>
          ))}
        </div>
      </div>

      {/* SEARCH ENGINE HERO */}
      <div className="bg-blue-900 py-6 border-b border-blue-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="text-white">
            <h2 className="font-bold text-lg">Pencarian Cepat Produk UMKM</h2>
            <p className="text-xs text-slate-300">Temukan ribuan komoditas lokal perbatasan Jawa Tengah - Jawa Barat</p>
          </div>
          <form onSubmit={handleSearch} className="bg-white p-1.5 rounded-2xl shadow-md w-full md:max-w-md flex items-center">
            <i className="fa-solid fa-magnifying-glass text-slate-400 ml-3 mr-2"></i>
            <input 
              type="text" 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Cari kopi robusta, sale pisang, batik..." 
              className="w-full text-slate-800 outline-none pr-2 py-2 text-sm"
            />
            <button type="submit" className="bg-amber-500 text-slate-900 font-bold px-5 py-2 rounded-xl hover:bg-amber-400 transition text-xs">Cari</button>
          </form>
        </div>
      </div>

      {/* KATEGORI */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="text-center mb-8">
          <span className="text-blue-600 font-bold text-xs uppercase tracking-widest">Temukan Minat Anda</span>
          <h2 className="text-2xl font-extrabold text-blue-950 mt-1">Kategori Produk Ekonomi Kreatif</h2>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
          {[
            { cat: 'Makanan & Minuman', name: 'Kuliner', icon: 'fa-utensils', color: 'text-amber-500' },
            { cat: 'Fashion', name: 'Fashion', icon: 'fa-shirt', color: 'text-blue-500' },
            { cat: 'Kerajinan', name: 'Kerajinan', icon: 'fa-palette', color: 'text-emerald-500' },
            { cat: 'Pertanian', name: 'Pertanian', icon: 'fa-wheat-awn', color: 'text-lime-600' },
            { cat: 'Jasa', name: 'Jasa Lokal', icon: 'fa-bell-concierge', color: 'text-purple-500' },
            { cat: 'Elektronik', name: 'Teknologi', icon: 'fa-laptop-code', color: 'text-cyan-500' }
          ].map((item, idx) => (
            <Link 
              key={idx} 
              href={`/catalog?category=${encodeURIComponent(item.cat)}`}
              className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm text-center cursor-pointer hover:border-blue-500 hover:shadow-md transition"
            >
              <div className={`text-3xl ${item.color} mb-3`}><i className={`fa-solid ${item.icon}`}></i></div>
              <span className="text-sm font-semibold text-slate-700 block">{item.name}</span>
            </Link>
          ))}
        </div>
      </div>

      {/* PRODUK BARU */}
      <div className="bg-blue-50/50 border-y border-slate-100 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-end mb-8">
            <div>
              <span className="text-xs text-amber-500 font-bold uppercase tracking-wider">Terbaru di Sistem</span>
              <h2 className="text-2xl font-extrabold text-blue-950 mt-1 flex items-center">
                <span className="w-2.5 h-6 bg-amber-500 rounded-full mr-2"></span> Produk Baru Ditambahkan
              </h2>
            </div>
            <Link href="/catalog" className="text-xs font-bold text-blue-600 hover:underline">Lihat Semua &rarr;</Link>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {getNewestProducts().map(prod => (
              <div key={prod.id} className="bg-white rounded-3xl overflow-hidden border border-slate-100 shadow-sm hover:shadow-md transition flex flex-col justify-between">
                <Link href={`/products/${prod.id}`} className="cursor-pointer">
                  <div className="h-40 bg-slate-100 relative overflow-hidden">
                    <img src={prod.image} alt={prod.name} className="w-full h-full object-cover" />
                    <span className="absolute top-2 left-2 bg-blue-600 text-white text-[9px] font-bold px-2 py-0.5 rounded-full shadow-sm">Baru</span>
                  </div>
                  <div className="p-4">
                    <span className="text-[9px] uppercase tracking-wider font-semibold text-slate-400">{prod.category}</span>
                    <h3 className="font-bold text-slate-800 text-xs mt-1 line-clamp-1 hover:text-blue-600 transition">{prod.name}</h3>
                    <p className="text-[10px] text-slate-500 mt-1"><i className="fa-solid fa-store text-[9px] mr-1"></i>{getMerchantName(prod.merchantId)}</p>
                  </div>
                </Link>
                <div className="px-4 pb-4 flex items-center justify-between">
                  <span className="font-bold text-blue-950 text-xs">Rp {prod.price.toLocaleString('id-ID')}</span>
                  <Link href={`/products/${prod.id}`} className="bg-blue-50 hover:bg-blue-600 text-blue-600 hover:text-white px-3 py-1.5 rounded-xl text-[11px] font-semibold transition">Detail</Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* PRODUK UNGGULAN */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex justify-between items-end mb-8">
          <div>
            <span className="text-xs text-blue-600 font-bold uppercase tracking-wider">Terlaris & Rekomendasi</span>
            <h2 className="text-2xl font-extrabold text-blue-950 mt-1 flex items-center">
              <span className="w-2.5 h-6 bg-blue-600 rounded-full mr-2"></span> Produk Unggulan Terkini
            </h2>
          </div>
          <Link href="/catalog" className="text-xs font-bold text-blue-600 hover:underline">Lihat Semua &rarr;</Link>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {getFeaturedProducts().map(prod => (
            <div key={prod.id} className="bg-white rounded-3xl overflow-hidden border border-slate-100 shadow-sm hover:shadow-md transition flex flex-col justify-between">
              <Link href={`/products/${prod.id}`} className="cursor-pointer">
                <div className="h-40 bg-slate-100 relative overflow-hidden">
                  <img src={prod.image} alt={prod.name} className="w-full h-full object-cover" />
                  <span className="absolute top-2 right-2 bg-white/95 text-blue-900 text-[9px] font-bold px-2 py-0.5 rounded-full shadow-sm"><i className="fa-solid fa-star text-amber-400 mr-0.5"></i>{prod.rating}</span>
                </div>
                <div className="p-4">
                  <span className="text-[9px] uppercase tracking-wider font-semibold text-slate-400">{prod.category}</span>
                  <h3 className="font-bold text-slate-800 text-xs mt-1 line-clamp-1 hover:text-blue-600 transition">{prod.name}</h3>
                  <p className="text-[10px] text-slate-500 mt-1"><i className="fa-solid fa-store text-[9px] mr-1"></i>{getMerchantName(prod.merchantId)}</p>
                </div>
              </Link>
              <div className="px-4 pb-4 flex items-center justify-between">
                <span className="font-bold text-blue-950 text-xs">Rp {prod.price.toLocaleString('id-ID')}</span>
                <Link href={`/products/${prod.id}`} className="bg-blue-600 hover:bg-blue-700 text-white px-3 py-1.5 rounded-xl text-[11px] font-semibold transition">Beli</Link>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* SEKTOR PRIORITAS */}
      <div className="bg-slate-100/50 border-t border-slate-200 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8">
            <span className="text-xs text-blue-600 font-bold uppercase tracking-widest">Sektor Prioritas</span>
            <h2 className="text-2xl font-extrabold text-blue-950 mt-1">Kategori Unggulan Kecamatan</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Link href="/catalog?category=Makanan+%26+Minuman" className="group cursor-pointer bg-white rounded-3xl overflow-hidden border border-slate-100 shadow-sm hover:shadow-md transition">
              <div className="h-44 bg-slate-200 overflow-hidden relative">
                <img src="https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?w=400" alt="Kuliner" className="w-full h-full object-cover group-hover:scale-105 transition duration-500" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
                <span className="absolute bottom-4 left-4 text-white font-bold text-lg">Kuliner Tradisional</span>
              </div>
              <div className="p-5">
                <p className="text-xs text-slate-500 leading-relaxed">Nikmati manis alami Sale Pisang Ambon khas Cibeet atau seduhan Kopi Robusta murni Surian yang ditanam langsung di puncak Cilacap Barat.</p>
              </div>
            </Link>
            <Link href="/catalog?category=Kerajinan" className="group cursor-pointer bg-white rounded-3xl overflow-hidden border border-slate-100 shadow-sm hover:shadow-md transition">
              <div className="h-44 bg-slate-200 overflow-hidden relative">
                <img src="https://images.unsplash.com/photo-1590736969955-71cc94801759?w=400" alt="Kerajinan" className="w-full h-full object-cover group-hover:scale-105 transition duration-500" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
                <span className="absolute bottom-4 left-4 text-white font-bold text-lg">Kriya Anyaman Bambu</span>
              </div>
              <div className="p-5">
                <p className="text-xs text-slate-500 leading-relaxed">Produk perlengkapan interior dan peralatan rumah tangga yang ramah lingkungan buatan tangan pengrajin anyaman Desa Bingkeng.</p>
              </div>
            </Link>
            <Link href="/catalog?category=Fashion" className="group cursor-pointer bg-white rounded-3xl overflow-hidden border border-slate-100 shadow-sm hover:shadow-md transition">
              <div className="h-44 bg-slate-200 overflow-hidden relative">
                <img src="https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?w=400" alt="Batik" className="w-full h-full object-cover group-hover:scale-105 transition duration-500" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
                <span className="absolute bottom-4 left-4 text-white font-bold text-lg">Wastra Batik Tulis</span>
              </div>
              <div className="p-5">
                <p className="text-xs text-slate-500 leading-relaxed">Koleksi eksklusif batik tulis dengan ornamen khas Bunga Wijayakusuma berpadu corak geografis aliran air Sungai Cibeet.</p>
              </div>
            </Link>
          </div>
        </div>
      </div>

      {/* PARTNERS AND SPONSORS */}
      <div className="bg-white py-12 border-y border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-xs text-slate-400 font-bold uppercase tracking-widest mb-6">Didukung & Bermitra Dengan</p>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-6 items-center opacity-65 grayscale hover:grayscale-0 transition duration-300">
            <div className="flex items-center justify-center p-3 border border-slate-100 rounded-2xl h-16"><span className="font-extrabold text-slate-500 text-sm tracking-tight"><i className="fa-solid fa-building-columns mr-1"></i> PEMKAB CILACAP</span></div>
            <div className="flex items-center justify-center p-3 border border-slate-100 rounded-2xl h-16"><span className="font-extrabold text-blue-900 text-sm tracking-tight"><i className="fa-solid fa-landmark mr-1"></i> BRI KCP</span></div>
            <div className="flex items-center justify-center p-3 border border-slate-100 rounded-2xl h-16"><span className="font-extrabold text-slate-700 text-sm tracking-tight"><i className="fa-solid fa-building-shield mr-1"></i> KEC. DAYEUHLUHUR</span></div>
            <div className="flex items-center justify-center p-3 border border-slate-100 rounded-2xl h-16"><span className="font-extrabold text-orange-600 text-sm tracking-tight"><i className="fa-solid fa-graduation-cap mr-1"></i> BINAAN SMK IT</span></div>
            <div className="flex items-center justify-center p-3 border border-slate-100 rounded-2xl h-16"><span className="font-extrabold text-emerald-600 text-sm tracking-tight"><i className="fa-solid fa-circle-nodes mr-1"></i> PLUT CILACAP</span></div>
          </div>
        </div>
      </div>

      {/* SUCCESS STORIES */}
      <div className="bg-indigo-950 text-white py-14 overflow-hidden relative">
        <div className="absolute inset-0 opacity-5 bg-[radial-gradient(#fff_1px,transparent_1px)] [background-size:20px_20px]"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-10">
            <span className="text-xs text-amber-400 font-bold uppercase tracking-widest">Kisah Sukses Mitra</span>
            <h2 className="text-2xl font-extrabold mt-1">Apa Kata Pengusaha Lokal?</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { text: "Pendaftaran produk sale pisang kami sangat mudah di platform ini. Pembeli luar kota kini langsung terhubung ke nomor WA pribadi kami.", name: "Budi Priyanto", owner: "Owner Sale Pisang Ambon Lidah", bg: "bg-amber-400" },
              { text: "Terima kasih atas bantuan para relawan. Kopi robusta kami kini memiliki pasar digital yang mandiri tanpa perlu dipotong biaya perantara toko.", name: "Siti Halimah", owner: "Kelompok Tani Kopi Surian", bg: "bg-blue-500" },
              { text: "Desain kemasan anyaman bambu kami dibantu dipotret secara profesional oleh tim IT. Katalog ini sangat menunjang promosi pameran kami.", name: "Wardoyo", owner: "Pengrajin Anyaman Bingkeng", bg: "bg-emerald-500" }
            ].map((testi, i) => (
              <div key={i} className="bg-white/10 p-6 rounded-3xl border border-white/10 backdrop-blur-sm flex flex-col justify-between">
                <p className="text-xs text-slate-200 leading-relaxed italic">&quot;{testi.text}&quot;</p>
                <div className="flex items-center gap-3 mt-6">
                  <div className={`w-10 h-10 rounded-full ${testi.bg} flex items-center justify-center text-slate-900 font-bold text-xs`}>
                    {testi.name.split(' ').map(n=>n[0]).join('')}
                  </div>
                  <div>
                    <h4 className="text-xs font-bold">{testi.name}</h4>
                    <span className="text-[10px] text-amber-400">{testi.owner}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* PORTAL NEWS & LITERASI DIGITAL */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="text-center mb-10">
          <span className="text-xs text-blue-600 font-bold uppercase tracking-widest">Informasi & Edukasi</span>
          <h2 className="text-2xl font-extrabold text-blue-950 mt-1">Portal Berita & Literasi Digital</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {news.map((item, idx) => (
            <div key={idx} className="bg-white rounded-3xl border border-slate-100 shadow-sm overflow-hidden flex flex-col justify-between">
              <div>
                <div className="h-44 bg-slate-100 overflow-hidden">
                  <img src={item.image} alt={item.title} className="w-full h-full object-cover" />
                </div>
                <div className="p-5">
                  <span className="bg-blue-100 text-blue-700 text-[10px] font-bold uppercase px-2.5 py-1 rounded-full">{item.category}</span>
                  <h3 className="font-bold text-slate-800 text-sm mt-3 line-clamp-2">{item.title}</h3>
                  <p className="text-[11px] text-slate-500 mt-2 leading-relaxed line-clamp-3">{item.excerpt}</p>
                </div>
              </div>
              <div className="p-5 border-t border-slate-50 text-[11px] text-slate-400 flex justify-between items-center">
                <span>{item.date}</span>
                <span className="text-blue-600 font-bold cursor-pointer hover:underline">Baca Selengkapnya</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* DONATION BANNER */}
      <div className="bg-gradient-to-br from-amber-50 to-orange-100 py-12 border-t border-b border-amber-200 relative overflow-hidden">
        <div className="absolute right-0 top-0 opacity-10 text-[180px] pointer-events-none translate-x-20 -translate-y-20"><i className="fa-solid fa-handshake-angle"></i></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-8">
              <span className="bg-amber-600/10 border border-amber-500/30 text-amber-800 text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-wider mb-3 inline-block">Kesempatan Berkolaborasi & Sponsor</span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 leading-tight">Dukung Keberlanjutan PlazaDayeuhluhur.com</h2>
              <p className="text-xs sm:text-sm text-slate-600 mt-2 max-w-3xl leading-relaxed">Kami membuka kesempatan emas bagi Instansi Pemerintah, Swasta, UMKM Mandiri, maupun Perorangan untuk berkontribusi mendanai operasional hosting, domain, serta program pelatihan digital gratis untuk ratusan pedagang di perbatasan Jawa Tengah - Jawa Barat.</p>
            </div>
            <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col gap-3 justify-center">
              <Link href="/partnership" className="bg-amber-500 hover:bg-amber-600 text-slate-900 font-extrabold px-6 py-3.5 rounded-2xl transition text-center text-xs shadow-md shadow-amber-500/20 flex items-center justify-center gap-2">
                <i className="fa-solid fa-handshake"></i> Pelajari Skema Kerjasama
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
