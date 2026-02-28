import { Link } from "react-router-dom";
import Layout from "../components/Layout";
import PageHero from "../components/PageHero";
import ResponsiveAccordion from "../components/ResponsiveAccordion";
import { icons } from "../lib/assets";
import { serviceCategories, serviceMenuItems } from "../data/siteContent";
import { getBusinessStructuredData } from "../lib/structuredData";

export default function ServicesPage() {
  return (
    <Layout
      seo={{
        title: "Accounting, Tax, Payroll & Registration Services | The Penny Counter",
        description:
          "Explore bookkeeping, payroll, tax compliance, company registration, secretarial and business registration services from The Penny Counter.",
        path: "/services/",
        structuredData: getBusinessStructuredData("/services/", {
          description:
            "Accounting, payroll, tax compliance, company registration and related business compliance support for SMEs.",
          serviceType: [
            "Bookkeeping",
            "Management accounts",
            "Annual financial statements",
            "Payroll processing",
            "VAT and income tax support",
            "Company registration",
            "Secretarial compliance",
            "Industry registrations"
          ]
        })
      }}
    >
      <PageHero
        eyebrow="Services"
        title="Accounting and compliance services grouped around what SMEs actually need"
        description="Browse the core service categories below to see where The Penny Counter can step in, whether you need a once-off registration or ongoing monthly support."
        breadcrumbs={[
          { label: "Home", to: "/" },
          { label: "Services" }
        ]}
      />

      <section className="section section-lined">
        <div className="container">
          <div className="surface-card editorial-block reveal">
            <div className="section-heading">
              <p className="eyebrow">Service Categories</p>
              <h2>Jump to the area that matches your current priority</h2>
            </div>
            <div className="chips">
              {serviceMenuItems.map((item) => (
                <Link className="chip" key={item.id} to={`/services#${item.id}`}>
                  {item.label}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          {serviceCategories.map((category) => (
            <ResponsiveAccordion
              id={category.id}
              key={category.id}
              summary={category.title}
              mobileDefaultOpen={category.mobileDefaultOpen}
            >
              <p>{category.description}</p>
              <div className="services-grid">
                {category.items.map((item) => (
                  <article className="service-card" key={item.title}>
                    <img src={icons[item.icon]} alt={`${item.title} icon`} />
                    <h3>{item.title}</h3>
                    <p>{item.description}</p>
                  </article>
                ))}
              </div>
            </ResponsiveAccordion>
          ))}
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="cta-panel surface-card reveal">
            <div>
              <p className="eyebrow">Need Direction?</p>
              <h2>Not sure which service category fits your situation?</h2>
              <p>
                Share where your business is right now and we will point you toward the right
                support path.
              </p>
            </div>
            <Link className="button button-primary" to="/contact#quote-form">
              Get a Free Quote
            </Link>
          </div>
        </div>
      </section>
    </Layout>
  );
}
