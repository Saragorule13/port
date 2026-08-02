import Hero from "@/components/sections/Hero";
import TechStack from "@/components/sections/TechStack";
import Projects from "@/components/sections/Projects";
import CTASection from "@/components/sections/CTASection";
import About from "@/components/sections/About";
import Footer from "@/components/layout/Footer";

export default function Home() {
  return (
    <>
      <Hero />
      <TechStack />
      <Projects />
      <About />
      <CTASection />
      <Footer />
    </>
  );
}
