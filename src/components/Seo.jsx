import { Helmet } from "react-helmet-async";
import { ogImageUrl } from "../lib/assets";
import { BUSINESS_NAME, SITE_URL } from "../lib/constants";

export default function Seo({ title, description, path, noindex = false, structuredData }) {
  const canonical = `${SITE_URL}${path}`;
  const robots = noindex ? "noindex,nofollow" : "index,follow";

  return (
    <Helmet>
      <title>{title}</title>
      <meta name="description" content={description} />
      <meta name="robots" content={robots} />
      <meta name="theme-color" content="#1A2A51" />
      <link rel="canonical" href={canonical} />
      <meta property="og:type" content="website" />
      <meta property="og:site_name" content={BUSINESS_NAME} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={canonical} />
      <meta property="og:image" content={`${SITE_URL}${ogImageUrl}`} />
      <meta property="og:image:alt" content="The Penny Counter branded graphic in navy and yellow" />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={`${SITE_URL}${ogImageUrl}`} />
      {structuredData ? (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
      ) : null}
    </Helmet>
  );
}
