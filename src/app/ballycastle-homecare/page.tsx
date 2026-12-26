import ProjectPage from "../components/ProjectPage";
import { pageMetadata } from "../lib/seo";

export const metadata = pageMetadata({
  title: "Ballycastle Homecare Showroom | McHenry Bros",
  description:
    "A three-floor commercial showroom and warehouse in the heart of Ballycastle, built by McHenry Bros with energy-efficient materials.",
  path: "/ballycastle-homecare",
  image: "/images/homecare.webp",
});

export default function Homecare() {
  return (
    <ProjectPage
      title="Ballycastle Homecare"
      intro="A state-of-the-art, three-floor showroom and warehouse in the heart of Ballycastle."
      description="This modern structure combines functional retail space with efficient storage solutions, catering to the diverse needs of the homecare industry. Its innovative design features energy-efficient materials and systems, reflecting our commitment to environmental stewardship while providing an inviting and practical space for customers and staff alike. The project enhances Ballycastle Homecare's operational capabilities and sets a new standard for sustainable commercial construction in the region."
      hero={{ src: "./images/homecare.webp", alt: "Ballycastle Homecare shopfront" }}
      details={[
        "Spacious and modern showroom for Ballycastle Homecare",
        "Eco-friendly construction materials",
        "3 floors and warehouse",
      ]}
      gallery={[
        { src: "./images/homecare2.webp", alt: "Side view of the Ballycastle Homecare building" },
        { src: "./images/semi-kitchen.webp", alt: "Fitted kitchen with dark worktops" },
        { src: "./images/interior.webp", alt: "Large kitchen with a marble-topped island" },
        { src: "./images/bathroom.webp", alt: "Bathroom with a freestanding bath" },
      ]}
    />
  );
}
