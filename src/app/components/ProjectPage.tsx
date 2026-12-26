import Image from "next/image";
import PageHeader from "./PageHeader";
import WhatsAppBand from "./WhatsAppBand";

type Photo = { src: string; alt: string };

export default function ProjectPage({
  title,
  intro,
  description,
  hero,
  details,
  dates = [],
  gallery,
}: {
  title: string;
  intro: string;
  description?: string;
  hero: Photo;
  details: React.ReactNode[];
  dates?: { label: string; value: string }[];
  gallery: Photo[];
}) {
  const facts = [{ label: "Location", value: "Ballycastle, Northern Ireland" }, ...dates];

  return (
    <main>
      <PageHeader title={title} intro={intro} image={hero.src} alt={hero.alt} />

      <section className="section">
        <div className="container-page grid gap-10 lg:grid-cols-[5fr_7fr] lg:gap-16">
          <div>
            <h2 className="heading-2">Overview</h2>
            {description && <p className="mt-5 leading-relaxed">{description}</p>}
            <dl className="mt-6 divide-y divide-ink/15 border-y border-ink/15">
              {facts.map(({ label, value }) => (
                <div key={label} className="flex justify-between gap-6 py-3">
                  <dt className="font-semibold">{label}</dt>
                  <dd className="text-right">{value}</dd>
                </div>
              ))}
            </dl>
            <h3 className="heading-3 mt-8">Project details</h3>
            <ul className="mt-4 list-outside list-disc space-y-3 pl-5 leading-relaxed marker:text-gold">
              {details.map((detail, index) => (
                <li key={index}>{detail}</li>
              ))}
            </ul>
          </div>
          <div className="grid grid-cols-2 gap-3 self-start lg:gap-4">
            {gallery.map(({ src, alt }) => (
              <div key={src} className="relative aspect-[4/3] overflow-hidden rounded-lg">
                <Image src={src} fill sizes="(min-width: 1024px) 30vw, 50vw" alt={alt} className="object-cover" />
              </div>
            ))}
          </div>
        </div>
      </section>

      <WhatsAppBand
        title="Planning something similar?"
        message={`Hi McHenry Bros, I saw ${title} on your website and would like to ask about `}
      />
    </main>
  );
}
