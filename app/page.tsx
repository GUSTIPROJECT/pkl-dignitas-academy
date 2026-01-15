import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import PKL from "./components/PKL";
import Contact from "./components/Contact";

export default function HomePage() {
  return (
    <main className="bg-black text-white scroll-smooth">
      <Navbar />
      <Hero />
      <About />
      <Skills />
      <Projects />
      <PKL />
      <Contact />
    </main>
  );
}
