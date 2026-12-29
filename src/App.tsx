import { useEffect, useState } from 'react'

const BASE = import.meta.env.BASE_URL
// Existing apps keep their current addresses; only the labels change in this concept preview.
const FLIGHTDECK = 'https://flightdeck.source4supply.co.uk'
const HIVE = 'https://www.hivemindhoney.co.uk'
const CENSUS = 'https://census.source4supply.co.uk'
const RIPPLES_ORG = 'https://ripples4good.org'
const CONTACT = '[placeholder]'
const REGISTRATION = '[placeholder]'

type AppCard = {
  id: string
  category: string
  title: string
  subtitle: string
  description: string
  highlights: string[]
  cta: string
  href: string
  tone: 'fd' | 'hh' | 'ff'
  image: string
  alt: string
  focus?: string
}

const APPS: AppCard[] = [
  {
    id: 'flightdeck',
    category: 'Disaster & Water Response',
    title: 'Ripples Response Aerial',
    subtitle: 'Humanitarian drone operations · formerly FlightDeck Aerial',
    description:
      'One app for every humanitarian flight. Choose the mission across 8 response categories — from disaster damage assessment and water-infrastructure surveys to flood mapping and community projects — request support, and get matched with a certified drone pilot. Includes Safety Desk, live weather, and SkyPlanr mission planning on the pilot’s Ripples profile.',
    highlights: ['Support requests across 8 response categories', 'Certified pilot matching for relief teams', 'Safety Desk, live weather & SkyPlanr'],
    cta: 'Open Ripples Response Aerial',
    href: FLIGHTDECK,
    tone: 'fd',
    image: 'images/flightdeck-aerial.jpg',
    alt: 'Drone pilot flying a drone over a coastline at golden hour',
    focus: '50% 40%',
  },
  {
    id: 'hive',
    category: 'Pollinators & Food Gardens',
    title: 'Ripples Pollinator Project',
    subtitle: 'Community beekeeping · formerly Hive & Heather',
    description:
      'Community beekeeping and apiary log app for hive inspections, harvest records and flora tracking, paired with free Bee Spotter access and a free bee & flora photo scanner — helping schools and communities grow food gardens and care for pollinators.',
    highlights: ['Hive inspections & harvest records', 'Flora tracking through the season', 'Free Bee Spotter & photo scanner'],
    cta: 'Open Ripples Pollinator Project',
    href: HIVE,
    tone: 'hh',
    image: 'images/hive-and-heather.jpg',
    alt: 'Beekeeper in a veil holding up a honeycomb frame covered in bees, beside wooden hives',
    focus: '50% 45%',
  },
  {
    id: 'census',
    category: 'Environment & Water Catchments',
    title: 'Ripples Biodiversity Census',
    subtitle: 'Community field survey app · formerly Fauna & Flora Census',
    description:
      'Log wildlife and flora sightings with interactive area maps, download your own survey data, or coordinate up to three field teams with Team Leader reporting — building a community record of the rivers, wetlands and habitats that healthy water depends on. Free Spotter tier, Personal Log, and Team Leader plans.',
    highlights: ['Interactive area maps of sightings', 'Download your own survey data', 'Up to three field teams with Team Leader reporting'],
    cta: 'Open Ripples Biodiversity Census',
    href: CENSUS,
    tone: 'ff',
    image: 'images/fauna-flora-census.jpg',
    alt: 'Illustrated field notebook with a gannet, survey tally marks, coastal sketches and a compass rose',
    focus: '50% 50%',
  },
]

/** Sighting fields recorded by the Ripples Biodiversity Census (formerly Fauna & Flora Census). */
const CENSUS_DATA = [
  {
    label: 'Species & group',
    detail:
      'Common and scientific name, and group: birds, other fauna or flora, plus Winged Wonders (birds, butterflies, moths, dragonflies and pollinators) and the Global Lichen Census.',
  },
  {
    label: 'Count & notes',
    detail: 'Number of individuals counted (lichen patches or thalli for lichens), with optional field notes.',
  },
  {
    label: 'Date & time',
    detail: 'Count date and the time the sighting was logged.',
  },
  {
    label: 'Location',
    detail: 'GPS latitude and longitude, site name, region and survey sector (1–4), anywhere in the world.',
  },
  {
    label: 'Weather',
    detail:
      'Conditions noted by the observer (Clear, Cloudy, Windy, Rain, Mist or Heat haze), plus live Open-Meteo weather: sky conditions, temperature (°C), wind (km/h) and humidity (%).',
  },
  {
    label: 'Associated flora',
    detail: 'Optional plant, flower or tree seen on or near any wildlife sighting.',
  },
  {
    label: 'Lichen details',
    detail: 'For lichens: growth form (crustose, foliose, fruticose or squamulose) and the substrate it grows on.',
  },
]

const CATEGORIES = [
  { name: 'Disaster Damage Assessment', detail: 'Rapid aerial views of flood, storm and fire damage so relief teams can act quickly.' },
  { name: 'Water-Infrastructure Surveys', detail: 'Reservoirs, pipelines, boreholes, tanks and treatment works, surveyed from above.' },
  { name: 'Rivers, Wetlands & Catchments', detail: 'Mapping waterways, wetlands and catchment health for water security.' },
  { name: 'Flood & Drought Mapping', detail: 'Orthomosaics, 3D models and topography that show where water is, and where it is not.' },
  { name: 'Infrastructure & Roof Inspections', detail: 'Schools, clinics, community buildings, roofs and solar installations.' },
  { name: 'Community Upliftment Projects', detail: 'Documenting school, garden and community projects from start to finish.' },
  { name: '#UnitingAfrica Events', detail: 'Aerial coverage of community gatherings and #UnitingAfrica events.' },
  { name: 'Agriculture & Food Gardens', detail: 'Farmland, crop, livestock and community food-garden surveys.' },
]

function useRoute() {
  const [path, setPath] = useState(() => window.location.pathname)
  useEffect(() => {
    const onPop = () => setPath(window.location.pathname)
    window.addEventListener('popstate', onPop)
    return () => window.removeEventListener('popstate', onPop)
  }, [])
  const rel = path.startsWith(BASE) ? path.slice(BASE.length) : path.replace(/^\//, '')
  return rel.replace(/^\/+|\/+$/g, '')
}

function Arrow() {
  return (
    <svg className="arrow" viewBox="0 0 20 20" width="16" height="16" aria-hidden="true">
      <path d="M4 10h11M11 5l5 5-5 5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

function External() {
  return (
    <svg className="ext" viewBox="0 0 20 20" width="14" height="14" aria-hidden="true">
      <path d="M8 5H5v10h10v-3M11 4h5v5M16 4l-7 7" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

function Header({ home }: { home: boolean }) {
  const [open, setOpen] = useState(false)
  const h = (id: string) => (home ? '#' + id : BASE + '#' + id)
  return (
    <header className="header">
      <div className="wrap header-row">
        <a className="brand" href={BASE} aria-label="Ripples4Good home">
          <img src={BASE + 'logo-ripples4good.svg'} alt="Ripples4Good" width="235" height="62" />
        </a>
        <nav className="nav" aria-label="Main">
          <a href={h('apps')}>Our Apps</a>
          <a href={h('services')}>What We Do</a>
          <a href={h('pilots')}>For Pilots</a>
          <a href={h('contact')}>Contact</a>
        </nav>
        <a className="btn btn-primary header-cta" href={FLIGHTDECK} target="_blank" rel="noopener noreferrer">
          Launch Ripples Response
        </a>
        <button
          className="menu-btn"
          aria-expanded={open}
          aria-controls="mobile-nav"
          aria-label={open ? 'Close menu' : 'Open menu'}
          onClick={() => setOpen(!open)}
        >
          <span /><span /><span />
        </button>
      </div>
      {open && (
        <nav id="mobile-nav" className="mobile-nav" aria-label="Mobile">
          <a href={h('apps')} onClick={() => setOpen(false)}>Our Apps</a>
          <a href={h('services')} onClick={() => setOpen(false)}>What We Do</a>
          <a href={h('pilots')} onClick={() => setOpen(false)}>For Pilots</a>
          <a href={h('contact')} onClick={() => setOpen(false)}>Contact</a>
        </nav>
      )}
    </header>
  )
}

function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="wrap hero-grid">
        <div className="hero-copy">
          <p className="eyebrow"><span className="dot" /> Ripples for Good · South Africa · #UnitingAfrica</p>
          <h1 id="hero-title">
            Drones, <em>water</em> and community science — three apps for good.
          </h1>
          <p className="lead">
            Ripples for Good is a humanitarian team and the brainchild of caring South Africans, aimed at speedily
            restoring drinkable water supplies in the wake of major disasters. Ripples4Good connects relief teams,
            communities and partners with certified drone pilots for disaster assessment, water-infrastructure surveys
            and environmental census work, and offers practical field tools for community projects.
          </p>
          <div className="hero-actions">
            <a className="btn btn-primary btn-lg" href="#apps">Explore Our Apps <Arrow /></a>
            <a className="btn btn-outline btn-lg" href={FLIGHTDECK} target="_blank" rel="noopener noreferrer">
              Request Aerial Support <External />
            </a>
          </div>
          <ul className="trust" aria-label="Why Ripples4Good">
            <li>Certified drone pilots</li>
            <li>Rapid disaster response</li>
            <li>Community-led projects</li>
            <li>One point of contact</li>
          </ul>
        </div>
        <aside className="hero-panel" aria-label="Our three apps">
          <p className="panel-label">Our apps</p>
          {APPS.map((a, i) => (
            <a key={a.id} className={'panel-row tone-' + a.tone} href={'#' + a.id}>
              <span className="panel-num">0{i + 1}</span>
              <span className="panel-text">
                <strong>{a.title}</strong>
                <small>{a.category}</small>
              </span>
              <Arrow />
            </a>
          ))}
        </aside>
      </div>
    </section>
  )
}

function Apps() {
  return (
    <section id="apps" className="apps section" aria-labelledby="apps-title">
      <div className="wrap">
        <div className="section-head">
          <p className="eyebrow">Our Apps</p>
          <h2 id="apps-title">Three apps. One ripple of good.</h2>
          <p className="section-sub">
            Request aerial support after a disaster, support community beekeeping, or run an environmental census — each app opens in its own tab.
          </p>
        </div>
        <div className="app-grid">
          {APPS.map((a, i) => (
            <article id={a.id} key={a.id} className={'app-card tone-' + a.tone} aria-labelledby={a.id + '-title'}>
              <div className="app-photo">
                <img
                  src={BASE + a.image}
                  alt={a.alt}
                  width={1200}
                  height={750}
                  loading="lazy"
                  decoding="async"
                  style={a.focus ? { objectPosition: a.focus } : undefined}
                />
                <span className="pill pill-on-photo">{a.category}</span>
              </div>
              <h3 id={a.id + '-title'}>{a.title}</h3>
              <p className="app-sub">{a.subtitle}</p>
              <p className="app-desc">{a.description}</p>
              <ul className="app-highlights">
                {a.highlights.map((x) => (
                  <li key={x}>{x}</li>
                ))}
              </ul>
              {a.id === 'census' && (
                <section className="census-data" aria-labelledby="census-data-title">
                  <h4 id="census-data-title">Census data collected</h4>
                  <dl>
                    {CENSUS_DATA.map((d) => (
                      <div key={d.label}>
                        <dt>{d.label}</dt>
                        <dd>{d.detail}</dd>
                      </div>
                    ))}
                  </dl>
                  <p className="census-data-export">Download your survey data as CSV or GeoJSON.</p>
                </section>
              )}
              <a className="btn btn-app" href={a.href} target="_blank" rel="noopener noreferrer">
                {a.cta} <External />
              </a>
              {a.id === 'flightdeck' && (
                <a
                  className="app-guide-link"
                  href="https://flightdeck.source4supply.co.uk/guides/FlightDeck-Aerial-Roles-Workflow.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Roles &amp; Workflow Guide (A4 PDF)
                </a>
              )}
              {a.id === 'hive' && (
                <a
                  className="app-guide-link"
                  href={BASE + 'guides/Hive-and-Heather-Guide.pdf'}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Roles, Tiers &amp; Workflow Guide (A4 PDF)
                </a>
              )}
              {a.id === 'census' && (
                <a
                  className="app-guide-link"
                  href={BASE + 'guides/Fauna-and-Flora-Census-Guide.pdf'}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Tiers, Teams &amp; Workflow Guide (A4 PDF)
                </a>
              )}
              <span className="app-index" aria-hidden="true">0{i + 1}</span>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

function Services() {
  return (
    <section id="services" className="section services" aria-labelledby="services-title">
      <div className="wrap">
        <div className="section-head">
          <p className="eyebrow">What we do</p>
          <h2 id="services-title">Ripples4Good aerial response services</h2>
          <p className="section-sub">
            Eight response categories, clear support options, and a certified pilot matched to your mission through Ripples Response Aerial.
          </p>
        </div>
        <div className="services-grid">
          <ol className="cat-grid">
            {CATEGORIES.map((c, i) => (
              <li key={c.name} className="cat">
                <span className="cat-num">{String(i + 1).padStart(2, '0')}</span>
                <h3>{c.name}</h3>
                <p>{c.detail}</p>
              </li>
            ))}
          </ol>
          <aside className="rates" aria-labelledby="rates-title">
            <p className="eyebrow">Request support</p>
            <h3 id="rates-title">Aerial support for relief &amp; communities</h3>
            <dl className="rate-list">
              <div><dt>Rapid assessment</dt><dd>Half day</dd></div>
              <div><dt>Full survey</dt><dd>Full day</dd></div>
            </dl>
            <ul className="rate-notes">
              <li>Tell us where help is needed and how urgent it is</li>
              <li>A certified pilot nearby is matched to the mission</li>
              <li>Imagery and maps shared with the response team</li>
              <li>Support for communities, NGOs and partners</li>
            </ul>
            <a className="btn btn-primary btn-block" href={FLIGHTDECK} target="_blank" rel="noopener noreferrer">
              Request aerial support <External />
            </a>
          </aside>
        </div>

        <div className="pwa" aria-labelledby="pwa-title">
          <div className="pwa-copy">
            <p className="eyebrow">Also from Ripples4Good</p>
            <h3 id="pwa-title">Ripples Community Apps — Design &amp; Build</h3>
            <p>
              Custom, installable Progressive Web App (PWA) design and build for mobile and desktop, made for community
              projects and field teams. Each app installs straight from the browser onto phones, tablets and computers —
              no app-store download needed — and works like a native app, even where connectivity is patchy.
            </p>
            <ul className="pwa-points">
              <li>Designed and built around your project, community and volunteers</li>
              <li>Installable on iPhone, Android, Windows and Mac from one codebase</li>
              <li>Fast, mobile-first and ready to work offline in the field</li>
            </ul>
            <a className="btn btn-primary" href="#contact">
              Enquire about a community app <Arrow />
            </a>
          </div>
          <div className="pwa-examples">
            <p className="pwa-examples-label">Working examples</p>
            <a className="pwa-example tone-fd" href={FLIGHTDECK} target="_blank" rel="noopener noreferrer">
              <img src={BASE + 'images/flightdeck-aerial.jpg'} alt="" width={96} height={60} loading="lazy" decoding="async" />
              <span><strong>Ripples Response Aerial</strong><small>Disaster &amp; Water Response</small></span>
              <External />
            </a>
            <a className="pwa-example tone-hh" href={HIVE} target="_blank" rel="noopener noreferrer">
              <img src={BASE + 'images/hive-and-heather.jpg'} alt="" width={96} height={60} loading="lazy" decoding="async" />
              <span><strong>Ripples Pollinator Project</strong><small>Pollinators &amp; Food Gardens</small></span>
              <External />
            </a>
            <a className="pwa-example tone-ff" href={CENSUS} target="_blank" rel="noopener noreferrer">
              <img src={BASE + 'images/fauna-flora-census.jpg'} alt="" width={96} height={60} loading="lazy" decoding="async" />
              <span><strong>Ripples Biodiversity Census</strong><small>Environment &amp; Water Catchments</small></span>
              <External />
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}

function Pilots() {
  return (
    <section id="pilots" className="pilots" aria-labelledby="pilots-title">
      <div className="wrap pilots-inner">
        <div>
          <p className="eyebrow eyebrow-light">For pilots</p>
          <h2 id="pilots-title">Fly for Ripples4Good</h2>
          <p>
            Certified drone pilots can register as Ripples Response Pilots and volunteer their skills for disaster
            assessment, water-infrastructure surveys and community projects near them. Plan each mission with SkyPlanr,
            linked to your Ripples pilot profile.
          </p>
        </div>
        <a className="btn btn-light btn-lg" href={FLIGHTDECK} target="_blank" rel="noopener noreferrer">
          Register as a Ripples pilot <External />
        </a>
      </div>
    </section>
  )
}

function Contact() {
  return (
    <section id="contact" className="section contact" aria-labelledby="contact-title">
      <div className="wrap contact-inner">
        <div>
          <p className="eyebrow">Contact</p>
          <h2 id="contact-title">Start a ripple</h2>
          <p className="section-sub">Questions about aerial support, volunteering as a pilot, or one of our apps? Get in touch.</p>
        </div>
        <div className="contact-card">
          <span className="contact-email">{CONTACT}</span>
          <p>South Africa · [placeholder]</p>
          <p className="muted">NPO / PBO registration: {REGISTRATION}</p>
          <p className="muted">
            Ripples for Good:{' '}
            <a href={RIPPLES_ORG} target="_blank" rel="noopener noreferrer">ripples4good.org</a>
          </p>
        </div>
      </div>
    </section>
  )
}

function Footer() {
  return (
    <footer className="footer">
      <div className="wrap footer-grid">
        <div>
          <img className="footer-logo" src={BASE + 'logo-ripples4good.svg'} alt="Ripples4Good" width="210" height="56" />
          <p className="muted">Humanitarian water security, disaster response and community upliftment across Africa.</p>
        </div>
        <div>
          <p className="footer-label">Our apps</p>
          <ul>
            <li><a href={FLIGHTDECK} target="_blank" rel="noopener noreferrer">Ripples Response Aerial</a></li>
            <li><a href={HIVE} target="_blank" rel="noopener noreferrer">Ripples Pollinator Project</a></li>
            <li><a href={CENSUS} target="_blank" rel="noopener noreferrer">Ripples Biodiversity Census</a></li>
          </ul>
        </div>
        <div>
          <p className="footer-label">Ripples4Good</p>
          <ul>
            <li>{CONTACT}</li>
            <li>South Africa · [placeholder]</li>
            <li><a href={BASE + 'privacy/'}>Privacy Policy</a></li>
            <li className="muted">NPO / PBO registration: {REGISTRATION}</li>
          </ul>
        </div>
      </div>
      <div className="wrap footer-bottom">
        <span>© {new Date().getFullYear()} Ripples for Good · NPO / PBO registration: {REGISTRATION}</span>
        <span>Small ripples, lasting change</span>
      </div>
      <div className="wrap concept-note">
        Concept preview — a rebranding exercise only. Not the live Ripples for Good website. The logo is a placeholder, not the official Ripples for Good logo.
      </div>
    </footer>
  )
}

function Privacy() {
  useEffect(() => {
    document.title = 'Privacy Policy — Ripples4Good (concept preview)'
    window.scrollTo(0, 0)
  }, [])
  return (
    <main className="privacy wrap">
      <p className="eyebrow">Legal</p>
      <h1>Privacy Policy</h1>
      <p className="muted">Concept preview · draft for review</p>

      <h2>1. Who we are</h2>
      <p>
        This concept website, ripples4good.co.za, is a rebranding exercise for Ripples for Good, the South African
        humanitarian organisation founded by Maria Botha. NPO / PBO registration: {REGISTRATION}.
      </p>
      <p>
        Contact: {CONTACT} · South Africa · [placeholder].
      </p>

      <h2>2. What this website collects</h2>
      <p>
        This website is a static information site. It does not use contact forms, accounts, advertising or analytics
        cookies, and it does not set any cookies of its own.
      </p>
      <ul>
        <li>
          <strong>Hosting logs.</strong> The site is hosted on GitHub Pages. Like any web host, GitHub may process
          technical information such as your IP address and browser details to deliver the site and keep it secure,
          under its own privacy statement.
        </li>
        <li>
          <strong>Email.</strong> If you email us, we receive your email address, your name if you include it, and the
          content of your message. We use this only to reply to you and deal with your enquiry.
        </li>
      </ul>

      <h2>3. Our apps</h2>
      <p>
        Our apps — Ripples Response Aerial, Ripples Pollinator Project and Ripples Biodiversity Census — are separate
        services. Each has its own privacy information covering any data it collects, such as support requests,
        accounts or survey records, and payments handled by Stripe where applicable.
      </p>

      <h2>4. Lawful basis and retention</h2>
      <p>
        We process enquiry emails on the basis of our legitimate interest in responding to you. We keep correspondence
        only as long as needed to deal with your enquiry and any follow-up work, or as required by law.
      </p>

      <h2>5. Sharing</h2>
      <p>
        We do not sell your personal data. We share it only with service providers who help us operate (such as email
        and hosting providers), or where the law requires it.
      </p>

      <h2>6. Your rights</h2>
      <p>
        Under the Protection of Personal Information Act (POPIA) you may ask to access, correct or delete your personal
        data. To use any of these rights, contact us at {CONTACT}.
      </p>

      <h2>7. Complaints</h2>
      <p>
        If you are unhappy with how we have handled your data, please contact us first. You may also complain to the
        Information Regulator (South Africa) at{' '}
        <a href="https://inforegulator.org.za" target="_blank" rel="noopener noreferrer">inforegulator.org.za</a>.
      </p>

      <p><a className="btn btn-outline" href={BASE}>← Back to home</a></p>
    </main>
  )
}

export default function App() {
  const route = useRoute()
  const privacy = route === 'privacy'
  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <Header home={!privacy} />
      {privacy ? (
        <Privacy />
      ) : (
        <main id="main">
          <Hero />
          <Apps />
          <Services />
          <Pilots />
          <Contact />
        </main>
      )}
      <Footer />
    </>
  )
}
