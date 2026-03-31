export default function Footer() {
  return (
    <footer className="bg-white border-t border-lightgray">
      <div className="max-w-[1200px] mx-auto px-6 py-12 flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          <svg width="24" height="24" viewBox="0 0 32 32" fill="none">
            <rect width="32" height="32" rx="8" fill="#1B2A4A" />
            <path d="M8 16C8 11.58 11.58 8 16 8C20.42 8 24 11.58 24 16" stroke="#4A7CFF" strokeWidth="2.5" strokeLinecap="round" />
            <circle cx="16" cy="16" r="3" fill="#4A7CFF" />
            <path d="M16 19V24" stroke="#4A7CFF" strokeWidth="2" strokeLinecap="round" />
          </svg>
          <span className="text-sm font-semibold text-charcoal" style={{ fontFamily: 'Inter' }}>CEO브레인</span>
        </div>
        <p className="text-xs text-midgray">&copy; 2026 CEO브레인. All rights reserved.</p>
        <a href="mailto:contact@ceobrain.kr" className="text-xs text-midgray hover:text-charcoal transition-colors">
          contact@ceobrain.kr
        </a>
      </div>
    </footer>
  )
}
