import { useEffect } from 'react';
import { ArrowUpRight, X } from 'lucide-react';
import type { PortfolioProject } from '../../data/projects';

interface ProjectDetailModalProps {
  project: PortfolioProject | null;
  onClose: () => void;
}

export function ProjectDetailModal({
  project,
  onClose,
}: ProjectDetailModalProps) {
  useEffect(() => {
    if (!project) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-8"
      style={{ backgroundColor: 'rgba(10, 8, 8, 0.82)' }}
      role="dialog"
      aria-modal="true"
      aria-label={`${project.title} details`}
      onClick={onClose}
    >
      <div
        className="luxury-scroll max-w-4xl w-full max-h-[88vh] overflow-y-auto rounded-2xl p-6 md:p-8"
        style={{
          backgroundColor: '#191514',
          border: '1px solid rgba(201, 154, 54, 0.5)',
          color: '#F0E5D0',
        }}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 pb-5 mb-6 border-b border-[#C99A36]/25">
          <div>
            <p className="text-xs font-medium mb-1" style={{ color: '#E0B758' }}>
              {project.shelfCategory} · {project.status} · {project.year}
            </p>
            <h2 className="font-display text-2xl md:text-3xl font-bold tracking-wide">
              {project.title}
            </h2>
            <p className="text-sm mt-1" style={{ color: '#BFB29A' }}>
              {project.subtitle}
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close project details"
            className="h-10 w-10 rounded-lg flex items-center justify-center shrink-0 cursor-pointer"
            style={{
              backgroundColor: '#261F1E',
              color: '#F0E5D0',
              border: '1px solid rgba(201, 154, 54, 0.35)',
            }}
          >
            <X size={18} />
          </button>
        </div>

        {/* Screenshot */}
        <div
          className="overflow-hidden rounded-xl mb-6 aspect-[16/9]"
          style={{
            backgroundColor: '#211C1B',
            border: '1px solid rgba(201, 154, 54, 0.25)',
          }}
        >
          <img
            src={project.screenshot}
            alt={project.screenshotAlt}
            referrerPolicy="no-referrer"
            className="h-full w-full object-cover"
          />
        </div>

        {/* Overview & Problem Solved */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
          <div
            className="p-5 rounded-xl"
            style={{
              backgroundColor: '#211C1B',
              border: '1px solid rgba(201, 154, 54, 0.2)',
            }}
          >
            <h3
              className="font-display text-sm font-bold tracking-wide mb-2"
              style={{ color: '#E0B758' }}
            >
              Project Overview
            </h3>
            <p className="text-sm leading-relaxed" style={{ color: '#E2D6BF' }}>
              {project.overview}
            </p>
          </div>

          <div
            className="p-5 rounded-xl"
            style={{
              backgroundColor: '#211C1B',
              border: '1px solid rgba(201, 154, 54, 0.2)',
            }}
          >
            <h3
              className="font-display text-sm font-bold tracking-wide mb-2"
              style={{ color: '#E0B758' }}
            >
              Problem Solved
            </h3>
            <p className="text-sm leading-relaxed" style={{ color: '#E2D6BF' }}>
              {project.problemSolved}
            </p>
          </div>
        </div>

        {/* Features & Learnings */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
          <div>
            <h3
              className="font-display text-sm font-bold tracking-wide mb-3"
              style={{ color: '#E0B758' }}
            >
              Key Features
            </h3>
            <ul className="space-y-2 text-sm" style={{ color: '#E2D6BF' }}>
              {project.features.map((feat) => (
                <li key={feat} className="flex items-start gap-2.5">
                  <span style={{ color: '#C99A36' }} aria-hidden="true">
                    ◆
                  </span>
                  <span>{feat}</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3
              className="font-display text-sm font-bold tracking-wide mb-3"
              style={{ color: '#E0B758' }}
            >
              What I Learned
            </h3>
            <p className="text-sm leading-relaxed mb-4" style={{ color: '#E2D6BF' }}>
              {project.whatILearned}
            </p>

            <h4
              className="font-display text-xs font-bold tracking-wide mb-2"
              style={{ color: '#BFB29A' }}
            >
              Technologies Used
            </h4>
            <p className="text-sm font-medium" style={{ color: '#F0E5D0' }}>
              {project.technologies.join(' · ')}
            </p>
          </div>
        </div>

        {/* Links */}
        <div className="pt-5 flex flex-wrap items-center justify-between gap-4 border-t border-[#C99A36]/25">
          <div className="flex flex-wrap items-center gap-3">
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-semibold"
                style={{
                  backgroundColor: '#261F1E',
                  color: '#F0E5D0',
                  border: '1px solid rgba(201, 154, 54, 0.45)',
                }}
              >
                <span>GitHub Repository</span>
                <ArrowUpRight size={14} aria-hidden="true" />
              </a>
            )}

            {project.liveUrl ? (
              <a
                href={project.liveUrl}
                target={project.liveUrl.startsWith('/') ? undefined : '_blank'}
                rel={project.liveUrl.startsWith('/') ? undefined : 'noopener noreferrer'}
                onClick={project.liveUrl === '/' ? onClose : undefined}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-semibold"
                style={{
                  backgroundColor: '#C99A36',
                  color: '#141110',
                }}
              >
                <span>Open Live Deployment</span>
                <ArrowUpRight size={14} aria-hidden="true" />
              </a>
            ) : (
              <span
                className="text-xs font-medium px-3 py-2 rounded-lg"
                style={{
                  backgroundColor: 'rgba(120, 29, 45, 0.4)',
                  color: '#F0E5D0',
                  border: '1px solid rgba(201, 154, 54, 0.3)',
                }}
              >
                Live deployment pending ({project.status})
              </span>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
