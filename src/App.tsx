import { useEffect, useState } from 'react';
import { roomSpecs, type RoomId } from './config/rooms';
import type { PortfolioProject } from './data/projects';
import type { MilestoneItem } from './data/experience';
import { MansionStage } from './three/MansionStage';
import type { CameraFocusTarget } from './three/CameraRig';
import type { AboutFocusSection } from './three/scenes/AboutGalleryScene';
import type { CommandComputerId } from './three/scenes/CommandChamberScene';
import { TopNav } from './components/TopNav';
import { BottomDock } from './components/BottomDock';
import { EstateOverlay } from './components/EstateOverlay';
import { EstateImageStage } from './components/stages/EstateImageStage';
import { CommandImageStage } from './components/stages/CommandImageStage';
import { ProjectDetailModal } from './components/panels/ProjectDetailModal';
import { AboutGalleryDrawer } from './components/panels/AboutGalleryDrawer';
import { RoyalLibraryDrawer } from './components/panels/RoyalLibraryDrawer';
import { ExperienceGalleryDrawer } from './components/panels/ExperienceGalleryDrawer';
import { CommandChamberDrawer } from './components/panels/CommandChamberDrawer';

function roomFromHash(): RoomId {
  if (typeof window === 'undefined') return 'estate';
  const h = window.location.hash.replace('#', '');
  if (h === 'about') return 'about';
  if (h === 'projects') return 'projects';
  if (h === 'experience') return 'experience';
  if (h === 'contact' || h === 'command') return 'command';
  return 'estate';
}

export default function App() {
  const [activeRoom, setActiveRoom] = useState<RoomId>(roomFromHash);
  const [customFocus, setCustomFocus] = useState<CameraFocusTarget | null>(null);
  const [hudCollapsed, setHudCollapsed] = useState(false);

  // Default to the exact supplied visual stage on Estate & Command Chamber, with 1-click 3D Orbit toggle
  const [stageModeByRoom, setStageModeByRoom] = useState<
    Record<'estate' | 'command', 'image' | '3d'>
  >({
    estate: 'image',
    command: 'image',
  });

  // Room & Detail Modal States
  const [selectedProject, setSelectedProject] = useState<PortfolioProject | null>(null);
  const [aboutDrawerOpen, setAboutDrawerOpen] = useState(false);
  const [aboutSection, setAboutSection] = useState<AboutFocusSection>('overview');
  const [libraryDrawerOpen, setLibraryDrawerOpen] = useState(false);
  const [experienceDrawerOpen, setExperienceDrawerOpen] = useState(false);
  const [selectedMilestone, setSelectedMilestone] = useState<MilestoneItem | null>(null);
  const [commandDrawerOpen, setCommandDrawerOpen] = useState(false);
  const [activeComputer, setActiveComputer] = useState<CommandComputerId>('computer-01');

  useEffect(() => {
    const spec = roomSpecs[activeRoom];
    document.title = `${spec.roomTitle} — THE WORLD OF SANDEEP`;
  }, [activeRoom]);

  useEffect(() => {
    const onHashChange = () => {
      setActiveRoom(roomFromHash());
      setCustomFocus(null);
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const handleNavigateRoom = (room: RoomId) => {
    setActiveRoom(room);
    setCustomFocus(null);
    setAboutDrawerOpen(false);
    setLibraryDrawerOpen(false);
    setExperienceDrawerOpen(false);
    setCommandDrawerOpen(false);

    const hashMap: Record<RoomId, string> = {
      estate: '#estate',
      about: '#about',
      projects: '#projects',
      experience: '#experience',
      command: '#contact',
    };
    if (window.location.hash !== hashMap[room]) {
      window.history.pushState(null, '', hashMap[room]);
    }
  };

  const handleOpenCurrentRoomPanel = () => {
    if (activeRoom === 'estate' || activeRoom === 'projects') {
      setLibraryDrawerOpen(true);
    } else if (activeRoom === 'about') {
      setAboutDrawerOpen(true);
    } else if (activeRoom === 'experience') {
      setExperienceDrawerOpen(true);
    } else if (activeRoom === 'command') {
      setCommandDrawerOpen(true);
    }
  };

  const handleSelectComputer = (computer: CommandComputerId) => {
    setActiveComputer(computer);
    setCommandDrawerOpen(true);
    if (computer === 'computer-01') {
      setCustomFocus({
        position: [-2.0, 2.1, 2.2],
        target: [-2.2, 1.4, -2.0],
      });
    } else {
      setCustomFocus({
        position: [2.4, 2.1, 2.4],
        target: [3.4, 1.4, -1.4],
      });
    }
  };

  const supportsImageStage = activeRoom === 'estate' || activeRoom === 'command';
  const isImageStageActive =
    (activeRoom === 'estate' && stageModeByRoom.estate === 'image') ||
    (activeRoom === 'command' && stageModeByRoom.command === 'image');

  const toggleStageMode = () => {
    if (activeRoom === 'estate') {
      setStageModeByRoom((prev) => ({
        ...prev,
        estate: prev.estate === 'image' ? '3d' : 'image',
      }));
    } else if (activeRoom === 'command') {
      setStageModeByRoom((prev) => ({
        ...prev,
        command: prev.command === 'image' ? '3d' : 'image',
      }));
    }
  };

  const currentSpec = roomSpecs[activeRoom];

  return (
    <div className="relative h-screen w-screen overflow-hidden bg-[#141110]">
      {/* Exact Sent Image Stages (Home Estate & First-Floor Command Chamber) */}
      {activeRoom === 'estate' && stageModeByRoom.estate === 'image' && (
        <EstateImageStage
          onNavigateRoom={handleNavigateRoom}
          onSelectProject={(proj) => setSelectedProject(proj)}
          onOpenLibrary={() => setLibraryDrawerOpen(true)}
          onSwitchTo3D={() =>
            setStageModeByRoom((prev) => ({ ...prev, estate: '3d' }))
          }
        />
      )}

      {activeRoom === 'command' && stageModeByRoom.command === 'image' && (
        <CommandImageStage
          onSelectComputer={handleSelectComputer}
          onSwitchTo3D={() =>
            setStageModeByRoom((prev) => ({ ...prev, command: '3d' }))
          }
        />
      )}

      {/* Interactive 3D Mansion & Room Canvas (About, Library, Experience, or 3D Orbit Mode) */}
      {!isImageStageActive && (
        <MansionStage
          activeRoom={activeRoom}
          customFocus={customFocus}
          onNavigateRoom={handleNavigateRoom}
          onSelectProject={(proj) => setSelectedProject(proj)}
          onSelectAboutSection={(section) => {
            setAboutSection(section);
            setAboutDrawerOpen(true);
          }}
          onSelectMilestone={(milestone) => {
            setSelectedMilestone(milestone);
            setExperienceDrawerOpen(true);
          }}
          onSelectComputer={handleSelectComputer}
        />
      )}

      {/* Top Navigation */}
      <TopNav activeRoom={activeRoom} onNavigateRoom={handleNavigateRoom} />

      {/* Room Context Plaque when inside 3D Interior Rooms */}
      {!isImageStageActive && activeRoom !== 'estate' && !hudCollapsed && (
        <div
          className="fixed top-[84px] left-4 md:left-8 z-20 max-w-sm px-4 py-3 rounded-xl no-print"
          style={{
            backgroundColor: 'rgba(20, 17, 16, 0.88)',
            border: '1px solid rgba(201, 154, 54, 0.35)',
          }}
        >
          <p className="text-[11px] font-semibold" style={{ color: '#E0B758' }}>
            {currentSpec.roomTitle}
          </p>
          <p className="text-xs mt-0.5" style={{ color: '#D6C9B2' }}>
            {currentSpec.subtitle}
          </p>
        </div>
      )}

      {/* Estate Overlay only when in 3D Orbit mode on Estate */}
      {activeRoom === 'estate' && !isImageStageActive && (
        <EstateOverlay
          onNavigateRoom={handleNavigateRoom}
          visible={!hudCollapsed && !selectedProject && !libraryDrawerOpen}
        />
      )}

      {/* Collapsible Bottom Dock */}
      <BottomDock
        activeRoom={activeRoom}
        collapsed={hudCollapsed}
        supportsImageStage={supportsImageStage}
        useImageStage={isImageStageActive}
        onToggleStageMode={toggleStageMode}
        onToggleCollapse={() => setHudCollapsed((v) => !v)}
        onNavigateRoom={handleNavigateRoom}
        onOpenRoomPanel={handleOpenCurrentRoomPanel}
      />

      {/* Interactive Room & Detail Drawers */}
      <AboutGalleryDrawer
        open={aboutDrawerOpen}
        focusSection={aboutSection}
        onChangeSection={setAboutSection}
        onClose={() => setAboutDrawerOpen(false)}
      />

      <RoyalLibraryDrawer
        open={libraryDrawerOpen}
        onSelectProject={(proj) => setSelectedProject(proj)}
        onClose={() => setLibraryDrawerOpen(false)}
      />

      <ExperienceGalleryDrawer
        open={experienceDrawerOpen}
        selectedMilestone={selectedMilestone}
        onSelectMilestone={(m) => setSelectedMilestone(m)}
        onClose={() => setExperienceDrawerOpen(false)}
      />

      <CommandChamberDrawer
        open={commandDrawerOpen}
        activeComputer={activeComputer}
        onSelectComputer={handleSelectComputer}
        onClose={() => setCommandDrawerOpen(false)}
      />

      <ProjectDetailModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </div>
  );
}
