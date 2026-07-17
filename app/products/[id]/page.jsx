import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getLocalData } from '../../lib/db';

export default function ProductDetailPage({ params }) {
  const id = Number(params?.id);
  const products = getLocalData('dl_products');
  const merchants = getLocalData('dl_merchants');
  const comments = getLocalData('dl_comments');
  const product = products.find(p => p.id === id);
  if (!product) return notFound();

  const merchant = merchants.find(m => m.id === product.merchantId);
  const prodComments = comments.filter(c => c.productId === product.id).sort((a, b) => b.id - a.id);
  const avgRating = prodComments.length ? (prodComments.reduce((acc, curr) => acc + curr.rating, 0) / prodComments.length).toFixed(1) : '5.0';

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10">
      <Link href="/catalog" className="mb-6 flex items-center gap-2 text-sm text-slate-500 hover:text-blue-600 transition font-medium">
        <i className="fa-solid fa-arrow-left"></i> Kembali ke Katalog Produk
      </Link>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white rounded-3xl border border-slate-100 shadow-sm overflow-hidden p-6">
            <div className="aspect-video sm:aspect-[16/10] rounded-2xl overflow-hidden bg-slate-50 relative">
              <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
            </div>
          </div>
          <div className="bg-white rounded-3xl border border-slate-100 shadow-sm p-6">
            <h3 className="font-extrabold text-slate-800 text-base mb-4 flex items-center gap-2"><i className="fa-regular fa-comments text-blue-600 text-lg"></i> Komentar & Ulasan ({prodComments.length})</h3>
            <div className="space-y-4 mb-6 max-h-[360px] overflow-y-auto custom-scroll pr-1 divide-y divide-slate-100">
              {prodComments.map(c => (
                <div key={c.id} className="py-4 first:pt-0">
                  <div className="flex items-center justify-between mb-1.5"><span className="font-extrabold text-slate-800 text-xs">{c.name}</span><span className="text-[10px] text-slate-400">{c.date}</span></div>
                  <p className="text-xs text-slate-600 leading-relaxed">{c.text}</p>
                </div>
              ))}
            </div>
            <div className="bg-slate-50 p-5 rounded-2xl border border-slate-150 text-xs text-slate-500">Form komentar dipindah ke dashboard/API berikutnya.</div>
          </div>
        </div>
        <div className="space-y-6">
          <div className="bg-white rounded-3xl border border-slate-100 shadow-sm p-6 space-y-4">
            <span className="bg-amber-100 text-amber-700 text-[10px] font-extrabold px-3 py-1 rounded-full uppercase tracking-wider">{product.category}</span>
            <h1 className="text-lg sm:text-2xl font-extrabold text-slate-800 leading-snug">{product.name}</h1>
            <div className="flex items-center gap-1.5 text-xs text-slate-500"><span className="flex items-center text-amber-500"><i className="fa-solid fa-star"></i> <strong className="ml-1 text-slate-700">{avgRating}</strong></span><span>&bull;</span><span>{prodComments.length} Ulasan</span></div>
            <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100"><span className="text-[10px] text-slate-400 block font-semibold uppercase tracking-wider">Harga Terbaik</span><div className="text-2xl sm:text-3xl font-extrabold text-blue-900">Rp {product.price.toLocaleString('id-ID')}</div></div>
            <div className="space-y-2"><h4 className="font-bold text-slate-800 text-xs">Deskripsi Produk:</h4><p className="text-xs text-slate-600 leading-relaxed">{product.desc}</p></div>
            <div className="pt-4 border-t border-slate-100">
              {merchant ? (
                <a href={`https://api.whatsapp.com/send?phone=${merchant.whatsapp}&text=${encodeURIComponent(`Halo Kak ${merchant.name}, saya tertarik dengan produk Anda di portal PlazaDayeuhluhur:\n\n- *Nama Produk*: ${product.name}\n- *Harga*: Rp ${product.price.toLocaleString('id-ID')}\n\nApakah stok produk ini tersedia?`)}`} target="_blank" className="w-full bg-emerald-500 hover:bg-emerald-600 text-white font-extrabold py-3.5 px-6 rounded-2xl flex items-center justify-center gap-2 transition shadow-lg shadow-emerald-100 text-xs sm:text-sm"><i className="fa-brands fa-whatsapp text-lg sm:text-xl"></i> Beli via WA Langsung ke UMKM</a>
              ) : <button disabled className="w-full bg-slate-300 text-white font-extrabold py-3.5 px-6 rounded-2xl">Data UMKM tidak tersedia</button>}
            </div>
          </div>
          <div className="bg-white rounded-3xl border border-slate-100 shadow-sm p-6 space-y-4">
            <h3 className="font-extrabold text-slate-800 text-xs uppercase tracking-wider pb-2 border-b border-slate-50 flex items-center gap-1.5"><i className="fa-solid fa-store text-blue-600 text-sm"></i> Profil UMKM Pemilik</h3>
            {merchant && <><div className="flex items-center gap-3"><img className="w-12 h-12 rounded-full border border-slate-100 object-cover bg-slate-50" src={merchant.logo} alt={merchant.name} /><div><h4 className="font-bold text-slate-800 text-xs sm:text-sm flex items-center gap-1">{merchant.name}</h4><span className="bg-blue-50 text-blue-600 text-[9px] font-bold px-2 py-0.5 rounded-full inline-block mt-0.5">{merchant.category}</span></div></div><p className="text-xs text-slate-500 leading-relaxed">{merchant.desc}</p></>}
          </div>
        </div>
      </div>
    </div>
  );
}
