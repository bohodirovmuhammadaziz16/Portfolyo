import { useState } from 'react';
import { Globe } from 'lucide-react';
import type { ProjectItem } from '../data/portfolio';

interface ProjectThumbnailProps {
  project: ProjectItem;
}

function BespokeArchitecturalArtwork({
  variant,
  title,
}: {
  variant: NonNullable<ProjectItem['artworkVariant']>;
  title: string;
}) {
  switch (variant) {
    case 'personal':
      return (
        <div
          aria-label={`${title} interface preview`}
          className="w-full h-full bg-neutral-100 dark:bg-[#0d0d0f] p-5 flex flex-col justify-between text-neutral-900 dark:text-neutral-100"
        >
          <div className="flex items-center justify-between text-[10px] font-mono-num text-neutral-500 dark:text-neutral-400">
            <span>M.</span>
            <span>PORTFOLIO EDITION</span>
          </div>
          <div className="space-y-2">
            <div className="h-[1px] w-10 bg-neutral-400 dark:bg-neutral-600" />
            <p className="font-display text-lg font-bold tracking-tight leading-tight">
              Bohodirov
              <br />
              Muhammadaziz
            </p>
            <p className="text-[11px] text-neutral-500 dark:text-neutral-400">
              Frontend Developer · Web Architecture
            </p>
          </div>
          <div className="grid grid-cols-3 gap-2 pt-2 border-t border-neutral-900/10 dark:border-white/10">
            <div className="h-7 rounded border border-neutral-900/10 dark:border-white/12 bg-white/50 dark:bg-white/5" />
            <div className="h-7 rounded border border-neutral-900/10 dark:border-white/12 bg-white/50 dark:bg-white/5" />
            <div className="h-7 rounded border border-neutral-900/10 dark:border-white/12 bg-neutral-900 dark:bg-white/90" />
          </div>
        </div>
      );

    case 'creative':
      return (
        <div
          aria-label={`${title} geometric preview`}
          className="w-full h-full bg-neutral-100 dark:bg-[#0c0c0e] relative flex items-center justify-center overflow-hidden p-5"
        >
          <svg
            viewBox="0 0 240 160"
            className="w-full h-full text-neutral-900 dark:text-white"
            fill="none"
            aria-hidden="true"
          >
            <g opacity="0.16" stroke="currentColor" strokeWidth="0.75">
              <line x1="0" y1="40" x2="240" y2="40" />
              <line x1="0" y1="80" x2="240" y2="80" />
              <line x1="0" y1="120" x2="240" y2="120" />
              <line x1="60" y1="0" x2="60" y2="160" />
              <line x1="120" y1="0" x2="120" y2="160" />
              <line x1="180" y1="0" x2="180" y2="160" />
            </g>
            <polygon
              points="120,24 176,80 120,136 64,80"
              stroke="currentColor"
              strokeWidth="1.25"
              fill="currentColor"
              fillOpacity="0.06"
            />
            <circle
              cx="120"
              cy="80"
              r="34"
              stroke="currentColor"
              strokeWidth="1.25"
              strokeDasharray="4 4"
            />
            <circle cx="120" cy="80" r="8" fill="currentColor" />
          </svg>
        </div>
      );

    case 'pharmacy':
      return (
        <div
          aria-label={`${title} apothecary layout preview`}
          className="w-full h-full bg-neutral-100 dark:bg-[#0d0e10] p-5 flex flex-col justify-between text-neutral-900 dark:text-neutral-100"
        >
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-mono-num tracking-widest uppercase text-neutral-500 dark:text-neutral-400">
              DORIXONA · CARE
            </span>
            <svg
              viewBox="0 0 24 24"
              className="w-5 h-5 text-neutral-800 dark:text-neutral-200"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M10 4h4v6h6v4h-6v6h-4v-6H4v-4h6V4Z"
                stroke="currentColor"
                strokeWidth="1.4"
              />
            </svg>
          </div>
          <div className="grid grid-cols-2 gap-2.5 my-auto py-3">
            <div className="p-2.5 rounded-lg border border-neutral-900/10 dark:border-white/12 bg-white/60 dark:bg-white/5">
              <div className="w-5 h-5 rounded-full border border-neutral-400/50 mb-2" />
              <div className="h-1.5 w-14 rounded bg-neutral-900/20 dark:bg-white/25 mb-1.5" />
              <div className="h-1.5 w-10 rounded bg-neutral-900/10 dark:bg-white/15" />
            </div>
            <div className="p-2.5 rounded-lg border border-neutral-900/10 dark:border-white/12 bg-white/60 dark:bg-white/5">
              <div className="w-5 h-5 rounded-full border border-neutral-400/50 mb-2" />
              <div className="h-1.5 w-12 rounded bg-neutral-900/20 dark:bg-white/25 mb-1.5" />
              <div className="h-1.5 w-14 rounded bg-neutral-900/10 dark:bg-white/15" />
            </div>
          </div>
          <div className="text-[11px] text-neutral-500 dark:text-neutral-400">
            Medication & Pharmacy Portal
          </div>
        </div>
      );

    case 'plate':
      return (
        <div
          aria-label={`${title} digital service preview`}
          className="w-full h-full bg-neutral-100 dark:bg-[#0c0c0e] p-5 flex flex-col justify-between items-center"
        >
          <div className="w-full flex justify-between text-[10px] font-mono-num text-neutral-500 dark:text-neutral-400">
            <span>AVTO RAQAM</span>
            <span>DIGITAL REGISTRY</span>
          </div>
          <div className="w-full max-w-[230px] rounded-lg border-2 border-neutral-900/80 dark:border-white/80 bg-white dark:bg-neutral-950 px-3 py-2.5 flex items-center justify-between shadow-sm">
            <div className="pr-2.5 border-r border-neutral-900/20 dark:border-white/20 text-center">
              <span className="block font-mono-num text-sm font-bold text-neutral-950 dark:text-white leading-none">
                01
              </span>
              <span className="block text-[8px] font-mono-num text-neutral-500 dark:text-neutral-400 mt-0.5">
                UZ
              </span>
            </div>
            <span className="font-mono-num text-lg font-bold tracking-[0.14em] text-neutral-950 dark:text-white">
              A 777 AA
            </span>
          </div>
          <div className="w-full flex items-center justify-between text-[11px] text-neutral-500 dark:text-neutral-400">
            <span>Search & Select</span>
            <span className="font-mono-num">Series Index</span>
          </div>
        </div>
      );

    case 'hospital':
      return (
        <div
          aria-label={`${title} clinical portal preview`}
          className="w-full h-full bg-neutral-100 dark:bg-[#0d0e10] p-5 flex flex-col justify-between text-neutral-900 dark:text-neutral-100"
        >
          <div className="flex items-center justify-between text-[10px] font-mono-num text-neutral-500 dark:text-neutral-400">
            <span>SHIFOXONA</span>
            <span>MEDICAL CENTER</span>
          </div>
          <div className="my-auto py-2">
            <svg
              viewBox="0 0 220 56"
              fill="none"
              className="w-full h-14 text-neutral-800 dark:text-neutral-200"
              aria-hidden="true"
            >
              <path
                d="M0 32h52l12-20 14 38 14-26 10 8h118"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>
          <div className="grid grid-cols-3 gap-2 text-[10px] text-neutral-600 dark:text-neutral-400 border-t border-neutral-900/10 dark:border-white/10 pt-2.5">
            <span>Cardiology</span>
            <span>Diagnostics</span>
            <span>Appointments</span>
          </div>
        </div>
      );

    case 'marvel':
      return (
        <div
          aria-label={`${title} cinema showcase preview`}
          className="w-full h-full bg-neutral-900 dark:bg-[#09090b] p-5 flex flex-col justify-between text-white relative overflow-hidden"
        >
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-[radial-gradient(circle_at_75%_25%,rgba(255,255,255,0.14),transparent_60%)]"
          />
          <div className="relative z-10 flex items-center justify-between text-[10px] font-mono-num text-neutral-400">
            <span>CINEMA ARCHIVE</span>
            <span>2.39:1</span>
          </div>
          <div className="relative z-10 my-auto space-y-2">
            <div className="flex items-center gap-2">
              <span className="h-[1px] w-6 bg-white/50" />
              <span className="text-[10px] tracking-[0.2em] uppercase text-neutral-300">
                Featured Collection
              </span>
            </div>
            <p className="font-display text-xl font-bold tracking-tight">
              Marvel Movies
            </p>
          </div>
          <div className="relative z-10 grid grid-cols-4 gap-1.5">
            <div className="h-6 rounded-sm bg-white/15 border border-white/15" />
            <div className="h-6 rounded-sm bg-white/10 border border-white/10" />
            <div className="h-6 rounded-sm bg-white/10 border border-white/10" />
            <div className="h-6 rounded-sm bg-white/10 border border-white/10" />
          </div>
        </div>
      );
  }
}

export function ProjectThumbnail({ project }: ProjectThumbnailProps) {
  const [imgError, setImgError] = useState(false);

  return (
    <div className="flex flex-col overflow-hidden rounded-xl border border-neutral-900/10 dark:border-white/12 bg-neutral-200/50 dark:bg-neutral-900/50">
      {/* Minimal Browser Chrome Header */}
      <div className="px-3.5 py-2 border-b border-neutral-900/10 dark:border-white/10 bg-white/60 dark:bg-white/[0.03] flex items-center justify-between gap-2">
        <div className="flex items-center gap-1.5 shrink-0" aria-hidden="true">
          <span className="w-2 h-2 rounded-full bg-neutral-400/50 dark:bg-white/25" />
          <span className="w-2 h-2 rounded-full bg-neutral-400/35 dark:bg-white/15" />
          <span className="w-2 h-2 rounded-full bg-neutral-400/25 dark:bg-white/10" />
        </div>
        <div className="flex items-center gap-1.5 min-w-0 text-[11px] font-mono-num text-neutral-600 dark:text-neutral-400">
          <Globe className="w-3 h-3 shrink-0 opacity-70" aria-hidden="true" />
          <span className="truncate">{project.hostname}</span>
        </div>
      </div>

      {/* Aspect 4:3 Preview Surface */}
      <div className="relative aspect-[4/3] w-full overflow-hidden">
        {project.image && !imgError ? (
          <img
            src={project.image}
            alt={`${project.title} visual preview`}
            loading="lazy"
            referrerPolicy="no-referrer"
            onError={() => setImgError(true)}
            className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
          />
        ) : project.artworkVariant ? (
          <div className="w-full h-full transition-transform duration-500 ease-out group-hover:scale-[1.02]">
            <BespokeArchitecturalArtwork
              variant={project.artworkVariant}
              title={project.title}
            />
          </div>
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-neutral-100 dark:bg-neutral-900">
            <Globe className="w-7 h-7 text-neutral-400 mb-2" aria-hidden="true" />
            <span className="font-display text-sm font-semibold text-neutral-800 dark:text-neutral-200">
              {project.title}
            </span>
          </div>
        )}
      </div>
    </div>
  );
}
