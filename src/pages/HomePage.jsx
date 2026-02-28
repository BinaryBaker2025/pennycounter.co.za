import { Link } from "react-router-dom";
import Layout from "../components/Layout";
import { icons } from "../lib/assets";
import { CONTACT_DETAILS } from "../lib/constants";
import { getBusinessStructuredData } from "../lib/structuredData";
import { formatCurrency, packageCatalog } from "../lib/packageCatalog";
import { coreServices, homeWhyChooseUs, testimonials } from "../data/siteContent";

export default function HomePage() {
  return (
    <Layout
      seo={{
        title: "Accounting, Payroll & Tax Services in Vereeniging | The Penny Counter",
        description:
          "Professional accounting, payroll, company registration and tax compliance services for entrepreneurs and SMEs in Vereeniging, South Africa.",
        path: "/",
        structuredData: getBusinessStructuredData("/", {
          description:
            "Professional accounting, payroll, company registration and tax compliance services for entrepreneurs and SMEs in Vereeniging, South Africa."
        })
      }}
    >
      <section className="hero">
        <div className="container">
          <div className="hero-grid">
            <div className="hero-copy reveal">
              <p className="eyebrow">Vereeniging Accounting Support</p>
              <h1>Accounting, Payroll and Tax Support for Growing Businesses in Vereeniging</h1>
              <p className="lead">
                The Penny Counter helps entrepreneurs and SMEs stay compliant with practical
                bookkeeping, payroll, company registration and tax support.
              </p>
              <div className="button-row">
                <Link className="button button-primary" to="/contact#quote-form">
                  Get a Free Quote
                </Link>
                <Link className="button button-secondary" to="/services">
                  View Services
                </Link>
              </div>
              <p className="hero-note">
                Founder-led guidance, fast turnaround on registrations, and practical support for
                confident next steps.
              </p>
            </div>

            <aside className="hero-panel reveal" aria-label="Service highlights">
              <div className="panel-stack">
                <div className="panel-card">
                  <h3>Built for owner-managed businesses</h3>
                  <p>
                    From setup to monthly reporting, you get practical support that speaks to cash
                    flow, deadlines and compliance risk.
                  </p>
                </div>
                <div className="mini-stats">
                  <div className="mini-stat">
                    <strong>Free</strong>
                    <span>Initial quote for tailored support</span>
                  </div>
                  <div className="mini-stat">
                    <strong>4 Core</strong>
                    <span>Compliance areas handled in one place</span>
                  </div>
                </div>
                <div className="panel-card">
                  <h3>Most requested help</h3>
                  <p>
                    Company registration, SARS setup, payroll processing, tax returns, annual
                    returns and ongoing bookkeeping support.
                  </p>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>

      <section className="trust-strip">
        <div className="container">
          <div className="surface-card reveal">
            <div className="trust-pill">
              <img src={icons.registration} alt="Local business support icon" />
              <div>
                <strong>Vereeniging-based</strong>
                <span>Support rooted in the needs of local SMEs</span>
              </div>
            </div>
            <div className="trust-pill">
              <img src={icons.secretarial} alt="Founder-led support icon" />
              <div>
                <strong>Founder-led support</strong>
                <span>Direct guidance shaped by real business experience</span>
              </div>
            </div>
            <div className="trust-pill">
              <img src={icons.compliance} alt="Fast turnaround icon" />
              <div>
                <strong>Fast turnaround</strong>
                <span>Clear help on registrations, filings and next actions</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section section-story">
        <div className="container split-layout">
          <div className="reveal stack-md">
            <div className="section-heading">
              <p className="eyebrow">About Us</p>
              <h2>Advice shaped by entrepreneurial experience, not just accounting theory</h2>
            </div>
            <p className="lead">
              The Penny Counter was built to support entrepreneurs who need more than box-ticking
              compliance. The focus is practical financial support that fits the pace and pressure
              of owner-managed businesses.
            </p>
            <p>
              Andrew William Bunce founded the business after years spent studying business,
              working inside operations and learning first-hand what it takes to build and rebuild
              companies. That operating perspective now shapes the way clients are supported.
            </p>
            <div className="button-row">
              <Link className="button button-outline" to="/about">
                Learn More About Us
              </Link>
            </div>
          </div>
          <aside className="quote-card surface-card reveal">
            <p>
              Business owners do not need more jargon. They need clear numbers, cleaner systems
              and a partner who can keep registrations, payroll and tax compliance moving without
              unnecessary friction.
            </p>
            <strong>Support that feels useful in the real world.</strong>
          </aside>
        </div>
      </section>

      <section className="section section-lined">
        <div className="container split-layout">
          <div>
            <div className="section-heading reveal">
              <p className="eyebrow">Why Choose Us</p>
              <h2>Practical support built around the way SMEs actually operate</h2>
            </div>
            <ul className="check-list reveal">
              {homeWhyChooseUs.map((reason) => (
                <li key={reason}>{reason}</li>
              ))}
            </ul>
          </div>
          <div className="about-highlight">
            <article className="surface-card editorial-block reveal">
              <h3>One relationship, multiple service areas</h3>
              <p>
                Owners can keep bookkeeping, payroll, registrations and broader compliance support
                under one roof instead of managing fragmented providers.
              </p>
            </article>
            <article className="surface-card editorial-block reveal">
              <h3>Clear next steps</h3>
              <p>
                The goal is not just filing the work. It is helping the client understand what is
                due, what matters now and what should happen next.
              </p>
            </article>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-heading reveal">
            <p className="eyebrow">Core Services</p>
            <h2>Support across the admin, reporting and compliance work that keeps SMEs moving</h2>
          </div>
          <div className="services-grid">
            {coreServices.map((service) => (
              <article className="service-card reveal" key={service.title}>
                <img src={icons[service.icon]} alt={`${service.title} icon`} />
                <h3>{service.title}</h3>
                <p>{service.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-muted">
        <div className="container">
          <div className="section-heading reveal">
            <p className="eyebrow">Packages</p>
            <h2>Buy once-off packages online or request tailored monthly support</h2>
          </div>
          <div className="pricing-grid">
            {packageCatalog.map((item) => {
              const isFeatured = !item.purchasable;

              return (
                <article
                  className={`pricing-card reveal${isFeatured ? " is-featured" : ""}`}
                  key={item.id}
                >
                  <span className="tag">{item.purchasable ? "Buy Online" : "Quote Only"}</span>
                  <h3>{item.name}</h3>
                  <p className="price">
                    {item.amountZar === null ? "Custom Quote" : formatCurrency(item.amountZar)}
                    <small>
                      {item.amountZar === null
                        ? "Tailored to transaction volume, staff count and compliance scope"
                        : "Final once-off price for this package"}
                    </small>
                  </p>
                  <p className="pricing-note">{item.description}</p>
                  <div className="pricing-actions">
                    {item.purchasable ? (
                      <Link className="button button-primary" to={`/checkout?package=${item.id}`}>
                        Buy Now
                      </Link>
                    ) : (
                      <Link className="button button-primary" to="/contact#quote-form">
                        Get a Custom Quote
                      </Link>
                    )}
                    <Link
                      className="commerce-inline-link"
                      to={item.purchasable ? "/pricing" : "/services"}
                    >
                      {item.purchasable ? "View package details" : "Review service scope"}
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-heading reveal">
            <p className="eyebrow">Testimonials</p>
            <h2>Feedback shaped around responsiveness, clarity and dependable support</h2>
          </div>
          <div className="testimonials-grid">
            {testimonials.map((item) => (
              <article className="testimonial-card reveal" key={item.name}>
                <span className="testimonial-mark" aria-hidden="true"></span>
                <p>{item.quote}</p>
                <div>
                  <strong>{item.name}</strong>
                  <span>{item.role}</span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container contact-split">
          <div className="surface-card editorial-block reveal">
            <div className="section-heading">
              <p className="eyebrow">Contact</p>
              <h2>Ready to talk through your business needs?</h2>
            </div>
            <p className="lead">
              Request a free quote for tailored accounting, payroll or compliance support, or buy a
              fixed once-off package online if your need is clearly defined.
            </p>
            <div className="button-row mt-xl">
              <Link className="button button-primary" to="/contact#quote-form">
                Get a Free Quote
              </Link>
              <Link className="button button-outline" to="/pricing">
                View Online Packages
              </Link>
            </div>
          </div>

          <aside className="contact-card is-contrast reveal">
            <div className="section-heading">
              <p className="eyebrow">Direct Contact</p>
              <h2>Speak to us directly</h2>
            </div>
            <ul className="info-list">
              <li>
                <div>
                  <strong>Business address</strong>
                  <span>{CONTACT_DETAILS.addressLine}</span>
                </div>
              </li>
              <li>
                <div>
                  <strong>Phone</strong>
                  <span>
                    <a href={CONTACT_DETAILS.phonePrimaryHref}>{CONTACT_DETAILS.phonePrimary}</a>
                    {" / "}
                    <a href={CONTACT_DETAILS.phoneSecondaryHref}>{CONTACT_DETAILS.phoneSecondary}</a>
                  </span>
                </div>
              </li>
              <li>
                <div>
                  <strong>Email</strong>
                  <span>
                    <a href={CONTACT_DETAILS.emailHref}>{CONTACT_DETAILS.email}</a>
                  </span>
                </div>
              </li>
            </ul>
            <div className="security-note mt-lg">
              <img src={icons.secretarial} alt="Responsive support icon" />
              <div>
                <strong>Responsive support</strong>
                <p>Enquiries are reviewed promptly and used only to respond to service requests.</p>
              </div>
            </div>
            <p className="mt-lg">
              <a className="text-link" href={CONTACT_DETAILS.mapsHref} target="_blank" rel="noreferrer">
                Open in Google Maps
              </a>
            </p>
          </aside>
        </div>
      </section>
    </Layout>
  );
}
