import { useState, type MouseEvent } from 'react';
import { Box, Cpu, Download, Mail, User } from 'lucide-react';
import { assetConfig } from '../../config/assets';
import type { CommandComputerId } from '../../three/scenes/CommandChamberScene';
import { downloadResumePdf } from '../../utils/pdfGenerator';

interface CommandImageStageProps {
  onSelectComputer: (computer: CommandComputerId) => void;
  onSwitchTo3D: () => void;
}

export function CommandImageStage({
  onSelectComputer,
  onSwitchTo3D,
}: CommandImageStageProps) {
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [hoveredMonitor, setHoveredMonitor] = useState<string | null>(null);

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ x: nx * -7, y: ny * -5 });
  };

  return (
    <div className="relative h-full w-full overflow-y-auto md:overflow-hidden bg-[#0E0B0B] pt-[68px] flex flex-col items-center justify-start md:justify-center">
      {/* Command Chamber Image Stage */}
      <div
        className="relative w-full max-w-[1120px] aspect-[4/3] md:aspect-[16/10] max-h-[calc(100vh-140px)] overflow-hidden rounded-none md:rounded-2xl border-y md:border border-[#781D2D]/60 shadow-2xl"
        onMouseMove={handleMouseMove}
        onMouseLeave={() => setTilt({ x: 0, y: 0 })}
      >
        <img
          src={assetConfig.images.technologyRoom}
          alt="First Floor — Command Chamber"
          className="h-full w-full object-cover object-center transition-transform duration-300 ease-out select-none"
          style={{
            transform: `scale(1.03) translate3d(${tilt.x}px, ${tilt.y}px, 0)`,
          }}
        />

        {/* Atmospheric Scrim */}
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'linear-gradient(to top, rgba(14, 11, 11, 0.72) 0%, rgba(14, 11, 11, 0.08) 45%, rgba(14, 11, 11, 0.45) 100%)',
          }}
        />

        {/* Room Title Badge */}
        <div className="absolute top-4 left-4 px-3.5 py-2 rounded-xl bg-[#141110]/90 border border-[#C99A36]/40">
          <p className="text-[11px] font-semibold text-[#E0B758]">
            First Floor · Command Chamber
          </p>
          <p className="text-xs text-[#F0E5D0]">
            Click any monitor to open Identity, Contact, or Technical Arsenal
          </p>
        </div>

        <button
          type="button"
          onClick={onSwitchTo3D}
          className="hidden md:inline-flex absolute top-4 right-4 items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer bg-[#141110]/90 text-[#E0B758] border border-[#C99A36]/45"
        >
          <Box size={13} aria-hidden="true" />
          <span>3D Orbit Mode</span>
        </button>

        {/* Interactive Monitor Hotspots (Desktop) */}
        <div className="hidden md:block absolute inset-0">
          {/* Left Monitor: Identity & Photo */}
          <button
            type="button"
            onClick={() => onSelectComputer('computer-01')}
            onMouseEnter={() => setHoveredMonitor('left')}
            onMouseLeave={() => setHoveredMonitor(null)}
            aria-label="Open Computer 01 Personal Identity"
            className="absolute left-[11%] top-[28%] w-[20%] h-[25%] rounded-lg cursor-pointer transition-all"
            style={{
              border:
                hoveredMonitor === 'left'
                  ? '2px solid #E0B758'
                  : '1px solid rgba(201, 154, 54, 0.25)',
              backgroundColor:
                hoveredMonitor === 'left'
                  ? 'rgba(120, 29, 45, 0.28)'
                  : 'rgba(120, 29, 45, 0.06)',
            }}
          >
            <span className="absolute bottom-2 inset-x-2 px-2 py-1 rounded bg-[#141110]/90 text-[#F0E5D0] text-[11px] font-semibold">
              Identity & Photo
            </span>
          </button>

          {/* Center Ultrawide Monitor: Contact & Resume */}
          <button
            type="button"
            onClick={() => onSelectComputer('computer-01')}
            onMouseEnter={() => setHoveredMonitor('center')}
            onMouseLeave={() => setHoveredMonitor(null)}
            aria-label="Open Computer 01 Contact Form and Resume"
            className="absolute left-[32%] top-[28%] w-[38%] h-[25%] rounded-lg cursor-pointer transition-all"
            style={{
              border:
                hoveredMonitor === 'center'
                  ? '2px solid #E0B758'
                  : '1px solid rgba(201, 154, 54, 0.35)',
              backgroundColor:
                hoveredMonitor === 'center'
                  ? 'rgba(201, 154, 54, 0.16)'
                  : 'rgba(20, 17, 16, 0.1)',
            }}
          >
            <span className="inline-block px-3 py-1.5 rounded bg-[#781D2D]/95 border border-[#C99A36]/60 text-[#F0E5D0] text-xs font-semibold">
              Computer 01 · Contact & Resume
            </span>
          </button>

          {/* Right Monitor: Computer 02 Technical Arsenal */}
          <button
            type="button"
            onClick={() => onSelectComputer('computer-02')}
            onMouseEnter={() => setHoveredMonitor('right')}
            onMouseLeave={() => setHoveredMonitor(null)}
            aria-label="Open Computer 02 Technical Arsenal Dashboard"
            className="absolute left-[72%] top-[28%] w-[20%] h-[25%] rounded-lg cursor-pointer transition-all"
            style={{
              border:
                hoveredMonitor === 'right'
                  ? '2px solid #E0B758'
                  : '1px solid rgba(201, 154, 54, 0.25)',
              backgroundColor:
                hoveredMonitor === 'right'
                  ? 'rgba(201, 154, 54, 0.22)'
                  : 'rgba(120, 29, 45, 0.06)',
            }}
          >
            <span className="absolute bottom-2 inset-x-2 px-2 py-1 rounded bg-[#141110]/90 text-[#E0B758] text-[11px] font-semibold">
              Computer 02 · Skills
            </span>
          </button>
        </div>

        {/* Desktop Quick Action Strip */}
        <div className="hidden md:flex absolute bottom-4 inset-x-4 items-center justify-center gap-3">
          <button
            type="button"
            onClick={() => onSelectComputer('computer-01')}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-semibold bg-[#781D2D] text-[#F0E5D0] border border-[#C99A36]/60 cursor-pointer"
          >
            <Mail size={14} />
            <span>Computer 01 · Contact & Identity</span>
          </button>
          <button
            type="button"
            onClick={() => onSelectComputer('computer-02')}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-semibold bg-[#C99A36] text-[#141110] cursor-pointer"
          >
            <Cpu size={14} />
            <span>Computer 02 · Technical Arsenal</span>
          </button>
          <button
            type="button"
            onClick={downloadResumePdf}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-semibold bg-[#141110]/95 text-[#E0B758] border border-[#C99A36]/45 cursor-pointer"
          >
            <Download size={14} />
            <span>Download Resume</span>
          </button>
        </div>
      </div>

      {/* Mobile Action Stack */}
      <div className="md:hidden w-full px-4 py-5 pb-24 space-y-2.5">
        <button
          type="button"
          onClick={() => onSelectComputer('computer-01')}
          className="w-full flex items-center justify-center gap-2 py-3 rounded-xl text-xs font-semibold bg-[#781D2D] text-[#F0E5D0] border border-[#C99A36]/50 cursor-pointer"
        >
          <User size={14} />
          <span>Computer 01 · Identity & Contact</span>
        </button>
        <button
          type="button"
          onClick={() => onSelectComputer('computer-02')}
          className="w-full flex items-center justify-center gap-2 py-3 rounded-xl text-xs font-semibold bg-[#C99A36] text-[#141110] cursor-pointer"
        >
          <Cpu size={14} />
          <span>Computer 02 · Technical Arsenal</span>
        </button>
        <button
          type="button"
          onClick={onSwitchTo3D}
          className="w-full flex items-center justify-center gap-2 py-3 rounded-xl text-xs font-semibold bg-[#211C1B] text-[#E0B758] border border-[#C99A36]/40 cursor-pointer"
        >
          <Box size={14} />
          <span>Switch to 3D Orbit Mode</span>
        </button>
      </div>
    </div>
  );
}
