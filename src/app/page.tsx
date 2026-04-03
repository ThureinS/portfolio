import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Skills from "@/components/Skills";
import Experience from "@/components/Experience";
import Projects from "@/components/Projects";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import ParallaxLayer from "@/components/ParallaxLayer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main id="main" className="relative overflow-hidden">
        <Hero />

        <div className="relative">
          <ParallaxLayer
            speed={-0.3}
            className="-right-20 top-0 h-64 w-64 rounded-full bg-accent/[0.04] blur-3xl"
          />
          <div className="bg-bg-alt">
            <Skills />
          </div>
        </div>

        <div className="relative">
          <ParallaxLayer
            speed={0.4}
            className="-left-32 top-1/3 h-48 w-48 rounded-full bg-accent/[0.05] blur-3xl"
          />
          <Experience />
        </div>

        <div className="relative">
          <ParallaxLayer
            speed={-0.2}
            className="right-10 top-20 h-56 w-56 rounded-full bg-accent/[0.03] blur-3xl"
          />
          <ParallaxLayer
            speed={0.5}
            className="-left-16 bottom-20 h-40 w-40 rounded-full bg-accent/[0.04] blur-3xl"
          />
          <div className="bg-bg-alt">
            <Projects />
          </div>
        </div>

        <Contact />
      </main>
      <Footer />
    </>
  );
}
