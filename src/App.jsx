import { useEffect, useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Education from './components/Education';
import Projects from './components/Projects';
import Skills from './components/Skills';
import Interests from './components/Interests';
import Contact from './components/Contact';
import Footer from './components/Footer';

function ScrollProgress() {
  const [width, setWidth] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const top = window.scrollY;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setWidth(max > 0 ? Math.min(100, (top / max) * 100) : 0);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <div aria-hidden="true" className="fixed left-0 right-0 top-0 z-[70] h-[3px] bg-transparent">
      <div
        className="h-full bg-gradient-to-r from-[#3B5C6B] via-[#88799F] to-[#BBA9D7] transition-[width] duration-75"
        style={{ width: `${width}%` }}
      />
    </div>
  );
}

export default function App() {
  return (
    <div className="relative min-h-screen flex flex-col">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-xl focus:bg-[#3B5C6B] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
      >
        Skip to main content
      </a>

      {/* Soft Botanical Pale Aqua & Lavender Atmospheric Background */}
      <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-[#F7F8FA]">
        <div
          className="absolute -left-32 -top-24 h-[520px] w-[520px] rounded-full blur-[110px]"
          style={{ background: 'radial-gradient(circle, rgba(185, 217, 220, 0.72) 0%, transparent 70%)' }}
        />
        <div
          className="absolute -right-28 top-1/4 h-[560px] w-[560px] rounded-full blur-[120px]"
          style={{ background: 'radial-gradient(circle, rgba(187, 169, 215, 0.58) 0%, transparent 70%)' }}
        />
        <div
          className="absolute bottom-0 left-1/3 h-[500px] w-[500px] rounded-full blur-[120px]"
          style={{ background: 'radial-gradient(circle, rgba(136, 121, 159, 0.24) 0%, rgba(148, 185, 193, 0.34) 45%, transparent 75%)' }}
        />
      </div>

      <ScrollProgress />
      <Navbar />

      {/* Exact Single-Page Section Order: Home -> About Me -> Education -> Projects -> Skills -> Interests -> Contact */}
      <main id="main-content" className="flex-1">
        <Hero />
        <About />
        <Education />
        <Projects />
        <Skills />
        <Interests />
        <Contact />
      </main>

      <Footer />
    </div>
  );
}
