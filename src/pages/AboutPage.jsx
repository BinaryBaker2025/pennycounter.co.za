import { Link } from "react-router-dom";
import Layout from "../components/Layout";
import PageHero from "../components/PageHero";
import { icons } from "../lib/assets";
import { aboutStats, aboutTrustMarkers } from "../data/siteContent";
import { getBusinessStructuredData } from "../lib/structuredData";

export default function AboutPage() {
  return (
    <Layout
      seo={{
        title: "About The Penny Counter | SME Accounting Support in Vereeniging",
        description:
          "Learn how The Penny Counter supports small businesses in Vereeniging with practical accounting guidance, reliable compliance help and founder-led service.",
        path: "/about/",
        structuredData: getBusinessStructuredData("/about/", {
          description:
            "Founder-led accounting, payroll and compliance support for entrepreneurs and SMEs in Vereeniging.",
          founder: {
            "@type": "Person",
            name: "Andrew William Bunce"
          },
          areaServed: {
            "@type": "City",
            name: "Vereeniging"
          }
        })
      }}
    >
      <PageHero
        eyebrow="About The Penny Counter"
        title="Founder-led support for owners who need practical financial guidance"
        description="The Penny Counter exists to help entrepreneurs and SMEs stay on top of accounting, payroll and compliance without losing time to admin overload."
        breadcrumbs={[
          { label: "Home", to: "/" },
          { label: "About" }
        ]}
      />

      <section className="section section-story">
        <div className="container split-layout">
          <div className="reveal stack-md">
            <div className="section-heading">
              <p className="eyebrow">Founder Story</p>
              <h2>Entrepreneurial lessons turned into better client support</h2>
            </div>
            <p className="lead">
              Andrew William Bunce founded The Penny Counter after years spent studying business,
              working inside operations and learning first-hand what it takes to build and rebuild
              companies.
            </p>
            <p>
              After completing a B-Com degree at North-West University in 2012, Andrew gained
              practical experience in retail and owner-managed businesses before running ventures
              of his own. Those years exposed him to the financial pressure, growth decisions and
              compliance demands that business owners face every month.
            </p>
            <p>
              The Penny Counter was established in December 2021 to deliver a more grounded kind of
              support: accounting and compliance guidance that understands the operating realities
              behind the numbers.
            </p>
          </div>
          <aside className="quote-card surface-card reveal">
            <p>
              If you want a detached accounting service, this is not built for that. The Penny
              Counter is designed to become part of a client&apos;s journey with clear answers,
              consistent support and long-term trust.
            </p>
            <strong>For entrepreneurs, by entrepreneurs.</strong>
          </aside>
        </div>
      </section>

      <section className="section section-muted">
        <div className="container grid-2">
          <article className="surface-card editorial-block reveal">
            <div className="section-heading is-compact">
              <p className="eyebrow">Mission</p>
              <h2 className="heading-small">
                Help businesses stay profitable, compliant and better informed
              </h2>
            </div>
            <p>
              The mission is to minimise unnecessary cost, improve visibility into the numbers and
              support better day-to-day business decisions. That means practical reporting,
              responsive communication and systems that reduce admin pressure on owners.
            </p>
          </article>
          <article className="surface-card editorial-block reveal">
            <div className="section-heading is-compact">
              <p className="eyebrow">Approach</p>
              <h2 className="heading-small">Relationships first, jargon last</h2>
            </div>
            <p>
              The Penny Counter prefers long-term client relationships over transactional work.
              Advice is delivered in plain language, deadlines are treated seriously and every
              engagement is designed to feel useful to the owner, not just technically correct on
              paper.
            </p>
          </article>
        </div>
      </section>

      <section className="section section-lined">
        <div className="container">
          <div className="section-heading reveal">
            <p className="eyebrow">Why Local SMEs Work With Us</p>
            <h2>Support shaped around the way small businesses actually operate</h2>
          </div>
          <div className="split-layout">
            <div className="surface-card reveal">
              <ul className="bullet-list">
                <li>
                  Owners get one partner who can handle bookkeeping, payroll, registrations and
                  recurring compliance support.
                </li>
                <li>
                  Advice is framed around real timelines, cash-flow pressure and the systems
                  businesses need to stay organised.
                </li>
                <li>
                  Clients work with a founder who understands entrepreneurial setbacks, growth
                  stages and the value of dependable follow-through.
                </li>
                <li>
                  The focus stays on clear communication, sensible process and helping businesses
                  avoid avoidable compliance mistakes.
                </li>
              </ul>
            </div>
            <div className="stat-blocks reveal">
              {aboutStats.map((item) => (
                <div className="stat-block" key={item.value}>
                  <strong>{item.value}</strong>
                  <span>{item.description}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-heading reveal">
            <p className="eyebrow">How We Work</p>
            <h2>A simple process that moves from setup to steady support</h2>
          </div>
          <div className="grid-3">
            <article className="process-card reveal">
              <h3>1. Consult</h3>
              <p>
                Start with a focused conversation about the business stage, compliance gaps and the
                service mix you need now.
              </p>
            </article>
            <article className="process-card reveal">
              <h3>2. Set Up</h3>
              <p>
                Registrations, documents, payroll structures and reporting workflows are put in
                place cleanly and efficiently.
              </p>
            </article>
            <article className="process-card reveal">
              <h3>3. Support</h3>
              <p>
                Receive ongoing accounting, payroll and compliance help so deadlines stay visible
                and operations stay organised.
              </p>
            </article>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-heading reveal">
            <p className="eyebrow">Trust Markers</p>
            <h2>Credibility built on business experience and compliance discipline</h2>
          </div>
          <div className="grid-3">
            {aboutTrustMarkers.map((item) => (
              <article className="service-card reveal" key={item.title}>
                <img src={icons[item.icon]} alt={`${item.title} icon`} />
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="cta-panel surface-card reveal">
            <div>
              <p className="eyebrow">Next Step</p>
              <h2>Need a finance and compliance partner that understands owner pressure?</h2>
              <p>
                Tell us what stage your business is in and request a free quote for the right
                support package.
              </p>
            </div>
            <Link className="button button-primary" to="/contact#quote-form">
              Get a Free Quote
            </Link>
          </div>
        </div>
      </section>
    </Layout>
  );
}
