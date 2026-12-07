import { useMemo, useRef, useState } from 'react';
import * as THREE from 'three';
import { useFrame } from '@react-three/fiber';
import { Html } from '@react-three/drei';
import { assetConfig } from '../../config/assets';
import type { RoomId } from '../../config/rooms';
import {
  getCompletedBikes,
  getCompletedCars,
  getOngoingProjects,
  type PortfolioProject,
} from '../../data/projects';
import { OptionalGlbModel, useModelManifest } from '../OptionalGlbModel';
import {
  getCrestBannerTexture,
  getMarbleTexture,
  getSignboardTexture,
} from '../textures';
import {
  CourtyardFountain,
  EstateLampPost,
  PalmTree,
  SandeepStatue,
} from '../models/CourtyardProps';
import { LuxuryCarModel, SportBikeModel } from '../models/Vehicles';

interface EstateSceneProps {
  onNavigateRoom: (room: RoomId) => void;
  onSelectProject: (project: PortfolioProject) => void;
  segments: number;
  dropCount: number;
  reducedMotion: boolean;
}

export function EstateScene({
  onNavigateRoom,
  onSelectProject,
  segments,
  dropCount,
  reducedMotion,
}: EstateSceneProps) {
  const manifest = useModelManifest();
  const [doorsOpen, setDoorsOpen] = useState(false);
  const leftDoorRef = useRef<THREE.Group>(null);
  const rightDoorRef = useRef<THREE.Group>(null);

  const ivoryMarble = useMemo(() => getMarbleTexture('ivory', 3), []);
  const courtyardMarble = useMemo(() => getMarbleTexture('dark', 8), []);
  const estateSign = useMemo(
    () => getSignboardTexture("SANDEEP'S ESTATE", 'BEYOND A PORTFOLIO · A PERSONAL UNIVERSE'),
    [],
  );
  const garageSign = useMemo(
    () => getSignboardTexture('PROJECTS GARAGE >', 'COMPLETED & ONGOING WORKS', 'cherry-gold'),
    [],
  );
  const experienceSign = useMemo(
    () => getSignboardTexture('EXPERIENCE GALLERY >', 'MILESTONES & CREDENTIALS', 'cherry-gold'),
    [],
  );
  const ongoingBaySign = useMemo(
    () => getSignboardTexture('ONGOING PROJECTS BAY', 'ACTIVE DEVELOPMENT', 'gold-obsidian'),
    [],
  );
  const bannerTex = useMemo(() => getCrestBannerTexture('S'), []);

  const cars = useMemo(() => getCompletedCars(), []);
  const bikes = useMemo(() => getCompletedBikes(), []);
  const ongoing = useMemo(() => getOngoingProjects(), []);

  useFrame((_, delta) => {
    const targetAngle = doorsOpen ? Math.PI * 0.42 : 0;
    if (leftDoorRef.current) {
      leftDoorRef.current.rotation.y = THREE.MathUtils.damp(
        leftDoorRef.current.rotation.y,
        -targetAngle,
        7,
        delta,
      );
    }
    if (rightDoorRef.current) {
      rightDoorRef.current.rotation.y = THREE.MathUtils.damp(
        rightDoorRef.current.rotation.y,
        targetAngle,
        7,
        delta,
      );
    }
  });

  const handleGrandEntranceClick = () => {
    setDoorsOpen(true);
    setTimeout(() => {
      onNavigateRoom('projects');
    }, 520);
  };

  const mansionArchitecture = (
    <group position={[0, 0, -9]}>
      {/* Main Palace Facade Core */}
      <mesh position={[0, 5.2, 0]} castShadow receiveShadow>
        <boxGeometry args={[28, 10.4, 8]} />
        <meshStandardMaterial map={ivoryMarble} roughness={0.38} metalness={0.05} />
      </mesh>

      {/* Gold cornice trim */}
      <mesh position={[0, 10.55, 0.15]}>
        <boxGeometry args={[28.6, 0.38, 8.4]} />
        <meshStandardMaterial color="#C99A36" metalness={0.88} roughness={0.24} />
      </mesh>

      {/* Central Grand Portico Pediment */}
      <mesh position={[0, 11.4, 3.8]} rotation={[0, Math.PI / 4, 0]} scale={[1, 0.48, 1]}>
        <coneGeometry args={[7.4, 4.6, 4]} />
        <meshStandardMaterial map={ivoryMarble} roughness={0.35} />
      </mesh>

      {/* Portico Fascia Plaque: SANDEEP'S ESTATE */}
      <mesh position={[0, 9.4, 5.25]}>
        <planeGeometry args={[8.8, 1.9]} />
        <meshStandardMaterial map={estateSign} roughness={0.28} metalness={0.45} />
      </mesh>

      {/* Portico Columns */}
      {[-4.6, -2.4, 2.4, 4.6].map((xPos, i) => (
        <group key={i} position={[xPos, 0, 4.8]}>
          <mesh position={[0, 4.4, 0]} castShadow receiveShadow>
            <cylinderGeometry args={[0.38, 0.44, 8.8, segments]} />
            <meshStandardMaterial map={ivoryMarble} roughness={0.32} />
          </mesh>
          <mesh position={[0, 8.9, 0]}>
            <boxGeometry args={[1.05, 0.3, 1.05]} />
            <meshStandardMaterial color="#C99A36" metalness={0.9} roughness={0.22} />
          </mesh>
        </group>
      ))}

      {/* Twin Cherry-Red & Gold 'S' Crest Banners */}
      {[-6.8, 6.8].map((xPos, i) => (
        <mesh key={i} position={[xPos, 6.2, 4.12]}>
          <planeGeometry args={[1.65, 3.8]} />
          <meshStandardMaterial map={bannerTex} roughness={0.6} />
        </mesh>
      ))}

      {/* Warm Illuminated Second-Floor Arched Windows */}
      {[-10.5, -8.5, 8.5, 10.5].map((xPos, i) => (
        <mesh key={i} position={[xPos, 7.1, 4.06]}>
          <planeGeometry args={[1.45, 2.5]} />
          <meshStandardMaterial
            color="#FFE0A6"
            emissive="#E59A38"
            emissiveIntensity={1.45}
          />
        </mesh>
      ))}

      {/* Royal Staircase & Crimson Carpet Runner */}
      {Array.from({ length: 8 }, (_, idx) => {
        const y = idx * 0.25 + 0.125;
        const z = 7.8 - idx * 0.45;
        return (
          <group key={idx}>
            <mesh position={[0, y, z]} receiveShadow castShadow>
              <boxGeometry args={[7.4, 0.25, 0.52]} />
              <meshStandardMaterial map={ivoryMarble} roughness={0.35} />
            </mesh>
            <mesh position={[0, y + 0.135, z]}>
              <boxGeometry args={[3.4, 0.03, 0.54]} />
              <meshStandardMaterial color="#781D2D" roughness={0.78} />
            </mesh>
          </group>
        );
      })}

      {/* Grand Double Entrance Doors (Animated Opening) */}
      <group position={[0, 2.0, 4.05]}>
        <group
          ref={leftDoorRef}
          position={[-1.4, 0, 0]}
          onClick={(e) => {
            e.stopPropagation();
            handleGrandEntranceClick();
          }}
          onPointerOver={() => {
            document.body.style.cursor = 'pointer';
          }}
          onPointerOut={() => {
            document.body.style.cursor = 'auto';
          }}
        >
          <mesh position={[0.7, 2.1, 0]} castShadow>
            <boxGeometry args={[1.38, 4.2, 0.18]} />
            <meshStandardMaterial color="#3A1219" roughness={0.42} metalness={0.3} />
          </mesh>
          <mesh position={[1.15, 2.1, 0.11]}>
            <sphereGeometry args={[0.08, 10, 10]} />
            <meshStandardMaterial color="#C99A36" metalness={0.95} roughness={0.18} />
          </mesh>
        </group>

        <group
          ref={rightDoorRef}
          position={[1.4, 0, 0]}
          onClick={(e) => {
            e.stopPropagation();
            handleGrandEntranceClick();
          }}
          onPointerOver={() => {
            document.body.style.cursor = 'pointer';
          }}
          onPointerOut={() => {
            document.body.style.cursor = 'auto';
          }}
        >
          <mesh position={[-0.7, 2.1, 0]} castShadow>
            <boxGeometry args={[1.38, 4.2, 0.18]} />
            <meshStandardMaterial color="#3A1219" roughness={0.42} metalness={0.3} />
          </mesh>
          <mesh position={[-1.15, 2.1, 0.11]}>
            <sphereGeometry args={[0.08, 10, 10]} />
            <meshStandardMaterial color="#C99A36" metalness={0.95} roughness={0.18} />
          </mesh>
        </group>
      </group>

      {/* Left Wing: Projects Garage Entrance */}
      <group
        position={[-13.5, 0, 2.2]}
        onClick={(e) => {
          e.stopPropagation();
          onNavigateRoom('projects');
        }}
        onPointerOver={() => {
          document.body.style.cursor = 'pointer';
        }}
        onPointerOut={() => {
          document.body.style.cursor = 'auto';
        }}
      >
        <mesh position={[0, 2.8, 0]} castShadow receiveShadow>
          <boxGeometry args={[9.2, 5.6, 6.2]} />
          <meshStandardMaterial map={ivoryMarble} roughness={0.4} />
        </mesh>
        <mesh position={[0, 5.75, 0]}>
          <boxGeometry args={[9.6, 0.3, 6.6]} />
          <meshStandardMaterial color="#C99A36" metalness={0.88} roughness={0.25} />
        </mesh>
        <mesh position={[0, 2.1, 3.14]}>
          <planeGeometry args={[6.8, 3.8]} />
          <meshStandardMaterial color="#211816" roughness={0.5} metalness={0.4} />
        </mesh>
        <mesh position={[0, 4.75, 3.16]}>
          <planeGeometry args={[6.6, 1.3]} />
          <meshStandardMaterial map={garageSign} roughness={0.3} />
        </mesh>
      </group>

      {/* Right Wing: Experience Gallery Entrance */}
      <group
        position={[13.5, 0, 2.2]}
        onClick={(e) => {
          e.stopPropagation();
          onNavigateRoom('experience');
        }}
        onPointerOver={() => {
          document.body.style.cursor = 'pointer';
        }}
        onPointerOut={() => {
          document.body.style.cursor = 'auto';
        }}
      >
        <mesh position={[0, 2.8, 0]} castShadow receiveShadow>
          <boxGeometry args={[9.2, 5.6, 6.2]} />
          <meshStandardMaterial map={ivoryMarble} roughness={0.4} />
        </mesh>
        <mesh position={[0, 5.75, 0]}>
          <boxGeometry args={[9.6, 0.3, 6.6]} />
          <meshStandardMaterial color="#C99A36" metalness={0.88} roughness={0.25} />
        </mesh>
        <mesh position={[0, 2.1, 3.14]}>
          <planeGeometry args={[6.8, 3.8]} />
          <meshStandardMaterial color="#211816" roughness={0.5} metalness={0.4} />
        </mesh>
        <mesh position={[0, 4.75, 3.16]}>
          <planeGeometry args={[6.6, 1.3]} />
          <meshStandardMaterial map={experienceSign} roughness={0.3} />
        </mesh>
      </group>
    </group>
  );

  return (
    <group>
      {/* Extended Luxury Estate Ground Plane */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]} receiveShadow>
        <planeGeometry args={[140, 140]} />
        <meshStandardMaterial map={courtyardMarble} roughness={0.32} metalness={0.18} />
      </mesh>

      {/* Landscaped Lawn Perimeters */}
      {[-28, 28].map((xPos, i) => (
        <mesh key={i} rotation={[-Math.PI / 2, 0, 0]} position={[xPos, 0.02, 4]} receiveShadow>
          <planeGeometry args={[24, 90]} />
          <meshStandardMaterial color="#1A2C1D" roughness={0.92} />
        </mesh>
      ))}

      {/* Replaceable Mansion Architecture */}
      <OptionalGlbModel
        url={assetConfig.models.mansion}
        enabled={Boolean(manifest?.mansion)}
        targetHeight={13}
        position={[0, 0, 0]}
        fallback={mansionArchitecture}
      />

      {/* Central Courtyard Fountain & Replaceable Sandeep Statue */}
      <CourtyardFountain
        dropCount={dropCount}
        segments={segments}
        reducedMotion={reducedMotion}
      />
      <SandeepStatue
        onSelect={() => onNavigateRoom('about')}
        segments={segments}
      />

      {/* Completed Projects: Luxury Cars (Left Promenade) */}
      <group position={[-11.5, 0, 7.6]}>
        {cars.map((project, index) => (
          <LuxuryCarModel
            key={project.id}
            project={project}
            position={[index * 3.8, 0, 0]}
            rotation={[0, 0.38, 0]}
            onSelect={onSelectProject}
            segments={segments}
          />
        ))}
      </group>

      {/* Completed Tools/Experiments: Motorcycles (Right Promenade) */}
      <group position={[10.8, 0, 7.6]}>
        {bikes.length > 0 ? (
          bikes.map((project, index) => (
            <SportBikeModel
              key={project.id}
              project={project}
              position={[index * 2.4, 0, 0]}
              rotation={[0, -0.42, 0]}
              onSelect={onSelectProject}
              segments={segments}
            />
          ))
        ) : (
          <group
            onClick={(e) => {
              e.stopPropagation();
              onNavigateRoom('projects');
            }}
            onPointerOver={() => {
              document.body.style.cursor = 'pointer';
            }}
            onPointerOut={() => {
              document.body.style.cursor = 'auto';
            }}
          >
            <mesh position={[0, 0.04, 0]} receiveShadow>
              <boxGeometry args={[4.4, 0.08, 2.8]} />
              <meshStandardMaterial color="#231D1C" roughness={0.5} />
            </mesh>
            <mesh position={[0, 0.09, 0]}>
              <boxGeometry args={[4.5, 0.02, 2.9]} />
              <meshStandardMaterial color="#C99A36" metalness={0.85} roughness={0.25} />
            </mesh>
            <Html position={[0, 0.9, 0]} center distanceFactor={22}>
              <div
                className="px-2.5 py-1 rounded text-[11px] font-medium whitespace-nowrap pointer-events-none"
                style={{
                  backgroundColor: 'rgba(20, 17, 16, 0.88)',
                  color: '#E0B758',
                  border: '1px solid rgba(201, 154, 54, 0.4)',
                }}
              >
                Motorcycle Bay · Ready for Completed Tools
              </div>
            </Html>
          </group>
        )}
      </group>

      {/* Separate Ongoing Projects Garage Pavilion (Left-Forward Wing) */}
      {ongoing.length > 0 && (
        <group position={[-15.2, 0, 14.5]} rotation={[0, 0.35, 0]}>
          {/* Pavilion Slab & Canopy */}
          <mesh position={[0, 0.08, 0]} receiveShadow>
            <boxGeometry args={[11.2, 0.16, 6.2]} />
            <meshStandardMaterial color="#241E1D" roughness={0.35} />
          </mesh>
          <mesh position={[0, 3.6, -2.5]} castShadow>
            <boxGeometry args={[11.2, 0.25, 1.4]} />
            <meshStandardMaterial color="#181414" metalness={0.7} roughness={0.3} />
          </mesh>
          <mesh position={[0, 3.7, -1.78]}>
            <planeGeometry args={[6.4, 1.1]} />
            <meshStandardMaterial map={ongoingBaySign} roughness={0.3} />
          </mesh>

          {/* Ongoing Project Vehicles */}
          {ongoing.map((proj, idx) => (
            <LuxuryCarModel
              key={proj.id}
              project={proj}
              position={[(idx - (ongoing.length - 1) / 2) * 3.4, 0.16, 0.4]}
              rotation={[0, 0, 0]}
              onSelect={onSelectProject}
              segments={Math.max(10, segments - 6)}
            />
          ))}
        </group>
      )}

      {/* Palm Trees & Estate Lamps */}
      <PalmTree position={[-20, 0, -2]} />
      <PalmTree position={[20, 0, -2]} />
      <PalmTree position={[-21, 0, 14]} />
      <PalmTree position={[21, 0, 14]} />

      <EstateLampPost position={[-6.8, 0, 13.5]} />
      <EstateLampPost position={[6.8, 0, 13.5]} />
      <EstateLampPost position={[-15.5, 0, 3.5]} />
      <EstateLampPost position={[15.5, 0, 3.5]} />
    </group>
  );
}
