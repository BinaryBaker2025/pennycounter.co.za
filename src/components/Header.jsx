import { useEffect, useRef, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { icons } from "../lib/assets";
import { CONTACT_DETAILS } from "../lib/constants";
import { serviceMenuItems } from "../data/siteContent";

function isDesktopViewport() {
  return window.matchMedia("(min-width: 960px)").matches;
}

export default function Header({
  variant = "full",
  ctaLabel = "Get a Free Quote",
  ctaTo = "/contact#quote-form"
}) {
  const location = useLocation();
  const headerRef = useRef(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const isServicesPage = location.pathname.startsWith("/services");
  const isCompact = variant === "compact";

  useEffect(() => {
    setMenuOpen(false);
    setServicesOpen(false);
  }, [location.pathname, location.hash, location.search]);

  useEffect(() => {
    document.body.classList.toggle("menu-open", menuOpen);

    return () => {
      document.body.classList.remove("menu-open");
    };
  }, [menuOpen]);

  useEffect(() => {
    function handleOutsideClick(event) {
      if (!headerRef.current || headerRef.current.contains(event.target)) {
        return;
      }

      setMenuOpen(false);
      setServicesOpen(false);
    }

    function handleResize() {
      if (isDesktopViewport()) {
        setMenuOpen(false);
      }
    }

    document.addEventListener("click", handleOutsideClick);
    window.addEventListener("resize", handleResize);

    return () => {
      document.removeEventListener("click", handleOutsideClick);
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  function closeMenus() {
    setMenuOpen(false);
    setServicesOpen(false);
  }

  function handleServicesToggle() {
    setServicesOpen((current) => !current);
  }

  return (
    <header
      ref={headerRef}
      className="site-header"
      data-menu-open={menuOpen ? "true" : "false"}
    >
      {!isCompact ? (
        <div className="topline">
          <div className="container">
            <div className="topline-list">
              <a href={CONTACT_DETAILS.phonePrimaryHref}>Call {CONTACT_DETAILS.phonePrimary}</a>
              <a href={CONTACT_DETAILS.emailHref}>{CONTACT_DETAILS.email}</a>
              <span>Serving entrepreneurs and SMEs in Vereeniging</span>
            </div>
            <div className="topline-badge">
              <img src={icons.secretarial} alt="Founder-led support icon" />
              <span>Founder-led support</span>
            </div>
          </div>
        </div>
      ) : null}

      <div className="container header-main">
        <Link className="brand" to="/" aria-label="The Penny Counter home" onClick={closeMenus}>
          <span className="brand-mark">The Penny Counter</span>
          <span className="brand-accent" aria-hidden="true"></span>
          <span className="brand-subtitle">Accounting and compliance support for SMEs</span>
        </Link>

        <button
          className="nav-toggle"
          type="button"
          aria-expanded={menuOpen ? "true" : "false"}
          aria-controls="site-nav"
          onClick={() => setMenuOpen((current) => !current)}
        >
          <span className="nav-toggle-line" aria-hidden="true"></span>
          <span className="sr-only">Toggle navigation</span>
        </button>

        <nav className="site-nav" id="site-nav" aria-label="Primary navigation">
          <ul className="nav-list">
            <li className="nav-item">
              <NavLink className="nav-link" to="/" end onClick={closeMenus}>
                Home
              </NavLink>
            </li>

            {isCompact ? null : (
              <li className="nav-item">
                <NavLink className="nav-link" to="/about" onClick={closeMenus}>
                  About
                </NavLink>
              </li>
            )}

            {isCompact ? (
              <li className="nav-item">
                <NavLink className="nav-link" to="/pricing" onClick={closeMenus}>
                  Pricing
                </NavLink>
              </li>
            ) : (
              <li className={`nav-item ${servicesOpen ? "is-open" : ""}`}>
                <div className="nav-combo">
                  <Link
                    className="nav-link"
                    to="/services"
                    aria-current={isServicesPage ? "page" : undefined}
                    onClick={closeMenus}
                  >
                    Services
                  </Link>
                  <button
                    className="nav-submenu-toggle"
                    type="button"
                    aria-expanded={servicesOpen ? "true" : "false"}
                    aria-controls="services-menu"
                    onClick={handleServicesToggle}
                  >
                    <span className="sr-only">Toggle services menu</span>
                  </button>
                </div>
                <ul className="nav-submenu" id="services-menu">
                  {serviceMenuItems.map((item) => (
                    <li key={item.id}>
                      <Link to={`/services#${item.id}`} onClick={closeMenus}>
                        {item.label}
                        <span>{item.description}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </li>
            )}

            {isCompact ? null : (
              <li className="nav-item">
                <NavLink className="nav-link" to="/pricing" onClick={closeMenus}>
                  Pricing
                </NavLink>
              </li>
            )}

            <li className="nav-item">
              <NavLink className="nav-link" to="/contact" onClick={closeMenus}>
                Contact
              </NavLink>
            </li>
          </ul>

          {!isCompact ? (
            <Link className="button button-primary header-cta" to={ctaTo} onClick={closeMenus}>
              {ctaLabel}
            </Link>
          ) : null}
        </nav>
      </div>
    </header>
  );
}
