import HeroStatement from '../components/HeroStatement'
import SectionIndex from '../components/SectionIndex'
import FeaturedWork from '../components/FeaturedWork'
import ServiceGroups from '../components/ServiceGroups'
import PhilosophyBand from '../components/PhilosophyBand'
import AboutSummary from '../components/AboutSummary'
import ContactCTA from '../components/ContactCTA'
import Reveal from '../components/Reveal'
import { featuredWork } from '../content/projects'
import { site } from '../content/site'
import { usePageTitle } from '../hooks/usePageTitle'

const marqueeItems = site.serviceGroups.map((g) => g.name)

export default function HomePage() {
  usePageTitle('Mahbubur Rahman — Brand & Communications Designer, Dhaka')

  return (
    <>
      <HeroStatement />

      <div className="marquee" aria-hidden="true">
        <div className="marquee-track">
          {[0, 1].map((set) => (
            <div className="marquee-set" key={set} aria-hidden={set === 1}>
              {marqueeItems.map((name) => (
                <span className="marquee-item" key={`${set}-${name}`}>
                  {name}
                  <i>✦</i>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      <section className="section container" aria-labelledby="home-work-label">
        <SectionIndex number="01" label="Selected Work" />
        <FeaturedWork items={featuredWork} />
      </section>

      <section className="section container" aria-labelledby="home-services-label">
        <SectionIndex number="02" label="Services" />
        <Reveal>
          <ServiceGroups compact />
        </Reveal>
      </section>

      <PhilosophyBand />

      <section className="section container" aria-labelledby="home-about-label">
        <SectionIndex number="04" label="About" />
        <Reveal>
          <AboutSummary />
        </Reveal>
      </section>

      <ContactCTA />
    </>
  )
}
