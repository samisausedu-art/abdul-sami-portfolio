import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Education from "./components/Education";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Certifications from "./components/Certifications";
import Experience from "./components/Experience";
import GithubStats from "./components/GithubStats";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

export default function App() {
  return (
    <div className="relative min-h-screen overflow-x-hidden bg-base-950">
      {/* subtle fixed grid backdrop for the whole page */}
      <div className="pointer-events-none fixed inset-0 bg-node-lines bg-[size:64px_64px] opacity-[0.15]" />

      <Navbar />

      <main className="relative z-10">
        <Hero />
        <About />
        <Education />
        <Skills />
        <Projects />
        <Certifications />
        <Experience />
        <GithubStats />
        <Contact />
      </main>

      <Footer />
    </div>
  );
}
