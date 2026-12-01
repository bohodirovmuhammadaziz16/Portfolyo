import { useMemo, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import {
  PROJECTS,
  PROJECT_FILTERS,
  type ProjectFilterCategory,
} from '../data/portfolio';
import { ProjectThumbnail } from './ProjectThumbnail';
import { TiltGlassCard } from './TiltGlassCard';

export function Projects() {
  const [activeFilter, setActiveFilter] = useState<ProjectFilterCategory>('All');

  const filteredProjects = useMemo(() => {
    if (activeFilter === 'All') return PROJECTS;
    return PROJECTS.filter((project) => project.filters.includes(activeFilter));
  }, [activeFilter]);

  return (
    <section
      id="projects"
      className="py-24 sm:py-28 px-4 sm:px-6 lg:px-8 border-t border-neutral-900/10 dark:border-white/10"
    >
      <div className="mx-auto max-w-6xl">
        {/* Section Heading & Filter Bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col gap-8 mb-12"
        >
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <p className="text-xs font-medium tracking-[0.18em] uppercase text-neutral-500 dark:text-neutral-400 mb-3">
                03 · Selected Projects
              </p>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-bold tracking-tight text-neutral-950 dark:text-white text-balance">
                Selected Works.
              </h2>
            </div>
            <p className="max-w-md text-sm sm:text-base text-neutral-600 dark:text-neutral-400">
              A collection of digital experiences, creative experiments, and websites I&apos;ve built.
            </p>
          </div>

          {/* Interactive Category Filter Controls */}
          <div
            role="tablist"
            aria-label="Filter projects by category"
            className="flex flex-wrap items-center gap-2 p-1.5 rounded-2xl glass-panel w-fit"
          >
            {PROJECT_FILTERS.map((category) => {
              const isSelected = activeFilter === category;
              const count =
                category === 'All'
                  ? PROJECTS.length
                  : PROJECTS.filter((p) => p.filters.includes(category)).length;

              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveFilter(category)}
                  className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-medium whitespace-nowrap shrink-0 transition-all duration-200 cursor-pointer flex items-center gap-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-900 dark:focus-visible:outline-white ${
                    isSelected
                      ? 'bg-neutral-950 text-white dark:bg-white dark:text-neutral-950 shadow-sm'
                      : 'text-neutral-600 dark:text-neutral-400 hover:text-neutral-950 dark:hover:text-white hover:bg-neutral-900/5 dark:hover:bg-white/5'
                  }`}
                >
                  <span>{category}</span>
                  <span
                    className={`font-mono-num text-[11px] ${
                      isSelected ? 'opacity-75' : 'opacity-55'
                    }`}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>
        </motion.div>

        {/* Responsive Project Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
              <motion.article
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.96, y: 12 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96, y: -8 }}
                transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                className="flex"
              >
                <TiltGlassCard
                  maxTilt={3.5}
                  className="w-full p-5 flex flex-col justify-between group"
                >
                  <div>
                    <ProjectThumbnail project={project} />

                    {/* Unboxed Metadata Line */}
                    <div className="mt-5 flex items-center gap-2 text-xs text-neutral-600 dark:text-neutral-400">
                      <span className="font-mono-num font-medium text-neutral-900 dark:text-neutral-200">
                        {project.index}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span className="truncate">{project.category}</span>
                    </div>

                    <h3 className="mt-2 font-display text-xl font-semibold tracking-tight text-neutral-950 dark:text-white">
                      {project.title}
                    </h3>

                    <p className="mt-2.5 text-sm leading-relaxed text-neutral-600 dark:text-neutral-400">
                      {project.description}
                    </p>
                  </div>

                  <div className="mt-6 pt-4 border-t border-neutral-900/10 dark:border-white/10 flex items-center justify-between gap-3">
                    {/* Unboxed Technology Stack */}
                    <p className="text-xs font-medium text-neutral-600 dark:text-neutral-400 truncate">
                      {project.technologies.join(' · ')}
                    </p>

                    <a
                      href={project.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Live preview of ${project.title} (opens in a new tab)`}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-neutral-950 text-white dark:bg-white dark:text-neutral-950 text-xs font-medium whitespace-nowrap shrink-0 hover:bg-neutral-800 dark:hover:bg-neutral-200 transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-900 dark:focus-visible:outline-white"
                    >
                      <span>Live Preview</span>
                      <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </a>
                  </div>
                </TiltGlassCard>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
