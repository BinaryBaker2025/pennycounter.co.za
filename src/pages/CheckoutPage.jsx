import { useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import Layout from "../components/Layout";
import PageHero from "../components/PageHero";
import { formatCurrency, getPackageById } from "../lib/packageCatalog";

export default function CheckoutPage() {
  const [searchParams] = useSearchParams();
  const [feedback, setFeedback] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const packageId = searchParams.get("package");
  const packageItem = packageId ? getPackageById(packageId) : null;
  const isValidPackage =
    Boolean(packageItem) && Boolean(packageItem?.purchasable) && packageItem?.amountZar !== null;

  async function handleSubmit(event) {
    event.preventDefault();

    if (!packageItem) {
      return;
    }

    setFeedback("");
    setIsSubmitting(true);

    const formData = new FormData(event.currentTarget);
    const payload = {
      package_id: packageItem.id,
      full_name: String(formData.get("full_name") || "").trim(),
      email: String(formData.get("email") || "").trim(),
      phone: String(formData.get("phone") || "").trim(),
      business_name: String(formData.get("business_name") || "").trim(),
      notes: String(formData.get("notes") || "").trim(),
      consent: formData.get("consent") === "agreed"
    };

    try {
      const response = await fetch("/.netlify/functions/create-checkout", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(payload)
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Checkout could not be started.");
      }

      window.location.href = data.redirect_url;
    } catch (error) {
      setFeedback(error.message || "Checkout could not be started.");
      setIsSubmitting(false);
    }
  }

  return (
    <Layout
      seo={{
        title: "Secure Package Checkout | The Penny Counter",
        description:
          "Secure online checkout for fixed-price company registration, SARS registration and tax filing packages from The Penny Counter.",
        path: "/checkout/",
        noindex: true
      }}
      headerCtaLabel="View Packages"
      headerCtaTo="/pricing"
      footerVariant="commerce"
    >
      <PageHero
        eyebrow="Buy Online"
        title="Secure package checkout for fixed-price services"
        description="Complete the business intake below, then continue to secure online payment through our payment provider."
        breadcrumbs={[
          { label: "Home", to: "/" },
          { label: "Pricing", to: "/pricing" },
          { label: "Checkout" }
        ]}
      />

      <section className="section section-story">
        <div className="container checkout-grid">
          <aside className="surface-card checkout-card checkout-summary reveal">
            <span className="package-pill">
              {isValidPackage ? "Once-off service package" : "Package unavailable"}
            </span>
            <h2>{isValidPackage ? packageItem.name : "Preparing your checkout summary"}</h2>
            <p className="lead">
              {isValidPackage
                ? packageItem.description
                : "This package could not be found or is not available for direct online purchase."}
            </p>
            <div className="checkout-price">
              <strong>{isValidPackage ? formatCurrency(packageItem.amountZar) : "R0"}</strong>
              <span>Final once-off price</span>
            </div>
            <div>
              <h3>Included in this package</h3>
              <ul className="package-list">
                {isValidPackage ? (
                  packageItem.includes.map((item) => <li key={item}>{item}</li>)
                ) : (
                  <li>Return to the pricing page to choose a fixed-price package.</li>
                )}
              </ul>
            </div>
            <div className="section-note">
              <p>
                <strong>This is a once-off service package.</strong> Monthly support packages still
                require a tailored quote.
              </p>
            </div>
            <div>
              <h3>What happens next</h3>
              <ul className="helper-list">
                <li>Your payment is processed securely through our payment provider.</li>
                <li>We will follow up within 1 business day after verified payment.</li>
                <li>Required documents will be requested by email after purchase.</li>
              </ul>
            </div>
          </aside>

          <div className="surface-card editorial-block reveal">
            <div className="section-heading is-compact">
              <p className="eyebrow">Business Intake</p>
              <h2>Tell us who the package is for</h2>
            </div>

            {isValidPackage ? (
              <>
                <p className="lead">
                  Use this short intake form so we know who purchased the package and how to follow
                  up after payment.
                </p>
                {feedback ? (
                  <p className="form-feedback" data-state="error">
                    {feedback}
                  </p>
                ) : null}
                <form className="contact-form" onSubmit={handleSubmit}>
                  <div className="field-grid">
                    <div className="field">
                      <label htmlFor="full_name">Full name</label>
                      <input id="full_name" name="full_name" type="text" autoComplete="name" required />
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
                        required
                      />
                    </div>
                  </div>
                  <div className="field">
                    <label htmlFor="notes">Notes for the team</label>
                    <textarea
                      id="notes"
                      name="notes"
                      placeholder="Optional: add any context about your business or the package you are purchasing."
                    ></textarea>
                  </div>
                  <label className="consent" htmlFor="consent">
                    <input id="consent" name="consent" type="checkbox" value="agreed" required />
                    <span>
                      I consent to The Penny Counter using my details to process this order and
                      contact me about this service purchase.
                    </span>
                  </label>
                  <button
                    className="button button-primary"
                    type="submit"
                    disabled={isSubmitting}
                    data-loading={isSubmitting ? "true" : "false"}
                  >
                    Continue to Secure Payment
                  </button>
                </form>
              </>
            ) : (
              <div className="checkout-empty-state">
                <p className="lead">This package is not available for direct online checkout.</p>
                <p>
                  Please return to the pricing page to choose one of the fixed-price packages, or
                  contact The Penny Counter for a tailored quote.
                </p>
                <div className="button-row">
                  <Link className="button button-primary" to="/pricing">
                    View Pricing
                  </Link>
                  <Link className="button button-outline" to="/contact#quote-form">
                    Request a Quote
                  </Link>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>
    </Layout>
  );
}
