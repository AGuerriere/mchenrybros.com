import Image from "next/image";
import ContactForm from "../components/ContactForm";
import PageHeader from "../components/PageHeader";
import { pageMetadata } from "../lib/seo";

export const metadata = pageMetadata({
  title: "About Us | McHenry Bros, Ballycastle Builders",
  description:
    "Started in 1980 by John and Dennis McHenry and now run by their sons, McHenry Bros builds quality homes in Ballycastle and the surrounding areas.",
  path: "/about",
  image: "/images/detached.webp",
});

export default function About() {
  return (
    <main>
      <PageHeader
        title="About us"
        intro="A family-run business with over 30 years of experience in building quality homes in Ballycastle and the surrounding areas."
        image="./images/detached.webp"
        alt="Detached home built by McHenry Bros"
      />

      <section className="section">
        <div className="container-page space-y-14 lg:space-y-20">
          <div className="grid items-center gap-8 lg:grid-cols-2 lg:gap-16">
            <div className="space-y-5 leading-relaxed">
              <h2 className="heading-2">Two generations of builders</h2>
              <p>Our company was started in 1980 by John McHenry and Dennis McHenry, who are still overseeing the business as consultants and mentors. They had a vision to build homes for the people of Ballycastle, creating a strong and vibrant community and setting high standards of construction and customer service.</p>
              <p>Today, the company is run by their sons, Jonathan McHenry, Darren McHenry, and Pearse McHenry, who share the same passion and values as their fathers. Jonathan and Darren are involved in the everyday running of the construction sites, overseeing the work of our skilled and experienced team of builders, engineers, architects, and contractors. Pearse is involved with the administration and planning of the business, ensuring that everything runs smoothly and efficiently.</p>
            </div>
            <div className="relative aspect-[4/3] overflow-hidden rounded-lg">
              <Image src="./images/chalet2.webp" fill sizes="(min-width: 1024px) 50vw, 100vw" alt="Chalet with a corner window looking out to sea" className="object-cover" />
            </div>
          </div>

          <div className="grid items-center gap-8 lg:grid-cols-2 lg:gap-16">
            <div className="relative aspect-[4/3] overflow-hidden rounded-lg lg:order-first">
              <Image src="./images/homecare2.webp" fill sizes="(min-width: 1024px) 50vw, 100vw" alt="Ballycastle Homecare building" className="object-cover" />
            </div>
            <div className="order-first space-y-5 leading-relaxed lg:order-none">
              <h2 className="heading-2">What we do</h2>
              <p>We offer a range of services to suit your needs and budget, from homes for families and first time buyers, to higher end and luxury houses, to commercial projects. We use only the best materials and techniques to ensure our homes are durable, comfortable, and energy-efficient. We also respect the natural beauty and heritage of the area and strive to minimise our impact on the environment and promote sustainability and green energy.</p>
              <p>We are proud to be part of the Ballycastle community and support local businesses and charities. We have built many successful projects in the area, such as the Salthouse Hotel, a stunning eco-friendly boutique hotel overlooking the sea. We have also received many awards and recognitions for our work, such as the <strong className="font-semibold">NHBC Pride in the Job Award.</strong></p>
              <Image src="./images/NHBC.png" width={155} height={73} alt="NHBC logo" />
              <p>We are always looking for new opportunities and challenges to expand our business and improve our services.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-forest text-white">
        <p className="container-page py-12 text-2xl font-semibold leading-snug lg:py-16 lg:text-3xl">
          <span className="block max-w-[52rem] text-balance">Our mission is to build homes and communities that enhance the lives of our customers and the environment.</span>
        </p>
      </section>

      <ContactForm />
    </main>
  );
}
