import Script from "next/script";

/**
 * Privacy-friendly page analytics. Set NEXT_PUBLIC_PLAUSIBLE_DOMAIN to your
 * domain (for example "thecodeversehub.tech") to turn it on. Point
 * NEXT_PUBLIC_PLAUSIBLE_SRC at your own hosted script for self-hosting.
 */
export default function Analytics() {
  const domain = process.env.NEXT_PUBLIC_PLAUSIBLE_DOMAIN;
  if (!domain) return null;
  const src =
    process.env.NEXT_PUBLIC_PLAUSIBLE_SRC || "https://plausible.io/js/script.js";

  return (
    <Script
      defer
      data-domain={domain}
      src={src}
      strategy="afterInteractive"
    />
  );
}
