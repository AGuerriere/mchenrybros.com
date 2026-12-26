import { people } from "./contact";

const [darren, jonathan] = people;

export const faqs = [
  {
    question: "What does McHenry Bros build?",
    answer:
      "We build family homes and homes for first time buyers, higher end and luxury homes, and commercial properties. Our projects include The Salthouse Hotel, The Paddocks and the Ballycastle Homecare showroom.",
  },
  {
    question: "Where does McHenry Bros work?",
    answer:
      "We build in Ballycastle, County Antrim, Northern Ireland, and the surrounding areas. Our office is at 2 The Diamond, Ballycastle, BT54 6AW, and is open by appointment only.",
  },
  {
    question: "Who runs McHenry Bros?",
    answer:
      "McHenry Bros is a family business started in 1980 by John and Dennis McHenry. Today it is run by their sons, Jonathan, Darren and Pearse McHenry.",
  },
  {
    question: "Are your homes certified by NHBC?",
    answer: "Yes. Our homes are certified by NHBC, and our work has received the NHBC Pride in the Job Award.",
  },
  {
    question: "How do I ask about a building project?",
    answer: `Message or call Jonathan on ${jonathan.phone}, by WhatsApp or phone, or call Darren on ${darren.phone}. You can also use the contact form on this website.`,
  },
];
