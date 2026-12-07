import { Box, ChevronDown, ChevronUp, Image, PanelBottomOpen } from 'lucide-react';
import { roomOrder, roomSpecs, type RoomId } from '../config/rooms';

interface BottomDockProps {
  activeRoom: RoomId;
  collapsed: boolean;
  supportsImageStage: boolean;
  useImageStage: boolean;
  onToggleStageMode: () => void;
  onToggleCollapse: () => void;
  onNavigateRoom: (room: RoomId) => void;
  onOpenRoomPanel: () => void;
}

export function BottomDock({
  activeRoom,
  collapsed,
  supportsImageStage,
  useImageStage,
  onToggleStageMode,
  onToggleCollapse,
  onNavigateRoom,
  onOpenRoomPanel,
}: BottomDockProps) {
  const currentSpec = roomSpecs[activeRoom];

  return (
    <div className="fixed bottom-4 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center max-w-[94vw] no-print">
      <button
        type="button"
        onClick={onToggleCollapse}
        className="mb-1.5 inline-flex items-center gap-1.5 px-3 py-1 rounded-md text-[11px] font-medium cursor-pointer"
        style={{
          backgroundColor: 'rgba(20, 17, 16, 0.92)',
          color: '#E0B758',
          border: '1px solid rgba(201, 154, 54, 0.4)',
        }}
      >
        {collapsed ? (
          <>
            <ChevronUp size={13} aria-hidden="true" />
            <span>Show Controls</span>
          </>
        ) : (
          <>
            <ChevronDown size={13} aria-hidden="true" />
            <span>Hide Controls</span>
          </>
        )}
      </button>

      {!collapsed && (
        <div
          className="flex flex-wrap items-center justify-center gap-1.5 p-1.5 rounded-xl shadow-2xl"
          style={{
            backgroundColor: 'rgba(20, 17, 16, 0.94)',
            border: '1px solid rgba(201, 154, 54, 0.42)',
          }}
        >
          <div className="flex flex-wrap items-center justify-center gap-1">
            {roomOrder.map((id) => {
              const spec = roomSpecs[id];
              const isActive = activeRoom === id;
              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => onNavigateRoom(id)}
                  className="px-3 py-2 rounded-lg text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer transition-colors"
                  style={{
                    backgroundColor: isActive ? '#C99A36' : 'transparent',
                    color: isActive ? '#141110' : '#E5D8C1',
                  }}
                >
                  {spec.shortLabel}
                </button>
              );
            })}
          </div>

          <span
            className="hidden sm:inline-block h-5 w-px mx-1"
            style={{ backgroundColor: 'rgba(201, 154, 54, 0.3)' }}
            aria-hidden="true"
          />

          {supportsImageStage && (
            <button
              type="button"
              onClick={onToggleStageMode}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer"
              style={{
                backgroundColor: '#211C1B',
                color: '#E0B758',
                border: '1px solid rgba(201, 154, 54, 0.35)',
              }}
            >
              {useImageStage ? (
                <>
                  <Box size={13} aria-hidden="true" />
                  <span>3D Orbit</span>
                </>
              ) : (
                <>
                  <Image size={13} aria-hidden="true" />
                  <span>Visual Stage</span>
                </>
              )}
            </button>
          )}

          <button
            type="button"
            onClick={onOpenRoomPanel}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer"
            style={{
              backgroundColor: '#781D2D',
              color: '#F0E5D0',
              border: '1px solid rgba(201, 154, 54, 0.45)',
            }}
          >
            <PanelBottomOpen size={13} aria-hidden="true" />
            <span>Inspect {currentSpec.shortLabel}</span>
          </button>
        </div>
      )}
    </div>
  );
}
