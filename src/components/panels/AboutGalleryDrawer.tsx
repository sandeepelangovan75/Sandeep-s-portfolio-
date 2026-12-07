import { X } from 'lucide-react';
import { personalConfig } from '../../config/personal';
import type { AboutFocusSection } from '../../three/scenes/AboutGalleryScene';

interface AboutGalleryDrawerProps {
  open: boolean;
  focusSection: AboutFocusSection;
  onChangeSection: (section: AboutFocusSection) => void;
  onClose: () => void;
}

export function AboutGalleryDrawer({
  open,
  focusSection,
  onChangeSection,
  onClose,
}: AboutGalleryDrawerProps) {
  if (!open) return null;

  const tabs: { id: AboutFocusSection; label: string }[] = [
    { id: 'overview', label: 'About & Interests' },
    { id: 'education', label: 'Education' },
    { id: 'journey', label: 'Technical Journey' },
    { id: 'philosophy', label: 'Goals & Philosophy' },
  ];

  return (
    <div
      className="fixed inset-0 z-40 flex items-center justify-center p-4 md:p-8"
      style={{ backgroundColor: 'rgba(10, 8, 8, 0.78)' }}
      role="dialog"
      aria-modal="true"
      aria-label="Personal Gallery Details"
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
              About Room · Personal Gallery
            </p>
            <h2 className="font-display text-2xl md:text-3xl font-bold">
              {personalConfig.owner}
            </h2>
            <p className="text-sm mt-1" style={{ color: '#BFB29A' }}>
              {personalConfig.subtitle}
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close Personal Gallery drawer"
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

        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
          {/* Framed Personal Photograph (Replaceable via public/assets/images/about-portrait.jpg) */}
          <div className="md:col-span-4">
            <div
              className="p-2 rounded-xl"
              style={{
                backgroundColor: '#211C1B',
                border: '2px solid #C99A36',
              }}
            >
              <div className="aspect-[4/5] overflow-hidden rounded-lg bg-[#141110]">
                <img
                  src={personalConfig.portraitImage}
                  alt={personalConfig.owner}
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover"
                />
              </div>
              <p
                className="mt-2 text-center text-xs font-medium"
                style={{ color: '#E0B758' }}
              >
                {personalConfig.owner}
              </p>
            </div>
          </div>

          {/* Interactive Gallery Tabs & Content */}
          <div className="md:col-span-8">
            <div className="flex flex-wrap gap-1.5 p-1 rounded-xl mb-6 bg-[#211C1B] border border-[#C99A36]/25">
              {tabs.map((tab) => {
                const active = focusSection === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => onChangeSection(tab.id)}
                    className="px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer"
                    style={{
                      backgroundColor: active ? '#C99A36' : 'transparent',
                      color: active ? '#141110' : '#CFC2AB',
                    }}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>

            {focusSection === 'overview' && (
              <div className="space-y-4 text-sm md:text-base leading-relaxed" style={{ color: '#E2D6BF' }}>
                <p className="font-medium text-[#F0E5D0]">{personalConfig.introduction}</p>
                {personalConfig.aboutMe.map((p, idx) => (
                  <p key={idx}>{p}</p>
                ))}
                <div className="pt-4 border-t border-[#C99A36]/20">
                  <h3 className="font-display text-sm font-bold mb-2" style={{ color: '#E0B758' }}>
                    Personal Interests
                  </h3>
                  <ul className="space-y-1.5 text-sm">
                    {personalConfig.personalInterests.map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <span style={{ color: '#C99A36' }} aria-hidden="true">◆</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            )}

            {focusSection === 'education' && (
              <div className="space-y-4 text-sm md:text-base leading-relaxed" style={{ color: '#E2D6BF' }}>
                <h3 className="font-display text-lg font-bold" style={{ color: '#E0B758' }}>
                  Education
                </h3>
                <p>{personalConfig.educationSummary}</p>
              </div>
            )}

            {focusSection === 'journey' && (
              <div className="space-y-4 text-sm md:text-base leading-relaxed" style={{ color: '#E2D6BF' }}>
                <h3 className="font-display text-lg font-bold" style={{ color: '#E0B758' }}>
                  Technical Journey
                </h3>
                <p>{personalConfig.technicalJourney}</p>
              </div>
            )}

            {focusSection === 'philosophy' && (
              <div className="space-y-5 text-sm md:text-base leading-relaxed" style={{ color: '#E2D6BF' }}>
                <div>
                  <h3 className="font-display text-lg font-bold mb-2" style={{ color: '#E0B758' }}>
                    Career Goals
                  </h3>
                  <p>{personalConfig.careerGoals}</p>
                </div>
                <div className="pt-4 border-t border-[#C99A36]/20">
                  <h3 className="font-display text-lg font-bold mb-2" style={{ color: '#E0B758' }}>
                    Personal Philosophy
                  </h3>
                  <p className="italic text-[#F0E5D0]">{personalConfig.personalPhilosophy}</p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
