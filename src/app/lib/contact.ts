const darren = { name: "Darren", phone: "+44 7751 116624", email: "darrenmchenry@gmail.com" };
const jonathan = { name: "Jonathan", phone: "+44 7763 071143", email: "jonathanmchenry2@gmail.com" };

export const people = [darren, jonathan];

// Every WhatsApp button, and the mobile Call button, uses this person's number.
const primary = jonathan;

export const telLink = (phone: string) => `tel:${phone.replace(/\s/g, "")}`;

export const primaryCallLink = telLink(primary.phone);

const DEFAULT_MESSAGE = "Hi McHenry Bros, I found your website and would like to ask about ";

export function whatsappLink(message: string = DEFAULT_MESSAGE) {
  return `https://wa.me/${primary.phone.replace(/\D/g, "")}?text=${encodeURIComponent(message)}`;
}
