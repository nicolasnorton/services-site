const STEPS = [
  {
    step: '01',
    title: 'Scope & Audit',
    accent: 'Align on the bottleneck',
    desc: 'We review your current intake, CRM, ad tracking, or website and agree on a clear, testable scope at $50/hour.',
  },
  {
    step: '02',
    title: 'Build & Wire',
    accent: 'Clean code & CRM flows',
    desc: 'I build the pages, Edge Functions, GoHighLevel or HubSpot workflows, and AI guardrails with secrets kept in your own environment.',
  },
  {
    step: '03',
    title: 'Verify & Hand Over',
    accent: 'Tested end-to-end',
    desc: 'We test form submissions, calendar bookings, mobile responsiveness, and analytics events together before going live.',
  },
]

export function ProcessSection() {
  return (
    <section id="process" className="relative w-full py-16 sm:py-20 px-4 sm:px-6 lg:px-8 bg-[#050505] text-white scroll-mt-20 border-t border-white/[0.06]">
      <div className="max-w-6xl mx-auto">
        <div className="text-center space-y-2.5 mb-10">
          <span className="inline-block px-3.5 py-0.5 rounded-full border border-[#ff5c58]/40 bg-[#140808]/80 text-[#ff5c58] text-xs font-medium">
            Process
          </span>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-semibold tracking-[-0.025em] text-white">
            Simple <span className="text-[#ff5c58]">process,</span> clear handoff
          </h2>
        </div>

        <ol className="grid grid-cols-1 lg:grid-cols-3 gap-5">
          {STEPS.map((s) => (
            <li
              key={s.step}
              className="relative rounded-[20px] bg-gradient-to-b from-[#180909]/90 via-[#0d0707]/95 to-[#070404] border border-[#2a1313] p-6 sm:p-7 flex flex-col justify-between shadow-2xl shadow-black/80"
            >
              <div className="absolute top-0 left-1/4 right-1/4 h-[2px] bg-gradient-to-r from-transparent via-[#ff5c58]/70 to-transparent" />
              <div>
                <div className="w-11 h-11 rounded-2xl bg-[#220a0a] border border-[#ff5c58]/40 flex items-center justify-center text-[#ff5c58] font-display font-bold text-sm mb-5">
                  {s.step}
                </div>
                <span className="text-[11px] uppercase tracking-[0.16em] text-[#ff5c58]">{s.accent}</span>
                <h3 className="mt-1.5 text-xl font-semibold text-white">{s.title}</h3>
                <p className="mt-2.5 text-zinc-400 text-sm leading-relaxed">{s.desc}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
