import { motion } from 'motion/react'

const SERVICES = [
  {
    span: 'lg:col-span-5',
    title: 'Lead Generation & Speed-to-Lead',
    accent: 'Capture & instant follow-up',
    description:
      'Landing pages and intake forms wired to SMS, email, and calendar booking so new inquiries do not sit waiting.',
  },
  {
    span: 'lg:col-span-7',
    title: 'GoHighLevel & HubSpot CRM',
    accent: 'Clean pipelines & automations',
    description:
      'Sub-account setup, pipeline stages, missed-call text-back, calendar routing, and contact hygiene tailored for US small business teams.',
  },
  {
    span: 'lg:col-span-7',
    title: 'Google & Meta Ads + Reporting',
    accent: 'Clear cost-per-qualified-lead tracking',
    description:
      'Campaign setup, GA4 conversion tracking, and Looker Studio reporting that connects ad spend to real CRM pipeline stages.',
  },
  {
    span: 'lg:col-span-5',
    title: 'Websites & AI Implementation',
    accent: 'Fast static sites & grounded AI assistants',
    description:
      'React/Vite/Tailwind builds and knowledge-base AI receptionists with strict human handoff rules and zero clinical or legal guesswork.',
  },
]

export function ServicesSection() {
  return (
    <section id="services" className="relative w-full py-16 sm:py-20 px-4 sm:px-6 lg:px-8 bg-[#030303] text-white overflow-hidden scroll-mt-20">
      <div className="max-w-6xl mx-auto">
        <div className="text-center space-y-2.5 mb-10">
          <span className="inline-block px-3.5 py-0.5 rounded-full border border-[#ff5c58]/40 bg-[#140808]/80 text-[#ff5c58] text-xs font-medium">
            Services
          </span>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-semibold tracking-[-0.025em] text-white">
            Practical systems for <span className="text-[#ff5c58]">US small businesses</span>
          </h2>
          <p className="text-zinc-400 text-sm md:text-[15px] max-w-xl mx-auto">
            Straightforward implementation at $50/hour—no bloated retainers or invented guarantees.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          {SERVICES.map((item, idx) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.08 }}
              className={`${item.span} relative rounded-[24px] bg-gradient-to-b from-[#180909]/90 via-[#0d0707]/95 to-[#070404] border border-[#2a1313] p-6 sm:p-7 hover:border-[#4d1f1f] transition-colors shadow-2xl shadow-black/80`}
            >
              <div className="absolute top-0 left-1/4 right-1/4 h-[2px] bg-gradient-to-r from-transparent via-[#ff5c58]/70 to-transparent" />
              <span className="text-[11px] uppercase tracking-[0.18em] text-[#ff5c58] font-medium">
                {item.accent}
              </span>
              <h3 className="mt-2 text-xl font-semibold text-white">{item.title}</h3>
              <p className="mt-2.5 text-zinc-400 text-sm leading-relaxed">{item.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
