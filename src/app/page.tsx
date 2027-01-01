import Image from "next/image";
import Link from "next/link";
import ContactForm from "./components/ContactForm";
import WhatsAppButton from "./components/WhatsAppButton";
import { faqs } from "./lib/faqs";
import { businessJsonLd, pageMetadata } from "./lib/seo";

export const metadata = pageMetadata({
  title: "Builders in Ballycastle, Co. Antrim | McHenry Bros",
  description:
    "Family-run builders in Ballycastle with over 30 years of experience in family homes, luxury homes and commercial properties. Message us on WhatsApp.",
  path: "/",
  image: "/images/Lodge.webp",
});

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map(({ question, answer }) => ({
    "@type": "Question",
    name: question,
    acceptedAnswer: { "@type": "Answer", text: answer },
  })),
};

const services = [
  {
    title: "Family homes and first time buyers",
    text: "We have a variety of sites and designs to choose from, all built to the highest standards and certified by NHBC. You can also customise your home with our bespoke options and finishes.",
    image: "./images/semi.webp",
    alt: "Semi-detached family home with solar panels and a driveway",
  },
  {
    title: "Higher end and luxury homes",
    text: "Stunning, spacious houses for those who want to upgrade, with premium quality fixtures and fittings, elegant modern designs and landscaped gardens.",
    image: "./images/interior.webp",
    alt: "Large kitchen with a marble-topped island",
  },
  {
    title: "Commercial properties",
    text: "We have delivered successful commercial projects such as the Salthouse Hotel in Ballycastle, a stunning eco-friendly boutique hotel overlooking the sea.",
    image: "./images/aerial.webp",
    alt: "Aerial view of the Salthouse Hotel at sunset",
  },
];

const work = [
  { title: "The Salthouse Hotel", href: "./salthouse-hotel", image: "./images/chalet.webp", alt: "Timber-framed chalets at the Salthouse Hotel", span: "lg:col-span-7" },
  { title: "The Paddocks", href: "./the-paddocks", image: "./images/paddocks.webp", alt: "Detached homes at The Paddocks", span: "lg:col-span-5" },
  { title: "Ballycastle Homecare", href: "./ballycastle-homecare", image: "./images/homecare.webp", alt: "Ballycastle Homecare shopfront", span: "lg:col-span-12 [&_img]:object-top" },
];

const values = [
  { title: "Quality", text: "We use only the best materials and techniques to ensure our homes are durable, comfortable and energy-efficient." },
  { title: "Customer satisfaction", text: "We listen to your needs and give honest, professional advice, with after-sales support and warranty for your peace of mind." },
  { title: "Local community", text: "We are proud to be part of the Ballycastle community and support local businesses and charities." },
  { title: "Environment", text: "We respect the natural beauty and heritage of the area, and promote sustainability and green energy." },
];

export default function Home() {
  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify([businessJsonLd, faqJsonLd]) }} />
      {/* Hero */}
      <section className="bg-forest text-white">
        <div className="relative lg:flex lg:min-h-[min(680px,calc(100vh-72px))] lg:items-center">
          <div className="container-page">
            <div className="py-10 lg:w-[48%] lg:py-14 lg:pr-12">
              <h1 className="text-[2.5rem] font-bold leading-[1.08] tracking-tight sm:text-5xl xl:text-6xl">
                Homes built by <span className="text-gold">McHenry Bros</span>
              </h1>
              <p className="lead mt-5 max-w-[32rem] text-white/85">
                From a first home, a luxury upgrade, a holiday retreat, or a peaceful retirement, we have something for you.
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <WhatsAppButton label="Chat on WhatsApp" className="min-h-[3.75rem] !px-8 text-lg" />
                <Link href="./portfolio" className="btn min-h-[3.75rem] border border-white/50 hover:bg-white hover:text-ink">
                  See our work
                </Link>
              </div>
              <p className="mt-8 border-l-2 border-gold pl-4">
                <strong className="font-semibold">30+ years</strong> of family craftsmanship in Ballycastle
              </p>
            </div>
          </div>
          <div className="relative h-[320px] sm:h-[420px] lg:absolute lg:inset-y-0 lg:right-0 lg:h-auto lg:w-1/2">
            {/* Plain img: next/image can't emit a srcset in a static export with unoptimized images */}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="./images/lodge-1200.webp"
              srcSet="./images/lodge-800.webp 800w, ./images/lodge-1200.webp 1200w, ./images/lodge-1920.webp 1920w, ./images/lodge-2560.webp 2560w"
              sizes="(min-width: 1360px) 50vw, (min-width: 1024px) 680px, 100vw"
              width={2560}
              height={2560}
              fetchPriority="high"
              alt="Salthouse lodge with a full-height glazed gable"
              className="absolute inset-0 h-full w-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="section">
        <div className="container-page">
          <h2 className="heading-2">What we build</h2>
          <div className="mt-8 grid gap-10 md:grid-cols-3 md:gap-6 lg:gap-8">
            {services.map(({ title, text, image, alt }) => (
              <div key={title}>
                <div className="relative aspect-[4/3] overflow-hidden rounded-lg">
                  <Image src={image} fill sizes="(min-width: 768px) 33vw, 100vw" alt={alt} className="object-cover" />
                </div>
                <h3 className="heading-3 mt-5">{title}</h3>
                <p className="mt-2 leading-relaxed">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Work */}
      <section className="section bg-mist">
        <div className="container-page">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <h2 className="heading-2">Our work</h2>
            <Link href="./portfolio" className="border-b-2 border-gold pb-0.5 font-semibold hover:border-ink">
              See all projects
            </Link>
          </div>
          <div className="mt-8 grid gap-4 lg:grid-cols-12">
            {work.map(({ title, href, image, alt, span }) => (
              <Link key={title} href={href} className={`group relative h-[280px] overflow-hidden rounded-lg lg:h-[360px] ${span}`}>
                <Image
                  src={image}
                  fill
                  sizes="(min-width: 1024px) 60vw, 100vw"
                  alt={alt}
                  className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink via-ink/60 to-transparent px-5 pb-5 pt-20 text-white lg:px-6">
                  <h3 className="heading-3">{title}</h3>
                  <span className="mt-1 inline-block underline decoration-gold decoration-2 underline-offset-4">View project</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="section">
        <div className="container-page">
          <h2 className="heading-2">Our values</h2>
          <p className="lead mt-4 max-w-[44rem]">
            We are passionate about building homes and communities that enhance the lives of our customers and the environment.
          </p>
          <div className="mt-8 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {values.map(({ title, text }) => (
              <div key={title} className="border-t-2 border-gold pt-4">
                <h3 className="heading-3">{title}</h3>
                <p className="mt-2 leading-relaxed">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Common questions */}
      <section className="border-t border-ink/10 py-14 lg:py-20">
        <div className="container-page grid gap-8 lg:grid-cols-[1fr_2fr] lg:gap-16">
          <h2 className="heading-2">Common questions</h2>
          <dl className="divide-y divide-ink/15 border-y border-ink/15">
            {faqs.map(({ question, answer }) => (
              <div key={question} className="py-5">
                <dt className="heading-3">{question}</dt>
                <dd className="mt-2 leading-relaxed">{answer}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <ContactForm />
    </main>
  );
}
