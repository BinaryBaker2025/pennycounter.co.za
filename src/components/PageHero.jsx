import { Link } from "react-router-dom";

export default function PageHero({ eyebrow, title, description, breadcrumbs }) {
  return (
    <section className="page-hero">
      <div className="container">
        <div className="page-hero-card surface-card reveal">
          <p className="eyebrow">{eyebrow}</p>
          <h1>{title}</h1>
          <p className="lead">{description}</p>
          {breadcrumbs ? (
            <div className="breadcrumbs">
              {breadcrumbs.map((crumb, index) => (
                <span key={`${crumb.label}-${index}`}>
                  {crumb.to ? <Link to={crumb.to}>{crumb.label}</Link> : <span>{crumb.label}</span>}
                  {index < breadcrumbs.length - 1 ? <span> / </span> : null}
                </span>
              ))}
            </div>
          ) : null}
        </div>
      </div>
    </section>
  );
}
