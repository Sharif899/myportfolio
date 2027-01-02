'use client'

import { motion, useReducedMotion } from 'motion/react'

const stats = [
  { value: 300, suffix: '', label: 'live EvalForge tasks across 9 suites' },
  { value: 343, suffix: '', label: 'live WorldwideGigs listings checked' },
  { value: 57883, suffix: '', label: 'LedgerOps production lines, private by design' },
  { value: 12000, suffix: '+', label: 'responses scored at 99 percent quality' },
]

function Counter({ value, suffix }: { value: number; suffix: string }) {
  // Final measured value only. No count up, so no false intermediate number
  // is ever shown for a proof figure.
  return (
    <span>
      {value.toLocaleString('en-GB')}
      {suffix}
    </span>
  )
}

export default function Impact() {
  const reduce = useReducedMotion()
  return (
    <section aria-labelledby="impact-heading" className="border-b border-hairline bg-white py-16 md:py-24">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <p className="flex items-center gap-4 text-xs font-bold uppercase tracking-[0.32em] text-ink-muted">
          <span className="h-px flex-1 bg-hairline" aria-hidden="true" />
          Impact
          <span className="h-px flex-1 bg-hairline" aria-hidden="true" />
        </p>
        <motion.h2
          id="impact-heading"
          initial={reduce ? false : { y: 28 }}
          whileInView={{ y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto mt-8 max-w-4xl text-center font-display text-4xl font-medium italic leading-[1.08] text-ink md:text-6xl"
        >
          How the Work Is Actually Built.
        </motion.h2>
        <p className="mx-auto mt-5 max-w-2xl text-center text-base leading-relaxed text-ink-soft md:text-lg">
          Real products, real tests and real limits. Every number below can be opened and checked.
        </p>
        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={reduce ? false : { y: 24 }}
              whileInView={{ y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.09, duration: 0.6 }}
              className="rounded-[1.75rem] bg-paper p-6 ring-1 ring-hairline"
            >
              <p className="font-display text-4xl font-medium text-pine md:text-5xl">
                <Counter value={stat.value} suffix={stat.suffix} />
              </p>
              <p className="mt-3 text-sm leading-relaxed text-ink-soft">{stat.label}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
