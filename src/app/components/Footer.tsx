import Image from "next/image";
import Link from "next/link";
import { people, telLink } from "../lib/contact";

export default function Footer() {
  return (
    <footer className="bg-ink pb-24 text-white lg:pb-0">
      <div className="container-page grid gap-10 py-12 sm:grid-cols-2 lg:grid-cols-4">
        <Image src="./images/logo-white.png" width={125} height={80} alt="McHenry Bros" />
        <div>
          <h2 className="mb-3 font-semibold text-gold">Pages</h2>
          <ul className="space-y-2">
            <li><Link href="./" className="hover:underline">Home</Link></li>
            <li><Link href="./about" className="hover:underline">About us</Link></li>
            <li><Link href="./portfolio" className="hover:underline">Portfolio</Link></li>
            <li><a href="./#contact-us" className="hover:underline">Contact</a></li>
          </ul>
        </div>
        <div>
          <h2 className="mb-3 font-semibold text-gold">Get in touch</h2>
          <ul className="space-y-2">
            {people.map(({ name, phone }) => (
              <li key={name}>
                {name}: <a href={telLink(phone)} className="whitespace-nowrap hover:underline">{phone}</a>
              </li>
            ))}
            <li><a href="https://www.facebook.com/mchenrybros" className="hover:underline">Follow us on Facebook</a></li>
          </ul>
        </div>
        <div>
          <h2 className="mb-3 font-semibold text-gold">Office</h2>
          <address className="space-y-2 not-italic">
            <p>2 The Diamond, Ballycastle<br />Co. Antrim, BT54 6AW</p>
            <p>By appointment only</p>
          </address>
        </div>
      </div>
      <div className="border-t border-white/15">
        <div className="container-page flex items-center justify-between gap-6 py-3 text-sm">
          <div className="space-y-1">
            <p>McHenry Bros &copy;</p>
            <p>No cookies: this website does not use cookies or track you.</p>
          </div>
          <Link href="https://mindtechnica.com/">
            <Image src="./images/mindtechnica.png" width={80} height={51} alt="Website by Mind Technica" className="shrink-0" />
          </Link>
        </div>
      </div>
    </footer>
  );
}
