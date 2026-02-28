import Layout from "../components/Layout";
import PageHero from "../components/PageHero";

export default function PrivacyPage() {
  return (
    <Layout
      seo={{
        title: "Privacy Policy | The Penny Counter",
        description:
          "Privacy policy draft for The Penny Counter website and online package checkout.",
        path: "/privacy/"
      }}
      headerVariant="compact"
      footerVariant="commerce"
    >
      <PageHero
        eyebrow="Privacy Policy"
        title="Draft privacy policy for website and checkout activity"
        description="This page is a launch placeholder and should be replaced with owner-approved legal wording before checkout goes live."
      />

      <section className="section">
        <div className="container legal-grid">
          <div className="legal-note reveal">
            <strong>Owner approval required.</strong> This policy structure is provided so the
            checkout flow can be implemented safely, but it should be reviewed and approved before
            production payments are enabled.
          </div>
          <article className="surface-card editorial-block legal-card reveal">
            <h2>Information collected</h2>
            <p>
              The Penny Counter may collect contact details, business details, payment-related
              references, and service-related notes when a visitor submits a quote request or
              purchases a fixed package online.
            </p>
          </article>
          <article className="surface-card editorial-block legal-card reveal">
            <h2>How information is used</h2>
            <ul className="policy-list">
              <li>To respond to enquiries and deliver purchased services.</li>
              <li>To confirm, verify and record payment-related activity.</li>
              <li>To communicate onboarding steps, required documents and service updates.</li>
            </ul>
          </article>
          <article className="surface-card editorial-block legal-card reveal">
            <h2>Data sharing</h2>
            <p>
              Information may be shared only with service providers required to operate the site
              and payment flow, including hosting, payment, email and database infrastructure
              providers.
            </p>
          </article>
        </div>
      </section>
    </Layout>
  );
}
