export function FooterSection() {
  return (
    <footer className="relative w-full bg-[#030303] text-white pt-10 px-4 sm:px-6 lg:px-8 overflow-hidden border-t border-white/10">
      <div className="relative z-10 max-w-6xl mx-auto">
        <div className="rounded-[28px] border border-white/[0.08] bg-[#08080a]/90 p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <div className="font-display text-xl font-bold tracking-[-0.03em] text-white">
              NICOLÁS NORTON
            </div>
            <p className="mt-2 text-xs text-zinc-400 max-w-md">
              Ecuador-based builder helping US small businesses with lead generation, GoHighLevel or HubSpot CRM, Google &amp; Meta ads, websites, and AI implementation at $50/hour.
            </p>
          </div>
          <div className="flex flex-wrap gap-5 text-xs text-zinc-400">
            <a href="#services" className="hover:text-white">Services</a>
            <a href="#process" className="hover:text-white">Process</a>
            <a href="#work" className="hover:text-white">Selected work</a>
            <a href="#contact" className="hover:text-white">Contact</a>
          </div>
        </div>
      </div>

      <div className="relative z-0 mt-10 -mb-[3.5vw] select-none pointer-events-none" aria-hidden="true">
        <div className="font-display font-black text-center leading-[0.74] tracking-[-0.055em] text-[20vw] bg-gradient-to-b from-[#ff6b67] via-[#a3302d] to-[#030303] bg-clip-text text-transparent">
          NORTON
        </div>
      </div>
    </footer>
  )
}
