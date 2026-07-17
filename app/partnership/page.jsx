export default function PartnershipPage() {
  const cards = [
    { title: 'Sponsor Banner', desc: 'Pasang logo instansi di halaman beranda dan footer.' },
    { title: 'Donasi Operasional', desc: 'Dukung hosting, domain, dan maintenance sistem.' },
    { title: 'Program CSR', desc: 'Kolaborasi kegiatan pelatihan digital UMKM.' },
  ];

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 py-12">
      <div className="bg-gradient-to-br from-amber-50 to-orange-100 rounded-3xl border border-amber-200 p-8 sm:p-10 overflow-hidden relative">
        <div className="absolute right-0 top-0 opacity-10 text-[160px] pointer-events-none translate-x-12 -translate-y-10">
          <i className="fa-solid fa-handshake-angle"></i>
        </div>
        <span className="bg-amber-600/10 border border-amber-500/30 text-amber-800 text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-wider inline-block mb-4">
          Kolaborasi & Sponsor
        </span>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 leading-tight max-w-3xl">Dukung Keberlanjutan PlazaDayeuhluhur.com</h1>
        <p className="text-slate-600 mt-4 max-w-3xl leading-relaxed">
          Kami membuka peluang bagi instansi pemerintah, swasta, maupun perorangan untuk membantu operasional website dan program digitalisasi UMKM Dayeuhluhur.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
        {cards.map(card => (
          <div key={card.title} className="bg-white rounded-3xl border border-slate-100 shadow-sm p-6">
            <h2 className="font-bold text-slate-800">{card.title}</h2>
            <p className="text-sm text-slate-500 mt-2 leading-relaxed">{card.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
