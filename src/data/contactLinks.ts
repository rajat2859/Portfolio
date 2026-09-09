import { PERSONAL_INFO } from "./portfolioData";

const { email, phone, githubUrl, linkedinUrl } = PERSONAL_INFO.contact;
const subject = "Project inquiry — let's work together";

export const CONTACT_LINKS = {
  email: `mailto:${email}`,
  inquiry: `mailto:${email}?subject=${encodeURIComponent(subject)}`,
  gmail: `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(email)}&su=${encodeURIComponent(subject)}`,
  phone: `tel:${phone.replace(/[^+\d]/g, "")}`,
  whatsapp: `https://wa.me/${phone.replace(/\D/g, "")}`,
  github: githubUrl,
  linkedin: linkedinUrl,
};
