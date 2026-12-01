import { motion } from 'motion/react';
import { SKILLS, type SkillItem } from '../data/portfolio';
import { TiltGlassCard } from './TiltGlassCard';

function SkillEmblem({ id }: { id: SkillItem['id'] }) {
  switch (id) {
    case 'html5':
      return (
        <svg
          viewBox="0 0 36 36"
          fill="none"
          aria-hidden="true"
          className="w-8 h-8 text-neutral-900 dark:text-white"
        >
          <path
            d="M6 5h24l-2.2 22.8L18 31l-9.8-3.2L6 5Z"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          <path
            d="M12.5 12h11l-.4 4h-10.2l.4 4.2h9.4l-.8 6.3L18 28l-3.9-1.5-.2-2.5"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case 'css3':
      return (
        <svg
          viewBox="0 0 36 36"
          fill="none"
          aria-hidden="true"
          className="w-8 h-8 text-neutral-900 dark:text-white"
        >
          <rect
            x="5.5"
            y="5.5"
            width="25"
            height="25"
            rx="5"
            stroke="currentColor"
            strokeWidth="1.5"
          />
          <path
            d="M12 13h12l-1.2 10.5L18 25.5l-4.8-2 .3-2.8M13.2 18.2h10"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case 'scss':
      return (
        <svg
          viewBox="0 0 36 36"
          fill="none"
          aria-hidden="true"
          className="w-8 h-8 text-neutral-900 dark:text-white"
        >
          <circle
            cx="18"
            cy="18"
            r="12.5"
            stroke="currentColor"
            strokeWidth="1.5"
          />
          <path
            d="M13 13.5c-2.2 1-2.5 3.6-.5 4.7 2.2 1.2 6.8-.8 8.8.8 1.6 1.3.7 4-1.8 4.7-2.4.7-4.8-.2-5.7-1.6"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
          <path
            d="M22.5 11.5c1.5 1 2 2.4 1.3 3.7"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
        </svg>
      );
    case 'javascript':
      return (
        <svg
          viewBox="0 0 36 36"
          fill="none"
          aria-hidden="true"
          className="w-8 h-8 text-neutral-900 dark:text-white"
        >
          <rect
            x="5.5"
            y="5.5"
            width="25"
            height="25"
            rx="4"
            stroke="currentColor"
            strokeWidth="1.5"
          />
          <path
            d="M16 14v8.2c0 1.6-.9 2.5-2.3 2.5-1 0-1.8-.4-2.2-1.2M25 15.8c-.4-1.1-1.3-1.8-2.6-1.8-1.5 0-2.5.9-2.5 2.1 0 1.3.9 1.9 2.6 2.4 1.8.5 2.8 1.2 2.8 2.8 0 1.6-1.3 2.7-3.1 2.7-1.7 0-2.9-.8-3.4-2"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
  }
}

export function Skills() {
  return (
    <section
      id="skills"
      className="py-24 sm:py-28 px-4 sm:px-6 lg:px-8 border-t border-neutral-900/10 dark:border-white/10"
    >
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12"
        >
          <div>
            <p className="text-xs font-medium tracking-[0.18em] uppercase text-neutral-500 dark:text-neutral-400 mb-3">
              02 · Technical Skills
            </p>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-bold tracking-tight text-neutral-950 dark:text-white text-balance">
              My Creative Toolkit.
            </h2>
          </div>
          <p className="max-w-md text-sm sm:text-base text-neutral-600 dark:text-neutral-400">
            Core frontend technologies used to structure, style, and animate modern web interfaces.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {SKILLS.map((skill, idx) => (
            <motion.div
              key={skill.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.55,
                delay: idx * 0.08,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="flex"
            >
              <TiltGlassCard className="w-full p-6 sm:p-7 flex flex-col justify-between group">
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <div className="w-12 h-12 rounded-xl border border-neutral-900/10 dark:border-white/15 bg-white/50 dark:bg-white/5 inline-flex items-center justify-center group-hover:scale-105 transition-transform duration-300">
                      <SkillEmblem id={skill.id} />
                    </div>
                    <span className="font-mono-num text-xs font-medium text-neutral-500 dark:text-neutral-400">
                      {skill.code}
                    </span>
                  </div>

                  <h3 className="font-display text-xl font-semibold tracking-tight text-neutral-950 dark:text-white">
                    {skill.name}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-neutral-600 dark:text-neutral-400">
                    {skill.summary}
                  </p>
                </div>

                <ul className="mt-6 pt-5 border-t border-neutral-900/10 dark:border-white/10 space-y-2.5">
                  {skill.capabilities.map((cap) => (
                    <li
                      key={cap}
                      className="text-sm text-neutral-700 dark:text-neutral-300 flex items-center gap-2.5"
                    >
                      <span
                        className="w-1 h-1 rounded-full bg-neutral-500 dark:bg-neutral-400 shrink-0"
                        aria-hidden="true"
                      />
                      <span>{cap}</span>
                    </li>
                  ))}
                </ul>
              </TiltGlassCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
