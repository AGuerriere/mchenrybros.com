import WhatsAppButton from "./WhatsAppButton";

export default function WhatsAppBand({ title, message }: { title: string; message?: string }) {
  return (
    <section className="bg-forest text-white">
      <div className="container-page flex flex-col gap-6 py-12 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <h2 className="heading-2">{title}</h2>
          <p className="lead mt-2 text-white/85">Send us a message on WhatsApp and tell us what you have in mind.</p>
        </div>
        <WhatsAppButton label="Chat on WhatsApp" message={message} className="min-h-[3.75rem] !px-8 text-lg" />
      </div>
    </section>
  );
}
