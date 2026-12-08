import { motion } from 'framer-motion';
import { BookOpen, Lightbulb, RefreshCw, Zap } from 'lucide-react';
import { PROFILE } from '../data/profile';

const HIGHLIGHT_ICONS = {
  'quick-learner': Zap,
  'problem-solver': Lightbulb,
  adaptable: RefreshCw,
  'continuous-learner': BookOpen,
};

export default function About() {
  return (
    <section id="about" className="scroll-mt-24 mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.55 }}
      >
        <div className="mb-10 max-w-2xl">
          <span className="glass-pill inline-flex items-center gap-2 rounded-full px-3.5 py-1 text-xs font-semibold uppercase tracking-[0.16em] text-[#3B5C6B]">
            <span className="h-1.5 w-1.5 rounded-full bg-gradient-to-r from-[#6795A0] to-[#BBA9D7]" />
            Introduction
          </span>
          <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-[#101820] sm:text-4xl">
            <span className="gradient-text-botanical">About Me</span>
          </h2>
        </div>

        <div className="glass-card gradient-border-botanical rounded-3xl p-7 sm:p-10">
          <div className="space-y-4 text-base leading-relaxed text-[#3B5C6B] sm:text-lg">
            {PROFILE.about.paragraphs.map((paragraph, idx) => (
              <p key={idx}>{paragraph}</p>
            ))}
          </div>

          <div className="mt-8 grid gap-3 border-t border-[#94B9C1]/30 pt-7 sm:grid-cols-2 lg:grid-cols-4">
            {PROFILE.about.highlights.map((item, idx) => {
              const Icon = HIGHLIGHT_ICONS[item.id] || Zap;
              return (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: idx * 0.08 }}
                  className="glass-pill flex items-center gap-3 rounded-2xl px-4 py-3.5 transition-transform hover:-translate-y-0.5"
                >
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#B9D9DC]/70 to-[#BBA9D7]/55 text-[#3B5C6B]">
                    <Icon className="h-4 w-4" />
                  </span>
                  <span className="text-sm font-semibold text-[#101820]">{item.label}</span>
                </motion.div>
              );
            })}
          </div>
        </div>
      </motion.div>
    </section>
  );
}
