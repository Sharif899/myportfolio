'use client'

import { ArrowDown, ArrowUpRight } from 'lucide-react'
import { motion, useReducedMotion } from 'motion/react'
import { siteConfig } from '@/lib/data'

const chips = ['EvalForge', 'OsogboRent', 'Height Ventures', 'WorldwideGigs', 'StockVault', 'LedgerOps']
const marquee = [...chips, 'mlevaluationtoolkit', 'ShieldProof', 'ClaimProof', 'TempTrail']

export default function Hero() {
  const reduce = useReducedMotion()
  const rise = (delay: number) => ({
    initial: reduce ? false : { y: 30 },
    animate: { opacity: 1, y: 0 },
    transition: { delay, duration: 0.75, ease: [0.22, 1, 0.36, 1] as const },
  })

  return (
    <section id="top" aria-labelledby="hero-heading" className="relative overflow-hidden border-b border-hairline">
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <motion.div
          animate={reduce ? undefined : { x: [0, 36, 0], y: [0, -22, 0] }}
          transition={{ duration: 14, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute -right-32 -top-32 h-96 w-96 rounded-full bg-emerald-200/50 blur-3xl"
        />
        <motion.div
          animate={reduce ? undefined : { x: [0, -28, 0], y: [0, 26, 0] }}
          transition={{ duration: 17, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute -left-40 bottom-0 h-80 w-80 rounded-full bg-amber-200/50 blur-3xl"
        />
      </div>

      <div className="relative mx-auto grid max-w-6xl gap-12 px-5 pb-14 pt-14 md:px-8 md:pb-20 md:pt-20 lg:grid-cols-[1.15fr_0.85fr] lg:items-center">
        <div>
          <motion.p {...rise(0)} className="kicker">
            Senior AI Evaluator and Trainer · {siteConfig.location}
          </motion.p>
          <motion.h1
            {...rise(0.08)}
            id="hero-heading"
            className="mt-5 font-display text-5xl font-medium leading-[1.02] text-ink sm:text-6xl md:text-7xl"
          >
            I decide whether AI systems are{' '}
            <em className="text-pine">good enough to ship.</em>
          </motion.h1>
          <motion.p {...rise(0.16)} className="mt-6 max-w-2xl text-lg leading-relaxed text-ink-soft md:text-xl">
            Seven years scoring large language models, auditing the people who label their data, and building live products for small businesses across West Africa.
          </motion.p>
          <motion.p {...rise(0.24)} className="mt-5 max-w-2xl border-l-2 border-pine pl-4 text-base leading-relaxed text-ink-muted">
            PhD, Data Science · iMerit since 2019 · Databricks since Jul 2020 · 12,000+ responses scored at 99 percent quality
          </motion.p>
          <motion.div {...rise(0.32)} className="mt-9 flex flex-wrap gap-3">
            <a href="#featured" className="btn-primary rounded-full px-7 py-3.5 shadow-lg shadow-emerald-900/10">
              See featured work
              <ArrowDown size={16} aria-hidden="true" />
            </a>
            <a href="https://github.com/Sharif899" className="btn-secondary rounded-full bg-white px-7 py-3.5 shadow-sm">
              GitHub proof
              <ArrowUpRight size={16} aria-hidden="true" />
            </a>
          </motion.div>
          <motion.p {...rise(0.4)} className="mt-6 text-sm text-ink-muted">
            Write to me:{' '}
            <a className="text-link font-semibold" href={`mailto:${siteConfig.email}`}>
              {siteConfig.email}
            </a>
          </motion.p>
        </div>

        <motion.div
          initial={reduce ? false : { scale: 0.96, y: 24 }}
          animate={{ scale: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
          className="relative mx-auto w-full max-w-md rounded-[2rem] bg-white/85 p-6 shadow-2xl shadow-emerald-950/10 ring-1 ring-black/5 backdrop-blur"
          aria-label="Current proof"
        >
          <p className="text-[11px] font-black uppercase tracking-[0.18em] text-pine">Current proof</p>
          <p className="mt-3 font-display text-3xl font-medium italic leading-tight text-ink">
            Live work first. Claims second.
          </p>
          <div className="mt-6 grid grid-cols-2 gap-3 text-sm">
            <div className="rounded-2xl bg-emerald-50 p-4">
              <p className="font-display text-3xl text-pine">300</p>
              <p className="mt-1 text-ink-soft">EvalForge live tasks</p>
            </div>
            <div className="rounded-2xl bg-amber-50 p-4">
              <p className="font-display text-3xl text-amber-800">315</p>
              <p className="mt-1 text-ink-soft">WorldwideGigs listings</p>
            </div>
            <div className="rounded-2xl bg-sky-50 p-4">
              <p className="font-display text-3xl text-sky-800">15</p>
              <p className="mt-1 text-ink-soft">OsogboRent properties</p>
            </div>
            <div className="rounded-2xl bg-violet-50 p-4">
              <p className="font-display text-3xl text-violet-800">599</p>
              <p className="mt-1 text-ink-soft">LedgerOps tests</p>
            </div>
          </div>
          <div className="mt-5 flex flex-wrap gap-2">
            {chips.map((chip, i) => (
              <motion.span
                key={chip}
                animate={reduce ? undefined : { y: [0, i % 2 ? 4 : -4, 0] }}
                transition={{ duration: 3.4 + i * 0.35, repeat: Infinity, ease: 'easeInOut' }}
                className="rounded-full bg-paper px-3 py-1.5 text-xs font-bold text-ink-soft ring-1 ring-hairline"
              >
                {chip}
              </motion.span>
            ))}
          </div>
        </motion.div>
      </div>

      <div className="relative overflow-hidden border-t border-hairline bg-white/70 py-3" aria-hidden="true">
        <div className="marquee flex w-max gap-8 whitespace-nowrap font-display text-lg italic text-ink-muted">
          {[...marquee, ...marquee].map((item, i) => (
            <span key={i} className="flex items-center gap-8">
              {item}
              <span className="h-1.5 w-1.5 rounded-full bg-pine" />
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}
