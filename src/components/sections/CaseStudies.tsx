import { ArrowUpRight, ExternalLink } from 'lucide-react'
import Reveal from '@/components/ui/Reveal'
import { flagshipBuilds, caseStudies, moreWork, contributorProof, githubProof } from '@/lib/data'

function SectionHeading({
  number,
  kicker,
  title,
  intro,
}: {
  number: string
  kicker: string
  title: string
  intro?: string
}) {
  return (
    <Reveal>
      <div className="mb-10 md:mb-14">
        <p className="flex items-baseline gap-3">
          <span className="section-number">{number}</span>
          <span className="kicker">{kicker}</span>
        </p>
        <h2 className="section-title mt-3 max-w-2xl">{title}</h2>
        {intro && (
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-ink-soft md:text-lg">
            {intro}
          </p>
        )}
      </div>
    </Reveal>
  )
}

export default function CaseStudies() {
  return (
    <section id="work" aria-labelledby="work-heading" className="border-b border-hairline">
      <div className="mx-auto max-w-6xl px-5 py-16 md:px-8 md:py-24">
        <SectionHeading
          number="01"
          kicker="Selected work"
          title="Flagship builds and the tools behind them"
          intro="Live products, submitted hackathon builds and the evaluation tools behind them. Every claim below links to a repository, a live site or a submission, and the limits are stated where they matter."
        />

        <Reveal>
          <div className="mb-16 md:mb-20">
            <h3 className="font-display text-2xl font-medium text-ink">Flagship builds</h3>
            <ul className="mt-8 divide-y divide-hairline border-y border-hairline">
              {flagshipBuilds.map((item) => (
                <li key={item.title} className="py-5">
                  <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6">
                    <div>
                      <p className="text-base font-semibold text-ink">
                        {item.repo ? (
                          <a href={item.repo} className="text-link">
                            {item.title}
                          </a>
                        ) : (
                          <span>{item.title} <span className="text-sm font-medium text-pine">Private</span></span>
                        )}
                        {item.links.map((link) => (
                          <span key={link.href}>
                            {' · '}
                            <a href={link.href} className="text-sm font-medium text-pine no-underline hover:underline">
                              {link.label}
                            </a>
                          </span>
                        ))}
                      </p>
                      <p className="mt-1 max-w-2xl text-sm leading-relaxed text-ink-soft">
                        {item.description}
                      </p>
                    </div>
                    <p className="shrink-0 text-sm text-ink-muted sm:text-right">
                      {item.proof}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
            <h3 className="mt-14 font-display text-2xl font-medium text-ink">
              GitHub proof
            </h3>
            <p className="mt-2 max-w-2xl text-base leading-relaxed text-ink-soft">
              The repository speaks first. Real numbers, live links and honest
              limits, checked 29 Dec 2026.
            </p>
            <div className="mt-8 overflow-x-auto border-y border-hairline">
              <table className="w-full text-left text-sm">
                <thead>
                  <tr className="border-b border-hairline text-ink">
                    <th className="py-3 pr-4 font-semibold">Project</th>
                    <th className="py-3 font-semibold">Proof</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-hairline">
                  {githubProof.map((row) => (
                    <tr key={row.project}>
                      <td className="py-3 pr-4 font-semibold text-ink">
                        <a href={row.href} className="text-link">{row.project}</a>
                      </td>
                      <td className="py-3 text-ink-soft">{row.proof}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <h3 className="mt-14 font-display text-2xl font-medium text-ink">
              Open source contributors
            </h3>
            <p className="mt-2 max-w-2xl text-base leading-relaxed text-ink-soft">
              Eight external contributors have merged work across five repositories, including voicehelpdesk and veilgrade merges on 29 Dec 2026.
              Every pull request is reviewed to senior standard, tested, and merged
              only when it is safe and excellent. Real contributors, real merges,
              no fake stars.
            </p>
            <ul className="mt-8 divide-y divide-hairline border-y border-hairline">
              {contributorProof.map((item) => (
                <li key={item.repo} className="py-5">
                  <p className="text-base font-semibold text-ink">
                    <a href={item.repoHref} className="text-link">{item.repo}</a>
                  </p>
                  <ul className="mt-2 space-y-1.5">
                    {item.people.map((person) => (
                      <li key={person.name} className="text-sm leading-relaxed text-ink-soft">
                        <a href={person.href} className="font-semibold text-pine no-underline hover:underline">
                          {person.name}
                        </a>
                        {' · '}{person.work}
                      </li>
                    ))}
                  </ul>
                </li>
              ))}
            </ul>
            <h3 className="mt-14 font-display text-2xl font-medium text-ink">
              Nine tools that encode how I evaluate
            </h3>
            <p className="mt-2 max-w-2xl text-base leading-relaxed text-ink-soft">
              Each one started as a problem I kept running into while doing the job.
              The READMEs say where each tool stops. A tool that hides its limits is a
              demo, not a tool.
            </p>
          </div>
        </Reveal>

        <div className="flex flex-col gap-14 md:gap-20">
          {caseStudies.map((study, i) => (
            <Reveal key={study.id} delay={i % 2 === 0 ? 0 : 60}>
              <article
                aria-labelledby={`case-${study.id}`}
                className="grid gap-6 rounded-sm border border-hairline bg-surface p-6 md:grid-cols-[220px_1fr] md:gap-10 md:p-10"
              >
                {/* Fact column: always on the left, so a long title in the wide column never runs into the case number */}
                <div className="border-b border-hairline pb-5 md:border-b-0 md:border-r md:pb-0 md:pr-8">
                  <p className="font-display text-4xl font-medium text-pine">
                    {study.index}
                  </p>
                  <p className="mt-4 text-xs font-semibold uppercase tracking-[0.14em] text-ink-faint">
                    {study.year} · Open source
                  </p>
                  <ul className="mt-4 flex flex-wrap gap-1.5">
                    {study.stack.map((tag) => (
                      <li
                        key={tag}
                        className="rounded-full border border-hairline bg-paper px-2.5 py-1 text-xs text-ink-soft"
                      >
                        {tag}
                      </li>
                    ))}
                  </ul>
                  <ul className="mt-5 space-y-1.5">
                    {study.evidence.map((item) => (
                      <li key={item} className="flex items-start gap-2 text-sm text-ink-soft">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-pine" aria-hidden="true" />
                        {item}
                      </li>
                    ))}
                  </ul>
                  <p className="mt-6 flex flex-wrap gap-x-4 gap-y-2">
                    <a
                      href={study.repo}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-pine no-underline hover:underline"
                    >
                      Repository
                      <ArrowUpRight size={15} aria-hidden="true" />
                    </a>
                    {study.live && (
                      <a
                        href={study.live}
                        className="inline-flex items-center gap-1.5 text-sm font-semibold text-pine no-underline hover:underline"
                      >
                        Live site
                        <ExternalLink size={14} aria-hidden="true" />
                      </a>
                    )}
                  </p>
                </div>

                {/* Narrative column */}
                <div>
                  <h3
                    id={`case-${study.id}`}
                    className="break-words font-display text-2xl font-medium leading-snug text-ink md:text-3xl"
                  >
                    {study.title}
                  </h3>
                  <p className="mt-2 text-lg leading-relaxed text-ink-soft">
                    {study.oneLiner}
                  </p>
                  <div className="mt-6 space-y-5 text-base leading-relaxed text-ink-soft">
                    <p>
                      <span className="font-semibold text-ink">The problem. </span>
                      {study.problem}
                    </p>
                    <p>
                      <span className="font-semibold text-ink">The approach. </span>
                      {study.approach}
                    </p>
                    <p>
                      <span className="font-semibold text-ink">The outcome. </span>
                      {study.outcome}
                    </p>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        {/* More work */}
        <Reveal>
          <div className="mt-16 md:mt-20">
            <h3 className="font-display text-2xl font-medium text-ink">More work</h3>
            <p className="mt-2 max-w-2xl text-base leading-relaxed text-ink-soft">
              Five more evaluation tools, one dispatch platform and one live product.
              Listed briefly. The case studies above are the argument.
            </p>
            <ul className="mt-8 divide-y divide-hairline border-y border-hairline">
              {moreWork.map((item) => (
                <li key={item.title} className="py-5">
                  <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6">
                    <div>
                      <p className="text-base font-semibold text-ink">
                        {item.repo ? (
                          <a href={item.repo} className="text-link">
                            {item.title}
                          </a>
                        ) : (
                          <span>{item.title} <span className="text-sm font-medium text-pine">Private</span></span>
                        )}
                        {item.live && (
                          <>
                            {' · '}
                            <a href={item.live} className="text-sm font-medium text-pine no-underline hover:underline">
                              Live site
                            </a>
                          </>
                        )}
                      </p>
                      <p className="mt-1 max-w-2xl text-sm leading-relaxed text-ink-soft">
                        {item.description}
                      </p>
                    </div>
                    <p className="shrink-0 text-sm text-ink-muted sm:text-right">
                      {item.proof}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
