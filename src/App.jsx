import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import Hero from "./components/sections/Hero";
import Navbar from "./components/layout/Navbar";
import About from "./components/sections/About";
import Services from "./components/sections/Services";
import Work from "./components/sections/Work";
import Contact from "./components/sections/Contact";

export default function App() {
  const location = useLocation();

  useEffect(() => {
    const targetId = location.state?.scrollTo;
    if (targetId) {
      const targetElement = document.getElementById(targetId);
      if (targetElement) {
        window.scrollTo({
          top: targetElement.offsetTop - 80,
          behavior: "smooth",
        });
      }
    }
  }, [location]);

  return (
    <div className="flex flex-col">
      <Navbar />
      
      <main className="">
        <Hero />
        
        <section id="about" className="pt-10 md:pt-16">
          <About />
        </section>
        
        <section id="services" className="pt-10 md:pt-16">
          <Services />
        </section>
        
        <section id="work" className="pt-10 md:pt-16">
          <Work />
        </section>
        
        <section id="contact" className="pt-10 md:pt-16 pb-0">
          <Contact />
        </section>
      </main>
    </div>
  );
}