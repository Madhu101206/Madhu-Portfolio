import { motion } from 'framer-motion';
import { Code2, Cpu, Database, Globe, Wrench } from 'lucide-react';
import { SKILL_CATEGORIES } from '../data/skills';

const CATEGORY_ICONS = {
  languages: Code2,
  frontend: Globe,
  databases: Database,
  tools: Wrench,
  'core-cs': Cpu,
};

export default function Skills() {
  return (
    <section id="skills" className="scroll-mt-24 mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.5 }}
        className="mb-12 max-w-2xl"
      >
        <span className="glass-pill inline-flex items-center gap-2 rounded-full px-3.5 py-1 text-xs font-semibold uppercase tracking-[0.16em] text-[#3B5C6B]">
          <span className="h-1.5 w-1.5 rounded-full bg-gradient-to-r from-[#6795A0] to-[#BBA9D7]" />
          Capabilities
        </span>
        <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-[#101820] sm:text-4xl">
          <span className="gradient-text-botanical">Technical Skills</span>
        </h2>
      </motion.div>

      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {SKILL_CATEGORIES.map((category, idx) => {
          const Icon = CATEGORY_ICONS[category.id] || Code2;
          const isWide = category.id === 'core-cs';

          return (
            <motion.div
              key={category.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.45, delay: idx * 0.07 }}
              className={isWide ? 'md:col-span-2' : ''}
            >
              <div className="glass-card glass-card-hover gradient-border-botanical h-full rounded-2xl p-6">
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-[#B9D9DC]/75 to-[#BBA9D7]/60 text-[#3B5C6B]">
                    <Icon className="h-5 w-5" />
                  </span>
                  <h3 className="text-base font-bold text-[#101820]">{category.title}</h3>
                </div>

                <div className="mt-5 flex flex-wrap gap-2">
                  {category.skills.map((skill) => (
                    <span
                      key={skill}
                      className="glass-pill rounded-xl px-3.5 py-2 text-xs font-semibold text-[#3B5C6B] transition-colors hover:border-[#88799F]/60 hover:text-[#101820] sm:text-sm"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
