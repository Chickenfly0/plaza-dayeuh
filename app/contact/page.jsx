export default function ContactPage() {
  return (
    <section className="max-w-5xl mx-auto px-4 sm:px-6 py-14">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white rounded-3xl border border-slate-100 shadow-sm p-8">
          <h1 className="text-3xl font-extrabold text-blue-950">Hubungi Kami</h1>
          <p className="text-slate-600 mt-3">Sampaikan pertanyaan, kolaborasi, atau bantuan teknis.</p>
          <div className="mt-6 space-y-3 text-sm">
            <p><strong>Email:</strong> info@plazadayeuhluhur.com</p>
            <p><strong>WhatsApp:</strong> 0858-0341-7383</p>
            <p><strong>Alamat:</strong> Pendopo Kecamatan Dayeuhluhur, Cilacap</p>
          </div>
        </div>
        <div className="bg-gradient-to-br from-blue-900 to-indigo-950 text-white rounded-3xl p-8">
          <h2 className="text-2xl font-bold">Chat cepat</h2>
          <p className="text-slate-300 mt-3">Gunakan WhatsApp untuk respon paling cepat.</p>
          <a href="https://wa.me/6285803417383" target="_blank" className="inline-flex mt-6 bg-emerald-500 hover:bg-emerald-600 text-white font-bold px-5 py-3 rounded-2xl">Buka WhatsApp</a>
        </div>
      </div>
    </section>
  );
}
