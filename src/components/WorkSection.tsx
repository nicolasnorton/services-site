import { ArrowUpRight } from 'lucide-react'

interface WorkItem {
  name: string
  category: string
  isDemo: boolean
  summary: string
  href: string
  preview?: 'pipeline' | 'guardrail' | 'cpql'
}

const ALLOWED_WORK: WorkItem[] = [
  {
    name: 'MM Centro Estético',
    category: 'Client Project • Web & Intake',
    isDemo: false,
    summary: 'Digital presence and service inquiry flow built for an aesthetic clinic.',
    href: 'https://mm-centro-estetico.nicolasnorton.workers.dev/',
  },
  {
    name: 'Vinardos',
    category: 'Client Project • Brand & Web',
    isDemo: false,
    summary: 'Web experience and structured customer journey for the Vinardos brand.',
    href: 'https://vinardos.com/',
  },
  {
    name: 'HIMIKO',
    category: 'Client Project • Web & Studio',
    isDemo: false,
    summary: 'Web experience and studio showcase for HIMIKO — A Society of Visual Creators.',
    href: 'https://himikostudio.com/',
  },
  {
    name: 'Polinauta',
    category: 'Client Project • Data & Strategy',
    isDemo: false,
    summary:
      'Digital political consultancy platform for Latin America featuring data intelligence, strategy, and Simulador Social.',
    href: 'https://polinauta.com/',
  },
  {
    name: 'FigoWebs (Lasintentica)',
    category: 'Studio Showcase • Interactive Web',
    isDemo: false,
    summary:
      'Independent web design studio with an interactive draggable wall showcasing custom brand atmospheres and concept builds.',
    href: 'https://www.lasintentica.com/',
  },
  {
    name: 'Norton World — 3D Portfolio',
    category: 'Interactive Portfolio • Three.js & WebGL',
    isDemo: false,
    summary:
      'Drivable 4-island Three.js portfolio world with procedural PBR textures, suspension bridges, and interactive /html fallback.',
    href: 'https://norton-world.pages.dev/',
  },
  {
    name: 'Ridgeline Heating & Air (Demo)',
    category: 'Fictional Portfolio Demo • Speed-to-Lead',
    isDemo: true,
    preview: 'pipeline',
    summary:
      'Fictional Charlotte HVAC demo: React landing page + Supabase Edge Function + GoHighLevel contact, pipeline opportunity, and 30-min estimate booking.',
    href: 'https://ridgeline-hvac.pages.dev/',
  },
  {
    name: 'Willowbrook Family Dental (Demo)',
    category: 'Fictional Portfolio Demo • AI Receptionist',
    isDemo: true,
    preview: 'guardrail',
    summary:
      'Fictional Austin dental demo: fixed-KB AI receptionist with qualification, GHL calendar booking, 911 guardrails, and human handoff tasks.',
    href: 'https://willowbrook-dental-d1d.pages.dev/',
  },
  {
    name: 'Ridgeline Ads & Lead Reporting (Demo)',
    category: 'Fictional Portfolio Demo • Reporting',
    isDemo: true,
    preview: 'cpql',
    summary:
      'Fictional Looker Studio reporting shell combining live demo GA4 events with clearly labeled Example data ad spend.',
    href: 'https://ridgeline-insights.pages.dev/',
  },
  {
    name: 'Beacon AI (Demo)',
    category: 'Fictional Portfolio Demo • AI Platform',
    isDemo: true,
    preview: 'guardrail',
    summary:
      'AI receptionist marketing site highlighting fixed-KB responses, GHL calendar booking, and forced human escalation.',
    href: 'https://beacon-ai-273.pages.dev/',
  },
]

function DemoSchematicPreview({ kind }: { kind: 'pipeline' | 'guardrail' | 'cpql' }) {
  if (kind === 'pipeline') {
    return (
      <div className="mb-4 rounded-xl bg-black/75 border border-[#ff5c58]/25 p-3 font-mono text-[10px]">
        <div className="flex items-center justify-between text-zinc-400 mb-2">
          <span>GHL SPEED-TO-LEAD</span>
          <span className="text-[#ff5c58]">STAGE: NEW</span>
        </div>
        <div className="flex items-center gap-1.5 text-[10px]">
          <span className="px-2 py-1 rounded bg-white/5 border border-white/10 text-zinc-200">Form</span>
          <span className="text-[#ff5c58]">→</span>
          <span className="px-2 py-1 rounded bg-[#ff5c58]/15 border border-[#ff5c58]/35 text-white">Edge Fn</span>
          <span className="text-[#ff5c58]">→</span>
          <span className="px-2 py-1 rounded bg-white/5 border border-white/10 text-zinc-200">SMS + Cal</span>
        </div>
      </div>
    )
  }

  if (kind === 'guardrail') {
    return (
      <div className="mb-4 rounded-xl bg-black/75 border border-[#ff5c58]/25 p-3 font-mono text-[10px] space-y-1.5">
        <div className="flex items-center justify-between text-zinc-400">
          <span>FIXED KB ROUTER</span>
          <span className="text-[#ff5c58]">911 GUARDRAIL</span>
        </div>
        <div className="grid grid-cols-2 gap-1.5">
          <div className="rounded px-2 py-1 bg-white/5 border border-white/10 text-zinc-300">Approved KB → Book</div>
          <div className="rounded px-2 py-1 bg-[#ff5c58]/15 border border-[#ff5c58]/35 text-[#ffb4b2]">Pain / ? → Human</div>
        </div>
      </div>
    )
  }

  return (
    <div className="mb-4 rounded-xl bg-black/75 border border-[#ff5c58]/25 p-3 font-mono text-[10px]">
      <div className="flex items-center justify-between text-zinc-400 mb-2">
        <span>CPQL FORMULA</span>
        <span className="text-[#ff5c58]">EXAMPLE DATA</span>
      </div>
      <div className="flex items-end gap-2 h-6">
        <div className="flex-1 h-4 rounded-sm bg-white/15" />
        <div className="flex-1 h-6 rounded-sm bg-[#ff5c58]/60" />
        <div className="flex-1 h-3 rounded-sm bg-white/25" />
      </div>
    </div>
  )
}

export function WorkSection() {
  return (
    <section id="work" className="relative w-full py-16 sm:py-22 px-4 sm:px-6 lg:px-8 bg-[#050505] text-white scroll-mt-20 border-t border-white/[0.06]">
      <div className="max-w-6xl mx-auto">
        <div className="text-center space-y-2.5 mb-10">
          <span className="inline-flex items-center gap-2 px-3.5 py-0.5 rounded-full border border-[#ff5c58]/40 bg-[#140808]/80 text-[#ff5c58] text-xs font-medium">
            <span className="w-1.5 h-1.5 rounded-full bg-[#ff5c58]" />
            Selected Work &amp; Demos
          </span>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-semibold tracking-[-0.025em] text-white">
            Allowed projects &amp; <span className="text-[#ff5c58]">working demos</span>
          </h2>
          <p className="text-zinc-400 text-sm max-w-xl mx-auto">
            Real projects alongside clearly labeled fictional demonstrations. No invented metrics or testimonials.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {ALLOWED_WORK.map((item) => (
            <article
              key={item.name}
              className="relative rounded-[24px] bg-gradient-to-b from-[#1a0909]/90 via-[#0d0707]/95 to-[#060303] border border-[#2f1515] p-6 flex flex-col justify-between hover:border-[#ff5c58]/45 transition-colors shadow-2xl shadow-black/80 overflow-hidden"
            >
              <div className="absolute top-0 left-1/4 right-1/4 h-[1px] bg-gradient-to-r from-transparent via-[#ff5c58]/70 to-transparent" />
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span
                    className={`text-[10.5px] font-semibold uppercase tracking-wider px-2.5 py-1 rounded-full ${
                      item.isDemo
                        ? 'bg-[#ff3b30]/15 text-[#ff5c58] border border-[#ff5c58]/40'
                        : 'bg-white/10 text-zinc-200 border border-white/15'
                    }`}
                  >
                    {item.isDemo ? 'Fictional Demo' : 'Real Project'}
                  </span>
                </div>

                {item.preview && <DemoSchematicPreview kind={item.preview} />}

                <div className="text-[11px] text-zinc-400 mb-1">{item.category}</div>
                <h3 className="text-lg font-semibold text-white">{item.name}</h3>
                <p className="mt-2 text-zinc-400 text-sm leading-relaxed">{item.summary}</p>
              </div>

              <div className="mt-5 pt-4 border-t border-white/10 flex items-center justify-between gap-3 text-xs">
                <a
                  href={item.href}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 font-medium text-[#ff5c58] hover:text-white transition-colors"
                >
                  <span>{item.isDemo ? 'Open Live Demo' : 'Visit Site'}</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
                <a href="#contact" className="text-zinc-400 hover:text-white transition-colors">
                  Inquire
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
