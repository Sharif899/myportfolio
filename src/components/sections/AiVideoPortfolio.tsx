import { ArrowUpRight } from 'lucide-react'
import Reveal from '@/components/ui/Reveal'

const videos = [
  {
    title: 'Detective Finds Phone in Grave',
    href: 'https://youtu.be/GTIdgSpuTkk',
    description: 'Google Flow portfolio sample. Crime scene storytelling with a detective reveal.',
  },
  {
    title: 'Lawyer Speaking in Courtroom',
    href: 'https://youtu.be/e9vNbsHYDC8',
    description: 'Google Flow portfolio sample. Courtroom dialogue and character performance.',
  },
  {
    title: 'Policemen Digging Grave in Bush',
    href: 'https://youtu.be/dbm0vuwYLng',
    description: 'Google Flow portfolio sample. Outdoor scene direction and suspense.',
  },
  {
    title: 'Campaign Episode 1',
    href: 'https://youtube.com/shorts/XkxObLge-1k',
    description: 'Google Flow portfolio sample. Short form episode storytelling.',
  },
  {
    title: 'Cat and Dog Dancing',
    href: 'https://youtube.com/shorts/npKHtCwWl4g',
    description: 'Google Flow portfolio sample. Silent animal comedy made for social video.',
  },
  {
    title: 'Old Building Horror Scene',
    href: 'https://youtu.be/GCZqOx60GNo',
    description: 'Google Flow portfolio sample. Nigerian horror scene and atmosphere.',
  },
]

export default function AiVideoPortfolio() {
  return (
    <section
      id="ai-video-portfolio"
      aria-labelledby="ai-video-portfolio-heading"
      className="border-b border-hairline"
    >
      <div className="mx-auto max-w-6xl px-5 py-16 md:px-8 md:py-24">
        <Reveal>
          <div className="mb-10 md:mb-14">
            <p className="kicker">AI Video Portfolio</p>
            <h2
              id="ai-video-portfolio-heading"
              className="section-title mt-3 max-w-2xl"
            >
              Google Flow video samples
            </h2>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-ink-soft md:text-lg">
              Selected AI video work created with Google Flow, covering crime
              storytelling, courtroom dialogue, horror, short episodes and
              silent animal comedy.
            </p>
          </div>
        </Reveal>

        <ol className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {videos.map((video, i) => (
            <li key={video.href}>
              <Reveal delay={(i % 3) * 80}>
                <a
                  href={video.href}
                  target="_blank"
                  rel="noreferrer"
                  className="group flex h-full flex-col rounded-sm border border-hairline bg-surface p-7 no-underline transition-colors hover:border-pine/50 md:p-8"
                >
                  <span className="flex items-start justify-between gap-4">
                    <span className="font-display text-xl font-medium leading-snug text-ink group-hover:text-pine md:text-2xl">
                      {video.title}
                    </span>
                    <ArrowUpRight
                      size={20}
                      className="mt-1 shrink-0 text-ink-faint transition-colors group-hover:text-pine"
                      aria-hidden="true"
                    />
                  </span>
                  <span className="mt-3 flex-1 text-base leading-relaxed text-ink-soft">
                    {video.description}
                  </span>
                  <span className="mt-5 text-sm font-medium text-pine">
                    Watch on YouTube →
                  </span>
                </a>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
