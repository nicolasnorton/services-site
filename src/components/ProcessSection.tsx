import { motion } from 'motion/react'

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
    <section id="process" className="relative w-full py-16 sm:py-20 px-4 sm:px-6 lg:px-8 bg-[#030303] text-white scroll-mt-20">
      <div className="max-w-6xl mx-auto">
        <div className="text-center space-y-2.5 mb-10">
          <span className="inline-block px-3.5 py-0.5 rounded-full border border-[#ff5c58]/40 bg-[#140808]/80 text-[#ff5c58] text-xs font-medium">
            Process
          </span>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-semibold tracking-[-0.025em] text-white">
            Simple <span className="text-[#ff5c58]">process,</span> clear handoff
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
          {STEPS.map((s, idx) => (
            <motion.div
              key={s.step}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="relative rounded-[26px] bg-gradient-to-b from-[#180909]/90 via-[#0d0707]/95 to-[#070404] border border-[#2a1313] p-6 sm:p-7 flex flex-col justify-between shadow-2xl shadow-black/80"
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
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
