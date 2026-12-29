// Single source of truth for real, supplied details.
// Do not invent values here.

export const site = {
  name: "Pushkar",
  role: "Independent Web Designer & Developer",
  positioning: "I design and develop premium, responsive websites for businesses.",
  email: "pushkarmanjunath77@gmail.com",
  // WhatsApp in international format (India +91), digits only for wa.me
  whatsapp: {
    display: "+91 79960 97779",
    link: "https://wa.me/917996097779",
  },
} as const;

export type Project = {
  index: string;
  name: string;
  discipline: string;
  description: string;
  year: string;
  url: string | null;
  status: "live" | "coming-soon";
};

export type ProjectImage = { src: string; width: number; height: number };

export const projects: (Project & { image?: ProjectImage })[] = [
  {
    index: "01",
    name: "Meridian",
    discipline: "Physiotherapy & Sports Rehabilitation",
    description:
      "A calm, editorial presence for a physiotherapy and sports-rehab practice. Built a clear service structure, warm visual identity and a frictionless path from first visit to enquiry.",
    year: "2025",
    url: "https://meridian-ivory-one.vercel.app/",
    status: "live",
    image: { src: "/work/meridian.png", width: 1440, height: 900 },
  },
  {
    index: "02",
    name: "Forge Athletics",
    discipline: "Gym & Fitness",
    description:
      "A bold, high-energy site for a strength and performance gym. Strong typographic identity, confident imagery and a direct enquiry flow designed to convert visitors into members.",
    year: "2025",
    url: "https://forgeathletics-steel.vercel.app/",
    status: "live",
    image: { src: "/work/forge.png", width: 1440, height: 900 },
  },
  {
    index: "03",
    name: "ÉLAN Studio",
    discipline: "Salon & Spa",
    description:
      "An elegant brand and booking experience for a luxury unisex salon and spa. Refined editorial identity, a calm services layout and a frictionless path to booking an appointment.",
    year: "2026",
    url: "https://elanstudio-seven.vercel.app/",
    status: "live",
    image: { src: "/work/salon.png", width: 1440, height: 900 },
  },
];

export const services = [
  {
    index: "01",
    title: "Business Website Design",
    descriptor: "A considered site that makes your business look the part.",
    body: "Distinctive, editorial design built around your brand and your customers — clear hierarchy, considered typography and layouts that feel premium rather than templated.",
  },
  {
    index: "02",
    title: "Website Redesign",
    descriptor: "Turn a dated or underperforming site into an asset.",
    body: "A fresh, modern rebuild of an existing site — sharper visual identity, better structure and a faster, cleaner experience that reflects where your business is now.",
  },
  {
    index: "03",
    title: "Responsive Website Development",
    descriptor: "Fast, hand-built and flawless on every screen.",
    body: "Hand-coded frontends in modern frameworks like Next.js, treated with equal care across mobile, tablet and desktop — smooth, accessible and quick to load.",
  },
  {
    index: "04",
    title: "Booking & Enquiry Integrations",
    descriptor: "Make it effortless for people to reach you.",
    body: "Enquiry forms, WhatsApp and email wired directly into your site so interested visitors can get in touch or book in a tap, without friction.",
  },
] as const;

export const nav = [
  { label: "Work", href: "#work" },
  { label: "Services", href: "#services" },
  { label: "Process", href: "#process" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
] as const;
