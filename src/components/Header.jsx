import { useState } from 'react'

const links = ['Início', 'Temperos', 'Benefícios', 'Depoimentos']

export default function Header() {
  const [open, setOpen] = useState(false)
  return (
    <header className="sticky top-0 z-30 border-b border-orange-100/80 bg-[#fffaf2]/95 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 lg:px-8">
        <a href="#inicio" className="font-display text-2xl font-bold text-[#8c341c]">Mais <span className="text-[#d9682f]">Sabor</span></a>
        <nav className="hidden items-center gap-7 text-sm font-semibold text-stone-600 md:flex">
          {links.map((link) => <a key={link} href={`#${link === 'Início' ? 'inicio' : link.toLowerCase()}`} className="transition hover:text-[#c75023]">{link}</a>)}
        </nav>
        <a href="#produtos" className="hidden rounded-full bg-[#b94722] px-5 py-2.5 text-sm font-bold text-white shadow-lg shadow-orange-200 transition hover:-translate-y-0.5 hover:bg-[#913819] md:block">Comprar agora</a>
        <button onClick={() => setOpen(!open)} aria-label="Abrir menu" className="rounded-lg p-2 text-[#8c341c] md:hidden"><span className="text-2xl">{open ? '×' : '☰'}</span></button>
      </div>
      {open && <nav className="border-t border-orange-100 bg-[#fffaf2] px-5 py-4 md:hidden">{links.map((link) => <a onClick={() => setOpen(false)} key={link} href={`#${link === 'Início' ? 'inicio' : link.toLowerCase()}`} className="block py-2 font-semibold text-stone-700">{link}</a>)}</nav>}
    </header>
  )
}
