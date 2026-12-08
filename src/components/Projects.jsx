import { useState } from 'react';
import { motion } from 'framer-motion';
import { FolderGit2 } from 'lucide-react';
import { FiGithub } from 'react-icons/fi';
import { FEATURED_PROJECTS, OTHER_PROJECTS } from '../data/projects';
import ProjectCard from './ProjectCard';
import ProjectDetails from './ProjectDetails';

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState(null);

  return (
    <section id="projects" className="scroll-mt-24 mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.5 }}
        className="mb-12 max-w-2xl"
      >
        <span className="glass-pill inline-flex items-center gap-2 rounded-full px-3.5 py-1 text-xs font-semibold uppercase tracking-[0.16em] text-[#3B5C6B]">
          <span className="h-1.5 w-1.5 rounded-full bg-gradient-to-r from-[#6795A0] to-[#BBA9D7]" />
          Development Work
        </span>
        <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-[#101820] sm:text-4xl">
          <span className="gradient-text-botanical">My Projects</span>
        </h2>
        <p className="mt-3 text-base leading-relaxed text-[#3B5C6B]">
          Detailed overview of featured full-stack, healthcare, and data analysis projects alongside additional academic builds.
        </p>
      </motion.div>

      {/* Featured Projects */}
      <div className="grid gap-6 lg:grid-cols-2">
        {FEATURED_PROJECTS.map((project, index) => (
          <ProjectCard
            key={project.id}
            project={project}
            index={index}
            onSelect={setSelectedProject}
          />
        ))}
      </div>

      {/* Additional Projects */}
      <div className="mt-14">
        <div className="mb-6 flex items-center gap-2.5">
          <FolderGit2 className="h-5 w-5 text-[#6795A0]" />
          <h3 className="text-xl font-bold text-[#101820]">Additional Projects</h3>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {OTHER_PROJECTS.map((item, idx) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.4, delay: idx * 0.07 }}
              className="glass-card glass-card-hover flex flex-col justify-between rounded-2xl p-5"
            >
              <div>
                <h4 className="text-base font-bold text-[#101820]">{item.title}</h4>
                <p className="mt-2 text-xs leading-relaxed text-[#3B5C6B] sm:text-sm">
                  {item.summary}
                </p>
              </div>

              <div className="mt-4 pt-3 border-t border-[#94B9C1]/25">
                <div className="flex flex-wrap gap-1.5">
                  {item.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="glass-pill rounded-md px-2 py-0.5 text-[11px] font-semibold text-[#3B5C6B]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {item.githubUrl && (
                  <a
                    href={item.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-[#3B5C6B] hover:text-[#101820]"
                  >
                    <FiGithub className="h-3.5 w-3.5" />
                    GitHub Repository
                  </a>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      <ProjectDetails
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
