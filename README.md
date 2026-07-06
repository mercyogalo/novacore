# Nova Core Technologies

Premium portfolio and agency website for Nova Core Technologies.

## Tech Stack

- Next.js 16 (App Router)
- TypeScript
- Tailwind CSS v4
- Framer Motion
- Canvas (hero network animation)
- Lucide React
- react-calendly

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Build

```bash
npm run build
npm start
```

## Brand Colors

| Name | Hex |
|------|-----|
| Black | `#000000` |
| White | `#FFFFFF` |
| Nova Glow | `#7C3AED` |
| Aurora Cyan | `#29C8FF` |

## Project Structure

```
components/
  Navbar, Hero, HeroAnimation, AnimatedText
  ClientsMarquee, About, Services, Process
  PortfolioGrid, PortfolioModal, Testimonials
  Stats, FAQ, Contact, Footer
  LoadingScreen, CustomCursor, AnimatedCounter
lib/
  constants.ts, data.ts, animations.ts
```

## Customization

- Replace client logo placeholders in `ClientsMarquee.tsx`
- Update portfolio projects in `lib/data.ts`
- Update contact details in `components/Contact.tsx`
