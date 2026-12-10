import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Stats from "@/components/Stats";
import About from "@/components/About";
import Arsenal from "@/components/Arsenal";
import Experience from "@/components/Experience";
import Minimoch from "@/components/Minimoch";
import Trophies from "@/components/Trophies";
import Education from "@/components/Education";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="relative">
      <Navbar />
      <Hero />
      <Stats />
      <About />
      <Arsenal />
      <Experience />
      <Minimoch />
      <Trophies />
      <Education />
      <Contact />
      <Footer />
    </main>
  );
}
