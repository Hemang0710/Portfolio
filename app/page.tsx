import Image from 'next/image'
import { ArrowUpRight } from 'lucide-react'
import ThemeToggle from '@/components/ThemeToggle'
import ContactForm from '@/components/ContactForm'
import { siteConfig } from '@/lib/site-config'
import { projects, experience, skills, education, certifications } from '@/lib/portfolio-data'

const { links } = siteConfig

const nav = [
  ['Projects', '#projects'],
  ['Experience', '#experience'],
  ['Skills', '#skills'],
  ['About', '#about'],
  ['Contact', '#contact'],
] as const

/** Make the figures in a bullet stand out from the prose around them. */
function Figures({ text }: { text: string }) {
  return (
    <>
      {text.split(/((?<![\w-])\d[\d,.]*\+?%?)/).map((part, i) =>
        i % 2 ? (
          <span key={i} className="font-medium text-fg">
            {part}
          </span>
        ) : (
          part
        ),
      )}
    </>
  )
}

function Section({ id, title, intro, children }: { id: string; title: string; intro?: string; children: React.ReactNode }) {
  return (
    <section id={id} className="wrap py-20 sm:py-24">
      <h2 className="text-3xl font-medium tracking-tight">{title}</h2>
      {intro && <p className="mt-3 max-w-xl text-muted">{intro}</p>}
      <div className="mt-12">{children}</div>
    </section>
  )
}

function Ext({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className="group inline-flex items-center gap-1 text-sm text-muted transition-colors hover:text-fg">
      {children}
      <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
    </a>
  )
}

export default function Home() {
  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded focus:bg-fg focus:px-3 focus:py-2 focus:text-bg">
        Skip to content
      </a>

      <header className="sticky top-0 z-40 border-b border-line/70 bg-bg/80 backdrop-blur">
        <div className="wrap flex h-14 items-center justify-between">
          <a href="#top" className="font-medium tracking-tight">
            Hemang Patel
          </a>
          <nav aria-label="Primary" className="flex items-center gap-1">
            <ul className="mr-2 hidden items-center gap-1 md:flex">
              {nav.map(([label, href]) => (
                <li key={href}>
                  <a href={href} className="rounded-md px-3 py-1.5 text-sm text-muted transition-colors hover:text-fg">
                    {label}
                  </a>
                </li>
              ))}
            </ul>
            <a href={links.resumePdf} target="_blank" rel="noopener" className="rounded-md px-3 py-1.5 text-sm text-muted transition-colors hover:text-fg">
              Resume
            </a>
            <ThemeToggle />
          </nav>
        </div>
      </header>

      <main id="main">
        {/* Intro */}
        <section id="top" className="wrap pb-16 pt-20 sm:pt-28">
          <p className="rise inline-flex items-center gap-2 text-sm text-muted">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full rounded-full bg-accent opacity-60 motion-safe:animate-ping" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
            </span>
            Open to full-time roles anywhere in Canada or remote
          </p>

          <h1 className="rise mt-6 max-w-3xl text-4xl font-medium leading-[1.1] tracking-[-0.03em] sm:text-6xl [animation-delay:80ms]">
            I build AI systems
            <br />
            <span className="text-muted">that check their own work.</span>
          </h1>

          <p className="rise mt-6 max-w-2xl text-lg leading-relaxed text-muted [animation-delay:160ms]">
            I’m Hemang, a software engineer in Toronto with 3+ years of experience building LLM applications, AI agents, and the APIs
            behind them, mostly in Python and TypeScript. Right now I work on agentic AI at Mercor.
          </p>

          <p className="rise mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm [animation-delay:240ms]">
            <a href="#projects" className="font-medium text-fg underline decoration-accent decoration-2 underline-offset-[6px] hover:decoration-fg">
              View my projects
            </a>
            <Ext href={links.resumePdf}>Download resume</Ext>
            <Ext href={links.github}>GitHub</Ext>
            <Ext href={links.linkedin}>LinkedIn</Ext>
          </p>

          <dl className="rise mt-16 grid grid-cols-2 gap-y-6 border-t border-line pt-8 md:grid-cols-4 [animation-delay:320ms]">
            {[
              ['Currently', 'Software Engineer at Mercor'],
              ['Studying', 'AI & Data Analytics, NPower Canada'],
              ['Based in', 'Toronto, Canada'],
              ['Experience', '3+ years'],
            ].map(([k, val]) => (
              <div key={k} className="pr-4">
                <dt className="label">{k}</dt>
                <dd className="mt-1">{val}</dd>
              </div>
            ))}
          </dl>
        </section>

        <Section id="projects" title="Projects" intro="Three things I built end to end. Each one is live, so you can try it.">
          <div className="grid gap-6 lg:grid-cols-3">
            {projects.map((p) => (
              <article key={p.name} className="flex flex-col overflow-hidden rounded-xl border border-line bg-surface">
                <a href={p.live} target="_blank" rel="noopener noreferrer" className="block overflow-hidden border-b border-line">
                  <Image
                    src={p.image.src}
                    width={p.image.width}
                    height={p.image.height}
                    alt={p.image.alt}
                    sizes="(min-width: 1024px) 340px, 100vw"
                    className="aspect-[16/10] w-full object-cover object-top transition-transform duration-500 hover:scale-[1.02]"
                  />
                </a>
                <div className="flex flex-1 flex-col p-6">
                  <p className="text-sm font-medium text-accent">{p.tagline}</p>
                  <h3 className="mt-1 text-xl font-medium tracking-tight">{p.name}</h3>
                  <p className="mt-3 text-[15px] leading-relaxed text-muted">{p.summary}</p>
                  <ul className="mt-5 space-y-2 text-[15px] leading-relaxed text-muted">
                    {p.points.map((pt) => (
                      <li key={pt} className="flex gap-3">
                        <span aria-hidden className="mt-[0.6rem] h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                        <span>
                          <Figures text={pt} />
                        </span>
                      </li>
                    ))}
                  </ul>
                  <ul className="mt-6 flex flex-wrap gap-1.5" aria-label="Built with">
                    {p.stack.map((t) => (
                      <li key={t} className="rounded-md bg-line/60 px-2 py-0.5 text-xs text-muted">
                        {t}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-auto flex gap-6 pt-6">
                    <Ext href={p.live}>Live demo</Ext>
                    <Ext href={p.code}>Source code</Ext>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </Section>

        <Section id="experience" title="Experience">
          <ol className="ml-1 max-w-3xl space-y-12 border-l border-line">
            {experience.map((job, i) => (
              <li key={job.company} className="relative pl-8">
                <span
                  aria-hidden
                  className={`absolute -left-[5px] top-1.5 h-2.5 w-2.5 rounded-full ${i === 0 ? 'bg-accent' : 'border border-faint bg-bg'}`}
                />
                <p className="text-sm text-faint">{job.period}</p>
                <h3 className="mt-1 text-lg font-medium">{job.role}</h3>
                <p className="text-muted">
                  {job.company} · {job.place}
                </p>
                <ul className="mt-4 space-y-2 leading-relaxed text-muted">
                  {job.points.map((pt) => (
                    <li key={pt} className="flex gap-3">
                      <span aria-hidden className="mt-[0.65rem] h-1 w-1 shrink-0 rounded-full bg-faint" />
                      <span>
                        <Figures text={pt} />
                      </span>
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ol>
        </Section>

        <Section id="skills" title="Skills">
          <dl className="divide-y divide-line border-y border-line">
            {skills.map((s) => (
              <div key={s.group} className="grid gap-2 py-5 md:grid-cols-[200px_1fr] md:gap-8">
                <dt className="font-medium">{s.group}</dt>
                <dd className="text-muted">{s.items.join(', ')}</dd>
              </div>
            ))}
          </dl>
        </Section>

        <Section id="about" title="About me">
          <div className="grid gap-10 md:grid-cols-12">
            <div className="md:col-span-4">
              <Image
                src="/hemang-photo.jpg"
                width={900}
                height={1600}
                alt="Portrait of Hemang Patel"
                sizes="(min-width: 768px) 320px, 100vw"
                className="aspect-[4/5] w-full max-w-xs rounded-xl border border-line object-cover object-top"
              />
            </div>
            <div className="space-y-5 text-lg leading-relaxed text-muted md:col-span-8">
              <p>
                Right now I’m a software engineer at <span className="text-fg">Mercor</span>, working on agentic AI. I write code that
                helps train and evaluate AI agents, and I review what those agents produce. Alongside that, I’m in NPower Canada’s AI
                and Data Analytics program to strengthen the data side of my work.
              </p>
              <p>
                Before Mercor I was a full-stack co-op at <span className="text-fg">PopIn</span> in Toronto, building APIs and an
                attendance-prediction feature for event organizers. I moved to Toronto in 2024 for Humber College’s IT Solutions
                program. Before that I spent nearly three years at <span className="text-fg">Techmicra</span> in Ahmedabad, building
                backend services for clients in insurance and finance.
              </p>
              <p>
                The work I enjoy most is where AI meets careful engineering: tests, monitoring, guardrails, and honest numbers about what
                a model gets wrong. Away from work I’m usually reading or planning my next trip, and I love meeting people from different
                backgrounds. If you want to talk about tech, books or travel, say hello.
              </p>
            </div>
          </div>
        </Section>

        <Section id="education" title="Education & certifications">
          <div className="grid gap-12 md:grid-cols-2">
            <ul className="space-y-6">
              {education.map((e) => (
                <li key={e.title}>
                  <p className="text-sm text-faint">{e.note}</p>
                  <p className="mt-1 font-medium">{e.title}</p>
                  <p className="text-muted">{e.school}</p>
                </li>
              ))}
            </ul>
            <ul className="divide-y divide-line border-y border-line">
              {certifications.map((c) => (
                <li key={c.name} className="flex items-baseline justify-between gap-4 py-3">
                  <span>{c.name}</span>
                  <span className="shrink-0 text-sm text-faint">
                    {c.issuer}
                    {c.year && ` · ${c.year}`}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </Section>

        <Section id="contact" title="Get in touch">
          <div className="grid gap-12 md:grid-cols-12">
            <div className="md:col-span-5">
              <p className="text-lg leading-relaxed text-muted">
                I’m looking for full-time roles anywhere in Canada or remote. Email is the fastest way to reach me, and I usually reply within a
                day.
              </p>
              <a href={`mailto:${links.email}`} className="link mt-6 inline-block text-lg text-fg">
                {links.email}
              </a>
            </div>
            <div className="md:col-span-7">
              <ContactForm />
            </div>
          </div>
        </Section>
      </main>

      <footer className="border-t border-line">
        <div className="wrap flex flex-col gap-4 py-8 text-sm text-faint sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Hemang Patel · Toronto</p>
          <div className="flex gap-6">
            <Ext href={links.github}>GitHub</Ext>
            <Ext href={links.linkedin}>LinkedIn</Ext>
            <Ext href={links.source}>Site source</Ext>
          </div>
        </div>
      </footer>
    </>
  )
}
