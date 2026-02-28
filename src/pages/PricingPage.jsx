import { Link } from "react-router-dom";
import Layout from "../components/Layout";
import PageHero from "../components/PageHero";
import ResponsiveAccordion from "../components/ResponsiveAccordion";
import {
  formatCurrency,
  getPurchasablePackages,
  packageCatalog
} from "../lib/packageCatalog";
import { getPricingStructuredData } from "../lib/structuredData";

export default function PricingPage() {
  const purchasablePackages = getPurchasablePackages();

  return (
    <Layout
      seo={{
        title: "Buy Accounting Packages Online | The Penny Counter Vereeniging",
        description:
          "Buy fixed-price company registration, SARS registration and income tax filing packages online, or request a custom quote for monthly support.",
        path: "/pricing/",
        structuredData: getPricingStructuredData(purchasablePackages)
      }}
    >
      <PageHero
        eyebrow="Pricing"
        title="Buy fixed packages online or request a tailored monthly quote"
        description="Use the fixed-price packages below for once-off registrations and tax filing support, or request a custom quote for ongoing accounting and payroll services."
        breadcrumbs={[
          { label: "Home", to: "/" },
          { label: "Pricing" }
        ]}
      />

      <section className="section section-lined">
        <div className="container">
          <div className="section-heading reveal">
            <p className="eyebrow">Packages</p>
            <h2>Choose a secure online package or move to a quote-based service</h2>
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

                  <ResponsiveAccordion summary="What's included" className="accordion">
                    <ul>
                      {item.includes.map((include) => (
                        <li key={include}>{include}</li>
                      ))}
                    </ul>
                  </ResponsiveAccordion>

                  <p className="pricing-note">
                    {item.purchasable
                      ? "Secure online payment available."
                      : "Monthly support remains tailored and quote-based."}
                  </p>

                  <div className="pricing-actions">
                    {item.purchasable ? (
                      <>
                        <Link className="button button-primary" to={`/checkout?package=${item.id}`}>
                          Buy Now
                        </Link>
                        <Link className="commerce-inline-link" to="/contact#quote-form">
                          Need to ask a question?
                        </Link>
                      </>
                    ) : (
                      <>
                        <Link className="button button-primary" to="/contact#quote-form">
                          Get a Custom Quote
                        </Link>
                        <Link className="commerce-inline-link" to="/services">
                          Review service scope
                        </Link>
                      </>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section section-muted">
        <div className="container">
          <div className="commerce-trust-strip reveal">
            <div className="commerce-trust-item">
              <strong>Secure checkout</strong>
              <span>Payments are routed through a secure online payment gateway.</span>
            </div>
            <div className="commerce-trust-item">
              <strong>Card / EFT supported</strong>
              <span>Customers can complete their payment using supported gateway methods.</span>
            </div>
            <div className="commerce-trust-item">
              <strong>Order confirmation by email</strong>
              <span>Verified payments trigger a confirmation email and team follow-up.</span>
            </div>
          </div>
        </div>
      </section>

      <section className="section section-muted">
        <div className="container grid-3 pricing-factors">
          <article className="surface-card reveal">
            <h3>Fixed-price online packages</h3>
            <p>
              These once-off packages are payable online exactly as displayed and are best suited
              to clearly defined registration or filing tasks.
            </p>
          </article>
          <article className="surface-card reveal">
            <h3>Tailored monthly work</h3>
            <p>
              Recurring accounting and payroll support still depends on business volume, staffing
              level and compliance scope.
            </p>
          </article>
          <article className="surface-card reveal">
            <h3>Human follow-up</h3>
            <p>
              Even after online payment, fulfilment remains hands-on. The Penny Counter will
              contact you with the next steps and required documents.
            </p>
          </article>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-note reveal">
            <p className="lead">
              Need broader support than a once-off package? Use the contact page to request a
              custom accounting or payroll quote for your business.
            </p>
          </div>
        </div>
      </section>
    </Layout>
  );
}
