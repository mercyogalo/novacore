import {
  Globe,
  Code2,
  CreditCard,
  Palette,
  PenTool,
  Sparkles,
  type LucideIcon,
} from "lucide-react";

export interface Service {
  icon: LucideIcon;
  title: string;
  description: string;
  accent: "nova" | "aurora";
}

export interface ProcessStep {
  number: string;
  title: string;
  description: string;
}

export interface PortfolioProject {
  id: string;
  title: string;
  category: string;
  description: string;
  technologies: string[];
  image: string;
  aspectRatio: "tall" | "wide" | "square";
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  company: string;
  quote: string;
  image: string;
}

export interface FAQItem {
  question: string;
  answer: string;
}

export interface ClientLogo {
  id: string;
  name: string;
  portfolioId?: string;
}

export const services: Service[] = [
  {
    icon: Globe,
    title: "Website Development",
    description:
      "High-performance, conversion-focused websites built with modern frameworks and optimized for every device.",
    accent: "nova",
  },
  {
    icon: Code2,
    title: "Custom Software",
    description:
      "Tailored applications and platforms engineered to solve complex business challenges at scale.",
    accent: "aurora",
  },
  {
    icon: CreditCard,
    title: "Payment Integration",
    description:
      "Secure, seamless payment flows with Stripe and leading gateways — built for trust and conversion.",
    accent: "nova",
  },
  {
    icon: Palette,
    title: "UI/UX Design",
    description:
      "Intuitive interfaces and experiences that delight users and drive measurable engagement.",
    accent: "aurora",
  },
  {
    icon: PenTool,
    title: "Graphic Design",
    description:
      "Visual systems and creative assets that elevate your brand across every touchpoint.",
    accent: "nova",
  },
  {
    icon: Sparkles,
    title: "Brand Identity",
    description:
      "Distinctive brand identities that communicate your vision with clarity and impact.",
    accent: "aurora",
  },
];

export const processSteps: ProcessStep[] = [
  {
    number: "01",
    title: "Discover",
    description:
      "We dive deep into your goals, audience, and technical requirements to map a clear path forward.",
  },
  {
    number: "02",
    title: "Design",
    description:
      "Wireframes evolve into polished interfaces — every pixel intentional, every flow validated.",
  },
  {
    number: "03",
    title: "Develop",
    description:
      "Clean, scalable code brought to life with rigorous testing and performance optimization.",
  },
  {
    number: "04",
    title: "Launch",
    description:
      "Seamless deployment, monitoring, and ongoing support to ensure lasting success.",
  },
];

export const portfolioProjects: PortfolioProject[] = [
  {
    id: "fintech-platform",
    title: "FinEdge Platform",
    category: "Custom Software",
    description:
      "A comprehensive fintech dashboard with real-time analytics, payment processing, and automated reporting for a growing financial services firm.",
    technologies: ["Next.js", "TypeScript", "Stripe", "PostgreSQL"],
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&q=80",
    aspectRatio: "tall",
  },
  {
    id: "ecommerce-redesign",
    title: "Luxe Commerce",
    category: "Website Development",
    description:
      "Premium e-commerce experience with custom checkout flows, inventory management, and a mobile-first design system.",
    technologies: ["Next.js", "Shopify", "Tailwind CSS", "Framer Motion"],
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&q=80",
    aspectRatio: "wide",
  },
  {
    id: "health-app",
    title: "VitalSync Health",
    category: "UI/UX Design",
    description:
      "Patient-centric health tracking application with intuitive dashboards and HIPAA-compliant data architecture.",
    technologies: ["React Native", "Figma", "Node.js", "AWS"],
    image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=800&q=80",
    aspectRatio: "square",
  },
  {
    id: "brand-refresh",
    title: "Apex Brand System",
    category: "Brand Identity",
    description:
      "Complete brand overhaul including logo system, typography, color palette, and comprehensive brand guidelines.",
    technologies: ["Figma", "Illustrator", "After Effects"],
    image: "https://images.unsplash.com/photo-1561070791-2526d30994b5?w=800&q=80",
    aspectRatio: "tall",
  },
  {
    id: "payment-gateway",
    title: "PayFlow Gateway",
    category: "Payment Integration",
    description:
      "Multi-currency payment gateway integration with subscription billing, invoicing, and fraud detection.",
    technologies: ["Stripe", "Node.js", "Redis", "Webhooks"],
    image: "https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=800&q=80",
    aspectRatio: "wide",
  },
  {
    id: "saas-dashboard",
    title: "CloudOps Dashboard",
    category: "Custom Software",
    description:
      "Enterprise SaaS platform for cloud infrastructure monitoring with real-time alerts and team collaboration.",
    technologies: ["React", "GraphQL", "Docker", "Kubernetes"],
    image: "https://images.unsplash.com/photo-1551434678-e076c223a692?w=800&q=80",
    aspectRatio: "square",
  },
  {
    id: "creative-agency",
    title: "Studio Meridian",
    category: "Website Development",
    description:
      "Award-worthy creative agency website with immersive scroll animations and a dynamic portfolio showcase.",
    technologies: ["Next.js", "GSAP", "Three.js", "Sanity CMS"],
    image: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&q=80",
    aspectRatio: "tall",
  },
  {
    id: "mobile-banking",
    title: "NovaBank Mobile",
    category: "UI/UX Design",
    description:
      "Next-generation mobile banking experience with biometric auth, instant transfers, and spending insights.",
    technologies: ["React Native", "Plaid", "Firebase", "Figma"],
    image: "https://images.unsplash.com/photo-1563986768609-322da13575f3?w=800&q=80",
    aspectRatio: "wide",
  },
];

export const testimonials: Testimonial[] = [
  {
    id: "1",
    name: "Sarah Mitchell",
    role: "CEO",
    company: "FinEdge Solutions",
    quote:
      "Nova Core transformed our vision into a platform that exceeded every expectation. Their attention to detail and technical expertise is unmatched.",
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&q=80",
  },
  {
    id: "2",
    name: "James Chen",
    role: "CTO",
    company: "Luxe Commerce",
    quote:
      "From concept to launch in record time. The team delivered a stunning e-commerce experience that doubled our conversion rate within the first month.",
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&q=80",
  },
  {
    id: "3",
    name: "Amara Okafor",
    role: "Founder",
    company: "VitalSync",
    quote:
      "Working with Nova Core felt like having an in-house team of world-class engineers and designers. They truly understand product thinking.",
    image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&q=80",
  },
  {
    id: "4",
    name: "Marcus Rivera",
    role: "Director of Product",
    company: "CloudOps Inc",
    quote:
      "The SaaS dashboard they built handles millions of data points flawlessly. Performance, design, and reliability — all exceptional.",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&q=80",
  },
];

export const faqItems: FAQItem[] = [
  {
    question: "What types of projects does Nova Core Technologies handle?",
    answer:
      "We specialize in custom software development, website development, payment integrations, UI/UX design, branding, and graphic design. From startups to enterprise, we build digital solutions tailored to your goals.",
  },
  {
    question: "How long does a typical project take?",
    answer:
      "Timelines vary by scope. A marketing website may take 4–6 weeks, while complex software platforms can span 3–6 months. We provide detailed timelines during our discovery phase.",
  },
  {
    question: "What is your development process?",
    answer:
      "We follow a four-step process: Discover, Design, Develop, and Launch. Each phase includes client collaboration, regular updates, and quality assurance to ensure alignment and excellence.",
  },
  {
    question: "Do you offer ongoing support after launch?",
    answer:
      "Absolutely. We offer maintenance packages, performance monitoring, feature enhancements, and dedicated support to keep your digital products running at peak performance.",
  },
  {
    question: "How do I get started with a project?",
    answer:
      "Book a free 30-minute consultation through our Calendly scheduler. We'll discuss your vision, requirements, and how Nova Core can bring your project to life.",
  },
  {
    question: "What technologies do you work with?",
    answer:
      "We work with modern stacks including Next.js, React, TypeScript, Node.js, Stripe, AWS, and more. We choose the best tools for each project's specific needs.",
  },
];

export const clientLogos: ClientLogo[] = [
  { id: "client-1", name: "FinEdge", portfolioId: "fintech-platform" },
  { id: "client-2", name: "Luxe Commerce", portfolioId: "ecommerce-redesign" },
  { id: "client-3", name: "VitalSync", portfolioId: "health-app" },
  { id: "client-4", name: "Apex Corp", portfolioId: "brand-refresh" },
  { id: "client-5", name: "PayFlow", portfolioId: "payment-gateway" },
  { id: "client-6", name: "CloudOps", portfolioId: "saas-dashboard" },
  { id: "client-7", name: "Studio Meridian", portfolioId: "creative-agency" },
  { id: "client-8", name: "NovaBank", portfolioId: "mobile-banking" },
];

export const aboutStats = [
  { value: 120, suffix: "+", label: "Projects" },
  { value: 85, suffix: "+", label: "Clients" },
  { value: 15, suffix: "+", label: "Countries" },
  { value: 8, suffix: "+", label: "Years" },
];

export const globalStats = [
  { value: 120, suffix: "+", label: "Projects" },
  { value: 85, suffix: "+", label: "Happy Clients" },
  { value: 8, suffix: "+", label: "Years Experience" },
  { value: 99, suffix: "%", label: "Support Rate" },
];
