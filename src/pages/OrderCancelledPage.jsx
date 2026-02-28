import { Link, useSearchParams } from "react-router-dom";
import Layout from "../components/Layout";

export default function OrderCancelledPage() {
  const [searchParams] = useSearchParams();
  const reference = searchParams.get("reference");

  return (
    <Layout
      seo={{
        title: "Payment Cancelled | The Penny Counter",
        description:
          "The payment was not completed for a package purchased from The Penny Counter.",
        path: "/order-cancelled/",
        noindex: true
      }}
      headerVariant="compact"
      footerVariant="commerce"
    >
      <section className="section">
        <div className="container pt-lg">
          <div className="surface-card editorial-block status-card reveal center-panel" data-state="failed">
            <p className="eyebrow justify-center">Payment Cancelled</p>
            <h1 className="heading-small">Your payment was not completed</h1>
            <p className="lead mt-md">
              No confirmed payment was recorded for this package order. You can return to pricing
              and try again when ready.
            </p>
            <div className="status-kpis mt-lg">
              <div className="status-kpi">
                <strong>Reference</strong>
                <span>{reference || "Not available"}</span>
              </div>
              <div className="status-kpi">
                <strong>Need help?</strong>
                <span>Contact us if you experienced a gateway error.</span>
              </div>
              <div className="status-kpi">
                <strong>Next step</strong>
                <span>Retry checkout from the pricing page.</span>
              </div>
            </div>
            <div className="button-row justify-center mt-xl">
              <Link className="button button-primary" to="/pricing">
                Return to Pricing
              </Link>
              <Link className="button button-outline" to="/contact">
                Contact The Team
              </Link>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}
