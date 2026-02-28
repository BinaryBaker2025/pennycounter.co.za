import Footer from "./Footer";
import Header from "./Header";
import Seo from "./Seo";

export default function Layout({
  seo,
  headerVariant = "full",
  footerVariant = "full",
  headerCtaLabel,
  headerCtaTo,
  children
}) {
  return (
    <>
      <Seo {...seo} />
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>
      <Header variant={headerVariant} ctaLabel={headerCtaLabel} ctaTo={headerCtaTo} />
      <main id="main-content">{children}</main>
      <Footer variant={footerVariant} />
    </>
  );
}
