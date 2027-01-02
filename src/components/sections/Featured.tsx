'use client'

import { useCallback, useEffect, useRef, useState, type PointerEvent } from 'react'
import { ArrowLeft, ArrowRight, ArrowUpRight, Pause, Play } from 'lucide-react'
import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from 'motion/react'

type Visual = 'eval' | 'rent' | 'food' | 'jobs' | 'stock' | 'ledger' | 'ml' | 'shield' | 'warning' | 'trace'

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
    proof: '300 live tasks · 500 merged · 309 tests',
    href: 'https://evalforgeservice.onrender.com',
    linkLabel: 'Open EvalForge',
    visual: 'eval',
    image: '/featured/evalforge.svg',
    imageAlt: 'EvalForge live dashboard frontpage',
    wash: 'from-emerald-100 via-teal-50 to-amber-50',
    accent: '#1d5c3f',
  },
  {
    title: 'WarningProof',
    tag: 'Featured · Live Gemini product',
    body: 'Checks a translated safety warning still warns, across text, poster photo and voice note, with evidence a speaker can review.',
    proof: 'Live text, audio and photo passed · 16 tests',
    href: 'https://warningproof.vercel.app',
    linkLabel: 'Open WarningProof',
    visual: 'warning',
    image: 'https://warningproof.vercel.app/cover.webp',
    imageAlt: 'WarningProof premium cover with warning evidence shield',
    wash: 'from-amber-100 via-orange-50 to-emerald-50',
    accent: '#b45309',
  },
  {
    title: 'TraceProof',
    tag: 'Featured · Agent evaluation',
    body: 'Finds the earliest provable failure in a recorded AI agent run, with exact evidence and honest misses published.',
    proof: '103 tests · Pages live · tau false alarms 20 of 1,183',
    href: 'https://sharif899.github.io/traceproof/',
    linkLabel: 'Open TraceProof',
    visual: 'trace',
    image: 'https://raw.githubusercontent.com/Sharif899/traceproof/main/assets/cover.webp',
    imageAlt: 'TraceProof premium cover with agent trajectory evidence',
    wash: 'from-sky-100 via-cyan-50 to-emerald-50',
    accent: '#0369a1',
  },
  {
    title: 'mlevaluationtoolkit',
    tag: 'Featured · Open source',
    body: 'Calibration, error slices and confusion analysis that show where a classifier earns trust and where it does not.',
    proof: '6,091 lines · 373 tests · Pages live',
    href: 'https://github.com/Sharif899/mlevaluationtoolkit',
    linkLabel: 'Open toolkit repository',
    visual: 'ml',
    image: '/featured/mlevaluationtoolkit.svg',
    imageAlt: 'mlevaluationtoolkit live Pages frontpage',
    wash: 'from-cyan-100 via-teal-50 to-lime-50',
    accent: '#0f766e',
  },
  {
    title: 'ShieldProof',
    tag: 'Featured · Open source repository',
    body: 'Senior security engineering proof with attack thinking, measured controls and tests behind every claim.',
    proof: '5,901 production lines · 77 tests',
    href: 'https://github.com/Sharif899/ShieldProof',
    linkLabel: 'Open ShieldProof repository',
    visual: 'shield',
    image: '/featured/shieldproof.svg',
    imageAlt: 'ShieldProof repository cover on GitHub, Sharif899',
    wash: 'from-rose-100 via-orange-50 to-amber-50',
    accent: '#be123c',
  },
  {
    title: 'StockVault',
    tag: 'Featured · Open source repository',
    body: 'Inventory, orders, payments and audit proof where every unit is accounted for and every change is chained.',
    proof: '22,438 production lines · 307 tests',
    href: 'https://github.com/Sharif899/stockvault',
    linkLabel: 'Open StockVault repository',
    visual: 'stock',
    image: '/featured/stockvault.svg',
    imageAlt: 'StockVault repository frontpage on GitHub, Sharif899',
    wash: 'from-violet-100 via-purple-50 to-pink-50',
    accent: '#6d28d9',
  },
  {
    title: 'LedgerOps',
    tag: 'Featured · Private flagship',
    body: 'Private operations platform built to sell, with measured size, a deep test suite and honest limits.',
    proof: '57,883 production lines · 599 tests',
    href: 'https://github.com/Sharif899',
    linkLabel: 'Private build, GitHub profile',
    visual: 'ledger',
    wash: 'from-stone-200 via-amber-50 to-emerald-50',
    accent: '#44403c',
  },
  {
    title: 'WorldwideGigs',
    tag: 'Featured · Live jobs board',
    body: 'AI roles with honest Nigeria eligibility labels, clean apply routes and closed roles removed daily.',
    proof: '339 live listings · 128 Nigeria eligible',
    href: 'https://worldwidegigs.vercel.app',
    linkLabel: 'Open WorldwideGigs',
    visual: 'jobs',
    image: '/featured/worldwidegigs339.svg',
    imageAlt: 'WorldwideGigs live board summary, 339 live roles checked 1 Jan 2027',
    wash: 'from-sky-100 via-blue-50 to-violet-50',
    accent: '#1d4ed8',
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


function FeaturedCard({ project, index, active, reduce, duplicate = false }: { project: FeaturedProject; index: number; active: boolean; reduce: boolean | null; duplicate?: boolean }) {
  const pointerX = useMotionValue(0.5)
  const pointerY = useMotionValue(0.5)
  const rotateX = useSpring(useTransform(pointerY, [0, 1], [5, -5]), { stiffness: 180, damping: 22 })
  const rotateY = useSpring(useTransform(pointerX, [0, 1], [-7, 7]), { stiffness: 180, damping: 22 })

  const tilt = (event: PointerEvent<HTMLElement>) => {
    if (reduce || event.pointerType !== 'mouse') return
    const rect = event.currentTarget.getBoundingClientRect()
    pointerX.set((event.clientX - rect.left) / rect.width)
    pointerY.set((event.clientY - rect.top) / rect.height)
  }
  const resetTilt = () => { pointerX.set(0.5); pointerY.set(0.5) }

  return (
    <motion.article
      initial={reduce ? false : { y: 44, rotate: index % 2 ? 1.2 : -1.2 }}
      whileInView={{ y: 0, rotate: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ delay: Math.min(index, 3) * 0.08, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      onPointerMove={tilt}
      onPointerLeave={resetTilt}
      className="group/card w-[86vw] max-w-[440px] shrink-0 [perspective:1200px]"
      aria-current={active && !duplicate ? 'true' : undefined}
      aria-hidden={duplicate || undefined}
    >
      <motion.div
        animate={reduce ? undefined : { scale: active ? 1 : 0.955, opacity: active ? 1 : 0.72, y: active ? -6 : 0 }}
        whileHover={reduce ? undefined : { y: -12 }}
        transition={{ type: 'spring', stiffness: 170, damping: 24 }}
        style={reduce ? undefined : { rotateX, rotateY, transformStyle: 'preserve-3d' }}
        className={`relative flex min-h-[640px] flex-col overflow-hidden rounded-[2rem] bg-gradient-to-br ${project.wash} p-6 shadow-xl shadow-black/5 ring-1 ring-black/5 sm:p-8 ${active ? 'shadow-2xl shadow-black/15 ring-black/10' : ''}`}
      >
        <motion.span
          aria-hidden="true"
          animate={reduce ? undefined : { x: [0, 34, 0], y: [0, -22, 0], scale: [1, 1.18, 1] }}
          transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut', delay: index * 0.6 }}
          className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full opacity-25 blur-2xl"
          style={{ background: project.accent }}
        />
        <div className="relative" style={{ transform: 'translateZ(34px)' }}>
          {project.image ? (
            <a href={project.href} tabIndex={duplicate ? -1 : undefined} aria-label={`Open ${project.title} live site`} className="group block overflow-hidden rounded-[1.4rem] bg-white shadow-2xl shadow-black/10 ring-1 ring-black/10">
              <span className="flex items-center gap-1.5 border-b border-black/5 bg-white px-4 py-2.5" aria-hidden="true">
                <span className="h-2.5 w-2.5 rounded-full bg-rose-300" />
                <span className="h-2.5 w-2.5 rounded-full bg-amber-300" />
                <span className="h-2.5 w-2.5 rounded-full bg-emerald-300" />
                <span className="ml-3 truncate rounded-full bg-black/[0.04] px-3 py-1 text-[10px] font-semibold text-ink-muted">{project.href.replace('https://', '')}</span>
                <span className={`ml-auto h-2 w-2 shrink-0 rounded-full ${active ? 'animate-pulse' : ''}`} style={{ background: project.accent }} />
              </span>
              <span className="relative block overflow-hidden">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={project.image} alt={project.imageAlt} loading="lazy" className={`featured-frontpage aspect-[16/10] w-full object-cover ${active && !reduce ? 'is-active' : ''}`} />
                <span aria-hidden="true" className="featured-shine pointer-events-none absolute inset-y-0 w-1/3 bg-gradient-to-r from-transparent via-white/45 to-transparent" />
              </span>
            </a>
          ) : (
            <div className="relative min-h-[300px] overflow-hidden rounded-[1.4rem] bg-white/60 ring-1 ring-black/5">
              <VisualArt kind={project.visual} accent={project.accent} />
              <p className="absolute bottom-4 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-ink px-4 py-1.5 text-[11px] font-bold text-white">Private build · no public frontpage</p>
            </div>
          )}
        </div>
        <motion.p
          animate={reduce ? undefined : { y: [0, -4, 0] }}
          transition={{ duration: 3.6, repeat: Infinity, ease: 'easeInOut', delay: index * 0.35 }}
          className="mt-5 w-fit rounded-full bg-white/80 px-3 py-1 text-[11px] font-black uppercase tracking-[0.16em] text-ink shadow-sm backdrop-blur"
        >
          {project.tag}
        </motion.p>
        <h3 className="mt-4 break-words font-display text-[2rem] font-medium italic leading-[1.08] text-ink [overflow-wrap:anywhere] sm:text-5xl">{project.title}</h3>
        <p className="mt-3 text-base leading-relaxed text-ink-soft">{project.body}</p>
        <p className="mt-4 flex items-center gap-2 text-sm font-bold" style={{ color: project.accent }}>
          <span className={`h-2 w-2 rounded-full ${active && !reduce ? 'animate-ping' : ''}`} style={{ background: project.accent }} aria-hidden="true" />
          {project.proof}
        </p>
        <a href={project.href} tabIndex={duplicate ? -1 : undefined} className="group/cta mt-auto inline-flex w-fit items-center gap-2 rounded-full bg-ink px-5 py-3 text-sm font-bold text-white no-underline shadow-lg transition duration-300 hover:bg-pine" style={{ marginTop: 'auto' }}>
          {project.linkLabel}
          <ArrowUpRight size={16} aria-hidden="true" className="transition duration-300 group-hover/cta:-translate-y-0.5 group-hover/cta:translate-x-0.5" />
        </a>
      </motion.div>
    </motion.article>
  )
}

export default function Featured() {
  const trackRef = useRef<HTMLDivElement>(null)
  const touchingRef = useRef(false)
  const [active, setActive] = useState(0)
  const [paused, setPaused] = useState(false)
  const reduce = useReducedMotion()

  const goTo = useCallback((index: number) => {
    const track = trackRef.current
    const card = track?.children[index] as HTMLElement | undefined
    if (!track || !card) return
    track.scrollTo({ left: card.offsetLeft - (track.clientWidth - card.clientWidth) / 2, behavior: reduce ? 'auto' : 'smooth' })
  }, [reduce])

  const move = (dir: number) => goTo((active + dir + projects.length) % projects.length)

  // The cards themselves drift continuously, including on mobile. The list is
  // rendered twice so the track can wrap seamlessly; motion only yields while
  // a finger is actively dragging, then resumes the moment it lifts.
  useEffect(() => {
    if (reduce) return
    let raf = 0
    let last = performance.now()
    const step = (now: number) => {
      const track = trackRef.current
      const dt = Math.min(now - last, 50)
      last = now
      if (track && !paused && !touchingRef.current && !document.hidden) {
        track.scrollLeft += dt * 0.045
        const first = track.children[0] as HTMLElement | undefined
        const duplicate = track.children[projects.length] as HTMLElement | undefined
        if (first && duplicate) {
          const cycle = duplicate.offsetLeft - first.offsetLeft
          if (cycle > 0 && track.scrollLeft >= cycle) track.scrollLeft -= cycle
        }
      }
      raf = requestAnimationFrame(step)
    }
    raf = requestAnimationFrame(step)
    return () => cancelAnimationFrame(raf)
  }, [reduce, paused])

  const onScroll = () => {
    const track = trackRef.current
    if (!track) return
    const centre = track.scrollLeft + track.clientWidth / 2
    let nearest = 0
    let distance = Infinity
    Array.from(track.children).forEach((child, i) => {
      const el = child as HTMLElement
      const d = Math.abs(el.offsetLeft + el.clientWidth / 2 - centre)
      if (d < distance) { distance = d; nearest = i }
    })
    const wrapped = nearest % projects.length
    setActive((current) => (current === wrapped ? current : wrapped))
  }

  return (
    <section id="featured" aria-labelledby="featured-heading" className="overflow-hidden border-b border-hairline bg-paper py-16 md:py-24">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="kicker">Featured work</p>
            <h2 id="featured-heading" className="mt-3 max-w-2xl break-words font-display text-4xl font-medium leading-[1.08] text-ink md:text-6xl">
              Products people can <em className="text-pine">open, use and check.</em>
            </h2>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-ink-soft md:text-lg">
              Live AI first: EvalForge, WarningProof and TraceProof. Then ML, security and open source proof, private LedgerOps, and live jobs, commerce and property products. Swipe through the strongest work first.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <button type="button" onClick={() => setPaused((v) => !v)} aria-pressed={paused} className="inline-flex min-h-12 items-center gap-2 rounded-full border border-hairline bg-white px-5 py-3 text-sm font-bold text-ink shadow-sm transition hover:border-pine hover:text-pine">
              {paused ? <Play size={17} aria-hidden="true" /> : <Pause size={17} aria-hidden="true" />}
              {paused ? 'Play moving cards' : 'Pause moving cards'}
            </button>
            <motion.button type="button" whileHover={reduce ? undefined : { scale: 1.08, rotate: -4 }} whileTap={reduce ? undefined : { scale: 0.92 }} onClick={() => move(-1)} aria-label="Previous featured project" className="grid h-12 w-12 place-items-center rounded-full border border-hairline bg-white text-ink shadow-sm transition hover:border-pine hover:text-pine">
              <ArrowLeft size={19} aria-hidden="true" />
            </motion.button>
            <motion.button type="button" whileHover={reduce ? undefined : { scale: 1.08, rotate: 4 }} whileTap={reduce ? undefined : { scale: 0.92 }} onClick={() => move(1)} aria-label="Next featured project" className="grid h-12 w-12 place-items-center rounded-full border border-hairline bg-white text-ink shadow-sm transition hover:border-pine hover:text-pine">
              <ArrowRight size={19} aria-hidden="true" />
            </motion.button>
          </div>
        </div>
      </div>

      <div
        ref={trackRef}
        onScroll={onScroll}
        onPointerDown={() => { touchingRef.current = true }}
        onPointerUp={() => { touchingRef.current = false }}
        onPointerCancel={() => { touchingRef.current = false }}
        onPointerLeave={() => { touchingRef.current = false }}
        className="featured-track mt-10 flex gap-5 overflow-x-auto px-5 pb-6 pt-3 md:px-[max(2rem,calc((100vw-72rem)/2+2rem))]"
        aria-label="Featured projects carousel"
        aria-roledescription="carousel"
      >
        {[...projects, ...projects].map((project, i) => (
          <FeaturedCard key={`${project.title}-${i}`} project={project} index={i % projects.length} active={i % projects.length === active} reduce={reduce} duplicate={i >= projects.length} />
        ))}
      </div>

      <div className="mx-auto mt-6 max-w-6xl px-5 md:px-8" aria-hidden="true">
        <div className="h-1 overflow-hidden rounded-full bg-hairline">
          <motion.div className="h-full origin-left rounded-full bg-pine" animate={{ scaleX: (active + 1) / projects.length }} transition={{ type: 'spring', stiffness: 90, damping: 24 }} />
        </div>
      </div>
      <div className="mx-auto mt-5 flex max-w-6xl flex-wrap items-center justify-between gap-4 px-5 md:px-8">
        <div className="flex items-center gap-2" role="tablist" aria-label="Choose featured project">
          {projects.map((project, i) => (
            <button
              key={project.title}
              type="button"
              role="tab"
              aria-selected={i === active}
              aria-label={`Show ${project.title}`}
              onClick={() => goTo(i)}
              className="grid h-8 place-items-center rounded-full px-1"
            >
              <motion.span
                animate={{ width: i === active ? 34 : 9, opacity: i === active ? 1 : 0.35 }}
                transition={{ type: 'spring', stiffness: 260, damping: 26 }}
                className="block h-2.5 rounded-full"
                style={{ background: project.accent }}
              />
            </button>
          ))}
        </div>
        <p className="text-xs font-bold uppercase tracking-[0.16em] text-ink-muted" aria-live="polite">
          {projects[active].title} · {active + 1} of {projects.length}{reduce ? '' : paused ? ' · paused' : ' · moving'}
        </p>
      </div>
    </section>
  )
}
