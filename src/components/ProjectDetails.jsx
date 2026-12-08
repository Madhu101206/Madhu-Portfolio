import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Check, ExternalLink, X } from 'lucide-react';
import { FiGithub } from 'react-icons/fi';

export default function ProjectDetails({ project, onClose }) {
  useEffect(() => {
    if (!project) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-label={project.title}
          className="fixed inset-0 z-[80] flex items-center justify-center bg-[#101820]/45 p-4 backdrop-blur-md"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 14 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 10 }}
            transition={{ duration: 0.22 }}
            onClick={(e) => e.stopPropagation()}
            className="glass-card relative max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-3xl bg-white/92 p-6 sm:p-8"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <span className="glass-pill inline-block rounded-full px-3 py-1 text-xs font-semibold text-[#6795A0]">
                  {project.subtitle}
                </span>
                <h3 className="mt-2 text-2xl font-extrabold text-[#101820] sm:text-3xl">
                  {project.title}
                </h3>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close project details"
                className="glass-pill flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-[#3B5C6B] hover:text-[#101820]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-5 overflow-hidden rounded-2xl border border-[#94B9C1]/35">
              <img
                src={project.image}
                alt={project.imageAlt}
                className="aspect-video w-full object-cover"
              />
            </div>

            <div className="mt-6 space-y-5 text-sm leading-relaxed text-[#3B5C6B]">
              <div>
                <h4 className="text-sm font-bold text-[#101820]">Project Overview</h4>
                <p className="mt-1.5">{project.overview}</p>
              </div>

              <div className="grid gap-4 md:grid-cols-2">
                <div className="rounded-2xl border border-[#94B9C1]/30 bg-[#F7F8FA] p-4">
                  <h4 className="text-sm font-bold text-[#101820]">Problem Statement</h4>
                  <p className="mt-1.5">{project.problemStatement}</p>
                </div>
                <div className="rounded-2xl border border-[#94B9C1]/30 bg-[#F7F8FA] p-4">
                  <h4 className="text-sm font-bold text-[#101820]">Main Objective</h4>
                  <p className="mt-1.5">{project.objective}</p>
                </div>
              </div>

              <div>
                <h4 className="text-sm font-bold text-[#101820]">Key Features</h4>
                <ul className="mt-2.5 grid gap-2 sm:grid-cols-2">
                  {project.features.map((feat) => (
                    <li key={feat} className="flex items-start gap-2">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#6795A0]" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h4 className="text-sm font-bold text-[#101820]">My Contribution</h4>
                <p className="mt-1.5">{project.contribution}</p>
              </div>

              <div>
                <h4 className="text-sm font-bold text-[#101820]">Technologies Used</h4>
                <div className="mt-2.5 flex flex-wrap gap-2">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="glass-pill rounded-lg px-3 py-1 text-xs font-semibold text-[#3B5C6B]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {(project.githubUrl || project.liveUrl) && (
              <div className="mt-7 flex flex-wrap gap-3 border-t border-[#94B9C1]/30 pt-5">
                {project.githubUrl && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-primary-botanical inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-semibold"
                  >
                    <FiGithub className="h-4 w-4" />
                    View GitHub Repository
                  </a>
                )}
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="glass-pill inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-semibold text-[#101820]"
                  >
                    <ExternalLink className="h-4 w-4" />
                    Live Demonstration
                  </a>
                )}
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
