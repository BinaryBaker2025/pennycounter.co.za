import { BUSINESS_NAME, CONTACT_DETAILS, SITE_URL } from "./constants";

export function getBusinessStructuredData(pathname, extra = {}) {
  return {
    "@context": "https://schema.org",
    "@type": ["AccountingService", "LocalBusiness"],
    "@id": `${SITE_URL}/#business`,
    name: BUSINESS_NAME,
    url: `${SITE_URL}${pathname}`,
    image: `${SITE_URL}/assets/img/og-default.png`,
    telephone: "+27 78 456 0007",
    email: CONTACT_DETAILS.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: "44 General Hertzog Road, Three Rivers",
      addressLocality: "Vereeniging",
      postalCode: "1929",
      addressCountry: "ZA"
    },
    ...extra
  };
}

export function getPricingStructuredData(products) {
  return {
    "@context": "https://schema.org",
    "@graph": [
      getBusinessStructuredData("/pricing/", {
        description:
          "Fixed-price online packages and tailored accounting support for entrepreneurs and SMEs in Vereeniging.",
        priceRange: "R650-R3200+"
      }),
      ...products.map((product) => ({
        "@type": "Product",
        name: product.name,
        description: product.description,
        offers: {
          "@type": "Offer",
          priceCurrency: product.currency,
          price: `${product.amountZar}.00`,
          availability: "https://schema.org/InStock",
          url: `${SITE_URL}/checkout/?package=${product.id}`,
          seller: {
            "@id": `${SITE_URL}/#business`
          }
        }
      }))
    ]
  };
}
