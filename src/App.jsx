import { useEffect, useState } from 'react'
import { BrainCircuit, CloudCog, ShieldCheck } from 'lucide-react'
import Field from './components/Field.jsx'
import Reveal from './components/Reveal.jsx'
import TextReveal from './components/TextReveal.jsx'
import ServiceCard from './components/ServiceCard.jsx'

// ── EDIT THESE ──────────────────────────────────────────────
const EMAIL = 'alec.harrison@xerikos.com'
const LINKEDIN = 'https://www.linkedin.com/in/alec13355'
const OWNER = 'Alec Harrison'
// Optional: a booking link (Calendly, Cal.com, Bookings). When empty, the call button emails instead.
const BOOKING_URL = ''
// Optional: starting price for the Proof of Value, e.g. '$7,500'. Hidden while empty.
const POV_PRICE_FROM = ''
// Optional: one measured result for the case study, e.g. 'Supplier invoices entered in minutes instead of an evening a week.' Hidden while empty.
const CASE_RESULT = ''
// ────────────────────────────────────────────────────────────

const CALL_HREF = BOOKING_URL || `mailto:${EMAIL}?subject=${encodeURIComponent('20-minute call about a process')}`
const CALL_LABEL = BOOKING_URL ? 'Book a 20-minute call' : 'Email me a process'

const POV_STEPS = [
  ['Kickoff · 1 hour', 'We pick one process and agree on what “worth it” means: hours saved, errors caught, or turnaround time.'],
  ['Weeks 1–3 · Build', 'I build it on your real documents, inside your own Microsoft 365 and Azure. Not a demo on sample data.'],
  ['Week 3 · Results', 'You get a working tool, a one-page results summary, and a fixed quote to take it to production — or a clear reason not to.'],
]

const EXAMPLES = [
  ['Logistics', 'Rate confirmations and load tenders in your inbox become TMS entries. Exceptions go to a person.'],
  ['Accounting & wealth', 'Client tax uploads get sorted, labeled, and checked for missing documents before your staff opens them.'],
  ['Insurance', 'Policies from an acquired book get pulled into your agency system instead of retyped.'],
  ['Staffing', 'Credential files get checked for gaps and expiring licenses before submittal.'],
  ['Manufacturing & field work', 'SOPs and work instructions become an assistant new hires can actually ask.'],
  ['Your process', 'If your team re-keys, re-reads, or chases the same documents every week, it’s probably a candidate.'],
]

const PRINCIPLES = [
  ['Subtract first', 'Most projects carry features no one asked for. We find and cut them before writing anything new.'],
  ['You\u2019re hiring a decision', 'The value is the judgment, not the keystrokes. I own the call on what gets built, and defend it.'],
  ['Build for drought', 'Systems that hold up when attention moves on \u2014 resilient by default, not dependent on constant tending.'],
  ['Leave you able to run it', 'No lock-in to me by design. Clear handoff, real documentation, a team that owns what they run.'],
]

const GUIDES = [
  ['/getting-started-with-ai', 'How to get started with AI in a small business', 'Find the right first task, set data rules, and test it cheaply. Most of it you can do without me.'],
  ['/ai-proof-of-concept', 'How to run a small AI proof of concept', 'What a POC should prove, what drives the cost, and when to skip it.'],
]

export default function App() {
  const [scrolled, setScrolled] = useState(false)
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])
  const year = new Date().getFullYear()

  return (
    <>
      <nav className={scrolled ? 'scrolled' : ''}>
        <div className="wrap bar">
          <a className="brand" href="#top">Xerikos<span className="dot">.</span></a>
          <div className="navlinks">
            <a href="#offer">How it works</a>
            <a href="#examples">Examples</a>
            <a href="#about">About</a>
            <a className="btn" href="#contact">Get in touch</a>
          </div>
        </div>
      </nav>

      <header className="hero" id="top">
        <Field />
        <div className="wrap">
          <div className="hero-inner">
            <Reveal as="span" className="eyebrow" delay={0.05}>AI proofs of concept for small &amp; growing businesses · Omaha</Reveal>
            <h1>
              <span className="l1"><TextReveal text="Prove AI pays for itself" delay={0.15} /></span>
              <span className="l2">
                <TextReveal text="before you buy" delay={0.55} />{' '}
                <TextReveal text="the big project." accent delay={0.75} />
              </span>
            </h1>
            <Reveal as="p" className="lede" delay={1.05}>
              Xerikos builds small, fixed-price AI solutions for growing businesses &mdash; document intake, inbox triage, client-file prep &mdash; inside the <b>Microsoft 365 and Azure you already pay for.</b> You see it working on your own data in about three weeks, for a fraction of agency pricing.
            </Reveal>
            <Reveal className="cta-row" delay={1.18}>
              <a className="btn-primary" href={CALL_HREF}>{CALL_LABEL}</a>
              <a className="btn-ghost" href="#offer">See how a proof of value works</a>
            </Reveal>
            <Reveal className="trust" delay={1.3}>
              <span>Microsoft MVP, AI</span>
              <span>Microsoft Certified Trainer</span>
              <span>Leads Azure user groups in Omaha, Iowa &amp; Kansas City &middot; 4,000+ engineers</span>
            </Reveal>
          </div>
        </div>
      </header>

      <main>
        <section className="block" id="thesis">
          <div className="wrap">
            <Reveal className="sec-head"><span className="num">01</span><h2>AI isn&rsquo;t the hard part. <em>Picking the right job for it is.</em></h2></Reveal>
            <div className="thesis-grid">
              <Reveal>
                <p>Every vendor wants to sell you a platform. Most growing businesses don&rsquo;t need one. They need <b>one tedious, costly process to stop eating their week.</b></p>
                <p>I find that one: the task where hours, errors, or delays are easy to count. Then I prove it can be automated, on your data, before you commit to anything bigger.</p>
                <p>If a use case won&rsquo;t pay for itself, I&rsquo;ll tell you before you spend on it. That judgment is the part you&rsquo;re hiring.</p>
              </Reveal>
              <Reveal className="thesis-aside" delay={0.1}>
                <span className="k">What&rsquo;s cheap now</span>
                <span className="big">Code</span>
                <span className="cap">AI writes it on request.</span>
                <div className="rule" />
                <span className="k">What&rsquo;s still scarce</span>
                <span className="big" style={{ color: 'var(--olive)' }}>Judgment</span>
                <span className="cap">Knowing which process is worth automating first.</span>
              </Reveal>
            </div>
          </div>
        </section>

        <section className="block" id="offer">
          <div className="wrap">
            <Reveal className="sec-head"><span className="num">02</span><h2>The Proof of Value. <em>Three weeks, one process.</em></h2></Reveal>
            <Reveal as="p" className="sec-intro">Think of it as an AI proof of concept (POC) that also has to show it&rsquo;s worth the money.</Reveal>
            <Reveal className="steps">
              {POV_STEPS.map(([h, p], i) => (
                <div className="step" key={h}><span className="mk">{String(i + 1).padStart(2, '0')}</span><h3>{h}</h3><p>{p}</p></div>
              ))}
            </Reveal>
            <Reveal className="pov-terms" delay={0.1}>
              <p><b>Fixed fee, quoted up front{POV_PRICE_FROM ? `, starting at ${POV_PRICE_FROM}` : ''}.</b> Credited toward the build if you go ahead. If it doesn&rsquo;t earn its keep, you&rsquo;ve spent little and learned something real.</p>
            </Reveal>
          </div>
        </section>

        <section className="block" id="examples">
          <div className="wrap">
            <Reveal className="sec-head"><span className="num">03</span><h2>What this looks like.</h2></Reveal>
            <Reveal className="principles">
              {EXAMPLES.map(([h, p]) => (
                <div className="pr" key={h}><span className="mk">+</span><div><h3>{h}</h3><p>{p}</p></div></div>
              ))}
            </Reveal>
          </div>
        </section>

        <section className="block" id="work">
          <div className="wrap">
            <Reveal className="sec-head"><span className="num">04</span><h2>A florist&rsquo;s back office, <em>rebuilt.</em></h2></Reveal>
            <div className="thesis-grid">
              <Reveal>
                <p>A local floral business ran on spreadsheets and HoneyBook. Now it runs on one app: flower recipes, event profitability, and owner and employee views.</p>
                <p><b>Supplier invoices are read automatically</b> with Azure Document Intelligence instead of typed in by hand.</p>
                {CASE_RESULT && <p><b>{CASE_RESULT}</b></p>}
              </Reveal>
              <Reveal className="thesis-aside" delay={0.1}>
                <span className="k">Runs on</span>
                <span className="big">Azure</span>
                <span className="cap">.NET, Angular, SQL, and Entra sign-in.</span>
                <div className="rule" />
                <span className="k">Costs to run</span>
                <span className="big" style={{ color: 'var(--olive)' }}>&lt;$150</span>
                <span className="cap">a month, all in.</span>
              </Reveal>
            </div>
          </div>
        </section>

        <section className="block" id="services">
          <div className="wrap">
            <Reveal className="sec-head"><span className="num">05</span><h2>Three things every build includes.</h2></Reveal>
            <div className="cards">
              <Reveal delay={0}>
                <ServiceCard icon={<BrainCircuit className="ic" strokeWidth={1.5} />} kicker="AI" title="AI that earns its place">
                  Document intake, inbox triage, and assistants that answer from your own files. If a use case won&rsquo;t pay for itself, I&rsquo;ll tell you before you spend on it.
                </ServiceCard>
              </Reveal>
              <Reveal delay={0.08}>
                <ServiceCard icon={<CloudCog className="ic" strokeWidth={1.5} />} kicker="Cloud" title="Runs on what you already have">
                  Built inside your Microsoft 365 and Azure, sized to stay cheap to run. No new platform to license, no surprise bills, nothing to page you at 2&nbsp;a.m.
                </ServiceCard>
              </Reveal>
              <Reveal delay={0.16}>
                <ServiceCard icon={<ShieldCheck className="ic" strokeWidth={1.5} />} kicker="Governance" title="Safe to hand your data">
                  Access controls, audit logs, and clear limits on what the AI can see &mdash; the answer you&rsquo;ll need when a client, auditor, or examiner asks.
                </ServiceCard>
              </Reveal>
            </div>
          </div>
        </section>

        <section className="block" id="approach2">
          <div className="wrap">
            <Reveal className="sec-head"><span className="num">06</span><h2>How I work, in four rules.</h2></Reveal>
            <Reveal className="principles">
              {PRINCIPLES.map(([h, p]) => (
                <div className="pr" key={h}><span className="mk">+</span><div><h3>{h}</h3><p>{p}</p></div></div>
              ))}
            </Reveal>
          </div>
        </section>

        <section className="block" id="about">
          <div className="wrap">
            <div className="about-grid">
              <Reveal as="p" className="lead">A one-person practice, on purpose. <em>You talk to the person doing the work.</em></Reveal>
              <Reveal className="about-body" delay={0.1}>
                <p>Xerikos is run by <b>{OWNER}</b>. The engagement is hands-on end to end: I do the architecture and the build, and I&rsquo;m the one in the room when the hard trade-offs get made — no account manager, no handoff to a junior team.</p>
                <p>The name is the whole philosophy. Dry-farmed systems are built to survive on what&rsquo;s already there. That&rsquo;s the standard I hold the work to: <b>resilient, essential, and yours to run</b> when I&rsquo;m gone.</p>
                <p className="gloss">
                  <b>xerikós</b> (ξερικός), adj. — dry-farmed; grown on what the land already gives, without irrigation. The systems I build are meant to last through the seasons when no one&rsquo;s watering them.
                </p>
                <div className="creds">
                  <span className="edit">Microsoft MVP, AI</span>
                  <span className="edit">Microsoft Certified Trainer</span>
                  <span className="edit">Azure user groups · Omaha, Iowa, Kansas City</span>
                  <span className="edit">Omaha, Nebraska · remote</span>
                </div>
              </Reveal>
            </div>
          </div>
        </section>

        <section className="block" id="guides">
          <div className="wrap">
            <Reveal className="sec-head"><span className="num">07</span><h2>New to AI? <em>Start here.</em></h2></Reveal>
            <Reveal className="principles">
              {GUIDES.map(([href, h, p]) => (
                <div className="pr" key={href}><span className="mk">+</span><div><h3><a href={href}>{h}</a></h3><p>{p}</p></div></div>
              ))}
            </Reveal>
          </div>
        </section>

        <section className="block contact" id="contact">
          <div className="wrap">
            <Reveal as="h2" className="big">Got a process that <em>eats</em> your week?</Reveal>
            <Reveal as="p" className="contact-lede" delay={0.05}>
              Email me the one task your team hates most. I&rsquo;ll reply within two business days with whether it&rsquo;s worth automating, and roughly what it would cost.
            </Reveal>
            <Reveal className="cta-row" delay={0.1}>
              {BOOKING_URL && <a className="btn-primary" href={BOOKING_URL} target="_blank" rel="noopener">Book a 20-minute call</a>}
              <a className={BOOKING_URL ? 'btn-ghost' : 'btn-primary'} href={`mailto:${EMAIL}?subject=${encodeURIComponent('A process worth automating?')}`}>{EMAIL}</a>
              <a className="btn-ghost" href={LINKEDIN} target="_blank" rel="noopener">Connect on LinkedIn</a>
            </Reveal>
          </div>
        </section>
      </main>

      <footer>
        <div className="wrap foot">
          <div>
            <div className="brand">Xerikos<span className="dot" style={{ color: 'var(--olive)' }}>.</span></div>
            <div className="meta">AI automation · Cloud · Governance</div>
          </div>
          <div className="meta" style={{ textAlign: 'right' }}>
            <a className="small" href={`mailto:${EMAIL}`}>{EMAIL}</a><br />
            <a className="small" href={LINKEDIN} target="_blank" rel="noopener">LinkedIn</a><br />
            <span suppressHydrationWarning>© {year} Xerikos LLC</span>
          </div>
        </div>
      </footer>
    </>
  )
}
