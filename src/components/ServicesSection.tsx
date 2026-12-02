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
    <section id="services" className="relative w-full py-16 sm:py-20 px-4 sm:px-6 lg:px-8 bg-[#050505] text-white overflow-hidden scroll-mt-20">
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

        {/* Open architectural hairline grid to differentiate from Process and Work cards */}
        <div className="grid grid-cols-1 lg:grid-cols-12 border border-[#2f1515] bg-[#090505]">
          {SERVICES.map((item, idx) => (
            <div
              key={item.title}
              className={`${item.span} relative p-6 sm:p-8 hover:bg-[#160808]/70 transition-colors border-[#2f1515] ${
                idx < 2 ? 'border-b' : idx === 2 ? 'border-b lg:border-b-0' : ''
              } ${idx % 2 === 0 ? 'lg:border-r' : ''}`}
            >
              <span className="text-[11px] uppercase tracking-[0.16em] text-[#ff5c58] font-medium">
                {item.accent}
              </span>
              <h3 className="mt-2 text-xl font-semibold text-white">{item.title}</h3>
              <p className="mt-2.5 text-zinc-400 text-sm leading-relaxed max-w-[60ch]">{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
