import { ArrowRight, ArrowUpRight } from 'lucide-react'
import { motion } from 'motion/react'

export function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col items-center justify-center px-4 sm:px-6 lg:px-8 pt-28 pb-16 sm:pt-32 sm:pb-24 overflow-hidden text-center"
    >
      {/* Background image + Cinnabar scrim */}
      <div className="absolute inset-0 w-full h-full overflow-hidden pointer-events-none z-0">
        <img
          src="/images/cinnabar-hero.jpg"
          alt=""
          className="w-full h-full object-cover object-center opacity-70"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/55 via-black/35 to-[#030303]" />
      </div>

      {/* Progressive blur dissolve */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-[5] h-24 sm:h-32" aria-hidden="true">
        <div className="absolute inset-0 backdrop-blur-[3px] blur-step-1" />
        <div className="absolute inset-0 backdrop-blur-[10px] blur-step-2" />
        <div className="absolute inset-0 backdrop-blur-[24px] blur-step-3" />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#030303]/45 to-[#030303]" />
      </div>

      <div className="relative z-10 max-w-5xl mx-auto flex flex-col items-center">
        <motion.div
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-6 sm:mb-8"
        >
          <span className="inline-flex items-center gap-2.5 px-4 sm:px-5 py-2 rounded-full border border-[#ff5c58]/30 bg-[#0e0707]/80 backdrop-blur-md text-xs sm:text-[14px] text-zinc-200 shadow-lg shadow-black/80">
            <span className="w-2 h-2 rounded-full bg-[#ff5c58]" />
            <span>Ecuador-Based • Helping US Small Businesses • $50/hour</span>
          </span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.08 }}
          className="font-display text-display-xs sm:text-display-sm md:text-display-md lg:text-display-lg font-semibold text-white max-w-4xl text-center drop-shadow-[0_4px_24px_rgba(0,0,0,0.85)]"
        >
          <span className="text-zinc-400">Building </span>
          <span className="text-[#ff5c58]">lead &amp; CRM systems. </span>
          <br className="hidden sm:inline" />
          <span className="text-white">
            Backed by clean web<span className="text-[#ff5c58]">.</span> Driven by practical AI<span className="text-[#ff5c58]">.</span>
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.16 }}
          className="mt-5 sm:mt-7 text-lede md:text-lede-lg font-normal text-zinc-300 max-w-2xl text-center px-4 drop-shadow-[0_2px_12px_rgba(0,0,0,0.9)]"
        >
          I help US small businesses set up lead generation, GoHighLevel or HubSpot CRM, Google and Meta ads, fast websites, and AI receptionists—at a flat $50/hour.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.24 }}
          className="mt-8 sm:mt-10 flex flex-wrap items-center justify-center gap-4"
        >
          <a
            href="#process"
            className="group flex items-center gap-2.5 px-7 py-3.5 rounded-full border border-zinc-700/80 bg-[#0d0d10]/90 backdrop-blur-md hover:bg-zinc-900 hover:border-zinc-500 text-white text-[15px] transition-all shadow-xl"
          >
            <span>See the process</span>
            <ArrowRight className="w-4 h-4 text-[#ff5c58] group-hover:translate-x-0.5 transition-transform" />
          </a>

          <a
            href="#contact"
            className="group flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-white text-black font-medium text-[15px] hover:bg-zinc-100 transition-all shadow-2xl"
          >
            <ArrowUpRight className="w-4 h-4 text-black stroke-[2.5]" />
            <span>Get in touch ($50/hr)</span>
          </a>
        </motion.div>
      </div>
    </section>
  )
}
