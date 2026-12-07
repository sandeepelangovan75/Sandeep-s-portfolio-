import { useState } from 'react';
import { ArrowLeft, Download, Menu, X } from 'lucide-react';
import { assetConfig } from '../config/assets';
import { primaryNavItems } from '../config/navigation';
import { personalConfig } from '../config/personal';
import type { RoomId } from '../config/rooms';
import { downloadResumePdf } from '../utils/pdfGenerator';

interface TopNavProps {
  activeRoom: RoomId;
  onNavigateRoom: (room: RoomId) => void;
}

export function TopNav({ activeRoom, onNavigateRoom }: TopNavProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleSelect = (roomId: RoomId) => {
    setMobileOpen(false);
    onNavigateRoom(roomId);
  };

  return (
    <>
      <header
        className="fixed top-0 inset-x-0 z-30 h-[68px] px-4 md:px-8 no-print"
        style={{
          backgroundColor: 'rgba(20, 17, 16, 0.92)',
          borderBottom: '1px solid rgba(201, 154, 54, 0.3)',
        }}
      >
        <div className="mx-auto flex h-full max-w-[1320px] items-center justify-between gap-6">
          {/* Zone 1: Crest + Single-line Brand Title */}
          <button
            type="button"
            onClick={() => handleSelect('estate')}
            className="flex items-center gap-3 whitespace-nowrap shrink-0 cursor-pointer"
          >
            <img
              src={assetConfig.icons.crest}
              alt=""
              className="h-8 w-8 rounded-md"
              aria-hidden="true"
            />
            <span
              className="font-display text-base md:text-lg font-bold tracking-wider"
              style={{ color: '#F0E5D0' }}
            >
              {personalConfig.shortBrand}
            </span>
          </button>

          {/* Zone 2: 5 Concise Navigation Links */}
          <nav
            aria-label="Estate rooms"
            className="hidden md:flex items-center gap-6 text-sm font-medium"
          >
            {primaryNavItems.map((item) => {
              const isActive = activeRoom === item.roomId;
              return (
                <button
                  key={item.roomId}
                  type="button"
                  onClick={() => handleSelect(item.roomId)}
                  aria-current={isActive ? 'page' : undefined}
                  className="px-2.5 py-1.5 whitespace-nowrap shrink-0 cursor-pointer transition-colors"
                  style={{
                    color: isActive ? '#E0B758' : '#CFC2AB',
                    borderBottom: isActive
                      ? '2px solid #C99A36'
                      : '2px solid transparent',
                  }}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Zone 3: 1 Contextual Primary Action + Mobile Trigger */}
          <div className="flex items-center gap-3 shrink-0">
            {activeRoom !== 'estate' ? (
              <button
                type="button"
                onClick={() => handleSelect('estate')}
                className="hidden md:inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold rounded-lg whitespace-nowrap shrink-0 cursor-pointer transition-colors"
                style={{
                  backgroundColor: '#781D2D',
                  color: '#F0E5D0',
                  border: '1px solid rgba(201, 154, 54, 0.55)',
                }}
              >
                <ArrowLeft size={14} aria-hidden="true" />
                <span>Return to Estate</span>
              </button>
            ) : (
              <button
                type="button"
                onClick={downloadResumePdf}
                className="hidden md:inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold rounded-lg whitespace-nowrap shrink-0 cursor-pointer transition-colors"
                style={{
                  backgroundColor: '#C99A36',
                  color: '#141110',
                }}
              >
                <Download size={14} aria-hidden="true" />
                <span>Download Resume</span>
              </button>
            )}

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="inline-flex md:hidden items-center justify-center h-11 w-11 rounded-lg cursor-pointer"
              style={{
                backgroundColor: '#211C1B',
                color: '#F0E5D0',
                border: '1px solid rgba(201, 154, 54, 0.4)',
              }}
            >
              {mobileOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div
          className="fixed inset-x-0 top-[68px] bottom-0 z-40 md:hidden p-5 overflow-y-auto no-print"
          style={{
            backgroundColor: 'rgba(20, 17, 16, 0.98)',
            borderTop: '1px solid rgba(201, 154, 54, 0.25)',
          }}
          role="dialog"
          aria-label="Mobile room navigation"
        >
          <div className="flex flex-col gap-2">
            {primaryNavItems.map((item) => {
              const isActive = activeRoom === item.roomId;
              return (
                <button
                  key={item.roomId}
                  type="button"
                  onClick={() => handleSelect(item.roomId)}
                  className="flex items-center justify-between px-4 py-3.5 rounded-xl text-left text-base font-medium min-h-[44px] cursor-pointer"
                  style={{
                    backgroundColor: isActive ? '#2A1D1F' : 'transparent',
                    color: isActive ? '#E0B758' : '#F0E5D0',
                    border: isActive
                      ? '1px solid rgba(201, 154, 54, 0.45)'
                      : '1px solid transparent',
                  }}
                >
                  <span>{item.label}</span>
                </button>
              );
            })}
          </div>

          <div
            className="mt-6 pt-6 flex flex-col gap-3"
            style={{ borderTop: '1px solid rgba(201, 154, 54, 0.2)' }}
          >
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                downloadResumePdf();
              }}
              className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl text-sm font-semibold cursor-pointer"
              style={{
                backgroundColor: '#C99A36',
                color: '#141110',
              }}
            >
              <Download size={16} aria-hidden="true" />
              <span>Download Resume PDF</span>
            </button>
          </div>
        </div>
      )}
    </>
  );
}
