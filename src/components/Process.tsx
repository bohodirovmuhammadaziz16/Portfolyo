import { motion } from 'motion/react';
import { PROCESS_STEPS } from '../data/portfolio';

export function Process() {
  return (
    <section
      id="process"
      className="py-24 sm:py-28 px-4 sm:px-6 lg:px-8 border-t border-neutral-900/10 dark:border-white/10"
    >
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-14"
        >
          <div>
            <p className="text-xs font-medium tracking-[0.18em] uppercase text-neutral-500 dark:text-neutral-400 mb-3">
              04 · Creative Process
            </p>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-bold tracking-tight text-neutral-950 dark:text-white text-balance">
              How I Build.
            </h2>
          </div>
          <p className="max-w-md text-sm sm:text-base text-neutral-600 dark:text-neutral-400">
            A structured workflow from initial concept through responsive execution and detail refinement.
          </p>
        </motion.div>

        {/* Horizontal Timeline on Desktop, Vertical Timeline on Mobile */}
        <div className="relative">
          {/* Desktop Horizontal Connecting Line */}
          <div
            aria-hidden="true"
            className="hidden lg:block absolute top-8 left-6 right-6 h-[1px] bg-neutral-900/12 dark:bg-white/12"
          />

          {/* Mobile Vertical Connecting Line */}
          <div
            aria-hidden="true"
            className="lg:hidden absolute top-6 bottom-6 left-5 w-[1px] bg-neutral-900/12 dark:bg-white/12"
          />

          <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 lg:gap-6">
            {PROCESS_STEPS.map((step, idx) => (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.55,
                  delay: idx * 0.09,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="relative pl-12 lg:pl-0 flex flex-col"
              >
                {/* Step Node */}
                <div className="absolute left-0 top-1 lg:static lg:mb-6 w-10 h-10 lg:w-16 lg:h-16 rounded-2xl glass-panel flex items-center justify-center shrink-0">
                  <span className="font-mono-num text-xs lg:text-sm font-semibold text-neutral-950 dark:text-white">
                    {step.number}
                  </span>
                </div>

                {/* Step Card */}
                <div className="glass-panel glass-panel-hover rounded-2xl p-6 flex-1">
                  <h3 className="font-display text-lg font-semibold tracking-tight text-neutral-950 dark:text-white">
                    {step.number}. {step.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-neutral-600 dark:text-neutral-400">
                    {step.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
