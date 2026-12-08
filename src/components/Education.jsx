import { motion } from 'framer-motion';
import { Award, BookOpen, GraduationCap } from 'lucide-react';
import { EDUCATION } from '../data/education';

export default function Education() {
  return (
    <section id="education" className="scroll-mt-24 mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.5 }}
        className="mb-12 max-w-2xl"
      >
        <span className="glass-pill inline-flex items-center gap-2 rounded-full px-3.5 py-1 text-xs font-semibold uppercase tracking-[0.16em] text-[#3B5C6B]">
          <span className="h-1.5 w-1.5 rounded-full bg-gradient-to-r from-[#6795A0] to-[#BBA9D7]" />
          Academic Background
        </span>
        <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-[#101820] sm:text-4xl">
          <span className="gradient-text-botanical">Education</span>
        </h2>
      </motion.div>

      <div className="relative mx-auto max-w-4xl space-y-6 before:absolute before:bottom-4 before:left-5 before:top-4 before:w-0.5 before:bg-gradient-to-b before:from-[#6795A0] before:via-[#94B9C1] before:to-[#BBA9D7]">
        {EDUCATION.map((item, idx) => {
          const Icon = item.type === 'degree' ? GraduationCap : BookOpen;
          return (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.48, delay: idx * 0.1 }}
              className="relative pl-14"
            >
              <span className="glass-pill absolute left-1 top-6 flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-[#B9D9DC]/80 to-[#BBA9D7]/70 text-[#3B5C6B]">
                <Icon className="h-4 w-4" />
              </span>

              <div className="glass-card glass-card-hover gradient-border-botanical rounded-2xl p-6 sm:p-7">
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div>
                    <span className="text-xs font-semibold uppercase tracking-wider text-[#6795A0]">
                      {item.periodLabel}: {item.period}
                    </span>
                    <h3 className="mt-1 text-lg font-bold text-[#101820] sm:text-xl">
                      {item.qualification}
                    </h3>
                    <p className="mt-1 text-sm font-medium text-[#3B5C6B]">{item.institution}</p>
                  </div>

                  <div className="glass-pill inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#B9D9DC]/45 to-[#BBA9D7]/35 px-4 py-2">
                    <Award className="h-4 w-4 text-[#3B5C6B]" />
                    <span className="text-sm font-bold text-[#101820]">
                      {item.scoreLabel}: {item.score}
                    </span>
                  </div>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
