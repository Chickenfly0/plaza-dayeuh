'use client';

import { useEffect, useMemo, useState } from 'react';
import { useRouter } from 'next/navigation';
import { DEFAULT_MERCHANTS, DEFAULT_PRODUCTS, DEFAULT_PROMOS, DEFAULT_NEWS, getLocalData, setLocalData } from '../lib/db';

const emptyProduct = { id: '', merchantId: '', name: '', price: '', category: 'Makanan & Minuman', image: '', desc: '', shopeeLink: '', tokopediaLink: '' };
const emptyMerchant = { id: '', name: '', category: 'Makanan & Minuman', desc: '', address: '', whatsapp: '', email: '', logo: '', banner: '', verified: true };
const emptyPromo = { title: '', description: '', image: '', button_link: '' };
const emptyNews = { id: '', title: '', category: 'Pelatihan UMKM', date: '', excerpt: '', image: '' };

function readFileAsDataUrl(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

async function uploadFileToApi(file, folder) {
  const formData = new FormData();
  formData.append('file', file);
  formData.append('folder', folder);

  const res = await fetch('/api/upload', { method: 'POST', body: formData });
  const json = await res.json();
  if (!res.ok || !json.ok || !json.url) throw new Error(json.error || 'Upload failed');
  return json.url;
}

function makeId(items, fallback = 1) {
  return items.length ? Math.max(...items.map(i => Number(i.id) || 0)) + 1 : fallback;
}

export default function DashboardPage() {
  const router = useRouter();
  const [ready, setReady] = useState(false);
  const [activeTab, setActiveTab] = useState('products');
  const [adminUser, setAdminUser] = useState('Admin');

  const [merchants, setMerchants] = useState([]);
  const [products, setProducts] = useState([]);
  const [promos, setPromos] = useState([]);
  const [news, setNews] = useState([]);

  const [productForm, setProductForm] = useState(emptyProduct);
  const [merchantForm, setMerchantForm] = useState(emptyMerchant);
  const [promoForm, setPromoForm] = useState(emptyPromo);
  const [newsForm, setNewsForm] = useState(emptyNews);

  useEffect(() => {
    const ok = localStorage.getItem('plaza_admin_logged_in') === 'true';
    if (!ok) {
      router.push('/login');
      return;
    }
    setAdminUser(localStorage.getItem('plaza_admin_user') || 'Admin');

    const m = getLocalData('dl_merchants');
    const p = getLocalData('dl_products');
    const pr = getLocalData('plaza_promos');
    const n = getLocalData('plaza_news');

    setMerchants(m.length ? m : DEFAULT_MERCHANTS);
    setProducts(p.length ? p : DEFAULT_PRODUCTS);
    setPromos(pr.length ? pr : DEFAULT_PROMOS.map(s => ({ title: s.title, description: s.description || s.desc, image: s.image || s.bg, button_link: '' })));
    setNews(n.length ? n : DEFAULT_NEWS);
    setReady(true);
  }, [router]);

  const persist = (key, value) => setLocalData(key, value);

  const resetAll = () => {
    setMerchants(DEFAULT_MERCHANTS);
    setProducts(DEFAULT_PRODUCTS);
    setPromos(DEFAULT_PROMOS.map(s => ({ title: s.title, description: s.description || s.desc, image: s.image || s.bg, button_link: '' })));
    setNews(DEFAULT_NEWS);
    persist('dl_merchants', DEFAULT_MERCHANTS);
    persist('dl_products', DEFAULT_PRODUCTS);
    persist('plaza_promos', DEFAULT_PROMOS.map(s => ({ title: s.title, description: s.description || s.desc, image: s.image || s.bg, button_link: '' })));
    persist('plaza_news', DEFAULT_NEWS);
  };

  const submitProduct = (e) => {
    e.preventDefault();
    const id = productForm.id ? Number(productForm.id) : makeId(products, 101);
    const next = { ...productForm, id, merchantId: Number(productForm.merchantId), price: Number(productForm.price), rating: 5, dateAdded: new Date().toISOString().split('T')[0] };
    const list = productForm.id ? products.map(p => p.id === id ? next : p) : [next, ...products];
    setProducts(list); persist('dl_products', list); setProductForm(emptyProduct);
  };

  const submitMerchant = (e) => {
    e.preventDefault();
    const id = merchantForm.id ? Number(merchantForm.id) : makeId(merchants, 1);
    const next = { ...merchantForm, id, verified: !!merchantForm.verified, rating: merchantForm.rating || 4.5, reviews: merchantForm.reviews || 0 };
    const list = merchantForm.id ? merchants.map(m => m.id === id ? next : m) : [next, ...merchants];
    setMerchants(list); persist('dl_merchants', list); setMerchantForm(emptyMerchant);
  };

  const submitPromo = (e) => {
    e.preventDefault();
    const id = promoForm.id ? Number(promoForm.id) : makeId(promos, 1);
    const next = { ...promoForm, id };
    const list = promoForm.id ? promos.map(p => p.id === id ? next : p) : [next, ...promos];
    setPromos(list); persist('plaza_promos', list); setPromoForm(emptyPromo);
  };

  const submitNews = (e) => {
    e.preventDefault();
    const id = newsForm.id ? Number(newsForm.id) : makeId(news, 1);
    const next = { ...newsForm, id };
    const list = newsForm.id ? news.map(n => n.id === id ? next : n) : [next, ...news];
    setNews(list); persist('plaza_news', list); setNewsForm(emptyNews);
  };

  const del = (type, id) => {
    if (!confirm('Hapus item ini?')) return;
    if (type === 'product') { const list = products.filter(x => x.id !== id); setProducts(list); persist('dl_products', list); }
    if (type === 'merchant') { const list = merchants.filter(x => x.id !== id); const plist = products.filter(x => x.merchantId !== id); setMerchants(list); setProducts(plist); persist('dl_merchants', list); persist('dl_products', plist); }
    if (type === 'promo') { const list = promos.filter(x => x.id !== id); setPromos(list); persist('plaza_promos', list); }
    if (type === 'news') { const list = news.filter(x => x.id !== id); setNews(list); persist('plaza_news', list); }
  };

  const edit = (type, item) => {
    if (type === 'product') setProductForm({ ...item });
    if (type === 'merchant') setMerchantForm({ ...item });
    if (type === 'promo') setPromoForm({ ...item });
    if (type === 'news') setNewsForm({ ...item });
    setActiveTab(type === 'merchant' ? 'merchants' : type === 'promo' ? 'promos' : type === 'news' ? 'news' : 'products');
  };

  const counts = useMemo(() => ({ products: products.length, merchants: merchants.length, promos: promos.length, news: news.length }), [products, merchants, promos, news]);

  if (!ready) return null;

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="bg-gradient-to-r from-blue-900 to-indigo-950 text-white p-8 rounded-3xl mb-8 shadow-md">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold flex items-center gap-2"><i className="fa-solid fa-gauge-high"></i> Dashboard Admin</h1>
            <p className="text-sm text-slate-300 mt-1">Kelola konten website PlazaDayeuhluhur.com</p>
          </div>
          <div className="flex items-center gap-3">
            <span className="text-xs bg-white/10 px-3 py-1.5 rounded-lg flex items-center gap-2"><i className="fa-solid fa-circle-check text-emerald-400"></i> {adminUser}</span>
            <button onClick={() => { localStorage.removeItem('plaza_admin_logged_in'); router.push('/'); }} className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-xl text-xs font-bold transition flex items-center gap-2"><i className="fa-solid fa-right-from-bracket"></i> Logout</button>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-slate-100 shadow-sm mb-6 overflow-hidden">
        <div className="flex flex-wrap border-b border-slate-100">
          {['products','merchants','promos','news'].map(t => (
            <button key={t} onClick={() => setActiveTab(t)} className={`flex-1 md:flex-none px-6 py-3 text-sm font-semibold ${activeTab===t ? 'text-blue-600 bg-blue-50 border-b-2 border-blue-600' : 'text-slate-600 hover:text-blue-600 hover:bg-slate-50'}`}>
              {t === 'products' && <><i className="fa-solid fa-box mr-2"></i>Produk ({counts.products})</>}
              {t === 'merchants' && <><i className="fa-solid fa-store mr-2"></i>UMKM ({counts.merchants})</>}
              {t === 'promos' && <><i className="fa-solid fa-image mr-2"></i>Promo Slider ({counts.promos})</>}
              {t === 'news' && <><i className="fa-solid fa-newspaper mr-2"></i>Berita ({counts.news})</>}
            </button>
          ))}
        </div>
      </div>

      {activeTab === 'products' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <form onSubmit={submitProduct} className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm h-fit space-y-3 text-xs">
            <h2 className="font-bold text-lg text-slate-800 mb-2 pb-2 border-b">{productForm.id ? 'Edit Produk' : 'Tambah Produk Baru'}</h2>
            <select required value={productForm.merchantId} onChange={e => setProductForm({ ...productForm, merchantId: e.target.value })} className="w-full bg-slate-50 border border-slate-200 p-2.5 rounded-xl"><option value="">Pilih UMKM Pemilik</option>{merchants.map(m => <option key={m.id} value={m.id}>{m.name}</option>)}</select>
            <input required value={productForm.name} onChange={e => setProductForm({ ...productForm, name: e.target.value })} className="w-full bg-slate-50 border border-slate-200 p-2.5 rounded-xl" placeholder="Nama Produk" />
            <input required type="number" value={productForm.price} onChange={e => setProductForm({ ...productForm, price: e.target.value })} className="w-full bg-slate-50 border border-slate-200 p-2.5 rounded-xl" placeholder="Harga" />
            <select required value={productForm.category} onChange={e => setProductForm({ ...productForm, category: e.target.value })} className="w-full bg-slate-50 border border-slate-200 p-2.5 rounded-xl">{['Makanan & Minuman','Fashion','Kerajinan','Pertanian','Jasa','Elektronik'].map(x => <option key={x}>{x}</option>)}</select>
            <input required type="file" accept="image/*" onChange={async e => {
              const file = e.target.files?.[0];
              if (!file) return;
              try {
                const url = await uploadFileToApi(file, 'products');
                setProductForm({ ...productForm, image: url });
              } catch {
                const dataUrl = await readFileAsDataUrl(file);
                setProductForm({ ...productForm, image: dataUrl });
              }
            }} className="w-full bg-slate-50 border border-slate-200 p-2.5 rounded-xl" />
            <input required value={productForm.image} onChange={e => setProductForm({ ...productForm, image: e.target.value })} className="w-full bg-slate-50 border border-slate-200 p-2.5 rounded-xl" placeholder="URL gambar / data URL" />
            <textarea required value={productForm.desc} onChange={e => setProductForm({ ...productForm, desc: e.target.value })} className="w-full bg-slate-50 border border-slate-200 p-2.5 rounded-xl" rows="3" placeholder="Deskripsi detail" />
            <div className="grid grid-cols-2 gap-2 pt-2">
              <button type="submit" className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-2.5 rounded-xl transition">Simpan</button>
              <button type="button" onClick={() => setProductForm(emptyProduct)} className="w-full bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold py-2.5 rounded-xl transition">Reset</button>
            </div>
            <p className="text-[10px] text-slate-400">ponytail: upload file real belum dipasang; ceiling data URL/url dulu.</p>
          </form>
          <div className="lg:col-span-2 bg-white p-6 rounded-3xl border border-slate-100 shadow-sm">
            <div className="flex justify-between items-center mb-4 pb-2 border-b"><h2 className="font-bold text-lg text-slate-800"><i className="fa-solid fa-box text-amber-500"></i> Daftar Produk</h2></div>
            <div className="overflow-x-auto max-h-[500px] custom-scroll">
              <table className="w-full text-left text-xs"><thead className="bg-slate-50 text-slate-600 font-semibold border-b sticky top-0"><tr><th className="p-3">Produk</th><th className="p-3">UMKM</th><th className="p-3">Harga</th><th className="p-3">Aksi</th></tr></thead><tbody className="divide-y">{products.map(p => <tr key={p.id} className="hover:bg-slate-50"><td className="p-3"><div className="flex items-center gap-2"><img src={p.image} className="w-10 h-10 rounded-lg object-cover" alt={p.name} /><div><p className="font-semibold text-slate-800">{p.name}</p><p className="text-[10px] text-slate-400">{(p.desc || '').substring(0, 50)}...</p></div></div></td><td className="p-3 text-slate-600">{merchants.find(m => m.id === p.merchantId)?.name || 'N/A'}</td><td className="p-3 text-slate-600">Rp {Number(p.price).toLocaleString('id-ID')}</td><td className="p-3 text-center"><button onClick={() => edit('product', p)} className="text-blue-600 hover:text-blue-800 mx-1"><i className="fa-solid fa-pen-to-square"></i></button><button onClick={() => del('product', p.id)} className="text-red-500 hover:text-red-700 mx-1"><i className="fa-solid fa-trash"></i></button></td></tr>)} </tbody></table>
            </div>
          </div>
        </div>
      )}

      {activeTab === 'merchants' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <form onSubmit={submitMerchant} className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm h-fit space-y-3 text-xs">
            <h2 className="font-bold text-lg text-slate-800 mb-2 pb-2 border-b">{merchantForm.id ? 'Edit UMKM' : 'Tambah UMKM Baru'}</h2>
            <input required value={merchantForm.name} onChange={e => setMerchantForm({ ...merchantForm, name: e.target.value })} className="w-full bg-slate-50 border border-slate-200 p-2.5 rounded-xl" placeholder="Nama UMKM" />
            <select required value={merchantForm.category} onChange={e => setMerchantForm({ ...merchantForm, category: e.target.value })} className="w-full bg-slate-50 border border-slate-200 p-2.5 rounded-xl">{['Makanan & Minuman','Fashion','Kerajinan','Pertanian','Jasa','Elektronik'].map(x => <option key={x}>{x}</option>)}</select>
            <textarea required rows="2" value={merchantForm.desc} onChange={e => setMerchantForm({ ...merchantForm, desc: e.target.value })} className="w-full bg-slate-50 border border-slate-200 p-2.5 rounded-xl" placeholder="Deskripsi" />
            <input required value={merchantForm.address} onChange={e => setMerchantForm({ ...merchantForm, address: e.target.value })} className="w-full bg-slate-50 border border-slate-200 p-2.5 rounded-xl" placeholder="Alamat" />
            <input required value={merchantForm.whatsapp} onChange={e => setMerchantForm({ ...merchantForm, whatsapp: e.target.value })} className="w-full bg-slate-50 border border-slate-200 p-2.5 rounded-xl" placeholder="WhatsApp" />
            <input type="file" accept="image/*" onChange={async e => {
              const file = e.target.files?.[0];
              if (!file) return;
              try {
                const url = await uploadFileToApi(file, 'merchants');
                setMerchantForm({ ...merchantForm, logo: url });
              } catch {
                const dataUrl = await readFileAsDataUrl(file);
                setMerchantForm({ ...merchantForm, logo: dataUrl });
              }
            }} className="w-full bg-slate-50 border border-slate-200 p-2.5 rounded-xl" />
            <input value={merchantForm.logo} onChange={e => setMerchantForm({ ...merchantForm, logo: e.target.value })} className="w-full bg-slate-50 border border-slate-200 p-2.5 rounded-xl" placeholder="Logo URL" />
            <input type="file" accept="image/*" onChange={async e => {
              const file = e.target.files?.[0];
              if (!file) return;
              try {
                const url = await uploadFileToApi(file, 'merchants');
                setMerchantForm({ ...merchantForm, banner: url });
              } catch {
                const dataUrl = await readFileAsDataUrl(file);
                setMerchantForm({ ...merchantForm, banner: dataUrl });
              }
            }} className="w-full bg-slate-50 border border-slate-200 p-2.5 rounded-xl" />
            <input value={merchantForm.banner} onChange={e => setMerchantForm({ ...merchantForm, banner: e.target.value })} className="w-full bg-slate-50 border border-slate-200 p-2.5 rounded-xl" placeholder="Banner URL" />
            <label className="flex items-center gap-2 text-slate-700 text-xs"><input type="checkbox" checked={!!merchantForm.verified} onChange={e => setMerchantForm({ ...merchantForm, verified: e.target.checked })} /> Terverifikasi</label>
            <div className="grid grid-cols-2 gap-2 pt-2"><button type="submit" className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-2.5 rounded-xl transition">Simpan</button><button type="button" onClick={() => setMerchantForm(emptyMerchant)} className="w-full bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold py-2.5 rounded-xl transition">Reset</button></div>
          </form>
          <div className="lg:col-span-2 bg-white p-6 rounded-3xl border border-slate-100 shadow-sm">
            <div className="flex justify-between items-center mb-4 pb-2 border-b"><h2 className="font-bold text-lg text-slate-800"><i className="fa-solid fa-users text-amber-500"></i> Daftar UMKM</h2><button onClick={resetAll} className="text-xs text-red-500 border border-red-200 px-3 py-1 rounded-lg hover:bg-red-50 transition">Reset Default</button></div>
            <div className="overflow-x-auto max-h-[500px] custom-scroll">
              <table className="w-full text-left text-xs"><thead className="bg-slate-50 text-slate-600 font-semibold border-b sticky top-0"><tr><th className="p-3">Nama UMKM</th><th className="p-3">Kategori</th><th className="p-3">WhatsApp</th><th className="p-3 text-center">Aksi</th></tr></thead><tbody className="divide-y">{merchants.map(m => <tr key={m.id} className="hover:bg-slate-50"><td className="p-3"><div className="flex items-center gap-2"><img src={m.logo || 'https://placehold.co/32'} className="w-8 h-8 rounded-lg object-cover" alt={m.name} /><span className="font-semibold text-slate-800">{m.name}</span></div></td><td className="p-3 text-slate-600">{m.category}</td><td className="p-3 text-slate-600">{m.whatsapp}</td><td className="p-3 text-center"><button onClick={() => edit('merchant', m)} className="text-blue-600 hover:text-blue-800 mx-1"><i className="fa-solid fa-pen-to-square"></i></button><button onClick={() => del('merchant', m.id)} className="text-red-500 hover:text-red-700 mx-1"><i className="fa-solid fa-trash"></i></button></td></tr>)} </tbody></table>
            </div>
          </div>
        </div>
      )}

      {activeTab === 'promos' && (
        <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm space-y-6">
          <form onSubmit={submitPromo} className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
            <input required value={promoForm.title} onChange={e => setPromoForm({ ...promoForm, title: e.target.value })} className="bg-slate-50 border border-slate-200 p-2.5 rounded-xl" placeholder="Judul slide" />
            <input type="file" accept="image/*" onChange={async e => {
              const file = e.target.files?.[0];
              if (!file) return;
              try {
                const url = await uploadFileToApi(file, 'promos');
                setPromoForm({ ...promoForm, image: url });
              } catch {
                const dataUrl = await readFileAsDataUrl(file);
                setPromoForm({ ...promoForm, image: dataUrl });
              }
            }} className="bg-slate-50 border border-slate-200 p-2.5 rounded-xl md:col-span-2" />
            <input required value={promoForm.image} onChange={e => setPromoForm({ ...promoForm, image: e.target.value })} className="bg-slate-50 border border-slate-200 p-2.5 rounded-xl" placeholder="URL gambar" />
            <input className="bg-slate-50 border border-slate-200 p-2.5 rounded-xl md:col-span-2" value={promoForm.description} onChange={e => setPromoForm({ ...promoForm, description: e.target.value })} placeholder="Deskripsi" />
            <input className="bg-slate-50 border border-slate-200 p-2.5 rounded-xl md:col-span-2" value={promoForm.button_link} onChange={e => setPromoForm({ ...promoForm, button_link: e.target.value })} placeholder="Tombol link" />
            <div className="md:col-span-2 flex gap-2"><button className="bg-blue-600 hover:bg-blue-700 text-white font-bold px-5 py-2.5 rounded-xl text-xs">Simpan Promo</button><button type="button" onClick={() => setPromoForm(emptyPromo)} className="bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold px-5 py-2.5 rounded-xl text-xs">Reset</button></div>
          </form>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {promos.map((p) => <div key={p.id || p.title} className="bg-slate-50 p-4 rounded-2xl border border-slate-200"><div className="flex justify-between items-start mb-3"><span className="text-xs font-bold text-slate-600">{p.title}</span><div className="flex gap-2"><button onClick={() => edit('promo', p)} className="text-blue-600 text-xs">Edit</button><button onClick={() => del('promo', p.id)} className="text-red-500 text-xs">Hapus</button></div></div><p className="text-xs text-slate-500">{p.description}</p><img src={p.image} className="w-full h-32 object-cover rounded-lg mt-3" alt={p.title} /></div>)}
          </div>
        </div>
      )}

      {activeTab === 'news' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <form onSubmit={submitNews} className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm h-fit space-y-3 text-xs">
            <h2 className="font-bold text-lg text-slate-800 mb-2 pb-2 border-b">{newsForm.id ? 'Edit Berita' : 'Tambah Berita'}</h2>
            <input required value={newsForm.title} onChange={e => setNewsForm({ ...newsForm, title: e.target.value })} className="w-full bg-slate-50 border border-slate-200 p-2.5 rounded-xl" placeholder="Judul berita" />
            <select required value={newsForm.category} onChange={e => setNewsForm({ ...newsForm, category: e.target.value })} className="w-full bg-slate-50 border border-slate-200 p-2.5 rounded-xl">{['Pelatihan UMKM','Info Komoditas','Berita Daerah'].map(x => <option key={x}>{x}</option>)}</select>
            <input required value={newsForm.date} onChange={e => setNewsForm({ ...newsForm, date: e.target.value })} className="w-full bg-slate-50 border border-slate-200 p-2.5 rounded-xl" placeholder="Tanggal" />
            <textarea required rows="3" value={newsForm.excerpt} onChange={e => setNewsForm({ ...newsForm, excerpt: e.target.value })} className="w-full bg-slate-50 border border-slate-200 p-2.5 rounded-xl" placeholder="Ringkasan" />
            <input type="file" accept="image/*" onChange={async e => {
              const file = e.target.files?.[0];
              if (!file) return;
              try {
                const url = await uploadFileToApi(file, 'news');
                setNewsForm({ ...newsForm, image: url });
              } catch {
                const dataUrl = await readFileAsDataUrl(file);
                setNewsForm({ ...newsForm, image: dataUrl });
              }
            }} className="w-full bg-slate-50 border border-slate-200 p-2.5 rounded-xl" />
            <input required value={newsForm.image} onChange={e => setNewsForm({ ...newsForm, image: e.target.value })} className="w-full bg-slate-50 border border-slate-200 p-2.5 rounded-xl" placeholder="Gambar URL" />
            <div className="grid grid-cols-2 gap-2 pt-2"><button type="submit" className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-2.5 rounded-xl transition">Simpan</button><button type="button" onClick={() => setNewsForm(emptyNews)} className="w-full bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold py-2.5 rounded-xl transition">Reset</button></div>
          </form>
          <div className="lg:col-span-2 bg-white p-6 rounded-3xl border border-slate-100 shadow-sm space-y-4">
            {news.map(n => <div key={n.id} className="bg-slate-50 p-4 rounded-2xl border border-slate-200 flex flex-col md:flex-row gap-4"><img src={n.image} className="w-full md:w-40 h-32 object-cover rounded-xl" alt={n.title} /><div className="flex-grow"><div className="flex justify-between items-start"><span className="bg-blue-100 text-blue-700 text-[10px] font-bold uppercase px-2 py-0.5 rounded-full">{n.category}</span><div className="flex gap-2"><button onClick={() => edit('news', n)} className="text-blue-600 text-xs">Edit</button><button onClick={() => del('news', n.id)} className="text-red-500 text-xs">Hapus</button></div></div><h3 className="font-bold text-slate-800 mt-2">{n.title}</h3><p className="text-xs text-slate-500 mt-1 line-clamp-2">{n.excerpt}</p><p className="text-[10px] text-slate-400 mt-2">{n.date}</p></div></div>)}
          </div>
        </div>
      )}
    </section>
  );
}
