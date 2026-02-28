import { Link } from "react-router-dom";
import Layout from "../components/Layout";

export default function ThankYouPage() {
  return (
    <Layout
      seo={{
        title: "Quote Request Received | The Penny Counter",
        description:
          "Thank you for contacting The Penny Counter. Your quote request has been received.",
        path: "/thank-you/",
        noindex: true
      }}
    >
      <section className="section">
        <div className="container pt-lg">
          <div className="surface-card editorial-block thank-you-card reveal center-panel">
            <p className="eyebrow justify-center">Quote Request Received</p>
            <h1 className="heading-small">Your enquiry has been received</h1>
            <p className="lead mt-md">
              Thank you for contacting The Penny Counter. Your quote request has been submitted and
              the team will review it as soon as possible.
            </p>
            <div className="button-row justify-center mt-xl">
              <Link className="button button-primary" to="/">
                Return Home
              </Link>
              <Link className="button button-outline" to="/pricing">
                View Online Packages
              </Link>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}
