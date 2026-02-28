import Layout from "../components/Layout";
import PageHero from "../components/PageHero";

export default function RefundPolicyPage() {
  return (
    <Layout
      seo={{
        title: "Refund Policy | The Penny Counter",
        description:
          "Refund policy draft for fixed-price online packages sold by The Penny Counter.",
        path: "/refund-policy/"
      }}
      headerVariant="compact"
      footerVariant="commerce"
    >
      <PageHero
        eyebrow="Refund Policy"
        title="Draft refund and cancellation policy for online packages"
        description="This is placeholder content and should be reviewed before the checkout flow is launched publicly."
      />

      <section className="section">
        <div className="container legal-grid">
          <div className="legal-note reveal">
            <strong>Policy approval required.</strong> Refund treatment may depend on how much work
            has already started, regulator fees, and third-party costs.
          </div>
          <article className="surface-card editorial-block legal-card reveal">
            <h2>Before work starts</h2>
            <p>
              A customer may request review of a refund if payment was made in error and the
              service has not yet started. Refunds are not guaranteed and may depend on gateway
              fees already incurred.
            </p>
          </article>
          <article className="surface-card editorial-block legal-card reveal">
            <h2>After work begins</h2>
            <p>
              Once document preparation, filing work, registrations or advisory work has started,
              The Penny Counter may deduct fair administrative and professional time already
              incurred before considering any partial refund.
            </p>
          </article>
          <article className="surface-card editorial-block legal-card reveal">
            <h2>Third-party fees</h2>
            <ul className="policy-list">
              <li>Government, registration or filing fees may be non-refundable once submitted.</li>
              <li>Gateway transaction costs may be excluded from any approved refund.</li>
              <li>Customers should contact the business directly to discuss any refund request.</li>
            </ul>
          </article>
        </div>
      </section>
    </Layout>
  );
}
