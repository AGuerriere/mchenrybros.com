import type { Metadata } from "next";
import { people } from "./contact";

export const siteUrl = "https://mchenrybros.com";

// Next.js does not merge nested metadata, so each page builds its full set here.
export function pageMetadata({
  title,
  description,
  path,
  image,
}: {
  title: string;
  description: string;
  path: string;
  image: string;
}): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      locale: "en_GB",
      siteName: "McHenry Bros",
      title,
      description,
      url: path,
      images: image,
    },
    twitter: { card: "summary_large_image", title, description, images: image },
  };
}

export const businessJsonLd = {
  "@context": "https://schema.org",
  "@type": "GeneralContractor",
  "@id": `${siteUrl}/#business`,
  name: "McHenry Bros Ltd",
  description:
    "Family-run builders in Ballycastle, County Antrim, building family homes, luxury homes and commercial properties.",
  url: `${siteUrl}/`,
  logo: `${siteUrl}/images/logo-bg.jpg`,
  image: `${siteUrl}/images/Lodge.webp`,
  foundingDate: "1980",
  telephone: people.map(({ phone }) => phone),
  email: people.map(({ email }) => email),
  address: {
    "@type": "PostalAddress",
    streetAddress: "2 The Diamond",
    addressLocality: "Ballycastle",
    addressRegion: "County Antrim",
    postalCode: "BT54 6AW",
    addressCountry: "GB",
  },
  areaServed: ["Ballycastle", "County Antrim"],
  sameAs: ["https://www.facebook.com/mchenrybros"],
};
