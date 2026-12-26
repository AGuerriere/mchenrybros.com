import ProjectPage from "../components/ProjectPage";
import { pageMetadata } from "../lib/seo";

export const metadata = pageMetadata({
  title: "The Paddocks: New Homes in Ballycastle | McHenry Bros",
  description:
    "The Paddocks is a development of spacious, modern homes by McHenry Bros on the outskirts of Ballycastle, with views of the surrounding countryside.",
  path: "/the-paddocks",
  image: "/images/paddocks.webp",
});

export default function ThePaddocks() {
  return (
    <ProjectPage
      title="The Paddocks"
      intro="Where luxury meets serenity. Our current prestigious residential project, situated in the serene outskirts of Ballycastle."
      description="This development is set to redefine luxury living, offering a harmonious blend of modern architecture and the tranquil beauty of Northern Ireland's landscapes."
      hero={{ src: "./images/paddocks.webp", alt: "Detached homes at The Paddocks" }}
      dates={[{ label: "Expected completion", value: "November 2024" }]}
      details={[
        "Spacious and modern residential units",
        "Eco-friendly construction materials",
        "Panoramic views of the surrounding countryside",
      ]}
      gallery={[
        { src: "./images/detached.webp", alt: "Detached home with a large lawn" },
        { src: "./images/interior.webp", alt: "Large kitchen with a marble-topped island" },
        { src: "./images/bathroom.webp", alt: "Bathroom with a freestanding bath" },
        { src: "./images/semi-kitchen.webp", alt: "Fitted kitchen with dark worktops" },
      ]}
    />
  );
}
