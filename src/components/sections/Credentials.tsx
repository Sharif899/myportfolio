import { ArrowUpRight, Award, GraduationCap, ShieldCheck } from 'lucide-react'
import Reveal from '@/components/ui/Reveal'
import { certifications, education, siteConfig, tryHackMeProof } from '@/lib/data'

export default function Credentials() {
  return (
    <section
      id="education"
      aria-labelledby="education-heading"
      className="border-b border-hairline"
    >
      <div className="mx-auto max-w-6xl px-5 py-16 md:px-8 md:py-24">
        <Reveal>
          <div className="mb-10 md:mb-14">
            <p className="flex items-baseline gap-3">
              <span className="section-number">07</span>
              <span className="kicker">Education &amp; credentials</span>
            </p>
            <h2 id="education-heading" className="section-title mt-3 max-w-2xl">
              Why the PhD matters
            </h2>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-ink-soft md:text-lg">
              The degrees are not decoration. My PhD dissertation was on
              machine learning classification, with a contribution on feature
              selection for classification. The tools on this page apply that
              research discipline to evaluation software.
            </p>
          </div>
        </Reveal>

        <div className="grid gap-12 md:grid-cols-2">
          <Reveal>
            <div>
              <h3 className="flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.14em] text-ink">
                <GraduationCap size={18} className="text-pine" aria-hidden="true" />
                Education
              </h3>
              <ol className="mt-6 space-y-7">
                {education.map((item) => (
                  <li key={item.degree} className="border-l-2 border-pine pl-5">
                    <p className="font-display text-lg font-medium leading-snug text-ink md:text-xl">
                      {item.degree}
                    </p>
                    <p className="mt-1 text-base text-ink-soft">
                      {item.school} · {item.year}
                    </p>
                    {item.detail && (
                      <p className="mt-1 text-sm leading-relaxed text-ink-muted">
                        {item.detail}
                      </p>
                    )}
                  </li>
                ))}
              </ol>
              <p className="mt-8">
                <a
                  href={siteConfig.scholarProfile}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 text-sm font-medium text-ink-soft no-underline hover:text-pine"
                >
                  Google Scholar profile
                  <ArrowUpRight size={16} aria-hidden="true" />
                </a>
              </p>
            </div>
          </Reveal>

          <Reveal delay={80}>
            <div>
              <h3 className="flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.14em] text-ink">
                <Award size={18} className="text-pine" aria-hidden="true" />
                Certifications
              </h3>
              <ol className="mt-6 space-y-7">
                {certifications.map((cert) => (
                  <li key={cert.name} className="border-l-2 border-hairline pl-5">
                    <p className="font-display text-lg font-medium leading-snug text-ink md:text-xl">
                      {cert.name}
                    </p>
                    <p className="mt-1 text-base text-ink-soft">
                      {cert.issuer} · {cert.year}
                    </p>
                  </li>
                ))}
              </ol>
              <div className="mt-10 border border-hairline bg-white p-5">
                <h4 className="flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.14em] text-ink">
                  <ShieldCheck size={18} className="text-pine" aria-hidden="true" />
                  Security proof
                </h4>
                <p className="mt-4 font-display text-lg font-medium leading-snug text-ink md:text-xl">
                  {tryHackMeProof.title}
                </p>
                <p className="mt-2 text-sm leading-relaxed text-ink-soft">
                  {tryHackMeProof.summary}
                </p>
                <ul className="mt-4 flex flex-wrap gap-2" aria-label="TryHackMe proof facts">
                  {tryHackMeProof.facts.map((fact) => (
                    <li
                      key={fact}
                      className="border border-hairline px-3 py-1 text-xs font-medium text-ink-soft"
                    >
                      {fact}
                    </li>
                  ))}
                </ul>
                <p className="mt-5">
                  <a
                    href={tryHackMeProof.href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label="View TryHackMe profile, opens in a new tab"
                    className="inline-flex items-center gap-2 text-sm font-medium text-ink-soft no-underline hover:text-pine"
                  >
                    View TryHackMe profile
                    <ArrowUpRight size={16} aria-hidden="true" />
                  </a>
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
