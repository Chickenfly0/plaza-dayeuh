export default function PartnershipPage() {
  const cards = [
    { title: 'Sponsor Banner', desc: 'Pasang logo instansi di halaman beranda dan footer.' },
    { title: 'Donasi Operasional', desc: 'Dukung hosting, domain, dan maintenance sistem.' },
    { title: 'Program CSR', desc: 'Kolaborasi kegiatan pelatihan digital UMKM.' },
  ];

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 py-12">
      <div className="bg-gradient-to-br from-amber-50 to-orange-100 rounded-3xl border border-amber-200 p-8 sm:p-10 overflow-hidden relative">
        <p className="text-xs sm:text-sm text-slate-600 mt-2 max-w-3xl leading-relaxed">Kami membuka kesempatan emas bagi Instansi Pemerintah, Swasta, UMKM Mandiri, maupun Perorangan untuk berkontribusi mendanai operasional hosting, domain, serta program pelatihan digital gratis untuk ratusan pedagang di perbatasan Jawa Tengah - Jawa Barat.</p>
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
