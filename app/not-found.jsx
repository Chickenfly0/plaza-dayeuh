import Link from 'next/link';

export default function NotFound() {
  return (
    <section className="max-w-3xl mx-auto px-4 sm:px-6 py-20 text-center">
      <div className="bg-white rounded-3xl border border-slate-100 shadow-sm p-10">
        <p className="text-xs font-bold uppercase tracking-widest text-blue-600">404</p>
        <h1 className="text-3xl font-extrabold text-slate-900 mt-2">Halaman tidak ditemukan</h1>
        <p className="text-slate-500 mt-4">Route ini belum tersedia di PlazaDayeuhluhur Next.js.</p>
        <Link href="/" className="inline-flex mt-6 bg-blue-600 hover:bg-blue-700 text-white font-bold px-5 py-3 rounded-2xl">Kembali ke Beranda</Link>
      </div>
    </section>
  );
}
