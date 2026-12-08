import { motion } from 'framer-motion';
import { BrainCircuit, Database, Layers } from 'lucide-react';
import { AREAS_OF_INTEREST } from '../data/interests';

const INTEREST_ICONS = {
  'full-stack': Layers,
  dbms: Database,
  ml: BrainCircuit,
};

export default function Interests() {
  return (
    <section id="interests" className="scroll-mt-24 mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.5 }}
        className="mb-12 max-w-2xl"
      >
        <span className="glass-pill inline-flex items-center gap-2 rounded-full px-3.5 py-1 text-xs font-semibold uppercase tracking-[0.16em] text-[#3B5C6B]">
          <span className="h-1.5 w-1.5 rounded-full bg-gradient-to-r from-[#6795A0] to-[#BBA9D7]" />
          Career Direction
        </span>
        <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-[#101820] sm:text-4xl">
          <span className="gradient-text-botanical">Areas of Interest</span>
        </h2>
      </motion.div>

      <div className="grid gap-5 md:grid-cols-3">
        {AREAS_OF_INTEREST.map((interest, idx) => {
          const Icon = INTEREST_ICONS[interest.id] || Layers;
          return (
            <motion.div
              key={interest.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.45, delay: idx * 0.08 }}
              className="glass-card glass-card-hover gradient-border-botanical rounded-2xl p-6"
            >
              <span className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-[#B9D9DC]/80 via-[#94B9C1]/45 to-[#BBA9D7]/65 text-[#3B5C6B]">
                <Icon className="h-5 w-5" />
              </span>
              <h3 className="text-base font-bold text-[#101820]">{interest.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-[#3B5C6B]">
                {interest.description}
              </p>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
