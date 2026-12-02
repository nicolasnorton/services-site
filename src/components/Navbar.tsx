import { useState } from 'react'
import { ArrowRight, ArrowUpRight, Menu, X } from 'lucide-react'

const NAV_LINKS = [
  { label: 'Home', href: '#hero' },
  { label: 'Services', href: '#services' },
  { label: 'Process', href: '#process' },
  { label: 'Selected work', href: '#work' },
]

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false)

  return (
    <header className="fixed inset-x-0 top-0 w-full pt-5 md:pt-7 px-4 sm:px-6 lg:px-12 z-50">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[60] focus:px-4 focus:py-2 focus:rounded-full focus:bg-white focus:text-black focus:text-xs focus:font-medium"
      >
        Skip to main content
      </a>
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        {/* Brand mark */}
        <a
          href="#hero"
          aria-label="Nicolás Norton home"
          className="hidden lg:flex items-center gap-2.5 lg:w-[190px] transition-transform duration-200 hover:scale-105"
        >
          <svg width="30" height="24" viewBox="0 0 34 26" fill="none" aria-hidden="true">
            <path d="M4 24 L14 2 L19.5 2 L9.5 24 Z" fill="url(#navMarkGrad)" />
            <path d="M14.5 24 L24.5 2 L30 2 L20 24 Z" fill="url(#navMarkGrad)" />
            <defs>
              <linearGradient id="navMarkGrad" x1="0" y1="0" x2="0.3" y2="1">
                <stop offset="0%" stopColor="#ffffff" />
                <stop offset="55%" stopColor="#f3d6d5" />
                <stop offset="100%" stopColor="#ff5c58" />
              </linearGradient>
            </defs>
          </svg>
          <span className="font-display font-semibold text-white text-sm tracking-[-0.02em]">
            Nicolás Norton
          </span>
        </a>

        {/* Center Main Nav Pill */}
        <nav
          aria-label="Primary"
          className="hidden md:flex items-center gap-1 p-1.5 pl-3 bg-[#0c0c0e]/95 backdrop-blur-xl border border-zinc-800/90 rounded-full shadow-2xl shadow-black/80"
        >
          {NAV_LINKS.map((item, idx) => (
            <a
              key={item.href}
              href={item.href}
              className={`px-3.5 py-2 text-[14.5px] rounded-full transition-colors ${
                idx === 0
                  ? 'text-white font-medium'
                  : 'text-zinc-400 hover:text-zinc-200 font-normal'
              }`}
            >
              {item.label}
            </a>
          ))}

          <a
            href="#contact"
            className="flex items-center gap-2 bg-white text-black font-medium text-[14.5px] px-5 py-2 rounded-full hover:bg-zinc-200 transition-all ml-1.5 whitespace-nowrap"
          >
            <ArrowUpRight className="w-4 h-4 text-black stroke-[2.5]" />
            <span>Contact ($50/hr)</span>
          </a>
        </nav>

        {/* Right Pill */}
        <div className="hidden md:flex items-center">
          <a
            href="#work"
            className="flex items-center gap-2 px-5 py-2.5 rounded-full border border-zinc-800 bg-[#0c0c0e]/80 hover:bg-zinc-900/90 text-zinc-300 hover:text-white transition-all text-[14.5px]"
          >
            <span>Selected work</span>
            <ArrowRight className="w-4 h-4 text-zinc-400" />
          </a>
        </div>

        {/* Mobile Header Bar */}
        <div className="flex md:hidden items-center justify-between w-full">
          <a href="#hero" className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-[#ff5c58]" />
            <span className="font-display font-semibold text-white text-sm">Nicolás Norton</span>
          </a>

          <div className="flex items-center gap-2">
            <a
              href="#contact"
              className="flex items-center gap-1 bg-white text-black font-medium text-xs px-3 py-1.5 rounded-full"
            >
              <ArrowUpRight className="w-3.5 h-3.5 stroke-[2.5]" />
              <span>$50/hr</span>
            </a>
            <button
              type="button"
              onClick={() => setMobileOpen(!mobileOpen)}
              className="p-2 rounded-full border border-zinc-800 bg-zinc-900/80 text-zinc-300 hover:text-white"
              aria-label="Toggle mobile menu"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {mobileOpen && (
        <div className="md:hidden mt-3 p-4 bg-[#0c0c0e]/95 backdrop-blur-2xl border border-zinc-800/90 rounded-2xl flex flex-col gap-2 shadow-2xl">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setMobileOpen(false)}
              className="p-3 rounded-xl text-sm text-zinc-300 hover:text-white hover:bg-zinc-900/50"
            >
              {item.label}
            </a>
          ))}
          <a
            href="#contact"
            onClick={() => setMobileOpen(false)}
            className="flex items-center justify-center gap-2 w-full p-3 rounded-xl bg-white text-black font-medium text-sm mt-1"
          >
            <ArrowUpRight className="w-4 h-4 stroke-[2.5]" />
            <span>Start a project ($50/hr)</span>
          </a>
        </div>
      )}
    </header>
  )
}
