export const BRAND = {
  name: "Nova Core Technologies",
  tagline: "Engineering Digital Solutions for Tomorrow.",
  logo: "/logo.png",
  logoRemote:
    "https://s3.amazonaws.com/shecodesio-production/uploads/files/000/180/734/original/ChatGPT_Image_Jul_6__2026__03_11_32_PM.png?1783341884",
  colors: {
    black: "#000000",
    white: "#FFFFFF",
    novaGlow: "#7C3AED",
    auroraCyan: "#29C8FF",
    border: "rgba(0, 0, 0, 0.09)",
  },
  calendlyUrl: "https://calendly.com/ogalomercy8/30min",
} as const;

export const NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Portfolio", href: "#portfolio" },
  { label: "Testimonials", href: "#testimonials" },
  { label: "Contact", href: "#contact" },
] as const;

export const ROTATING_TEXT = [
  "Website Development",
  "Custom Software",
  "Payment Integrations",
  "UI/UX Design",
  "Graphic Design",
  "Brand Identity",
  "Digital Transformation",
] as const;

export const HERO_LABELS = [
  "API",
  "AUTH",
  "PAYMENTS",
  "WEB",
  "CLOUD",
  "AI",
  "MOBILE",
  "SECURITY",
] as const;
