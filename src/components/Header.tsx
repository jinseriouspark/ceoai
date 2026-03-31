import { useState } from 'react'
import { Menu, X } from 'lucide-react'

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-offwhite/80 backdrop-blur-md border-b border-lightgray/60">
      <div className="max-w-[1200px] mx-auto px-6 h-16 flex items-center justify-between">
        <a href="/" className="flex items-center gap-2">
          <svg width="28" height="28" viewBox="0 0 32 32" fill="none">
            <rect width="32" height="32" rx="8" fill="#1B2A4A" />
            <path d="M8 16C8 11.58 11.58 8 16 8C20.42 8 24 11.58 24 16" stroke="#4A7CFF" strokeWidth="2.5" strokeLinecap="round" />
            <circle cx="16" cy="16" r="3" fill="#4A7CFF" />
            <path d="M16 19V24" stroke="#4A7CFF" strokeWidth="2" strokeLinecap="round" />
          </svg>
          <span className="text-lg font-semibold text-charcoal tracking-tight" style={{ fontFamily: 'Inter, sans-serif' }}>
            CEO브레인
          </span>
        </a>

        <nav className="hidden md:flex items-center gap-8">
          <a href="#problem" className="text-sm text-midgray hover:text-charcoal transition-colors">문제</a>
          <a href="#solution" className="text-sm text-midgray hover:text-charcoal transition-colors">솔루션</a>
          <a href="#process" className="text-sm text-midgray hover:text-charcoal transition-colors">프로세스</a>
          <a href="#pricing" className="text-sm text-midgray hover:text-charcoal transition-colors">가격</a>
          <a href="/login" className="text-sm bg-navy text-white px-5 py-2 rounded-lg hover:bg-navy-light transition-colors">
            무료 진단
          </a>
        </nav>

        <button onClick={() => setMenuOpen(!menuOpen)} className="md:hidden p-2 text-charcoal">
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {menuOpen && (
        <nav className="md:hidden bg-offwhite border-t border-lightgray px-6 py-4 flex flex-col gap-4">
          <a href="#problem" onClick={() => setMenuOpen(false)} className="text-sm text-midgray">문제</a>
          <a href="#solution" onClick={() => setMenuOpen(false)} className="text-sm text-midgray">솔루션</a>
          <a href="#process" onClick={() => setMenuOpen(false)} className="text-sm text-midgray">프로세스</a>
          <a href="#pricing" onClick={() => setMenuOpen(false)} className="text-sm text-midgray">가격</a>
          <a href="/login" onClick={() => setMenuOpen(false)} className="text-sm bg-navy text-white px-5 py-2 rounded-lg text-center">
            무료 진단
          </a>
        </nav>
      )}
    </header>
  )
}
