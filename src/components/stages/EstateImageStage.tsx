import { useState, type MouseEvent } from 'react';
import {
  ArrowUpRight,
  Box,
  Code2,
  Compass,
  Download,
  Mail,
  Trophy,
  User,
} from 'lucide-react';
import { assetConfig } from '../../config/assets';
import { personalConfig } from '../../config/personal';
import type { RoomId } from '../../config/rooms';
import { siteConfig } from '../../config/site';
import { getCompletedCars, getOngoingProjects, type PortfolioProject } from '../../data/projects';
import { downloadResumePdf } from '../../utils/pdfGenerator';

interface EstateImageStageProps {
  onNavigateRoom: (room: RoomId) => void;
  onSelectProject: (project: PortfolioProject) => void;
  onOpenLibrary: () => void;
  onSwitchTo3D: () => void;
}

export function EstateImageStage({
  onNavigateRoom,
  onSelectProject,
  onOpenLibrary,
  onSwitchTo3D,
}: EstateImageStageProps) {
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [hoveredSpot, setHoveredSpot] = useState<string | null>(null);

  const primaryCar = getCompletedCars()[0];
  const ongoing = getOngoingProjects();

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ x: nx * -8, y: ny * -5 });
  };

  const resetTilt = () => setTilt({ x: 0, y: 0 });

  return (
    <div className="relative h-full w-full overflow-y-auto md:overflow-hidden bg-[#120C0C] pt-[68px] flex flex-col items-center justify-start md:justify-center">
      {/* Desktop & Tablet Exact-Image Interactive Architectural Stage */}
      <div
        className="relative w-full max-w-[1440px] aspect-[16/9] overflow-hidden shadow-2xl"
        onMouseMove={handleMouseMove}
        onMouseLeave={resetTilt}
      >
        <img
          src={assetConfig.images.mansionExterior}
          alt="THE WORLD OF SANDEEP — Sandeep's Estate"
          className="h-full w-full object-cover transition-transform duration-300 ease-out select-none"
          style={{
            transform: `scale(1.02) translate3d(${tilt.x}px, ${tilt.y}px, 0)`,
          }}
        />

        {/* Subtle Top Strip Mask so real TopNav sits seamlessly without double-nav visuals */}
        <div
          className="pointer-events-none absolute inset-x-0 top-0 h-[8%]"
          style={{
            background:
              'linear-gradient(to bottom, rgba(18, 12, 12, 0.92), rgba(18, 12, 12, 0))',
          }}
        />

        {/* Interactive Architectural Hotspots (Desktop/Tablet) */}
        <div className="hidden md:block absolute inset-0">
          {/* Left Wing: PROJECTS GARAGE & Luxury Cars */}
          <button
            type="button"
            onClick={() => (primaryCar ? onSelectProject(primaryCar) : onOpenLibrary())}
            onMouseEnter={() => setHoveredSpot('garage')}
            onMouseLeave={() => setHoveredSpot(null)}
            aria-label="Open Projects Garage and Completed Car Showcase"
            className="absolute left-[4%] top-[34%] w-[26%] h-[25%] rounded-2xl cursor-pointer transition-all"
            style={{
              border:
                hoveredSpot === 'garage'
                  ? '1.5px solid rgba(201, 154, 54, 0.9)'
                  : '1.5px solid transparent',
              backgroundColor:
                hoveredSpot === 'garage'
                  ? 'rgba(201, 154, 54, 0.08)'
                  : 'transparent',
            }}
          >
            {hoveredSpot === 'garage' && (
              <span className="absolute -top-7 left-1/2 -translate-x-1/2 px-2.5 py-1 rounded bg-[#141110]/95 text-[#E0B758] border border-[#C99A36]/60 text-[11px] font-semibold whitespace-nowrap">
                Projects Garage ({ongoing.length} Ongoing · Inspect)
              </span>
            )}
          </button>

          {/* Right Wing: EXPERIENCE GALLERY & Motorcycles */}
          <button
            type="button"
            onClick={() => onNavigateRoom('experience')}
            onMouseEnter={() => setHoveredSpot('experience-wing')}
            onMouseLeave={() => setHoveredSpot(null)}
            aria-label="Enter Experience Gallery"
            className="absolute right-[4%] top-[34%] w-[25%] h-[25%] rounded-2xl cursor-pointer transition-all"
            style={{
              border:
                hoveredSpot === 'experience-wing'
                  ? '1.5px solid rgba(201, 154, 54, 0.9)'
                  : '1.5px solid transparent',
              backgroundColor:
                hoveredSpot === 'experience-wing'
                  ? 'rgba(201, 154, 54, 0.08)'
                  : 'transparent',
            }}
          >
            {hoveredSpot === 'experience-wing' && (
              <span className="absolute -top-7 left-1/2 -translate-x-1/2 px-2.5 py-1 rounded bg-[#141110]/95 text-[#E0B758] border border-[#C99A36]/60 text-[11px] font-semibold whitespace-nowrap">
                Enter Experience Gallery
              </span>
            )}
          </button>

          {/* Central Statue & Grand Entrance */}
          <button
            type="button"
            onClick={() => onNavigateRoom('about')}
            onMouseEnter={() => setHoveredSpot('statue')}
            onMouseLeave={() => setHoveredSpot(null)}
            aria-label="Inspect Sandeep Statue and Open About Gallery"
            className="absolute left-[43%] top-[13%] w-[14%] h-[30%] rounded-2xl cursor-pointer transition-all"
            style={{
              border:
                hoveredSpot === 'statue'
                  ? '1.5px solid rgba(201, 154, 54, 0.9)'
                  : '1.5px solid transparent',
              backgroundColor:
                hoveredSpot === 'statue'
                  ? 'rgba(201, 154, 54, 0.08)'
                  : 'transparent',
            }}
          >
            {hoveredSpot === 'statue' && (
              <span className="absolute -top-7 left-1/2 -translate-x-1/2 px-2.5 py-1 rounded bg-[#141110]/95 text-[#E0B758] border border-[#C99A36]/60 text-[11px] font-semibold whitespace-nowrap">
                Sandeep Elangovan · About Gallery
              </span>
            )}
          </button>

          {/* Explore My World Button Hotspot */}
          <button
            type="button"
            onClick={() => onNavigateRoom('projects')}
            onMouseEnter={() => setHoveredSpot('explore-btn')}
            onMouseLeave={() => setHoveredSpot(null)}
            aria-label="Explore My World — Enter HELIO-DRAKON Royal Library"
            className="absolute left-[36.2%] top-[69.2%] w-[13.6%] h-[6.8%] rounded-lg cursor-pointer transition-all"
            style={{
              border:
                hoveredSpot === 'explore-btn'
                  ? '1.5px solid #E0B758'
                  : '1.5px solid transparent',
              backgroundColor:
                hoveredSpot === 'explore-btn'
                  ? 'rgba(201, 154, 54, 0.14)'
                  : 'transparent',
            }}
          />

          {/* Download Resume Button Hotspot */}
          <button
            type="button"
            onClick={downloadResumePdf}
            onMouseEnter={() => setHoveredSpot('resume-btn')}
            onMouseLeave={() => setHoveredSpot(null)}
            aria-label="Download Resume PDF"
            className="absolute left-[50.4%] top-[69.2%] w-[13.6%] h-[6.8%] rounded-lg cursor-pointer transition-all"
            style={{
              border:
                hoveredSpot === 'resume-btn'
                  ? '1.5px solid #E0B758'
                  : '1.5px solid transparent',
              backgroundColor:
                hoveredSpot === 'resume-btn'
                  ? 'rgba(201, 154, 54, 0.14)'
                  : 'transparent',
            }}
          />

          {/* Bottom 4 Gold-Framed Room Cards aligned over the image cards */}
          <button
            type="button"
            onClick={() => onNavigateRoom('about')}
            aria-label="About Me"
            className="absolute left-[17.2%] top-[78.2%] w-[14.2%] h-[11.2%] rounded-xl cursor-pointer hover:bg-[#C99A36]/12 hover:ring-1 hover:ring-[#C99A36] transition-all"
          />
          <button
            type="button"
            onClick={() => onNavigateRoom('projects')}
            aria-label="My Projects — Royal Library"
            className="absolute left-[34.6%] top-[78.2%] w-[14.2%] h-[11.2%] rounded-xl cursor-pointer hover:bg-[#C99A36]/12 hover:ring-1 hover:ring-[#C99A36] transition-all"
          />
          <button
            type="button"
            onClick={() => onNavigateRoom('experience')}
            aria-label="My Experience — Achievement Gallery"
            className="absolute left-[51.8%] top-[78.2%] w-[14.2%] h-[11.2%] rounded-xl cursor-pointer hover:bg-[#C99A36]/12 hover:ring-1 hover:ring-[#C99A36] transition-all"
          />
          <button
            type="button"
            onClick={() => onNavigateRoom('command')}
            aria-label="Contact Me — Command Chamber"
            className="absolute left-[69.0%] top-[78.2%] w-[14.2%] h-[11.2%] rounded-xl cursor-pointer hover:bg-[#C99A36]/12 hover:ring-1 hover:ring-[#C99A36] transition-all"
          />

          {/* Bottom-Right Social Icon Hotspots */}
          <a
            href={siteConfig.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub Profile"
            className="absolute right-[8.7%] bottom-[1.4%] w-[2.1%] h-[3.8%] rounded-full hover:ring-1 hover:ring-[#E0B758]"
          />
          <a
            href={siteConfig.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn Profile"
            className="absolute right-[6.2%] bottom-[1.4%] w-[2.1%] h-[3.8%] rounded-full hover:ring-1 hover:ring-[#E0B758]"
          />
          <a
            href={`mailto:${siteConfig.email}`}
            aria-label="Email Sandeep Elangovan"
            className="absolute right-[1.2%] bottom-[1.4%] w-[2.1%] h-[3.8%] rounded-full hover:ring-1 hover:ring-[#E0B758]"
          />

          {/* Subtle Floating 3D Mode Pill in Top-Right below Nav */}
          <button
            type="button"
            onClick={onSwitchTo3D}
            className="absolute top-[11%] right-4 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer transition-colors"
            style={{
              backgroundColor: 'rgba(20, 17, 16, 0.88)',
              color: '#E0B758',
              border: '1px solid rgba(201, 154, 54, 0.45)',
            }}
          >
            <Box size={13} aria-hidden="true" />
            <span>3D Orbit Mode</span>
          </button>
        </div>
      </div>

      {/* Mobile Touch-Friendly Controls Panel Below Image */}
      <div className="md:hidden w-full px-4 py-5 pb-24 space-y-4">
        <div className="text-center">
          <p className="text-xs font-semibold tracking-widest uppercase text-[#E0B758]">
            {personalConfig.estateName}
          </p>
          <p className="text-xs mt-1 text-[#BFB29A]">{personalConfig.tagline}</p>
        </div>

        <div className="grid grid-cols-2 gap-2.5">
          <button
            type="button"
            onClick={() => onNavigateRoom('projects')}
            className="flex items-center justify-center gap-2 py-3 px-3 rounded-xl text-xs font-semibold bg-[#781D2D] text-[#F0E5D0] border border-[#C99A36]/50 cursor-pointer"
          >
            <Compass size={14} />
            <span>Explore My World</span>
          </button>
          <button
            type="button"
            onClick={downloadResumePdf}
            className="flex items-center justify-center gap-2 py-3 px-3 rounded-xl text-xs font-semibold bg-[#C99A36] text-[#141110] cursor-pointer"
          >
            <Download size={14} />
            <span>Download Resume</span>
          </button>
        </div>

        <div className="grid grid-cols-2 gap-2.5">
          {[
            { room: 'about' as RoomId, label: 'About Me', icon: User },
            { room: 'projects' as RoomId, label: 'My Projects', icon: Code2 },
            { room: 'experience' as RoomId, label: 'My Experience', icon: Trophy },
            { room: 'command' as RoomId, label: 'Command Chamber', icon: Mail },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.room}
                type="button"
                onClick={() => onNavigateRoom(item.room)}
                className="flex items-center gap-2.5 p-3.5 rounded-xl bg-[#1B1615] border border-[#C99A36]/30 text-left text-xs font-semibold text-[#F0E5D0] cursor-pointer"
              >
                <Icon size={15} className="text-[#C99A36] shrink-0" />
                <span>{item.label}</span>
              </button>
            );
          })}
        </div>

        <button
          type="button"
          onClick={onSwitchTo3D}
          className="w-full flex items-center justify-center gap-2 py-3 rounded-xl text-xs font-semibold bg-[#211C1B] text-[#E0B758] border border-[#C99A36]/40 cursor-pointer"
        >
          <Box size={14} />
          <span>Switch to Interactive 3D Estate</span>
        </button>

        <div className="flex items-center justify-center gap-5 pt-2 text-xs text-[#BFB29A]">
          <a
            href={siteConfig.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1"
          >
            <span>GitHub</span>
            <ArrowUpRight size={12} />
          </a>
          <a
            href={siteConfig.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1"
          >
            <span>LinkedIn</span>
            <ArrowUpRight size={12} />
          </a>
          <a href={`mailto:${siteConfig.email}`} className="inline-flex items-center gap-1">
            <span>Email</span>
            <ArrowUpRight size={12} />
          </a>
        </div>
      </div>
    </div>
  );
}
