import { ArrowDown, ArrowUpRight } from 'lucide-react';
import { motion } from 'motion/react';
import { DEVELOPER_INFO } from '../data/portfolio';
import { HeroGlassScene } from './HeroGlassScene';

interface HeroProps {
  theme: 'dark' | 'light';
  onNavigate: (id: string) => void;
}

export function Hero({ theme, onNavigate }: HeroProps) {
  return (
    <section
      id="home"
      className="relative min-h-screen flex flex-col justify-between pt-28 sm:pt-32 pb-10 px-4 sm:px-6 lg:px-8"
    >
      <div className="mx-auto w-full max-w-6xl my-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-stretch">
          {/* Left Column: Editorial Typography & Actions */}
          <div className="lg:col-span-7 flex flex-col justify-center">
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
              className="flex items-center gap-3 mb-6"
            >
              <span className="h-[1px] w-7 bg-neutral-400 dark:bg-neutral-500" aria-hidden="true" />
              <span className="text-xs font-medium tracking-[0.18em] uppercase text-neutral-600 dark:text-neutral-400">
                {DEVELOPER_INFO.availabilityLabel}
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="font-display font-bold tracking-[-0.03em] leading-[1.06] text-neutral-950 dark:text-white text-[clamp(2.25rem,4.5vw,3.85rem)] text-balance"
            >
              {DEVELOPER_INFO.heroHeadline}
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.16, ease: [0.16, 1, 0.3, 1] }}
              className="mt-4 font-display text-2xl sm:text-3xl font-semibold tracking-tight text-neutral-800 dark:text-neutral-200"
            >
              {DEVELOPER_INFO.heroNameHighlight}
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.22, ease: [0.16, 1, 0.3, 1] }}
              className="mt-3 text-sm sm:text-base font-medium text-neutral-600 dark:text-neutral-400 tracking-wide"
            >
              {DEVELOPER_INFO.subtitle}
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.28, ease: [0.16, 1, 0.3, 1] }}
              className="mt-5 max-w-xl text-base leading-relaxed text-neutral-600 dark:text-neutral-300"
            >
              {DEVELOPER_INFO.heroDescription}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.34, ease: [0.16, 1, 0.3, 1] }}
              className="mt-8 flex flex-wrap items-center gap-4"
            >
              <button
                type="button"
                onClick={() => onNavigate('projects')}
                className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-xl bg-neutral-950 text-white dark:bg-white dark:text-neutral-950 font-medium text-sm whitespace-nowrap shrink-0 hover:bg-neutral-800 dark:hover:bg-neutral-200 transition-colors duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-900 dark:focus-visible:outline-white"
              >
                <span>Explore My Work</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={() => onNavigate('about')}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl border border-neutral-900/15 dark:border-white/15 bg-white/55 dark:bg-white/5 text-neutral-900 dark:text-white font-medium text-sm whitespace-nowrap shrink-0 hover:bg-white/85 dark:hover:bg-white/10 transition-colors duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-900 dark:focus-visible:outline-white"
              >
                <span>About Me</span>
              </button>
            </motion.div>
          </div>

          {/* Right Column: Interactive 3D Glass Viewport */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 flex flex-col"
          >
            <div className="relative flex-1 rounded-3xl border border-neutral-900/10 dark:border-white/12 bg-neutral-200/40 dark:bg-neutral-900/35 overflow-hidden flex flex-col justify-between min-h-[360px] sm:min-h-[440px]">
              {/* Subtle radial glass lighting behind 3D canvas (no backdrop-filter over WebGL) */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_45%,rgba(255,255,255,0.45),transparent_70%)] dark:bg-[radial-gradient(circle_at_50%_45%,rgba(255,255,255,0.09),transparent_68%)]"
              />

              <div className="relative z-10 flex-1 w-full h-full">
                <HeroGlassScene theme={theme} />
              </div>

              <div className="relative z-10 px-5 py-3.5 border-t border-neutral-900/10 dark:border-white/10 flex items-center justify-between text-xs text-neutral-600 dark:text-neutral-400">
                <span>Interactive Glass Geometry</span>
                <span>Move pointer to inspect</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.55 }}
        className="mx-auto w-full max-w-6xl pt-8 flex justify-center lg:justify-start"
      >
        <button
          type="button"
          onClick={() => onNavigate('about')}
          aria-label="Scroll to About section"
          className="group inline-flex items-center gap-3 text-xs font-medium tracking-wider uppercase text-neutral-600 dark:text-neutral-400 hover:text-neutral-950 dark:hover:text-white transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-neutral-900 dark:focus-visible:outline-white rounded-sm py-2"
        >
          <span className="w-8 h-8 rounded-full border border-neutral-900/15 dark:border-white/15 inline-flex items-center justify-center group-hover:translate-y-0.5 transition-transform duration-200">
            <ArrowDown className="w-3.5 h-3.5" aria-hidden="true" />
          </span>
          <span>Scroll to explore</span>
        </button>
      </motion.div>
    </section>
  );
}
