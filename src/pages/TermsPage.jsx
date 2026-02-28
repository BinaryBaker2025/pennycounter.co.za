import Layout from "../components/Layout";
import PageHero from "../components/PageHero";

export default function TermsPage() {
  return (
    <Layout
      seo={{
        title: "Terms of Service | The Penny Counter",
        description:
          "Terms of service draft for The Penny Counter website and online package sales.",
        path: "/terms/"
      }}
      headerVariant="compact"
      footerVariant="commerce"
    >
      <PageHero
        eyebrow="Terms of Service"
        title="Draft service terms for fixed packages and website use"
        description="This is placeholder launch content and should be approved before production payments are enabled."
      />

      <section className="section">
        <div className="container legal-grid">
          <div className="legal-note reveal">
            <strong>Draft notice.</strong> These terms should be reviewed for regulatory,
            contractual and refund suitability before checkout is made publicly live.
          </div>
          <article className="surface-card editorial-block legal-card reveal">
            <h2>Scope of services</h2>
            <p>
              Each fixed-price package covers only the inclusions described on the pricing and
              checkout pages. Any work outside the listed package scope may require a separate quote
              and approval.
            </p>
          </article>
          <article className="surface-card editorial-block legal-card reveal">
            <h2>Client responsibilities</h2>
            <ul className="policy-list">
              <li>Provide accurate business and contact details during checkout.</li>
              <li>Supply requested supporting documents promptly after purchase.</li>
              <li>Review and confirm information submitted for filings or registrations.</li>
            </ul>
          </article>
          <article className="surface-card editorial-block legal-card reveal">
            <h2>Fulfilment timing</h2>
            <p>
              The Penny Counter will aim to follow up within 1 business day after verified payment,
              but delivery timing may still depend on client responsiveness, third-party turnaround
              times and regulator processing times.
            </p>
          </article>
        </div>
      </section>
    </Layout>
  );
}
