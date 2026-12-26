import Image from "next/image";
import Link from "next/link";
import PageHeader from "../components/PageHeader";
import WhatsAppBand from "../components/WhatsAppBand";
import { pageMetadata } from "../lib/seo";

export const metadata = pageMetadata({
  title: "Building Projects in Ballycastle | McHenry Bros",
  description:
    "See homes, hotels and commercial buildings by McHenry Bros, including The Salthouse Hotel, The Paddocks and Ballycastle Homecare.",
  path: "/portfolio",
  image: "/images/aerial.webp",
});

const projects = [
  {
    title: "The Salthouse Hotel",
    tagline: "An oasis of luxury",
    href: "./salthouse-hotel",
    images: [
      { src: "./images/aerial.webp", alt: "Aerial view of the Salthouse Hotel at sunset" },
      { src: "./images/chalet.webp", alt: "Timber-framed chalets at the Salthouse Hotel" },
    ],
  },
  {
    title: "The Paddocks",
    tagline: "Where luxury meets serenity",
    href: "./the-paddocks",
    images: [
      { src: "./images/paddocks.webp", alt: "Detached homes at The Paddocks" },
      { src: "./images/semi-kitchen2.webp", alt: "Fitted kitchen with a breakfast bar" },
    ],
  },
  {
    title: "Homecare Kitchens and Bathrooms",
    tagline: "Commercial success",
    href: "./ballycastle-homecare",
    images: [
      { src: "./images/homecare.webp", alt: "Ballycastle Homecare shopfront" },
      { src: "./images/homecare2.webp", alt: "Side view of the Ballycastle Homecare building" },
    ],
  },
];

export default function Portfolio() {
  return (
    <main>
      <PageHeader
        title="Our portfolio"
        intro="From luxurious hotels to practical commercial spaces, our work reflects our commitment to quality, innovation, and community values."
        image="./images/chalets_construction.webp"
        alt="Salthouse chalets under construction"
      />

      <section className="section">
        <div className="container-page space-y-14 lg:space-y-20">
          {projects.map(({ title, tagline, href, images }) => (
            <article key={title}>
              <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
                <div>
                  <h2 className="heading-2">{title}</h2>
                  <p className="lead mt-1">{tagline}</p>
                </div>
                <Link href={href} aria-label={`See project: ${title}`} className="btn self-start border border-ink/30 hover:border-forest hover:bg-forest hover:text-white sm:self-auto">
                  See project
                </Link>
              </div>
              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                {images.map(({ src, alt }) => (
                  <div key={src} className="relative aspect-[3/2] overflow-hidden rounded-lg">
                    <Image src={src} fill sizes="(min-width: 640px) 50vw, 100vw" alt={alt} className="object-cover" />
                  </div>
                ))}
              </div>
            </article>
          ))}
        </div>
      </section>

      <WhatsAppBand title="Have a project in mind?" />
    </main>
  );
}
