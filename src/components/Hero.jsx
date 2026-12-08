import { motion } from 'framer-motion';
import { TypeAnimation } from 'react-type-animation';
import {
  ArrowDown,
  ArrowRight,
  ExternalLink,
  Mail,
} from 'lucide-react';
import { FiGithub, FiLinkedin } from 'react-icons/fi';
import { SiGeeksforgeeks, SiLeetcode } from 'react-icons/si';
import { PROFILE } from '../data/profile';

const SOCIAL_ICON_MAP = {
  GitHub: FiGithub,
  LinkedIn: FiLinkedin,
  LeetCode: SiLeetcode,
  GeeksforGeeks: SiGeeksforgeeks,
  Email: Mail,
};

export default function Hero() {
  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section
      id="home"
      className="scroll-mt-24 relative mx-auto max-w-7xl px-4 pb-16 pt-10 sm:px-6 sm:pt-14 lg:px-8 lg:pb-20 lg:pt-20"
    >
      <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
        {/* LEFT COLUMN */}
        <div className="lg:col-span-7">
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="text-sm font-semibold uppercase tracking-[0.2em] text-[#88799F]"
          >
            {PROFILE.greeting}
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.08 }}
            className="mt-2 text-4xl font-extrabold tracking-tight text-[#101820] sm:text-5xl lg:text-6xl"
          >
            <span className="gradient-text-botanical">{PROFILE.name}</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.14 }}
            className="mt-3 text-lg font-bold text-[#3B5C6B] sm:text-xl lg:text-2xl"
          >
            {PROFILE.mainHeading}
          </motion.p>

          {/* Animated Cycling Role */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="mt-3 flex min-h-[2rem] items-center gap-2 text-base font-semibold text-[#88799F] sm:text-lg"
          >
            <span className="h-2 w-2 rounded-full bg-gradient-to-r from-[#88799F] to-[#BBA9D7]" />
            <TypeAnimation
              sequence={PROFILE.roles}
              wrapper="span"
              speed={55}
              deletionSpeed={65}
              repeat={Infinity}
            />
          </motion.div>

          {/* Introduction Paragraphs */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.26 }}
            className="mt-5 max-w-2xl space-y-3 text-base leading-relaxed text-[#3B5C6B]"
          >
            {PROFILE.introParagraphs.map((text, idx) => (
              <p key={idx}>{text}</p>
            ))}
          </motion.div>

          {/* Primary Action Buttons (View Resume, Explore My Projects, Contact Me) */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.32 }}
            className="mt-8 flex flex-wrap items-center gap-3"
          >
            <a
              href={PROFILE.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary-botanical inline-flex items-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold"
            >
              <ExternalLink className="h-4 w-4" />
              View Resume
            </a>

            <button
              type="button"
              onClick={() => scrollToSection('projects')}
              className="glass-card glass-card-hover inline-flex items-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold text-[#101820]"
            >
              Explore My Projects
              <ArrowRight className="h-4 w-4 text-[#88799F]" />
            </button>

            <button
              type="button"
              onClick={() => scrollToSection('contact')}
              className="inline-flex items-center gap-1.5 rounded-xl border border-[#BBA9D7]/70 bg-gradient-to-r from-[#BBA9D7]/25 to-[#B9D9DC]/25 px-5 py-3 text-sm font-semibold text-[#3B5C6B] transition-all hover:border-[#88799F] hover:text-[#101820]"
            >
              Contact Me
            </button>
          </motion.div>

          {/* Social Links */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.38 }}
            className="mt-8 flex flex-wrap items-center gap-2.5"
          >
            {PROFILE.socialLinks.map((social) => {
              const Icon = SOCIAL_ICON_MAP[social.name] || FiGithub;
              const isMail = social.name === 'Email';
              return (
                <a
                  key={social.name}
                  href={social.url}
                  target={isMail ? undefined : '_blank'}
                  rel={isMail ? undefined : 'noopener noreferrer'}
                  aria-label={social.name}
                  title={social.label}
                  className="glass-card glass-card-hover inline-flex items-center gap-2 rounded-xl px-3.5 py-2 text-xs font-semibold text-[#3B5C6B] hover:text-[#101820]"
                >
                  <Icon className="h-4 w-4 text-[#88799F]" />
                  <span>{social.name}</span>
                </a>
              );
            })}
          </motion.div>
        </div>

        {/* RIGHT COLUMN: Profile Presentation */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="relative mx-auto flex w-full max-w-md justify-center lg:col-span-5"
        >
          {/* Soft teal & lavender ambient glow */}
          <div
            aria-hidden="true"
            className="absolute -inset-6 rounded-full bg-gradient-to-tr from-[#BBA9D7]/60 via-[#B9D9DC]/55 to-[#88799F]/40 blur-3xl"
          />

          {/* Floating subtle decorative shapes */}
          <div
            aria-hidden="true"
            className="animate-float-gentle absolute -left-4 top-8 h-12 w-12 rounded-2xl border border-white/80 bg-[#BBA9D7]/45 backdrop-blur-md shadow-sm"
          />
          <div
            aria-hidden="true"
            className="animate-float-gentle absolute -right-3 bottom-12 h-14 w-14 rounded-full border border-white/80 bg-[#B9D9DC]/55 backdrop-blur-md shadow-sm"
            style={{ animationDelay: '2s' }}
          />

          <div className="glass-card gradient-border-botanical relative rounded-full p-4 sm:p-5">
            <div className="relative h-64 w-64 overflow-hidden rounded-full border-2 border-white/85 shadow-lg sm:h-80 sm:w-80">
              <img
                src={PROFILE.profileImage}
                alt="Madhu Sri R — Software Developer"
                width={320}
                height={320}
                className="h-full w-full object-cover object-top transition-transform duration-700 hover:scale-[1.03]"
              />
            </div>
          </div>
        </motion.div>
      </div>

      {/* BOTTOM OF HERO: Compact Professional Info & Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.44 }}
        className="mt-14 flex flex-col items-center justify-between gap-6 border-t border-[#94B9C1]/35 pt-8 md:flex-row"
      >
        <div className="grid w-full grid-cols-2 gap-3 sm:grid-cols-4 md:w-auto md:flex md:flex-wrap">
          {PROFILE.heroBadges.map((badge) => (
            <div
              key={badge}
              className="glass-card rounded-xl px-4 py-2.5 text-center text-xs font-semibold text-[#3B5C6B] sm:text-sm"
            >
              {badge}
            </div>
          ))}
        </div>

        <button
          type="button"
          onClick={() => scrollToSection('about')}
          className="glass-pill inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold text-[#3B5C6B] transition-transform hover:translate-y-0.5"
        >
          <span>Scroll Down</span>
          <ArrowDown className="h-3.5 w-3.5 text-[#88799F]" />
        </button>
      </motion.div>
    </section>
  );
}
