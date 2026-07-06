import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import ClientsMarquee from "@/components/ClientsMarquee";
import About from "@/components/About";
import Services from "@/components/Services";
import Process from "@/components/Process";
import PortfolioGrid from "@/components/PortfolioGrid";
import Testimonials from "@/components/Testimonials";
import Stats from "@/components/Stats";
import FAQ from "@/components/FAQ";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <ClientsMarquee />
      <About />
      <Services />
      <Process />
      <PortfolioGrid />
      <Testimonials />
      <Stats />
      <FAQ />
      <Contact />
      <Footer />
    </main>
  );
}
