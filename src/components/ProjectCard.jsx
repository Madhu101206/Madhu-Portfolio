import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  ChevronDown,
  ChevronUp,
  ExternalLink,
  Maximize2,
} from 'lucide-react';
import { FiGithub } from 'react-icons/fi';

export default function ProjectCard({ project, index, onSelect }) {
  const [expanded, setExpanded] = useState(false);

  return (
    <motion.article
      initial={{ opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.5, delay: index * 0.08 }}
      className="glass-card glass-card-hover gradient-border-botanical flex flex-col overflow-hidden rounded-3xl p-5 sm:p-6"
    >
      {/* Project Screenshot */}
      <button
        type="button"
        onClick={() => onSelect(project)}
        className="group relative overflow-hidden rounded-2xl border border-[#94B9C1]/35 bg-white/50 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6795A0]"
      >
        <img
          src={project.image}
          alt={project.imageAlt}
          loading="lazy"
          className="aspect-video w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
        />
        <span className="glass-pill absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold text-[#101820] opacity-90 transition-opacity group-hover:opacity-100">
          <Maximize2 className="h-3.5 w-3.5 text-[#3B5C6B]" />
          Detailed View
        </span>
      </button>

      {/* Content */}
      <div className="mt-6 flex flex-1 flex-col justify-between">
        <div>
          <h3 className="text-xl font-bold leading-snug text-[#101820] sm:text-2xl">
            {project.title}
          </h3>
          <p className="mt-2.5 text-sm leading-relaxed text-[#3B5C6B]">
            {project.overview}
          </p>

          {/* Key Features */}
          <div className="mt-5">
            <h4 className="text-xs font-bold uppercase tracking-wider text-[#6795A0]">
              Key Features
            </h4>
            <ul className="mt-2.5 grid gap-1.5 sm:grid-cols-2">
              {project.features.map((feat) => (
                <li key={feat} className="flex items-start gap-2 text-xs leading-relaxed text-[#3B5C6B] sm:text-sm">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-gradient-to-r from-[#6795A0] to-[#88799F]" />
                  <span>{feat}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Expandable Details (Problem, Objective, Contribution) */}
          {expanded && (
            <div className="mt-5 space-y-3 rounded-2xl border border-[#94B9C1]/35 bg-white/60 p-4 text-xs leading-relaxed text-[#3B5C6B] sm:text-sm">
              <div>
                <p className="font-bold text-[#101820]">Problem Statement</p>
                <p className="mt-0.5">{project.problemStatement}</p>
              </div>
              <div>
                <p className="font-bold text-[#101820]">Main Objective</p>
                <p className="mt-0.5">{project.objective}</p>
              </div>
              <div>
                <p className="font-bold text-[#101820]">My Contribution</p>
                <p className="mt-0.5">{project.contribution}</p>
              </div>
            </div>
          )}
        </div>

        {/* Footer: Tech Stack & Links */}
        <div className="mt-6">
          <div className="flex flex-wrap gap-1.5">
            {project.technologies.map((tech) => (
              <span
                key={tech}
                className="glass-pill rounded-lg px-2.5 py-1 text-xs font-semibold text-[#3B5C6B]"
              >
                {tech}
              </span>
            ))}
          </div>

          <div className="mt-5 flex flex-wrap items-center gap-2.5 border-t border-[#94B9C1]/30 pt-4">
            <button
              type="button"
              onClick={() => onSelect(project)}
              className="btn-primary-botanical inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-semibold"
            >
              <Maximize2 className="h-3.5 w-3.5" />
              Project Details
            </button>

            <button
              type="button"
              onClick={() => setExpanded((p) => !p)}
              aria-expanded={expanded}
              className="glass-pill inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-semibold text-[#3B5C6B] hover:text-[#101820]"
            >
              {expanded ? (
                <>
                  Hide Summary <ChevronUp className="h-3.5 w-3.5" />
                </>
              ) : (
                <>
                  Problem &amp; Contribution <ChevronDown className="h-3.5 w-3.5" />
                </>
              )}
            </button>

            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="glass-pill ml-auto inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-semibold text-[#101820] hover:border-[#88799F]/60"
              >
                <FiGithub className="h-3.5 w-3.5" />
                GitHub
              </a>
            )}

            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="glass-pill inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-semibold text-[#3B5C6B]"
              >
                <ExternalLink className="h-3.5 w-3.5" />
                Live Demo
              </a>
            )}
          </div>
        </div>
      </div>
    </motion.article>
  );
}
