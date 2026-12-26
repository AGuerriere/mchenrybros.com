import Image from "next/image";

export default function PageHeader({
  title,
  intro,
  image,
  alt,
  children,
}: {
  title: string;
  intro: string;
  image: string;
  alt: string;
  children?: React.ReactNode;
}) {
  return (
    <section className="bg-forest text-white">
      <div className="relative lg:flex lg:min-h-[440px] lg:items-center">
        <div className="container-page">
          <div className="py-12 lg:w-[46%] lg:py-14 lg:pr-12">
            <h1 className="heading-1">{title}</h1>
            <p className="lead mt-5 text-white/85">{intro}</p>
            {children}
          </div>
        </div>
        <div className="relative h-[280px] sm:h-[380px] lg:absolute lg:inset-y-0 lg:right-0 lg:h-auto lg:w-1/2">
          <Image src={image} fill sizes="(min-width: 1024px) 50vw, 100vw" alt={alt} priority className="object-cover" />
        </div>
      </div>
    </section>
  );
}
