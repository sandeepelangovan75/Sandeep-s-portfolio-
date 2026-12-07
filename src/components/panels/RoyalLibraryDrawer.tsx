import { useMemo, useState } from 'react';
import { BookOpen, X } from 'lucide-react';
import {
  portfolioProjects,
  shelfCategories,
  type PortfolioProject,
  type ProjectShelfCategory,
} from '../../data/projects';

interface RoyalLibraryDrawerProps {
  open: boolean;
  onSelectProject: (project: PortfolioProject) => void;
  onClose: () => void;
}

export function RoyalLibraryDrawer({
  open,
  onSelectProject,
  onClose,
}: RoyalLibraryDrawerProps) {
  const [selectedShelf, setSelectedShelf] = useState<'All' | ProjectShelfCategory>('All');

  const filtered = useMemo(() => {
    if (selectedShelf === 'All') return portfolioProjects;
    return portfolioProjects.filter((p) => p.shelfCategory === selectedShelf);
  }, [selectedShelf]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-40 flex items-center justify-center p-4 md:p-8"
      style={{ backgroundColor: 'rgba(10, 8, 8, 0.78)' }}
      role="dialog"
      aria-modal="true"
      aria-label="HELIO-DRAKON Royal Library Index"
      onClick={onClose}
    >
      <div
        className="luxury-scroll max-w-4xl w-full max-h-[86vh] overflow-y-auto rounded-2xl p-6 md:p-8"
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
              Project Room · Royal Library
            </p>
            <h2 className="font-display text-2xl md:text-3xl font-bold tracking-wide">
              HELIO-DRAKON Archive
            </h2>
            <p className="text-sm mt-1" style={{ color: '#BFB29A' }}>
              Select any volume from the bookshelves—or click 3D books directly in the library—to inspect architecture, stack, and outcomes.
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close Royal Library drawer"
            className="h-10 w-10 rounded-lg flex items-center justify-center cursor-pointer"
            style={{
              backgroundColor: '#261F1E',
              color: '#F0E5D0',
              border: '1px solid rgba(201, 154, 54, 0.35)',
            }}
          >
            <X size={18} />
          </button>
        </div>

        {/* Shelf Category Filter */}
        <div className="flex flex-wrap gap-1.5 p-1 rounded-xl mb-6 w-fit bg-[#211C1B] border border-[#C99A36]/25">
          {(['All', ...shelfCategories] as const).map((cat) => {
            const active = selectedShelf === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedShelf(cat)}
                className="px-3.5 py-1.5 rounded-lg text-xs font-semibold cursor-pointer"
                style={{
                  backgroundColor: active ? '#C99A36' : 'transparent',
                  color: active ? '#141110' : '#CFC2AB',
                }}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {filtered.length === 0 ? (
          <div className="p-8 rounded-xl text-center bg-[#211C1B] border border-[#C99A36]/20">
            <p className="text-sm" style={{ color: '#BFB29A' }}>
              No volumes shelved under {selectedShelf} yet. Add entries in src/data/projects.ts to populate this shelf automatically.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {filtered.map((project) => (
              <button
                key={project.id}
                type="button"
                onClick={() => onSelectProject(project)}
                className="text-left p-5 rounded-xl transition-colors cursor-pointer hover:border-[#C99A36]"
                style={{
                  backgroundColor: '#211C1B',
                  border: '1px solid rgba(201, 154, 54, 0.25)',
                }}
              >
                <div className="flex items-center justify-between gap-2 text-xs mb-2" style={{ color: '#E0B758' }}>
                  <span>
                    {project.shelfCategory} · {project.status}
                  </span>
                  <BookOpen size={14} aria-hidden="true" />
                </div>
                <h3 className="font-display text-lg font-bold text-[#F0E5D0] mb-1">
                  {project.title}
                </h3>
                <p className="text-xs font-medium mb-2" style={{ color: '#C99A36' }}>
                  {project.subtitle}
                </p>
                <p className="text-xs leading-relaxed mb-3" style={{ color: '#BFB29A' }}>
                  {project.overview}
                </p>
                <p className="text-[11px] font-medium" style={{ color: '#E2D6BF' }}>
                  {project.technologies.join(' · ')}
                </p>
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
