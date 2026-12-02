import { useState, type FormEvent } from 'react'
import { ArrowUpRight, CheckCircle2 } from 'lucide-react'
import {
  EXAMPLE_CONTACT_FIXTURE,
  isMockModeEnabled,
  submitServicesContact,
  type ContactPayload,
  type ContactResponse,
} from '../lib/contactApi'

export function ContactSection() {
  const mockMode = isMockModeEnabled()

  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [company, setCompany] = useState('')
  const [need, setNeed] = useState('CRM setup')
  const [honeypot, setHoneypot] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const [errorMsg, setErrorMsg] = useState<string | null>(null)
  const [result, setResult] = useState<{ payload: ContactPayload; response: ContactResponse } | null>(null)

  function fillExample() {
    setName(EXAMPLE_CONTACT_FIXTURE.name)
    setEmail(EXAMPLE_CONTACT_FIXTURE.email)
    setCompany(EXAMPLE_CONTACT_FIXTURE.company)
    setNeed(EXAMPLE_CONTACT_FIXTURE.need)
    setErrorMsg(null)
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault()
    setErrorMsg(null)
    if (!name.trim() || !email.trim() || !company.trim() || !need.trim()) {
      setErrorMsg('Please fill out all fields.')
      return
    }

    const payload: ContactPayload = {
      name: name.trim(),
      email: email.trim(),
      company: company.trim(),
      need: need.trim(),
      source: 'services_site',
      honeypot,
    }

    setSubmitting(true)
    const response = await submitServicesContact(payload)
    setSubmitting(false)

    if (!response.ok) {
      setErrorMsg(response.error ?? 'Unable to submit form.')
      return
    }

    setResult({ payload, response })
  }

  return (
    <section id="contact" className="relative w-full py-16 sm:py-20 px-4 sm:px-6 lg:px-8 bg-[#030303] text-white scroll-mt-20">
      <div className="max-w-3xl mx-auto">
        <div className="text-center space-y-2.5 mb-8">
          <span className="inline-block px-3.5 py-0.5 rounded-full border border-[#ff5c58]/40 bg-[#140808]/80 text-[#ff5c58] text-xs font-medium">
            Pricing &amp; Contact
          </span>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-semibold tracking-[-0.025em] text-white">
            $50/hour <span className="text-[#ff5c58]">flat rate</span>
          </h2>
          <p className="text-zinc-400 text-sm max-w-lg mx-auto">
            Direct hourly implementation for US small businesses—no bloated packages. {mockMode ? '(Demo Mock Mode active.)' : ''}
          </p>
        </div>

        {result ? (
          <div className="rounded-[26px] bg-gradient-to-b from-[#180909]/95 to-[#070404] border border-[#ff5c58]/40 p-7 text-center space-y-4">
            <CheckCircle2 className="w-10 h-10 text-[#ff5c58] mx-auto" />
            <h3 className="text-xl font-semibold text-white">Inquiry Received</h3>
            <p className="text-sm text-zinc-300">
              Contact ID: <span className="font-mono text-[#ff5c58]">{result.response.ghl_contact_id ?? 'created'}</span> • Mode: {result.response.mode}
            </p>
            <button
              type="button"
              onClick={() => setResult(null)}
              className="px-6 py-2.5 rounded-full bg-white text-black text-sm font-medium cursor-pointer"
            >
              Send Another Inquiry
            </button>
          </div>
        ) : (
          <form
            onSubmit={handleSubmit}
            className="relative rounded-[26px] bg-gradient-to-b from-[#1d0a0a]/95 via-[#0d0707]/95 to-[#060303] border border-[#ff5c58]/35 p-6 sm:p-8 space-y-4 shadow-[0_24px_70px_-24px_rgba(255,92,88,0.35)] overflow-hidden"
          >
            <div className="absolute top-0 inset-x-10 h-[2px] bg-gradient-to-r from-transparent via-[#ff5c58] to-transparent" />
            <div className="flex flex-wrap items-center justify-between gap-2">
              <button
                type="button"
                onClick={fillExample}
                className="px-4 py-1.5 rounded-full border border-[#ff5c58]/40 bg-[#140808] text-xs text-zinc-200 hover:text-white cursor-pointer"
              >
                Fill Example Data (Riley Patel)
              </button>
              <span className="text-xs text-zinc-500">Wired to GoHighLevel via Supabase</span>
            </div>

            <div className="hidden" aria-hidden="true">
              <input
                type="text"
                tabIndex={-1}
                value={honeypot}
                onChange={(e) => setHoneypot(e.target.value)}
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="svc-name" className="block text-xs text-zinc-300 mb-1">Name</label>
                <input
                  id="svc-name"
                  autoComplete="name"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Riley Patel (example data)"
                  className="w-full rounded-xl px-4 py-2.5 text-sm bg-black/60 border border-zinc-800 text-white focus-visible:outline-2 focus-visible:outline-[#ff5c58] focus-visible:outline-offset-2 focus:border-[#ff5c58]"
                />
              </div>
              <div>
                <label htmlFor="svc-email" className="block text-xs text-zinc-300 mb-1">Email</label>
                <input
                  id="svc-email"
                  type="email"
                  autoComplete="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="riley.patel@example.com"
                  className="w-full rounded-xl px-4 py-2.5 text-sm bg-black/60 border border-zinc-800 text-white focus-visible:outline-2 focus-visible:outline-[#ff5c58] focus-visible:outline-offset-2 focus:border-[#ff5c58]"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="svc-company" className="block text-xs text-zinc-300 mb-1">Company</label>
                <input
                  id="svc-company"
                  autoComplete="organization"
                  required
                  value={company}
                  onChange={(e) => setCompany(e.target.value)}
                  placeholder="Example US SMB (example data)"
                  className="w-full rounded-xl px-4 py-2.5 text-sm bg-black/60 border border-zinc-800 text-white focus-visible:outline-2 focus-visible:outline-[#ff5c58] focus-visible:outline-offset-2 focus:border-[#ff5c58]"
                />
              </div>
              <div>
                <label htmlFor="svc-need" className="block text-xs text-zinc-300 mb-1">Primary Need</label>
                <input
                  id="svc-need"
                  required
                  value={need}
                  onChange={(e) => setNeed(e.target.value)}
                  placeholder="CRM setup (example data)"
                  className="w-full rounded-xl px-4 py-2.5 text-sm bg-black/60 border border-zinc-800 text-white focus-visible:outline-2 focus-visible:outline-[#ff5c58] focus-visible:outline-offset-2 focus:border-[#ff5c58]"
                />
              </div>
            </div>

            {errorMsg && <p role="alert" className="text-xs text-[#ff5c58]">{errorMsg}</p>}

            <button
              type="submit"
              disabled={submitting}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3 rounded-full bg-[#ff3b30] hover:bg-[#ff5c58] text-white font-medium text-sm transition-all cursor-pointer"
            >
              <span>{submitting ? 'Sending…' : 'Send Inquiry'}</span>
              <ArrowUpRight className="w-4 h-4 stroke-[2.5]" />
            </button>
          </form>
        )}
      </div>
    </section>
  )
}
