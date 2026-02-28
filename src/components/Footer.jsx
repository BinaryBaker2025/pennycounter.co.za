import { Link } from "react-router-dom";
import { FOOTER_SERVICE_LINKS, CONTACT_DETAILS } from "../lib/constants";
import { icons } from "../lib/assets";

export default function Footer({ variant = "full" }) {
  if (variant === "commerce") {
    return (
      <footer className="footer">
        <div className="container checkout-footer-meta">
          <div className="footer-inline-links">
            <Link to="/privacy">Privacy Policy</Link>
            <Link to="/terms">Terms of Service</Link>
            <Link to="/refund-policy">Refund Policy</Link>
          </div>
          <span>&copy; 2026 The Penny Counter. All rights reserved.</span>
        </div>
      </footer>
    );
  }

  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div>
          <Link className="brand" to="/" aria-label="The Penny Counter home">
            <span className="brand-mark">The Penny Counter</span>
            <span className="brand-accent" aria-hidden="true"></span>
          </Link>
          <p style={{ marginTop: "1rem" }}>
            Professional accounting, payroll, registration and tax compliance support for
            entrepreneurs and SMEs in Vereeniging.
          </p>
          <div className="footer-ssl" style={{ marginTop: "1rem" }}>
            <img src={icons.registration} alt="Local business support icon" />
            <span>Vereeniging-based service</span>
          </div>
        </div>

        <div>
          <h4>Navigation</h4>
          <ul style={{ marginTop: "1rem" }}>
            <li>
              <Link to="/">Home</Link>
            </li>
            <li>
              <Link to="/about">About</Link>
            </li>
            <li>
              <Link to="/services">Services</Link>
            </li>
            <li>
              <Link to="/pricing">Pricing</Link>
            </li>
            <li>
              <Link to="/contact">Contact</Link>
            </li>
          </ul>
        </div>

        <div>
          <h4>Service Areas</h4>
          <ul style={{ marginTop: "1rem" }}>
            {FOOTER_SERVICE_LINKS.map((item) => (
              <li key={item.id}>
                <Link to={`/services#${item.id}`}>{item.label}</Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4>Contact</h4>
          <ul style={{ marginTop: "1rem" }}>
            <li>
              <a href={CONTACT_DETAILS.phonePrimaryHref}>{CONTACT_DETAILS.phonePrimary}</a>
            </li>
            <li>
              <a href={CONTACT_DETAILS.phoneSecondaryHref}>{CONTACT_DETAILS.phoneSecondary}</a>
            </li>
            <li>
              <a href={CONTACT_DETAILS.emailHref}>{CONTACT_DETAILS.email}</a>
            </li>
            <li>{CONTACT_DETAILS.addressLine}</li>
          </ul>
        </div>
      </div>

      <div className="container footer-bottom">
        <span>&copy; 2026 The Penny Counter. All rights reserved.</span>
        <span>
          <Link to="/contact#quote-form">Request a free quote</Link>
        </span>
      </div>
    </footer>
  );
}
