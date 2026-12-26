import FormComponent from "./FormComponent";
import OfficeMap from "./OfficeMap";
import WhatsAppButton from "./WhatsAppButton";
import { people, telLink } from "../lib/contact";

export default function ContactForm() {
  return (
    <section id="contact-us" className="section bg-mist">
      <div className="container-page grid gap-10 lg:grid-cols-2 lg:gap-16">
        <div className="flex flex-col">
          <h2 className="heading-2">Talk to us about your project</h2>
          <p className="lead mt-4">
            Interested in our services, or in our current and upcoming projects? WhatsApp is the easiest way to reach us.
          </p>
          <WhatsAppButton label="Chat on WhatsApp" className="mt-6 min-h-[3.75rem] w-full text-lg sm:w-auto sm:self-start sm:!px-8" />

          <dl className="mt-8 grid gap-6 border-t border-ink/15 pt-6 sm:grid-cols-2">
            {people.map(({ name, phone, email }) => (
              <div key={name}>
                <dt className="font-semibold">{name}</dt>
                <dd className="mt-1"><a href={telLink(phone)} className="hover:underline">{phone}</a></dd>
                <dd className="mt-1 text-sm"><a href={`mailto:${email}`} className="hover:underline">{email}</a></dd>
              </div>
            ))}
          </dl>

          <OfficeMap />
        </div>

        <div className="rounded-xl bg-white p-6 lg:p-8">
          <h3 className="heading-3">Prefer to write? Send a message</h3>
          <FormComponent />
        </div>
      </div>
    </section>
  );
}
