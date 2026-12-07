import { useEffect, useMemo, useState } from 'react';
import * as THREE from 'three';
import { Html } from '@react-three/drei';
import { assetConfig } from '../../config/assets';
import { personalConfig } from '../../config/personal';
import { getMarbleTexture, getSignboardTexture } from '../textures';

export type AboutFocusSection = 'overview' | 'education' | 'journey' | 'philosophy';

interface AboutGallerySceneProps {
  onSelectSection: (section: AboutFocusSection) => void;
  segments: number;
}

export function AboutGalleryScene({
  onSelectSection,
  segments,
}: AboutGallerySceneProps) {
  const [portraitTexture, setPortraitTexture] = useState<THREE.Texture | null>(null);
  const [hoveredPlaque, setHoveredPlaque] = useState<string | null>(null);

  const floorMarble = useMemo(() => getMarbleTexture('dark', 5), []);
  const wallMarble = useMemo(() => getMarbleTexture('ivory', 3), []);
  const headerPlaque = useMemo(
    () => getSignboardTexture(personalConfig.owner.toUpperCase(), 'PERSONAL GALLERY', 'gold-obsidian'),
    [],
  );

  useEffect(() => {
    let active = true;
    const loader = new THREE.TextureLoader();
    loader.load(
      assetConfig.images.aboutPortrait,
      (tex) => {
        if (!active) {
          tex.dispose();
          return;
        }
        tex.colorSpace = THREE.SRGBColorSpace;
        setPortraitTexture(tex);
      },
      undefined,
      () => {
        if (active) setPortraitTexture(null);
      },
    );
    return () => {
      active = false;
    };
  }, []);

  const sidePlaques: {
    id: AboutFocusSection;
    title: string;
    pos: [number, number, number];
    rotY: number;
  }[] = [
    { id: 'education', title: 'EDUCATION', pos: [-5.6, 2.3, -1.5], rotY: 0.38 },
    { id: 'journey', title: 'TECHNICAL JOURNEY', pos: [-3.4, 2.3, -3.5], rotY: 0.14 },
    { id: 'philosophy', title: 'PHILOSOPHY & GOALS', pos: [3.4, 2.3, -3.5], rotY: -0.14 },
    { id: 'overview', title: 'PERSONAL INTERESTS', pos: [5.6, 2.3, -1.5], rotY: -0.38 },
  ];

  return (
    <group>
      {/* Gallery Floor */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]} receiveShadow>
        <planeGeometry args={[24, 20]} />
        <meshStandardMaterial map={floorMarble} roughness={0.28} metalness={0.18} />
      </mesh>

      {/* Cherry-Red Velvet Center Runner */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.02, 1.5]}>
        <planeGeometry args={[3.4, 12]} />
        <meshStandardMaterial color="#781D2D" roughness={0.85} />
      </mesh>

      {/* Back & Side Architectural Marble Walls */}
      <mesh position={[0, 3.6, -4.4]} receiveShadow>
        <boxGeometry args={[20, 7.2, 0.4]} />
        <meshStandardMaterial map={wallMarble} roughness={0.42} />
      </mesh>
      <mesh position={[-8.8, 3.6, 1.5]} rotation={[0, Math.PI / 2, 0]}>
        <boxGeometry args={[14, 7.2, 0.4]} />
        <meshStandardMaterial map={wallMarble} roughness={0.45} />
      </mesh>
      <mesh position={[8.8, 3.6, 1.5]} rotation={[0, -Math.PI / 2, 0]}>
        <boxGeometry args={[14, 7.2, 0.4]} />
        <meshStandardMaterial map={wallMarble} roughness={0.45} />
      </mesh>

      {/* Gold Cornice */}
      <mesh position={[0, 6.9, -4.15]}>
        <boxGeometry args={[20, 0.28, 0.35]} />
        <meshStandardMaterial color="#C99A36" metalness={0.9} roughness={0.22} />
      </mesh>

      {/* Header Plaque above Portrait */}
      <mesh position={[0, 5.4, -4.14]}>
        <planeGeometry args={[5.4, 1.1]} />
        <meshStandardMaterial map={headerPlaque} roughness={0.3} />
      </mesh>

      {/* Main Centerpiece: Ornate Gold-Framed Personal Portrait */}
      <group
        position={[0, 2.75, -4.12]}
        onClick={(e) => {
          e.stopPropagation();
          onSelectSection('overview');
        }}
        onPointerOver={() => {
          setHoveredPlaque('portrait');
          document.body.style.cursor = 'pointer';
        }}
        onPointerOut={() => {
          setHoveredPlaque(null);
          document.body.style.cursor = 'auto';
        }}
      >
        {/* Outer Gold Frame */}
        <mesh castShadow>
          <boxGeometry args={[2.8, 3.4, 0.16]} />
          <meshStandardMaterial color="#C99A36" metalness={0.9} roughness={0.24} />
        </mesh>
        {/* Inner Cherry Velvet Mat */}
        <mesh position={[0, 0, 0.06]}>
          <boxGeometry args={[2.46, 3.06, 0.08]} />
          <meshStandardMaterial color="#4D111C" roughness={0.75} />
        </mesh>
        {/* Portrait Canvas */}
        <mesh position={[0, 0, 0.11]}>
          <planeGeometry args={[2.18, 2.78]} />
          {portraitTexture ? (
            <meshBasicMaterial map={portraitTexture} />
          ) : (
            <meshStandardMaterial color="#211C1B" roughness={0.5} />
          )}
        </mesh>

        <pointLight position={[0, 2.2, 1.6]} intensity={3.2} distance={7} color="#FFE4B5" />

        {hoveredPlaque === 'portrait' && (
          <Html position={[0, 2.0, 0.2]} center distanceFactor={10}>
            <div
              className="px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap pointer-events-none"
              style={{
                backgroundColor: 'rgba(20, 17, 16, 0.94)',
                color: '#F0E5D0',
                border: '1px solid #C99A36',
              }}
            >
              {personalConfig.owner} · Read Biography
            </div>
          </Html>
        )}
      </group>

      {/* Velvet Stanchion Posts */}
      {[-1.8, 1.8].map((xPos, i) => (
        <group key={i} position={[xPos, 0, -2.1]}>
          <mesh position={[0, 0.52, 0]} castShadow>
            <cylinderGeometry args={[0.05, 0.12, 1.04, segments]} />
            <meshStandardMaterial color="#C99A36" metalness={0.9} roughness={0.2} />
          </mesh>
          <mesh position={[0, 1.08, 0]}>
            <sphereGeometry args={[0.08, 10, 10]} />
            <meshStandardMaterial color="#C99A36" metalness={0.9} roughness={0.2} />
          </mesh>
        </group>
      ))}
      <mesh position={[0, 0.85, -2.1]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.03, 0.03, 3.6, 8]} />
        <meshStandardMaterial color="#781D2D" roughness={0.7} />
      </mesh>

      {/* Clickable Gallery Plaques */}
      {sidePlaques.map((plaque) => {
        const plaqueTex = getSignboardTexture(plaque.title, 'CLICK TO INSPECT', 'cherry-gold');
        return (
          <group
            key={plaque.id}
            position={plaque.pos}
            rotation={[0, plaque.rotY, 0]}
            onClick={(e) => {
              e.stopPropagation();
              onSelectSection(plaque.id);
            }}
            onPointerOver={() => {
              setHoveredPlaque(plaque.id);
              document.body.style.cursor = 'pointer';
            }}
            onPointerOut={() => {
              setHoveredPlaque(null);
              document.body.style.cursor = 'auto';
            }}
          >
            <mesh castShadow>
              <boxGeometry args={[2.3, 1.4, 0.12]} />
              <meshStandardMaterial color="#C99A36" metalness={0.88} roughness={0.25} />
            </mesh>
            <mesh position={[0, 0, 0.07]}>
              <planeGeometry args={[2.08, 1.18]} />
              <meshStandardMaterial map={plaqueTex} roughness={0.32} />
            </mesh>
          </group>
        );
      })}
    </group>
  );
}
