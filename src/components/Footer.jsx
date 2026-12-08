import { ArrowUp, Mail } from 'lucide-react';
import { FiGithub, FiLinkedin } from 'react-icons/fi';
import { SiGeeksforgeeks, SiLeetcode } from 'react-icons/si';
import { NAV_LINKS, PROFILE } from '../data/profile';

const FOOTER_ICONS = {
  GitHub: FiGithub,
  LinkedIn: FiLinkedin,
  LeetCode: SiLeetcode,
  GeeksforGeeks: SiGeeksforgeeks,
  Email: Mail,
};

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const scrollToSection = (id) => {
    if (id === 'home') {
      scrollToTop();
      return;
    }
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <footer className="mt-16 bg-[#101820] text-[#F7F8FA]">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-8 border-b border-[#3B5C6B]/40 pb-8 md:flex-row md:items-center">
          {/* Identity */}
          <div>
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-[#6795A0] to-[#BBA9D7] text-sm font-bold text-[#101820]">
                {PROFILE.initials}
              </span>
              <div>
                <p className="text-base font-bold text-white">{PROFILE.displayName}</p>
                <p className="text-xs text-[#94B9C1]">Software Developer</p>
              </div>
            </div>
          </div>

          {/* Quick Navigation */}
          <ul className="flex flex-wrap gap-x-6 gap-y-2">
            {NAV_LINKS.map((link) => (
              <li key={link.id}>
                <button
                  type="button"
                  onClick={() => scrollToSection(link.id)}
                  className="text-xs font-medium text-[#B9D9DC] transition-colors hover:text-[#BBA9D7] sm:text-sm"
                >
                  {link.label}
                </button>
              </li>
            ))}
          </ul>

          {/* Social Icons */}
          <div className="flex items-center gap-2.5">
            {PROFILE.socialLinks.map((social) => {
              const Icon = FOOTER_ICONS[social.name] || FiGithub;
              const isMail = social.name === 'Email';
              return (
                <a
                  key={social.name}
                  href={social.url}
                  target={isMail ? undefined : '_blank'}
                  rel={isMail ? undefined : 'noopener noreferrer'}
                  aria-label={social.name}
                  title={social.name}
                  className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#3B5C6B]/50 bg-[#182430] text-[#B9D9DC] transition-colors hover:border-[#BBA9D7] hover:text-white"
                >
                  <Icon className="h-4 w-4" />
                </a>
              );
            })}
          </div>
        </div>

        <div className="mt-6 flex flex-col items-center justify-between gap-4 text-xs text-[#89969F] sm:flex-row">
          <p>&copy; {new Date().getFullYear()} {PROFILE.displayName}. All rights reserved.</p>
          <button
            type="button"
            onClick={scrollToTop}
            className="inline-flex items-center gap-1.5 rounded-full border border-[#3B5C6B]/50 bg-[#182430] px-3.5 py-1.5 text-xs font-medium text-[#B9D9DC] transition-colors hover:border-[#BBA9D7] hover:text-white"
          >
            Back to Top
            <ArrowUp className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
}
