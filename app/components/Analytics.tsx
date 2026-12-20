import Script from "next/script";

const DEFAULT_UMAMI_SCRIPT_URL = "https://cloud.umami.is/script.js";

export default function Analytics() {
  const websiteId = process.env.NEXT_PUBLIC_UMAMI_WEBSITE_ID?.trim();
  if (!websiteId) {
    return null;
  }

  const scriptUrl =
    process.env.NEXT_PUBLIC_UMAMI_SCRIPT_URL?.trim() ||
    DEFAULT_UMAMI_SCRIPT_URL;
  const domains = process.env.NEXT_PUBLIC_UMAMI_DOMAINS?.trim();

  return (
    <Script
      src={scriptUrl}
      data-website-id={websiteId}
      {...(domains ? { "data-domains": domains } : {})}
      strategy="afterInteractive"
    />
  );
}
