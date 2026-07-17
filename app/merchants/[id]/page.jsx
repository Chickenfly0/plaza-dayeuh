import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getLocalData } from '../../lib/db';

export default function MerchantDetailPage({ params }) {
  const id = Number(params?.id);
  const merchants = getLocalData('dl_merchants');
  const products = getLocalData('dl_products');
  const merchant = merchants.find(m => m.id === id);

  if (!merchant) return notFound();

  const merchantProducts = products.filter(p => p.merchantId === merchant.id);

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-6">
      <div className="bg-white rounded-3xl overflow-hidden shadow-sm border border-slate-100 mb-8">
        <div className="h-48 md:h-64 bg-cover bg-center" style={{ backgroundImage: `url('${merchant.banner || 'https://images.unsplash.com/photo-1447933601403-0c6688de566e?w=1000'}')` }}></div>
        <div className="p-6 md:p-8 relative">
          <div className="flex flex-col md:flex-row items-center md:items-start text-center md:text-left">
            <img className="w-24 h-24 md:w-32 md:h-32 rounded-full border-4 border-white shadow-md -mt-20 md:-mt-24 bg-white object-cover" src={merchant.logo || 'https://placehold.co/150'} alt={merchant.name} />
            <div className="md:ml-6 mt-4 md:mt-0 flex-grow">
              <div className="flex items-center justify-center md:justify-start flex-wrap gap-2">
                <h1 className="text-2xl font-extrabold text-slate-800">{merchant.name}</h1>
                {merchant.verified && <span className="bg-blue-100 text-blue-600 text-xs px-2.5 py-1 rounded-full font-semibold flex items-center gap-1"><i className="fa-solid fa-circle-check"></i> Terverifikasi</span>}
              </div>
              <p className="text-sm text-blue-600 font-medium mt-1">{merchant.category}</p>
              <div className="flex items-center justify-center md:justify-start gap-1 text-amber-500 mt-2 text-sm">
                <i className="fa-solid fa-star"></i>
                <span className="font-bold text-slate-700">{merchant.rating}</span>
                <span className="text-slate-400">({merchant.reviews || 0} Ulasan)</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="space-y-6">
          <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm">
            <h3 className="font-bold text-slate-800 mb-4 pb-2 border-b border-slate-50">Tentang Usaha</h3>
            <p className="text-sm text-slate-600 leading-relaxed">{merchant.desc}</p>
          </div>
        </div>
        <div className="lg:col-span-2 space-y-6">
          <h3 className="text-lg font-bold text-slate-800 flex items-center">
            <span className="w-2 h-6 bg-blue-600 rounded-full mr-2"></span> Katalog Produk Toko Ini
          </h3>
          <div className="grid grid-cols-2 gap-4">
            {merchantProducts.map(prod => (
              <Link key={prod.id} href={`/products/${prod.id}`} className="bg-white rounded-2xl overflow-hidden border border-slate-100 shadow-sm hover:shadow-md transition flex flex-col">
                <div className="h-32 bg-slate-100 overflow-hidden"><img src={prod.image} alt={prod.name} className="w-full h-full object-cover" /></div>
                <div className="p-3"><h4 className="font-bold text-slate-800 text-xs line-clamp-1" title={prod.name}>{prod.name}</h4><span className="text-xs font-bold text-blue-900 block mt-1">Rp {prod.price.toLocaleString('id-ID')}</span></div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
