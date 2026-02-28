import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Layout from "../components/Layout";
import PageHero from "../components/PageHero";
import { icons } from "../lib/assets";
import { CONTACT_DETAILS } from "../lib/constants";
import { getBusinessStructuredData } from "../lib/structuredData";

function encodeForm(values) {
  return Object.entries(values)
    .map(([key, value]) => `${encodeURIComponent(key)}=${encodeURIComponent(value)}`)
    .join("&");
}

export default function ContactPage() {
  const navigate = useNavigate();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [feedback, setFeedback] = useState("");

  async function handleSubmit(event) {
    event.preventDefault();
    setFeedback("");
    setIsSubmitting(true);

    const formData = new FormData(event.currentTarget);
    const payload = {
      "form-name": "quote-request",
      name: String(formData.get("name") || ""),
      email: String(formData.get("email") || ""),
      phone: String(formData.get("phone") || ""),
      business_name: String(formData.get("business_name") || ""),
      service_interest: String(formData.get("service_interest") || ""),
      message: String(formData.get("message") || ""),
      consent: formData.get("consent") ? "agreed" : "",
      "bot-field": String(formData.get("bot-field") || "")
    };

    try {
      const response = await fetch("/", {
        method: "POST",
        headers: {
          "Content-Type": "application/x-www-form-urlencoded"
        },
        body: encodeForm(payload)
      });

      if (!response.ok && !import.meta.env.DEV) {
        throw new Error("Your quote request could not be sent right now.");
      }

      navigate("/thank-you");
    } catch (error) {
      setFeedback(error.message || "Your quote request could not be sent right now.");
      setIsSubmitting(false);
    }
  }

  return (
    <Layout
      seo={{
        title: "Contact The Penny Counter | Quotes and Service Enquiries",
        description:
          "Request a quote from The Penny Counter in Vereeniging, or visit the pricing page to buy fixed packages online.",
        path: "/contact/",
        structuredData: getBusinessStructuredData("/contact/", {
          description:
            "Quote requests, service enquiries and direct contact details for The Penny Counter in Vereeniging.",
          contactPoint: [
            {
              "@type": "ContactPoint",
              telephone: "+27 78 456 0007",
              contactType: "customer service",
              areaServed: "ZA",
              availableLanguage: "en"
            },
            {
              "@type": "ContactPoint",
              telephone: "+27 16 023 0500",
              contactType: "office",
              areaServed: "ZA",
              availableLanguage: "en"
            }
          ],
          hasMap: CONTACT_DETAILS.mapsHref
        })
      }}
    >
      <PageHero
        eyebrow="Contact"
        title="Request a quote for tailored support or ask a service question"
        description="Use this page for custom monthly support and broader service questions. Fixed-price packages can now be purchased directly from the pricing page."
        breadcrumbs={[
          { label: "Home", to: "/" },
          { label: "Contact" }
        ]}
      />

      <section className="section section-story">
        <div className="container contact-split">
          <div className="surface-card editorial-block reveal">
            <div className="section-heading">
              <p className="eyebrow">Quote Form</p>
              <h2 id="quote-form">Request your free quote</h2>
            </div>
            <div className="section-note" style={{ marginBottom: "1.5rem" }}>
              <p>
                <strong>Need a fixed-price once-off package?</strong> You can now buy company
                registration, SARS registration support and income tax filing packages online.
              </p>
              <p style={{ marginTop: "0.75rem" }}>
                <Link className="text-link" to="/pricing">
                  View online packages
                </Link>
              </p>
            </div>

            {feedback ? (
              <p className="form-feedback" data-state="error">
                {feedback}
              </p>
            ) : null}

            <form
              className="contact-form"
              name="quote-request"
              data-netlify="true"
              netlify-honeypot="bot-field"
              onSubmit={handleSubmit}
            >
              <input type="hidden" name="form-name" value="quote-request" />
              <p className="sr-only">
                <label>
                  Leave this field empty if you are human <input name="bot-field" />
                </label>
              </p>
              <div className="field-grid">
                <div className="field">
                  <label htmlFor="name">Full name</label>
                  <input id="name" name="name" type="text" autoComplete="name" required />
                </div>
                <div className="field">
                  <label htmlFor="email">Email address</label>
                  <input id="email" name="email" type="email" autoComplete="email" required />
                </div>
              </div>
              <div className="field-grid">
                <div className="field">
                  <label htmlFor="phone">Phone number</label>
                  <input id="phone" name="phone" type="tel" autoComplete="tel" required />
                </div>
                <div className="field">
                  <label htmlFor="business_name">Business name</label>
                  <input
                    id="business_name"
                    name="business_name"
                    type="text"
                    autoComplete="organization"
                  />
                </div>
              </div>
              <div className="field">
                <label htmlFor="service_interest">Service interest</label>
                <select id="service_interest" name="service_interest" required>
                  <option value="">Select a service</option>
                  <option value="bookkeeping-accounting">Bookkeeping and accounting</option>
                  <option value="payroll">Payroll processing</option>
                  <option value="tax-compliance">Tax compliance</option>
                  <option value="company-registration">Company registration</option>
                  <option value="secretarial">Secretarial support</option>
                  <option value="industry-compliance">Industry compliance support</option>
                  <option value="custom-package">Custom package</option>
                </select>
              </div>
              <div className="field">
                <label htmlFor="message">How can we help?</label>
                <textarea
                  id="message"
                  name="message"
                  required
                  placeholder="Tell us about your business stage, your current challenge and what support you need."
                ></textarea>
              </div>
              <label className="consent" htmlFor="consent">
                <input id="consent" name="consent" type="checkbox" value="agreed" required />
                <span>
                  I consent to The Penny Counter using my details to respond to this enquiry in
                  line with secure, service-related communication.
                </span>
              </label>
              <button
                className="button button-primary"
                type="submit"
                disabled={isSubmitting}
                data-loading={isSubmitting ? "true" : "false"}
              >
                Request My Free Quote
              </button>
            </form>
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

      <section className="section section-muted">
        <div className="container">
          <div className="section-heading reveal">
            <p className="eyebrow">Map</p>
            <h2>Visit or locate the office</h2>
          </div>
          <iframe
            className="map-frame reveal"
            title="Map showing The Penny Counter office in Three Rivers, Vereeniging"
            src={CONTACT_DETAILS.mapEmbed}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          ></iframe>
        </div>
      </section>
    </Layout>
  );
}
