import type { Metadata } from "next";

type OpenGraph = NonNullable<Metadata["openGraph"]>;
type Twitter = NonNullable<Metadata["twitter"]>;

const SITE_URL = "https://diogo-projects.me";
const SHARE_IMAGE_ALT = "Diogo Santoro — Software Engineer";

/**
 * Share image generated from `src/app/opengraph-image.png`. Next.js only attaches the
 * file-convention image to segments that don't define their own `openGraph`/`twitter`
 * objects, so pages that override those objects reference the image explicitly.
 */
const shareImage = {
  url: `${SITE_URL}/opengraph-image.png`,
  width: 1200,
  height: 630,
  alt: SHARE_IMAGE_ALT,
  type: "image/png",
};

/**
 * Builds per-page Open Graph / Twitter metadata.
 *
 * Next.js merges metadata shallowly, so a page that sets `openGraph` replaces the
 * whole object from the root layout. The shared fields (type, locale, siteName, image)
 * are repeated here so inner pages keep them.
 */
export function socialMetadata({
  title,
  description,
  path,
}: {
  title: string;
  description: string;
  path: string;
}): { openGraph: OpenGraph; twitter: Twitter } {
  return {
    openGraph: {
      title,
      description,
      url: path,
      type: "website",
      locale: "en_US",
      siteName: "Diogo Santoro",
      images: [shareImage],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [shareImage],
    },
  };
}
