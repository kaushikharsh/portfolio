import { type ReactNode, useRef } from 'react'
import { Background } from './components/Background'
import { intro, jobs, links, mainStory, stack, stories } from './content'
import { Road } from './courier/Road'
import { useCourier } from './courier/useCourier'
import { QueueDemo } from './queue/QueueDemo'
import { useMotion } from './useMotion'
import { useTheme } from './useTheme'

export function App() {
  const { theme, toggle: toggleTheme } = useTheme()
  const { playing, toggle: toggleMotion } = useMotion()
  const page = useRef<HTMLElement>(null)
  useCourier(page, playing)

  return (
    <div className="page" data-motion={playing ? 'playing' : 'paused'}>
      <Background playing={playing} theme={theme} />

      <div className="controls">
        <button type="button" onClick={toggleMotion}>
          {playing ? 'Pause motion' : 'Play motion'}
        </button>
        <button type="button" onClick={toggleTheme}>
          {theme === 'dark' ? 'Light theme' : 'Dark theme'}
        </button>
      </div>

      <main ref={page}>
        <section className="intro">
          <h1>{intro.name}</h1>
          <p className="headline">{intro.headline}</p>
          <p className="now">{intro.now}</p>
          <Links />
          <Road />
        </section>

        <Section title="Work">
          <article className="main-story">
            <div>
              <h3>{mainStory.title}</h3>
              <p>{mainStory.detail}</p>
            </div>
            <QueueDemo playing={playing} />
          </article>
          <div className="columns stories">
            {stories.map(({ title, detail }) => (
              <article key={title}>
                <h3>{title}</h3>
                <p>{detail}</p>
              </article>
            ))}
          </div>
        </Section>

        <Section title="Experience">
          <Road stops={[0, 100 / 3, 200 / 3]} />
          <div className="columns jobs">
            {jobs.map(({ company, role, years, summary }) => (
              <article key={company}>
                <p className="years">{years}</p>
                <h3>{company}</h3>
                <p className="role">{role}</p>
                <p>{summary}</p>
              </article>
            ))}
          </div>
        </Section>

        <Section title="Stack">
          <p className="stack">{stack.join(', ')}</p>
        </Section>

        <Section title="Contact" className="contact">
          <Road stops={[60]} />
          <p>My resume has the full history. For anything else, email me or find me on LinkedIn.</p>
          <Links />
        </Section>
      </main>
    </div>
  )
}

function Section({ title, className = '', children }: { title: string; className?: string; children: ReactNode }) {
  return (
    <section className={`section ${className}`}>
      <h2>{title}</h2>
      <div>{children}</div>
    </section>
  )
}

function Links() {
  return (
    <ul className="links">
      {links.map(({ label, href }) => (
        <li key={label}>
          <a href={href}>{label}</a>
        </li>
      ))}
    </ul>
  )
}
