import Hero from '../components/Hero'
import Marquee from '../components/Marquee'
import SectionIndex from '../components/SectionIndex'
import Reveal from '../components/Reveal'
import { ExhibitionItem } from '../components/Exhibition'
import WorkIndex from '../components/WorkIndex'
import ServiceGroups from '../components/ServiceGroups'
import PhilosophyBand from '../components/PhilosophyBand'
import AboutContent from '../components/AboutContent'
import ContactBlock from '../components/ContactBlock'
import { exhibition, workItems } from '../content/projects'
import { site } from '../content/site'
import { usePageTitle } from '../hooks/usePageTitle'

// Scroll rhythm: HERO → STATEMENT → MARQUEE → PROJECT ×6 → WORK INDEX →
// SERVICES → PHILOSOPHY → ABOUT → CONTACT. Every section gets its own
// composition; the page itself is the container.
export default function HomePage() {
  usePageTitle('Mahbubur Rahman — Brand & Communications Designer, Dhaka')

  return (
    <>
      <Hero />

      <section className="statement-section container" aria-label="Introduction">
        <Reveal>
          <p className="statement-lead">{site.statementLead}</p>
          <p className="statement-support">{site.statementSupport}</p>
        </Reveal>
      </section>

      <Marquee />

      <section className="section container" aria-labelledby="work-label">
        <SectionIndex number="01" label="Selected Work" />
        <div className="exhibition">
          {exhibition.map((item, i) => (
            <Reveal key={item.slug}>
              <ExhibitionItem item={item} index={i} />
            </Reveal>
          ))}
        </div>
      </section>

      <section className="section container" aria-labelledby="index-label">
        <SectionIndex number="02" label="Work Index" />
        <Reveal>
          <WorkIndex items={workItems} />
        </Reveal>
      </section>

      <section className="section container" aria-labelledby="services-label">
        <SectionIndex number="03" label="Services" />
        <Reveal>
          <ServiceGroups />
        </Reveal>
      </section>

      <PhilosophyBand />

      <section className="section container" aria-labelledby="about-label">
        <SectionIndex number="05" label="About" />
        <Reveal>
          <AboutContent />
        </Reveal>
      </section>

      <section className="contact-section" aria-labelledby="contact-label">
        <div className="container">
          <SectionIndex number="06" label="Contact" />
          <ContactBlock />
        </div>
      </section>
    </>
  )
}
