import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Download, Menu, X } from 'lucide-react';
import { NAV_LINKS, PROFILE } from '../data/profile';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 20);
      if (window.scrollY < 100) {
        setActiveSection('home');
      } else if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 60) {
        setActiveSection('contact');
      }
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const sectionIds = NAV_LINKS.map((link) => link.id);
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    if (elements.length === 0) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible.length > 0 && window.scrollY >= 80) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: '-25% 0px -45% 0px',
        threshold: [0.1, 0.25, 0.5],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  // Prevent background scrolling when mobile drawer is open and close on Escape/desktop resize
  useEffect(() => {
    if (!mobileOpen) {
      document.body.style.overflow = '';
      return undefined;
    }

    document.body.style.overflow = 'hidden';

    const onKeyDown = (e) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    const onResize = () => {
      if (window.innerWidth >= 1024) setMobileOpen(false);
    };

    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('resize', onResize);

    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('resize', onResize);
    };
  }, [mobileOpen]);

  const handleNavClick = (id) => {
    const wasMobileOpen = mobileOpen;
    setMobileOpen(false);
    setActiveSection(id);

    // Restore body scroll immediately so smooth scroll works on mobile clicks
    document.body.style.overflow = '';

    const performScroll = () => {
      if (id === 'home') {
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
      }

      const target = document.getElementById(id);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    };

    if (wasMobileOpen) {
      setTimeout(performScroll, 80);
    } else {
      performScroll();
    }
  };

  return (
    <header className={`sticky top-0 z-50 transition-all duration-300 ${scrolled ? 'py-2.5' : 'py-4'}`}>
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <nav
          aria-label="Primary Navigation"
          className={`flex items-center justify-between gap-2 rounded-2xl px-3.5 py-2.5 transition-all duration-300 sm:px-4 ${
            scrolled
              ? 'glass-nav'
              : 'border border-white/60 bg-white/50 backdrop-blur-md shadow-sm'
          }`}
        >
          {/* Logo / Initials */}
          <button
            type="button"
            onClick={() => handleNavClick('home')}
            className="flex items-center gap-2.5 rounded-xl text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#88799F]"
          >
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#3B5C6B] via-[#6795A0] to-[#BBA9D7] text-sm font-bold text-white shadow-sm">
              {PROFILE.initials}
            </span>
            <span className="hidden sm:flex flex-col">
              <span className="text-sm font-bold tracking-tight text-[#101820] leading-none">
                {PROFILE.displayName}
              </span>
              <span className="mt-0.5 text-[11px] font-medium text-[#3B5C6B]">
                Software Developer
              </span>
            </span>
          </button>

          {/* Desktop Navigation */}
          <ul className="hidden lg:flex items-center gap-1">
            {NAV_LINKS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <li key={item.id}>
                  <button
                    type="button"
                    onClick={() => handleNavClick(item.id)}
                    aria-current={isActive ? 'location' : undefined}
                    className={`relative rounded-xl px-3.5 py-1.5 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#88799F] ${
                      isActive
                        ? 'text-[#101820]'
                        : 'text-[#3B5C6B] hover:text-[#101820]'
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="navbar-active-pill"
                        transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                        className="glass-pill absolute inset-0 -z-10 rounded-xl border-[#88799F]/50 bg-gradient-to-r from-[#BBA9D7]/45 via-[#E5DDF2]/55 to-[#B9D9DC]/45"
                      />
                    )}
                    {item.label}
                  </button>
                </li>
              );
            })}
          </ul>

          {/* Single Download Resume Button & Mobile Toggle */}
          <div className="flex items-center gap-2">
            <a
              href={PROFILE.resumeUrl}
              download={PROFILE.resumeDownloadName}
              className="btn-primary-botanical inline-flex items-center gap-1.5 rounded-xl px-3 py-2 text-[11px] font-semibold sm:gap-2 sm:px-4 sm:text-xs"
            >
              <Download className="h-3.5 w-3.5 shrink-0" />
              <span>Download Resume</span>
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label="Toggle navigation menu"
              aria-expanded={mobileOpen}
              className="glass-pill flex h-9 w-9 shrink-0 items-center justify-center rounded-xl text-[#3B5C6B] lg:hidden"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </nav>

        {/* Mobile Drawer */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0, y: -6 }}
              animate={{ opacity: 1, height: 'auto', y: 0 }}
              exit={{ opacity: 0, height: 0, y: -6 }}
              transition={{ duration: 0.22 }}
              className="glass-card absolute left-4 right-4 top-full z-50 mt-2 overflow-hidden rounded-2xl bg-white/95 p-3 shadow-xl sm:left-6 sm:right-6 lg:hidden"
            >
              <ul className="grid grid-cols-2 gap-1.5 sm:grid-cols-4">
                {NAV_LINKS.map((item) => {
                  const isActive = activeSection === item.id;
                  return (
                    <li key={item.id}>
                      <button
                        type="button"
                        onClick={() => handleNavClick(item.id)}
                        className={`w-full rounded-xl px-3 py-2.5 text-left text-sm font-medium transition-colors ${
                          isActive
                            ? 'bg-gradient-to-r from-[#BBA9D7]/45 to-[#B9D9DC]/45 font-semibold text-[#101820]'
                            : 'text-[#3B5C6B] hover:bg-[#BBA9D7]/20 hover:text-[#101820]'
                        }`}
                      >
                        {item.label}
                      </button>
                    </li>
                  );
                })}
              </ul>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}
