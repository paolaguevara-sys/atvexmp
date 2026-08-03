export default function Hero() {
  return <section id="inicio" className="relative isolate bg-[#fff4e5]">
    <div className="absolute -left-24 top-8 -z-10 h-72 w-72 rounded-full bg-orange-200/45 blur-3xl" />
    <div className="mx-auto grid max-w-7xl items-center gap-10 px-5 py-16 sm:py-20 lg:grid-cols-2 lg:px-8 lg:py-28">
      <div className="max-w-xl">
        <p className="mb-4 inline-flex rounded-full bg-orange-100 px-4 py-2 text-xs font-bold uppercase tracking-[.16em] text-[#a54825]">Sabor que abraça</p>
        <h1 className="font-display text-5xl font-bold leading-[1.05] text-[#572c20] sm:text-6xl">Todo prato merece <span className="text-[#c85429]">Mais Sabor.</span></h1>
        <p className="mt-6 max-w-lg text-lg leading-relaxed text-stone-600">Temperos selecionados, aromas marcantes e combinações feitas para transformar sua cozinha em memórias deliciosas.</p>
        <div className="mt-8 flex flex-wrap gap-4"><a href="#produtos" className="rounded-full bg-[#b94722] px-6 py-3.5 font-bold text-white shadow-xl shadow-orange-200 transition hover:-translate-y-1 hover:bg-[#913819]">Conheça os temperos</a><a href="#benefícios" className="rounded-full border border-[#d9794d] px-6 py-3.5 font-bold text-[#a54825] transition hover:bg-orange-100">Por que Mais Sabor?</a></div>
      </div>
      <div className="relative mx-auto w-full max-w-md"><div className="aspect-square rounded-[3rem] bg-[#da7142] p-5 shadow-2xl shadow-orange-300/60"><div className="flex h-full items-center justify-center rounded-[2.4rem] border border-white/30 bg-[radial-gradient(circle_at_30%_25%,#f9d686,transparent_28%),linear-gradient(145deg,#ba431f,#742d20)] text-center"><div><span className="text-8xl drop-shadow-2xl">🌿</span><p className="mt-4 font-display text-4xl font-bold text-white">Mais Sabor</p><p className="mt-1 text-sm font-semibold uppercase tracking-[.28em] text-orange-100">Nosso sabor em cada casa</p></div></div></div><span className="absolute -bottom-5 -left-5 rounded-2xl bg-white px-5 py-3 text-sm font-bold text-[#a54825] shadow-xl">100% ingredientes selecionados</span></div>
    </div>
  </section>
}
