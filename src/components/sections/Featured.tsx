'use client'

import { useRef } from 'react'
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react'
import { motion, useReducedMotion, useScroll, useSpring } from 'motion/react'

type Visual = 'eval' | 'rent' | 'food' | 'jobs' | 'stock' | 'ledger' | 'ml' | 'shield'

interface FeaturedProject {
  title: string
  tag: string
  body: string
  proof: string
  href: string
  linkLabel: string
  visual: Visual
  image?: string
  imageAlt?: string
  wash: string
  accent: string
}

const projects: FeaturedProject[] = [
  {
    title: 'EvalForge',
    tag: 'Featured · Live product',
    body: 'LLM evaluation with private runs, blind review, release gates and reports a team can defend.',
    proof: '300 live tasks · 9 suites · 309 tests',
    href: 'https://evalforgeservice.onrender.com',
    linkLabel: 'Open EvalForge',
    visual: 'eval',
    image: '/featured/evalforge.svg',
    imageAlt: 'EvalForge live dashboard frontpage',
    wash: 'from-emerald-100 via-teal-50 to-amber-50',
    accent: '#1d5c3f',
  },
  {
    title: 'OsogboRent',
    tag: 'Featured · Live in Osogbo',
    body: 'Homes and shops for rent and sale, searchable by area, type and price, built for real local demand.',
    proof: 'osogborent.com · 15 properties checked',
    href: 'https://osogborent.com',
    linkLabel: 'Open OsogboRent',
    visual: 'rent',
    image: '/featured/osogborent.svg',
    imageAlt: 'OsogboRent live homepage',
    wash: 'from-amber-100 via-orange-50 to-rose-50',
    accent: '#9a3412',
  },
  {
    title: 'Height Ventures',
    tag: 'Featured · Client commerce',
    body: 'Frozen food ordering with cart, itemised WhatsApp checkout and an owner admin that needs no developer.',
    proof: 'Live shop · owner admin · security audited',
    href: 'https://heightventures.vercel.app/',
    linkLabel: 'Open Height Ventures',
    visual: 'food',
    image: '/featured/heightventures.svg',
    imageAlt: 'Height Ventures live shop homepage',
    wash: 'from-lime-100 via-emerald-50 to-cyan-50',
    accent: '#166534',
  },
  {
    title: 'WorldwideGigs',
    tag: 'Featured · Live jobs board',
    body: 'AI roles with honest Nigeria eligibility labels, clean apply routes and closed roles removed daily.',
    proof: '315 live listings · 121 Nigeria eligible',
    href: 'https://worldwidegigs.vercel.app',
    linkLabel: 'Open WorldwideGigs',
    visual: 'jobs',
    image: '/featured/worldwidegigs.svg',
    imageAlt: 'WorldwideGigs live jobs board homepage',
    wash: 'from-sky-100 via-blue-50 to-violet-50',
    accent: '#1d4ed8',
  },
  {
    title: 'StockVault',
    tag: 'Featured · Open source',
    body: 'Inventory, orders, payments and audit proof where every unit is accounted for and every change is chained.',
    proof: '22,438 production lines · 307 tests',
    href: 'https://github.com/Sharif899/stockvault',
    linkLabel: 'Open StockVault',
    visual: 'stock',
    image: '/featured/stockvault.svg',
    imageAlt: 'StockVault GitHub repository frontpage',
    wash: 'from-violet-100 via-purple-50 to-pink-50',
    accent: '#6d28d9',
  },
  {
    title: 'LedgerOps',
    tag: 'Featured · Private flagship',
    body: 'Private operations platform built to sell, with measured size, a deep test suite and honest limits.',
    proof: '57,883 production lines · 599 tests',
    href: 'https://github.com/Sharif899',
    linkLabel: 'See GitHub proof',
    visual: 'ledger',
    wash: 'from-stone-200 via-amber-50 to-emerald-50',
    accent: '#44403c',
  },
  {
    title: 'mlevaluationtoolkit',
    tag: 'Featured · Open source',
    body: 'Calibration, error slices and confusion analysis that show where a classifier earns trust and where it does not.',
    proof: '6,091 lines · 373 tests · Pages live',
    href: 'https://github.com/Sharif899/mlevaluationtoolkit',
    linkLabel: 'Open the toolkit',
    visual: 'ml',
    image: '/featured/mlevaluationtoolkit.svg',
    imageAlt: 'mlevaluationtoolkit live Pages frontpage',
    wash: 'from-cyan-100 via-teal-50 to-lime-50',
    accent: '#0f766e',
  },
  {
    title: 'ShieldProof',
    tag: 'Featured · Security proof',
    body: 'Senior security engineering proof with attack thinking, measured controls and tests behind every claim.',
    proof: '5,901 production lines · 77 tests',
    href: 'https://github.com/Sharif899/ShieldProof',
    linkLabel: 'Open ShieldProof',
    visual: 'shield',
    image: '/featured/shieldproof.svg',
    imageAlt: 'ShieldProof live Pages frontpage',
    wash: 'from-rose-100 via-orange-50 to-amber-50',
    accent: '#be123c',
  },
]

function VisualArt({ kind, accent }: { kind: Visual; accent: string }) {
  const bars = [38, 62, 48, 78, 58, 92, 70]
  if (kind === 'eval' || kind === 'ml') {
    return (
      <div className="absolute inset-x-6 top-8 rounded-3xl bg-white/80 p-5 shadow-xl shadow-black/5 backdrop-blur sm:inset-x-10">
        <div className="flex items-center justify-between text-[11px] font-bold uppercase tracking-[0.16em] text-ink-muted">
          <span>{kind === 'eval' ? 'Release gate' : 'Calibration'}</span>
          <span style={{ color: accent }}>Live proof</span>
        </div>
        <div className="mt-5 flex h-28 items-end gap-2" aria-hidden="true">
          {bars.map((h, i) => (
            <span
              key={i}
              className="bar-grow flex-1 rounded-t-xl"
              style={{ height: `${h}%`, background: i === 5 ? accent : `${accent}55`, animationDelay: `${i * 0.07}s` }}
            />
          ))}
        </div>
        <div className="mt-4 flex gap-2 text-[11px] font-semibold text-ink-soft">
          <span className="rounded-full bg-white px-3 py-1 shadow-sm">Safety</span>
          <span className="rounded-full bg-white px-3 py-1 shadow-sm">Reasoning</span>
          <span className="rounded-full bg-white px-3 py-1 shadow-sm">Review</span>
        </div>
      </div>
    )
  }
  if (kind === 'rent') {
    return (
      <div className="absolute inset-x-6 top-8 overflow-hidden rounded-3xl bg-white/80 shadow-xl shadow-black/5 backdrop-blur sm:inset-x-10" aria-hidden="true">
        <div className="relative h-44 bg-[linear-gradient(135deg,#fef3c7,#ffedd5_45%,#dcfce7)]">
          <span className="absolute left-[16%] top-[24%] h-16 w-24 rounded-t-[2rem] bg-white shadow-lg" />
          <span className="absolute left-[22%] top-[42%] h-10 w-12 rounded-t-xl" style={{ background: accent }} />
          <span className="absolute right-[14%] top-[18%] rounded-full bg-white px-3 py-1 text-[11px] font-bold shadow">Dada Estate</span>
          <span className="absolute bottom-[16%] right-[20%] rounded-full bg-white px-3 py-1 text-[11px] font-bold shadow">15 homes</span>
          <span className="absolute bottom-0 left-0 h-10 w-full bg-emerald-900/10" />
        </div>
      </div>
    )
  }
  if (kind === 'food') {
    return (
      <div className="absolute left-1/2 top-6 w-44 -translate-x-1/2 rounded-[2rem] bg-white p-3 shadow-2xl shadow-black/10" aria-hidden="true">
        <div className="rounded-[1.5rem] bg-emerald-50 p-4">
          <p className="text-[11px] font-bold uppercase tracking-[0.14em]" style={{ color: accent }}>Fresh today</p>
          <p className="mt-2 font-display text-xl leading-tight text-ink">Order in minutes</p>
          <div className="mt-4 space-y-2">
            {['Shawa', 'Chicken', 'Turkey'].map((item) => (
              <div key={item} className="flex items-center justify-between rounded-xl bg-white px-3 py-2 text-xs font-semibold shadow-sm">
                <span>{item}</span><span style={{ color: accent }}>Add</span>
              </div>
            ))}
          </div>
          <div className="mt-4 rounded-full py-2 text-center text-xs font-bold text-white" style={{ background: accent }}>WhatsApp checkout</div>
        </div>
      </div>
    )
  }
  if (kind === 'jobs') {
    return (
      <div className="absolute inset-x-6 top-8 space-y-3 sm:inset-x-10" aria-hidden="true">
        {['AI Evaluator · Nigeria eligible', 'ML Engineer · Worldwide', 'Prompt Engineer · Remote'].map((row, i) => (
          <motion.div key={row} initial={{ x: i % 2 ? 24 : -24 }} whileInView={{ x: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.12, duration: 0.6 }} className="flex items-center justify-between rounded-2xl bg-white/85 px-4 py-3 text-xs font-bold text-ink shadow-lg shadow-black/5 backdrop-blur">
            <span>{row}</span><span className="rounded-full px-2 py-1 text-white" style={{ background: accent }}>Apply</span>
          </motion.div>
        ))}
      </div>
    )
  }
  return (
    <div className="absolute inset-x-6 top-8 rounded-3xl bg-white/80 p-5 shadow-xl shadow-black/5 backdrop-blur sm:inset-x-10" aria-hidden="true">
      <div className="flex items-center gap-3">
        <span className="grid h-12 w-12 place-items-center rounded-2xl text-lg font-black text-white" style={{ background: accent }}>
          {kind === 'shield' ? 'S' : kind === 'ledger' ? 'L' : 'V'}
        </span>
        <div>
          <p className="text-sm font-black text-ink">{kind === 'shield' ? 'Controls checked' : kind === 'ledger' ? 'Ledger balanced' : 'Every unit counted'}</p>
          <p className="text-xs text-ink-muted">Audit trail included</p>
        </div>
      </div>
      <div className="mt-5 space-y-2.5">
        {[92, 76, 84].map((w, i) => (
          <div key={i} className="h-2.5 overflow-hidden rounded-full bg-black/5">
            <div className="bar-slide h-full rounded-full" style={{ width: `${w}%`, background: accent, animationDelay: `${i * 0.12}s` }} />
          </div>
        ))}
      </div>
    </div>
  )
}

export default function Featured() {
  const trackRef = useRef<HTMLDivElement>(null)
  const reduce = useReducedMotion()
  const { scrollXProgress } = useScroll({ container: trackRef })
  const progress = useSpring(scrollXProgress, { stiffness: 90, damping: 24 })

  const move = (dir: number) => {
    trackRef.current?.scrollBy({ left: dir * 460, behavior: reduce ? 'auto' : 'smooth' })
  }

  return (
    <section id="featured" aria-labelledby="featured-heading" className="overflow-hidden border-b border-hairline bg-paper py-16 md:py-24">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="kicker">Featured work</p>
            <h2 id="featured-heading" className="mt-3 max-w-2xl font-display text-4xl font-medium leading-[1.05] text-ink md:text-6xl">
              Products people can <em className="text-pine">open, use and check.</em>
            </h2>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-ink-soft md:text-lg">
              Live commerce, live property, live evaluation and open source proof. Swipe through the strongest work first.
            </p>
          </div>
          <div className="flex gap-2">
            <button type="button" onClick={() => move(-1)} aria-label="Previous featured project" className="grid h-12 w-12 place-items-center rounded-full border border-hairline bg-white text-ink shadow-sm transition hover:border-pine hover:text-pine">
              <ArrowLeft size={19} aria-hidden="true" />
            </button>
            <button type="button" onClick={() => move(1)} aria-label="Next featured project" className="grid h-12 w-12 place-items-center rounded-full border border-hairline bg-white text-ink shadow-sm transition hover:border-pine hover:text-pine">
              <ArrowRight size={19} aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>

      <div ref={trackRef} className="featured-track mt-10 flex snap-x snap-mandatory gap-5 overflow-x-auto px-5 pb-4 md:px-[max(2rem,calc((100vw-72rem)/2+2rem))]" aria-label="Featured projects">
        {projects.map((project, i) => (
          <motion.article
            key={project.title}
            initial={reduce ? false : { y: 36 }}
            whileInView={{ y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ delay: Math.min(i, 3) * 0.08, duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            whileHover={reduce ? undefined : { y: -8 }}
            className={`relative flex min-h-[640px] w-[86vw] max-w-[440px] shrink-0 snap-center flex-col overflow-hidden rounded-[2rem] bg-gradient-to-br ${project.wash} p-6 shadow-xl shadow-black/5 ring-1 ring-black/5 sm:p-8`}
          >
            <div className="relative">
              {project.image ? (
                <a href={project.href} aria-label={`Open ${project.title} live site`} className="group block overflow-hidden rounded-[1.4rem] bg-white shadow-2xl shadow-black/10 ring-1 ring-black/10">
                  <span className="flex items-center gap-1.5 border-b border-black/5 bg-white px-4 py-2.5" aria-hidden="true">
                    <span className="h-2.5 w-2.5 rounded-full bg-rose-300" />
                    <span className="h-2.5 w-2.5 rounded-full bg-amber-300" />
                    <span className="h-2.5 w-2.5 rounded-full bg-emerald-300" />
                    <span className="ml-3 truncate rounded-full bg-black/[0.04] px-3 py-1 text-[10px] font-semibold text-ink-muted">{project.href.replace('https://', '')}</span>
                  </span>
                  <span className="block overflow-hidden">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={project.image} alt={project.imageAlt} loading="lazy" className="aspect-[16/10] w-full object-cover object-top transition duration-700 ease-out group-hover:scale-[1.04]" />
                  </span>
                </a>
              ) : (
                <div className="relative min-h-[300px] overflow-hidden rounded-[1.4rem] bg-white/60 ring-1 ring-black/5">
                  <VisualArt kind={project.visual} accent={project.accent} />
                  <p className="absolute bottom-4 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-ink px-4 py-1.5 text-[11px] font-bold text-white">Private build · no public frontpage</p>
                </div>
              )}
            </div>
            <p className="mt-2 w-fit rounded-full bg-white/80 px-3 py-1 text-[11px] font-black uppercase tracking-[0.16em] text-ink shadow-sm backdrop-blur">
              {project.tag}
            </p>
            <h3 className="mt-4 font-display text-4xl font-medium italic leading-[1.02] text-ink sm:text-5xl">
              {project.title}
            </h3>
            <p className="mt-3 text-base leading-relaxed text-ink-soft">{project.body}</p>
            <p className="mt-4 text-sm font-bold" style={{ color: project.accent }}>{project.proof}</p>
            <a href={project.href} className="mt-auto inline-flex w-fit items-center gap-2 rounded-full bg-ink px-5 py-3 pt-3 text-sm font-bold text-white no-underline shadow-lg transition hover:bg-pine" style={{ marginTop: 'auto' }}>
              {project.linkLabel}
              <ArrowUpRight size={16} aria-hidden="true" />
            </a>
          </motion.article>
        ))}
      </div>

      <div className="mx-auto mt-6 max-w-6xl px-5 md:px-8" aria-hidden="true">
        <div className="h-1 overflow-hidden rounded-full bg-hairline">
          <motion.div className="h-full origin-left rounded-full bg-pine" style={{ scaleX: progress }} />
        </div>
      </div>
    </section>
  )
}
