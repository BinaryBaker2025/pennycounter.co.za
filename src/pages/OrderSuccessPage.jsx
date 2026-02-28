import { useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import Layout from "../components/Layout";
import { formatCurrency } from "../lib/packageCatalog";

const initialStatus = {
  status: "pending",
  package_name: "Loading",
  amount_zar: 0,
  reference: "Loading"
};

function getUiCopy(status) {
  if (status === "paid") {
    return {
      panelState: "paid",
      title: "Payment received",
      message:
        "Your order has been confirmed. The Penny Counter will follow up within 1 business day with the next steps and any required documents.",
      secondary: "A confirmation email should already be on its way to your inbox."
    };
  }

  if (status === "failed" || status === "cancelled") {
    return {
      panelState: "failed",
      title: "We could not confirm payment yet",
      message:
        "Please contact The Penny Counter with your order reference so the team can verify the payment manually.",
      secondary:
        "This usually means the payment was cancelled, failed or has not yet been verified."
    };
  }

  return {
    panelState: "pending",
    title: "Verifying payment",
    message:
      "We have received your return from the payment gateway and are still verifying the payment confirmation.",
    secondary: "If verification takes longer than a minute, contact us with your order reference."
  };
}

export default function OrderSuccessPage() {
  const [searchParams] = useSearchParams();
  const [orderState, setOrderState] = useState(initialStatus);
  const reference = searchParams.get("reference");

  useEffect(() => {
    if (!reference) {
      setOrderState({
        status: "failed",
        package_name: "Unavailable",
        amount_zar: 0,
        reference: "Unavailable"
      });
      return undefined;
    }

    let isCancelled = false;

    async function pollStatus() {
      for (let attempt = 0; attempt < 6; attempt += 1) {
        try {
          const response = await fetch(
            `/.netlify/functions/order-status?reference=${encodeURIComponent(reference)}`
          );
          const data = await response.json();

          if (!response.ok) {
            throw new Error(data.error || "Could not load the order status.");
          }

          if (isCancelled) {
            return;
          }

          setOrderState(data);

          if (data.status === "paid" || data.status === "failed" || data.status === "cancelled") {
            return;
          }
        } catch (_error) {
          if (!isCancelled) {
            setOrderState({
              status: "failed",
              package_name: "Unavailable",
              amount_zar: 0,
              reference
            });
          }
          return;
        }

        await new Promise((resolve) => window.setTimeout(resolve, 2500));
      }
    }

    pollStatus();

    return () => {
      isCancelled = true;
    };
  }, [reference]);

  const uiCopy = getUiCopy(orderState.status);

  return (
    <Layout
      seo={{
        title: "Payment Status | The Penny Counter",
        description: "Payment confirmation for a package purchased from The Penny Counter.",
        path: "/order-success/",
        noindex: true
      }}
      headerVariant="compact"
      footerVariant="commerce"
    >
      <section className="section">
        <div className="container pt-lg">
          <div
            className="surface-card editorial-block status-card reveal center-panel"
            data-state={uiCopy.panelState}
          >
            <p className="eyebrow justify-center">Payment Status</p>
            <h1 className="heading-small">{uiCopy.title}</h1>
            <p className="lead mt-md">{uiCopy.message}</p>
            <div className="status-kpis mt-lg">
              <div className="status-kpi">
                <strong>Package</strong>
                <span>{orderState.package_name}</span>
              </div>
              <div className="status-kpi">
                <strong>Amount</strong>
                <span>
                  {orderState.amount_zar ? formatCurrency(orderState.amount_zar) : "Pending"}
                </span>
              </div>
              <div className="status-kpi">
                <strong>Reference</strong>
                <span>{orderState.reference || reference || "Unavailable"}</span>
              </div>
            </div>
            <p className="muted mt-lg">{uiCopy.secondary}</p>
            <div className="button-row justify-center mt-xl">
              <Link className="button button-primary" to="/">
                Return Home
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
