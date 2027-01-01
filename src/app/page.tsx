import About from "./components/About";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import Hero from "./components/Hero";
import Navbar from "./components/Navbar";
import Projects from "./components/Projects";
import Services from "./components/Services";
import Skills from "./components/Skills";

export default function Home() {
  return (
    <>
      <a href="#main-content" className="skip-link">
        Skip to content
      </a>
      <Navbar />
      <main id="main-content">
        <Hero />
        <About />
        <Skills />
        <Projects />
        <hr className="section-rule mx-4 my-10 h-2 opacity-35" />
        <Services />
        <hr className="section-rule mx-4 my-10 h-2 opacity-35" />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
