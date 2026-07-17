export default function SimplePage({ title, desc }) {
  return (
    <section className="max-w-4xl mx-auto px-4 sm:px-6 py-14">
      <div className="bg-white rounded-3xl border border-slate-100 shadow-sm p-8">
        <span className="text-xs text-blue-600 font-bold uppercase tracking-widest">Plaza Dayeuhluhur</span>
        <h1 className="text-3xl font-extrabold text-blue-950 mt-2">{title}</h1>
        <p className="text-slate-600 mt-4 leading-relaxed">{desc}</p>
      </div>
    </section>
  );
}
