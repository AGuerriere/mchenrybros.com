import ProjectPage from "../components/ProjectPage";
import { pageMetadata } from "../lib/seo";

export const metadata = pageMetadata({
  title: "The Salthouse Hotel, Ballycastle | McHenry Bros",
  description:
    "How McHenry Bros built the Salthouse Hotel in Ballycastle: a boutique hotel with a spa, two restaurants and cottage chalets, completed in May 2020.",
  path: "/salthouse-hotel",
  image: "/images/aerial.webp",
});

export default function Salthouse() {
  return (
    <ProjectPage
      title="The Salthouse Hotel"
      intro="An oasis of luxury. This exclusive hotel offers guests an escape to opulence with its comprehensive amenities and breathtaking views."
      description="The Salthouse Hotel is a testament to McHenry Bros Ltd's expertise in luxury construction."
      hero={{ src: "./images/aerial.webp", alt: "Aerial view of the Salthouse Hotel at sunset" }}
      dates={[
        { label: "Completed", value: "May 2020" },
        { label: "Grand opening", value: "July 2020" },
      ]}
      details={[
        <><strong className="font-semibold">Luxurious amenities:</strong> The hotel features a state-of-the-art spa, two fine dining restaurants, and cozy cottage chalets, delivering a unique and indulgent experience.</>,
        <><strong className="font-semibold">Elegant design:</strong> Each element of the Salthouse Hotel has been meticulously designed to offer comfort and luxury, from the lavish guest rooms to the tranquil spa facilities.</>,
        <><strong className="font-semibold">Prime location:</strong> Set in the beautiful landscape of Ballycastle, the hotel offers guests a serene yet accessible retreat.</>,
      ]}
      gallery={[
        { src: "./images/chalet.webp", alt: "Timber-framed chalets in a meadow" },
        { src: "./images/spa.webp", alt: "Hot tub overlooking the sea" },
        { src: "./images/chalet-view.webp", alt: "Sea view from a chalet living room" },
        { src: "./images/chalet2.webp", alt: "Chalet corner window looking out to sea" },
        { src: "./images/chalets_construction.webp", alt: "Chalets under construction" },
        { src: "./images/roof.webp", alt: "Slate roof with the sea beyond" },
      ]}
    />
  );
}
