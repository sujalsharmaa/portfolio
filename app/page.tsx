import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import Hero from '@/components/sections/Hero';
import Projects from '@/components/sections/Projects';
import Observability from '@/components/sections/Observability';
import Skills from '@/components/sections/Skills';
import About from '@/components/sections/About';
import Writing from '@/components/sections/Writing';
import Contact from '@/components/sections/Contact';

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Projects />
        <Observability />
        <Skills />
        <About />
        <Writing />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
