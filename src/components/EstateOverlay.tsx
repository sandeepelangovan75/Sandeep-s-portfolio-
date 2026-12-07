import { Code2, Compass, Download, Mail, Trophy, User } from 'lucide-react';
import { personalConfig } from '../config/personal';
import type { RoomId } from '../config/rooms';
import { downloadResumePdf } from '../utils/pdfGenerator';

interface EstateOverlayProps {
  onNavigateRoom: (room: RoomId) => void;
  visible: boolean;
}

export function EstateOverlay({ onNavigateRoom, visible }: EstateOverlayProps) {
  if (!visible) return null;

  const quickRooms: {
    roomId: RoomId;
    title: string;
    subtitle: string;
    icon: typeof User;
  }[] = [
    {
      roomId: 'about',
      title: 'About Me',
      subtitle: 'Personal Gallery',
      icon: User,
    },
    {
      roomId: 'projects',
      title: 'My Projects',
      subtitle: 'HELIO-DRAKON Library',
      icon: Code2,
    },
    {
      roomId: 'experience',
      title: 'My Experience',
      subtitle: 'Achievement Hallway',
      icon: Trophy,
    },
    {
      roomId: 'command',
      title: 'Contact & Skills',
      subtitle: 'Command Chamber',
      icon: Mail,
    },
  ];

  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-[76px] z-10 px-4 md:px-8 no-print">
      <div className="mx-auto max-w-[1100px] flex flex-col items-center text-center">
        {/* Title & Tagline */}
        <div
          className="pointer-events-auto px-6 py-4 rounded-2xl mb-4"
          style={{
            backgroundColor: 'rgba(20, 17, 16, 0.86)',
            border: '1px solid rgba(201, 154, 54, 0.35)',
          }}
        >
          <p
            className="text-[11px] font-semibold tracking-[0.2em] uppercase mb-1"
            style={{ color: '#E0B758' }}
          >
            {personalConfig.estateName} · {personalConfig.owner}
          </p>
          <h1
            className="font-display text-2xl sm:text-3xl md:text-4xl font-bold tracking-wide mb-1.5"
            style={{ color: '#F0E5D0' }}
          >
            {personalConfig.brandName}
          </h1>
          <p
            className="text-xs sm:text-sm mb-4"
            style={{ color: '#D6C9B2' }}
          >
            {personalConfig.tagline}
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={() => onNavigateRoom('projects')}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-semibold cursor-pointer"
              style={{
                backgroundColor: '#781D2D',
                color: '#F0E5D0',
                border: '1px solid rgba(201, 154, 54, 0.6)',
              }}
            >
              <Compass size={14} aria-hidden="true" />
              <span>Explore My World</span>
            </button>

            <button
              type="button"
              onClick={downloadResumePdf}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-semibold cursor-pointer"
              style={{
                backgroundColor: '#211C1B',
                color: '#E0B758',
                border: '1px solid rgba(201, 154, 54, 0.45)',
              }}
            >
              <Download size={14} aria-hidden="true" />
              <span>Download Resume</span>
            </button>
          </div>
        </div>

        {/* 4 Quick Room Cards (Desktop & Tablet) */}
        <div className="pointer-events-auto hidden sm:grid grid-cols-4 gap-3 w-full max-w-[820px]">
          {quickRooms.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.roomId}
                type="button"
                onClick={() => onNavigateRoom(item.roomId)}
                className="p-3 rounded-xl flex flex-col items-center text-center cursor-pointer transition-colors hover:border-[#C99A36]"
                style={{
                  backgroundColor: 'rgba(20, 17, 16, 0.9)',
                  border: '1px solid rgba(201, 154, 54, 0.3)',
                }}
              >
                <Icon size={17} style={{ color: '#C99A36' }} className="mb-1.5" aria-hidden="true" />
                <span className="font-display text-xs font-bold text-[#F0E5D0]">
                  {item.title}
                </span>
                <span className="text-[11px] mt-0.5" style={{ color: '#BFB29A' }}>
                  {item.subtitle}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
