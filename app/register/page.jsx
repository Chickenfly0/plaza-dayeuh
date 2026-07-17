'use client';

import { useState } from 'react';

export default function RegisterPage() {
  const [done, setDone] = useState(false);
  const submit = (e) => { e.preventDefault(); setDone(true); };

  return (
    <section className="max-w-xl mx-auto px-4 sm:px-6 py-12">
      <div className="bg-white p-8 rounded-3xl border border-slate-100 shadow-lg">
        <h1 className="text-2xl font-bold text-slate-800">Daftarkan Usaha Anda</h1>
        <p className="text-sm text-slate-400 mt-1">Form onboarding UMKM Dayeuhluhur.</p>
        {done && <div className="mt-4 bg-emerald-50 border border-emerald-200 text-emerald-800 p-4 rounded-2xl text-sm">Terkirim. Hubungkan ke API / Supabase berikutnya.</div>}
        <form onSubmit={submit} className="space-y-5 text-sm mt-6">
          <input required className="w-full bg-slate-50 border border-slate-200 p-3 rounded-xl" placeholder="Nama Pemilik Usaha" />
          <input required className="w-full bg-slate-50 border border-slate-200 p-3 rounded-xl" placeholder="Nama Toko / Usaha UMKM" />
          <button className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3.5 rounded-xl">Kirim Formulir</button>
        </form>
      </div>
    </section>
  );
}
