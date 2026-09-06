import { useEffect, useState } from 'react'
import { site } from '../content/site'
import type { WorkItem } from '../content/projects'
import { workItems } from '../content/projects'

// Interactive keyword → floating editorial index card. The three disciplines
// from the client positioning line each surface one grounded work item.
// - Real Behance items: the keyword itself links out; the popover is decorative.
// - Pending items: keyword is a focusable span; popover carries the rights flag.
// No imagery exists yet, so previews are typographic index cards.

const REPORT = workItems.find((w) => w.slug === 'annual-integrated-report') as WorkItem
const CAMPAIGN = workItems.find((w) => w.slug === 'campaign-visuals') as WorkItem
const EVENTS = workItems.find((w) => w.slug === 'brand-event-production') as WorkItem

function KeywordPreview({ item, children }: { item: WorkItem; children: string }) {
  const isReal = item.source === 'behance'
  return isReal ? (
    <a href={item.externalUrl} target="_blank" rel="noreferrer noopener" className="keyword keyword-link">
      {children}
      <span className="keyword-card" aria-hidden="true">
        <span className="keyword-card-meta">
          {item.bucket} · {item.rightsStatus === 'pending-confirmation' ? 'Rights pending' : 'On Behance'}
        </span>
        <span className="keyword-card-title">{item.title}</span>
        <span className="keyword-card-foot">
          {item.deliverables.join(' · ')}
          <span className="keyword-card-cta">View ↗</span>
        </span>
      </span>
    </a>
  ) : (
    <span className="keyword" tabIndex={0}>
      {children}
      <span className="keyword-card" aria-hidden="true">
        <span className="keyword-card-meta">{item.bucket} · Pending rights confirmation</span>
        <span className="keyword-card-title">{item.title}</span>
        <span className="keyword-card-foot">{item.deliverables.join(' · ')}</span>
      </span>
    </span>
  )
}

function useDhakaTime() {
  const [time, setTime] = useState('')
  useEffect(() => {
    const fmt = new Intl.DateTimeFormat('en-GB', {
      timeZone: 'Asia/Dhaka',
      hour: '2-digit',
      minute: '2-digit',
      hour12: false,
    })
    const tick = () => setTime(fmt.format(new Date()))
    tick()
    const id = setInterval(tick, 30000)
    return () => clearInterval(id)
  }, [])
  return time
}

// Hero = name + positioning line, asymmetric editorial layout, no stock imagery.
export default function HeroStatement() {
  const time = useDhakaTime()

  return (
    <section className="hero container">
      <span className="hero-watermark" lang="bn" aria-hidden="true">
        মাহবুব
      </span>

      <div className="hero-top">
        <div className="hero-name-block">
          <span className="hero-bn" lang="bn">
            {site.nameBengali}
          </span>
          <span className="hero-en">{site.name}</span>
        </div>
        <p className="status-pill">
          <span className="status-dot" aria-hidden="true" />
          Dhaka, BD · Brand &amp; Communications @ Bank Asia
        </p>
      </div>

      <h1 className="hero-statement">
        Brand &amp; Communications Designer specializing in{' '}
        <KeywordPreview item={REPORT}>corporate reporting</KeywordPreview>,{' '}
        <KeywordPreview item={CAMPAIGN}>campaigns</KeywordPreview>, and{' '}
        <KeywordPreview item={EVENTS}>brand events</KeywordPreview> —{' '}
        <span className="hero-tail">
          9 years producing annual reports, sustainability reports, and brand collateral for a
          national bank.
        </span>
      </h1>

      <div className="hero-foot">
        <span className="hero-foot-note">Portfolio — selected corporate work</span>
        <span className="hero-foot-time">
          Dhaka {time ? `${time} GMT+6` : 'GMT+6'}
        </span>
        <span className="hero-foot-hint" aria-hidden="true">
          Hover the disciplines
        </span>
      </div>
    </section>
  )
}
