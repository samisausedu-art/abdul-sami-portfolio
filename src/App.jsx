import Navbar from "./Navbar";
import Hero from "./Hero";
import About from "./About";
import Education from "./Education";
import Skills from "./Skills";
import Projects from "./Projects";
import Certifications from "./Certifications";
import Experience from "./Experience";
import GithubStats from "./GithubStats";
import Contact from "./Contact";
import Footer from "./Footer";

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
