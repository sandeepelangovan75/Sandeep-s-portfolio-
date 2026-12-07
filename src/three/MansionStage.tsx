import { lazy, Suspense, useEffect, useState } from 'react';
import * as THREE from 'three';
import { Canvas } from '@react-three/fiber';
import { assetConfig } from '../config/assets';
import type { RoomId } from '../config/rooms';
import type { PortfolioProject } from '../data/projects';
import type { MilestoneItem } from '../data/experience';
import { useSceneQuality } from '../utils/webglDetect';
import { CameraRig, type CameraFocusTarget } from './CameraRig';
import { EnvironmentRig } from './EnvironmentRig';
import type { AboutFocusSection } from './scenes/AboutGalleryScene';
import type { CommandComputerId } from './scenes/CommandChamberScene';

const EstateScene = lazy(() =>
  import('./scenes/EstateScene').then((m) => ({ default: m.EstateScene })),
);
const AboutGalleryScene = lazy(() =>
  import('./scenes/AboutGalleryScene').then((m) => ({
    default: m.AboutGalleryScene,
  })),
);
const RoyalLibraryScene = lazy(() =>
  import('./scenes/RoyalLibraryScene').then((m) => ({
    default: m.RoyalLibraryScene,
  })),
);
const ExperienceHallScene = lazy(() =>
  import('./scenes/ExperienceHallScene').then((m) => ({
    default: m.ExperienceHallScene,
  })),
);
const CommandChamberScene = lazy(() =>
  import('./scenes/CommandChamberScene').then((m) => ({
    default: m.CommandChamberScene,
  })),
);

interface MansionStageProps {
  activeRoom: RoomId;
  customFocus: CameraFocusTarget | null;
  onNavigateRoom: (room: RoomId) => void;
  onSelectProject: (project: PortfolioProject) => void;
  onSelectAboutSection: (section: AboutFocusSection) => void;
  onSelectMilestone: (milestone: MilestoneItem) => void;
  onSelectComputer: (computer: CommandComputerId) => void;
}

export function MansionStage({
  activeRoom,
  customFocus,
  onNavigateRoom,
  onSelectProject,
  onSelectAboutSection,
  onSelectMilestone,
  onSelectComputer,
}: MansionStageProps) {
  const quality = useSceneQuality();
  const [contextLost, setContextLost] = useState(false);
  const [canvasEl, setCanvasEl] = useState<HTMLCanvasElement | null>(null);

  useEffect(() => {
    if (!canvasEl) return;
    const onLost = (e: Event) => {
      e.preventDefault();
      setContextLost(true);
    };
    const onRestored = () => {
      setContextLost(false);
    };
    canvasEl.addEventListener('webglcontextlost', onLost);
    canvasEl.addEventListener('webglcontextrestored', onRestored);
    return () => {
      canvasEl.removeEventListener('webglcontextlost', onLost);
      canvasEl.removeEventListener('webglcontextrestored', onRestored);
    };
  }, [canvasEl]);

  if (contextLost) {
    return (
      <div
        className="fixed inset-0 z-0 flex items-center justify-center"
        style={{ backgroundColor: '#141110' }}
      >
        <img
          src={assetConfig.images.mansionExterior}
          alt="Sandeep's Estate Architectural Fallback"
          className="h-full w-full object-cover opacity-45"
        />
      </div>
    );
  }

  return (
    <div className="fixed inset-0 z-0">
      <Canvas
        shadows={quality.shadowsEnabled}
        dpr={quality.dpr}
        camera={{ fov: quality.isMobile ? 52 : 45, near: 0.2, far: 160, position: [0, 7.2, 27] }}
        gl={{
          antialias: !quality.isSoftwareGl,
          powerPreference: 'high-performance',
          toneMapping: THREE.ACESFilmicToneMapping,
          toneMappingExposure: 1.08,
        }}
        onCreated={({ gl }) => {
          gl.outputColorSpace = THREE.SRGBColorSpace;
          setCanvasEl(gl.domElement);
        }}
      >
        <EnvironmentRig
          activeRoom={activeRoom}
          shadowsEnabled={quality.shadowsEnabled}
        />

        <CameraRig
          activeRoom={activeRoom}
          customFocus={customFocus}
          isMobile={quality.isMobile}
          isSoftwareGl={quality.isSoftwareGl}
          reducedMotion={quality.reducedMotion}
        />

        <Suspense fallback={null}>
          {activeRoom === 'estate' && (
            <EstateScene
              onNavigateRoom={onNavigateRoom}
              onSelectProject={onSelectProject}
              segments={quality.segments}
              dropCount={quality.fountainDrops}
              reducedMotion={quality.reducedMotion}
            />
          )}

          {activeRoom === 'about' && (
            <AboutGalleryScene
              onSelectSection={onSelectAboutSection}
              segments={quality.segments}
            />
          )}

          {activeRoom === 'projects' && (
            <RoyalLibraryScene onSelectProject={onSelectProject} />
          )}

          {activeRoom === 'experience' && (
            <ExperienceHallScene
              onSelectMilestone={onSelectMilestone}
              isSoftwareGl={quality.isSoftwareGl}
            />
          )}

          {activeRoom === 'command' && (
            <CommandChamberScene onSelectComputer={onSelectComputer} />
          )}
        </Suspense>
      </Canvas>
    </div>
  );
}
