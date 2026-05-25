import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Marquee from "@/components/Marquee";
import Portfolio from "@/components/Portfolio";
import About from "@/components/About";
import Services from "@/components/Services";
import Reels from "@/components/Reels";
import Testimonials from "@/components/Testimonials";
import InstagramPreview from "@/components/InstagramPreview";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";

export default function HomePage() {
  return (
    <main className="relative" data-testid="home-main">
      <Navbar />
      <Hero />
      <Marquee />
      <Portfolio />
      <About />
      <Services />
      <Reels />
      <Testimonials />
      <InstagramPreview />
      <Contact />
      <Footer />
      <FloatingWhatsApp />
    </main>
  );
}
