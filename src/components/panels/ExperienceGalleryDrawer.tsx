import { useMemo, useState } from 'react';
import { Award, X } from 'lucide-react';
import {
  experienceMilestones,
  experienceSectionsOrder,
  type MilestoneItem,
} from '../../data/experience';

interface ExperienceGalleryDrawerProps {
  open: boolean;
  selectedMilestone: MilestoneItem | null;
  onSelectMilestone: (item: MilestoneItem) => void;
  onClose: () => void;
}

export function ExperienceGalleryDrawer({
  open,
  selectedMilestone,
  onSelectMilestone,
  onClose,
}: ExperienceGalleryDrawerProps) {
  const [showEmptyInfo, setShowEmptyInfo] = useState(false);

  // Auto-hide empty categories
  const populatedSections = useMemo(() => {
    return experienceSectionsOrder
      .map((section) => ({
        section,
        items: experienceMilestones.filter((m) => m.section === section),
      }))
      .filter((group) => group.items.length > 0);
  }, []);

  const hiddenSections = useMemo(
    () =>
      experienceSectionsOrder.filter(
        (sec) => !experienceMilestones.some((m) => m.section === sec),
      ),
    [],
  );

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-40 flex items-center justify-center p-4 md:p-8"
      style={{ backgroundColor: 'rgba(10, 8, 8, 0.78)' }}
      role="dialog"
      aria-modal="true"
      aria-label="Achievement Gallery Hallway"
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
              Experience Room · Achievement Gallery
            </p>
            <h2 className="font-display text-2xl md:text-3xl font-bold">
              Milestones & Display Cabinets
            </h2>
            <p className="text-sm mt-1" style={{ color: '#BFB29A' }}>
              Empty categories are automatically hidden until verified entries are added in src/data/experience.ts.
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close Achievement Gallery drawer"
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

        {/* Highlighted Selected Milestone Detail */}
        {selectedMilestone && (
          <div
            className="p-5 rounded-xl mb-6"
            style={{
              backgroundColor: 'rgba(120, 29, 45, 0.28)',
              border: '1px solid #C99A36',
            }}
          >
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs mb-1.5" style={{ color: '#E0B758' }}>
              <span>
                {selectedMilestone.section} · {selectedMilestone.organization}
              </span>
              <span className="font-mono-tabular">{selectedMilestone.period}</span>
            </div>
            <h3 className="font-display text-xl font-bold mb-2">
              {selectedMilestone.title}
            </h3>
            <p className="text-sm leading-relaxed mb-3" style={{ color: '#F0E5D0' }}>
              {selectedMilestone.summary}
            </p>
            <ul className="space-y-1.5 text-sm" style={{ color: '#E2D6BF' }}>
              {selectedMilestone.highlights.map((h) => (
                <li key={h} className="flex items-start gap-2">
                  <span style={{ color: '#C99A36' }} aria-hidden="true">◆</span>
                  <span>{h}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Populated Sections */}
        <div className="space-y-6">
          {populatedSections.map((group) => (
            <section key={group.section}>
              <h3
                className="font-display text-base font-bold mb-3 pb-1.5 border-b border-[#C99A36]/20"
                style={{ color: '#E0B758' }}
              >
                {group.section}
              </h3>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {group.items.map((item) => {
                  const isSelected = selectedMilestone?.id === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => onSelectMilestone(item)}
                      className="text-left p-4 rounded-xl cursor-pointer transition-colors"
                      style={{
                        backgroundColor: '#211C1B',
                        border: isSelected
                          ? '1px solid #C99A36'
                          : '1px solid rgba(201, 154, 54, 0.22)',
                      }}
                    >
                      <div className="flex items-center justify-between gap-2 text-xs mb-1" style={{ color: '#BFB29A' }}>
                        <span>{item.organization}</span>
                        <Award size={13} style={{ color: '#C99A36' }} aria-hidden="true" />
                      </div>
                      <h4 className="font-display text-sm font-bold text-[#F0E5D0] mb-1">
                        {item.title}
                      </h4>
                      <p className="font-mono-tabular text-[11px]" style={{ color: '#E0B758' }}>
                        {item.period}
                      </p>
                    </button>
                  );
                })}
              </div>
            </section>
          ))}
        </div>

        {/* Transparent Auto-Hidden Sections Toggle */}
        {hiddenSections.length > 0 && (
          <div className="mt-6 pt-4 border-t border-[#C99A36]/20 flex flex-wrap items-center justify-between gap-3 text-xs">
            <span style={{ color: '#BFB29A' }}>
              {hiddenSections.length} empty sections hidden automatically
            </span>
            <button
              type="button"
              onClick={() => setShowEmptyInfo((v) => !v)}
              className="underline underline-offset-4 cursor-pointer"
              style={{ color: '#E0B758' }}
            >
              {showEmptyInfo ? 'Hide list' : 'View hidden section names'}
            </button>
            {showEmptyInfo && (
              <p className="w-full text-xs" style={{ color: '#BFB29A' }}>
                Hidden until populated: {hiddenSections.join(' · ')}
              </p>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
