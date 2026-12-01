import { motion } from 'motion/react';
import { DEVELOPER_INFO } from '../data/portfolio';
import { TiltGlassCard } from './TiltGlassCard';

export function About() {
  return (
    <section
      id="about"
      className="py-24 sm:py-28 px-4 sm:px-6 lg:px-8 border-t border-neutral-900/10 dark:border-white/10"
    >
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="mb-12"
        >
          <p className="text-xs font-medium tracking-[0.18em] uppercase text-neutral-500 dark:text-neutral-400 mb-3">
            01 · About Me
          </p>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-bold tracking-tight text-neutral-950 dark:text-white text-balance">
            {DEVELOPER_INFO.aboutHeading}
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          {/* Left Column: Introduction & Professional Description */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 flex flex-col justify-between gap-6"
          >
            <div className="space-y-6">
              <p className="text-xl sm:text-2xl font-display font-medium leading-snug tracking-tight text-neutral-900 dark:text-neutral-100">
                {DEVELOPER_INFO.aboutIntro}
              </p>

              <div className="h-[1px] w-full bg-neutral-900/10 dark:bg-white/10" />

              <p className="text-base leading-[1.75] text-neutral-600 dark:text-neutral-300">
                {DEVELOPER_INFO.aboutDescription}
              </p>
            </div>

            <div className="pt-2 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-neutral-600 dark:text-neutral-400">
              <span className="font-medium text-neutral-900 dark:text-white">
                {DEVELOPER_INFO.fullName}
              </span>
              <span aria-hidden="true">·</span>
              <span>{DEVELOPER_INFO.role}</span>
              <span aria-hidden="true">·</span>
              <span>{DEVELOPER_INFO.availabilityLabel}</span>
            </div>
          </motion.div>

          {/* Right Column: Glassmorphism Developer Profile Card */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65, delay: 0.16, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 flex"
          >
            <TiltGlassCard className="w-full p-7 sm:p-8 flex flex-col justify-between">
              <div>
                <div className="flex items-start justify-between gap-4 pb-6 border-b border-neutral-900/10 dark:border-white/10">
                  <div>
                    <p className="text-xs font-medium tracking-[0.14em] uppercase text-neutral-500 dark:text-neutral-400">
                      Developer Profile
                    </p>
                    <h3 className="mt-1.5 font-display text-xl font-semibold text-neutral-950 dark:text-white">
                      {DEVELOPER_INFO.fullName}
                    </h3>
                    <p className="mt-1 text-sm text-neutral-600 dark:text-neutral-400">
                      {DEVELOPER_INFO.role}
                    </p>
                  </div>
                  <span className="font-display text-2xl font-bold tracking-tight text-neutral-900/80 dark:text-white/80">
                    {DEVELOPER_INFO.brandMark}
                  </span>
                </div>

                <div className="py-6 space-y-5">
                  <div>
                    <p className="text-xs font-medium tracking-[0.12em] uppercase text-neutral-500 dark:text-neutral-400 mb-2">
                      Core Technologies
                    </p>
                    <p className="text-sm font-medium text-neutral-900 dark:text-neutral-100 leading-relaxed">
                      HTML5 · CSS3 · SCSS / SASS · JavaScript (ES6+)
                    </p>
                  </div>

                  <div>
                    <p className="text-xs font-medium tracking-[0.12em] uppercase text-neutral-500 dark:text-neutral-400 mb-2.5">
                      Creative Development Focus
                    </p>
                    <ul className="space-y-2">
                      {DEVELOPER_INFO.creativeFocus.map((focus) => (
                        <li
                          key={focus}
                          className="text-sm text-neutral-700 dark:text-neutral-300 flex items-center gap-3"
                        >
                          <span
                            className="w-1.5 h-[1px] bg-neutral-500 dark:bg-neutral-400 shrink-0"
                            aria-hidden="true"
                          />
                          <span>{focus}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>

              <div className="pt-5 border-t border-neutral-900/10 dark:border-white/10 flex items-center justify-between text-xs text-neutral-600 dark:text-neutral-400">
                <span>Focus</span>
                <span className="font-medium text-neutral-900 dark:text-neutral-200">
                  Interactive Web Experiences
                </span>
              </div>
            </TiltGlassCard>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
