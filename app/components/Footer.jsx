import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-400 text-xs mt-auto border-t-4 border-amber-500">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Branding */}
          <div className="md:col-span-2">
            <span className="text-xl font-bold text-white tracking-tight">
              Plaza<span className="text-amber-500">Dayeuhluhur</span>.com
            </span>
            <p className="mt-4 leading-relaxed max-w-sm">
              Wadah sinergi digital untuk mempromosikan aneka keunikan komoditas pertanian, rajutan anyaman, dan kuliner otentik Kecamatan Dayeuhluhur, Kabupaten Cilacap.
            </p>
          </div>
          {/* Links */}
          <div>
            <h4 className="text-white font-semibold mb-4">Navigasi Link</h4>
            <ul className="space-y-2">
              <li><Link href="/" className="hover:text-white transition">Beranda</Link></li>
              <li><Link href="/catalog" className="hover:text-white transition">Katalog Produk</Link></li>
              <li><Link href="/merchants" className="hover:text-white transition">UMKM</Link></li>
              <li><Link href="/services" className="hover:text-white transition">Layanan Digital</Link></li>
              <li><Link href="/about" className="hover:text-white transition">Tentang Kami</Link></li>
              <li><Link href="/contact" className="hover:text-white transition">Hubungi Kami</Link></li>
            </ul>
          </div>
          {/* Contact info */}
          <div>
            <h4 className="text-white font-semibold mb-4">Narahubung</h4>
            <p className="leading-relaxed">Pendopo Kantor Kecamatan Dayeuhluhur, Cilacap, Jawa Tengah</p>
            <p className="mt-2 text-white font-semibold">Email: info@plazadayeuhluhur.com</p>
            <p className="mt-1 text-white font-semibold">WhatsApp Admin: 0858-0341-7383</p>
          </div>
        </div>
        <div className="border-t border-slate-800 mt-12 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p>&copy; {new Date().getFullYear()} PlazaDayeuhluhur.com. All rights reserved.</p>
          <div className="flex gap-4">
            <a href="#" className="hover:text-white"><i className="fa-brands fa-instagram text-lg"></i></a>
            <a href="#" className="hover:text-white"><i className="fa-brands fa-facebook text-lg"></i></a>
            <a href="#" className="hover:text-white"><i className="fa-brands fa-youtube text-lg"></i></a>
          </div>
        </div>
      </div>
    </footer>
  );
}
