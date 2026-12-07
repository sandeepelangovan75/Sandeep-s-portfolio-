import { useMemo, useRef, useState } from 'react';
import * as THREE from 'three';
import { useFrame } from '@react-three/fiber';
import { Html } from '@react-three/drei';
import { assetConfig } from '../../config/assets';
import { OptionalGlbModel, useModelManifest } from '../OptionalGlbModel';
import { getMarbleTexture, getSignboardTexture } from '../textures';

interface CourtyardFountainProps {
  dropCount: number;
  segments: number;
  reducedMotion: boolean;
}

const _dummy = new THREE.Object3D();

export function CourtyardFountain({
  dropCount,
  segments,
  reducedMotion,
}: CourtyardFountainProps) {
  const manifest = useModelManifest();
  const marbleTex = useMemo(() => getMarbleTexture('ivory', 2), []);
  const dropsRef = useRef<THREE.InstancedMesh>(null);

  const dropSeeds = useMemo(
    () =>
      Array.from({ length: dropCount }, (_, i) => ({
        angle: (i / dropCount) * Math.PI * 2,
        ring: i % 3,
        phase: (i * 0.37) % 1,
      })),
    [dropCount],
  );

  useFrame(({ clock }) => {
    if (!dropsRef.current) return;
    const t = reducedMotion ? 0.35 : clock.getElapsedTime();

    for (let i = 0; i < dropSeeds.length; i++) {
      const seed = dropSeeds[i];
      const progress = (t * 0.85 + seed.phase) % 1;
      const baseRadius = seed.ring === 0 ? 1.1 : seed.ring === 1 ? 2.1 : 3.0;
      const arcRadius = baseRadius + progress * 0.75;
      const arcHeight = 0.55 + Math.sin(progress * Math.PI) * (1.85 - seed.ring * 0.35);

      _dummy.position.set(
        Math.cos(seed.angle) * arcRadius,
        arcHeight,
        Math.sin(seed.angle) * arcRadius,
      );
      const scale = 0.055 * (1 - progress * 0.45);
      _dummy.scale.setScalar(scale);
      _dummy.updateMatrix();
      dropsRef.current.setMatrixAt(i, _dummy.matrix);
    }
    dropsRef.current.instanceMatrix.needsUpdate = true;
  });

  const proceduralFountain = (
    <group>
      {/* Outer landscaped crimson floral ring */}
      <mesh position={[0, 0.22, 0]} receiveShadow castShadow>
        <cylinderGeometry args={[5.1, 5.35, 0.44, segments * 2]} />
        <meshStandardMaterial color="#4A1520" roughness={0.85} />
      </mesh>
      {/* Outer marble pool rim */}
      <mesh position={[0, 0.44, 0]} receiveShadow castShadow>
        <cylinderGeometry args={[4.2, 4.35, 0.52, segments * 2]} />
        <meshStandardMaterial map={marbleTex} roughness={0.32} metalness={0.08} />
      </mesh>
      {/* Illuminated water basin surface */}
      <mesh position={[0, 0.66, 0]}>
        <cylinderGeometry args={[3.85, 3.85, 0.08, segments * 2]} />
        <meshPhysicalMaterial
          color="#3A7C8C"
          roughness={0.08}
          metalness={0.1}
          clearcoat={1}
          transparent
          opacity={0.85}
        />
      </mesh>
      {/* Middle tier bowl */}
      <mesh position={[0, 1.15, 0]} castShadow>
        <cylinderGeometry args={[1.95, 1.2, 0.36, segments]} />
        <meshStandardMaterial map={marbleTex} roughness={0.28} metalness={0.12} />
      </mesh>
      {/* Gold decorative fountain ring */}
      <mesh position={[0, 0.72, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[3.95, 0.06, 8, segments * 2]} />
        <meshStandardMaterial color="#C99A36" metalness={0.92} roughness={0.22} />
      </mesh>
      {/* Animated water arc droplets */}
      <instancedMesh
        ref={dropsRef}
        args={[undefined, undefined, dropCount]}
        frustumCulled={false}
      >
        <sphereGeometry args={[1, 6, 6]} />
        <meshStandardMaterial
          color="#F0E5D0"
          emissive="#C99A36"
          emissiveIntensity={0.35}
          roughness={0.15}
        />
      </instancedMesh>
    </group>
  );

  return (
    <OptionalGlbModel
      url={assetConfig.models.fountain}
      enabled={Boolean(manifest?.fountain)}
      targetHeight={2.5}
      position={[0, 0, 7.2]}
      fallback={proceduralFountain}
    />
  );
}

interface SandeepStatueProps {
  onSelect: () => void;
  segments: number;
}

export function SandeepStatue({ onSelect, segments }: SandeepStatueProps) {
  const manifest = useModelManifest();
  const [hovered, setHovered] = useState(false);
  const marbleTex = useMemo(() => getMarbleTexture('ivory', 1), []);
  const plaqueTex = useMemo(() => getSignboardTexture('S', 'SANDEEP', 'gold-obsidian'), []);

  const proceduralStatue = (
    <group
      onPointerOver={(e) => {
        e.stopPropagation();
        setHovered(true);
        document.body.style.cursor = 'pointer';
      }}
      onPointerOut={() => {
        setHovered(false);
        document.body.style.cursor = 'auto';
      }}
      onClick={(e) => {
        e.stopPropagation();
        onSelect();
      }}
    >
      {/* Pedestal Base */}
      <mesh position={[0, 0.9, 0]} castShadow receiveShadow>
        <boxGeometry args={[2.1, 1.8, 2.1]} />
        <meshStandardMaterial map={marbleTex} roughness={0.35} />
      </mesh>
      {/* Gold Plinth Crown */}
      <mesh position={[0, 1.88, 0]} castShadow>
        <boxGeometry args={[2.28, 0.18, 2.28]} />
        <meshStandardMaterial color="#C99A36" metalness={0.9} roughness={0.22} />
      </mesh>
      {/* Front Royal Monogram Plaque */}
      <mesh position={[0, 1.1, 1.07]}>
        <planeGeometry args={[1.3, 0.8]} />
        <meshStandardMaterial map={plaqueTex} roughness={0.3} metalness={0.5} />
      </mesh>

      {/* Sculpted Gilded Bronze Figure Silhouette (Replaceable via sandeep-statue.glb) */}
      <group position={[0, 1.98, 0]}>
        {/* Boots / Legs */}
        <mesh position={[-0.18, 0.65, 0]} castShadow>
          <cylinderGeometry args={[0.13, 0.11, 1.3, segments]} />
          <meshStandardMaterial color="#C99A36" metalness={0.92} roughness={0.24} />
        </mesh>
        <mesh position={[0.18, 0.65, 0]} castShadow>
          <cylinderGeometry args={[0.13, 0.11, 1.3, segments]} />
          <meshStandardMaterial color="#C99A36" metalness={0.92} roughness={0.24} />
        </mesh>
        {/* Tailored Jacket Torso */}
        <mesh position={[0, 1.72, 0]} castShadow>
          <cylinderGeometry args={[0.36, 0.28, 1.05, segments]} />
          <meshStandardMaterial color="#D4A644" metalness={0.9} roughness={0.22} />
        </mesh>
        {/* Sculpted Coat Drape */}
        <mesh position={[0, 1.28, -0.18]} rotation={[0.18, 0, 0]} castShadow>
          <boxGeometry args={[0.68, 0.95, 0.16]} />
          <meshStandardMaterial color="#B8882C" metalness={0.88} roughness={0.28} />
        </mesh>
        {/* Shoulders & Arms */}
        <mesh position={[-0.44, 1.75, 0.05]} rotation={[0, 0, 0.12]} castShadow>
          <cylinderGeometry args={[0.11, 0.09, 0.85, 12]} />
          <meshStandardMaterial color="#D4A644" metalness={0.9} roughness={0.22} />
        </mesh>
        <mesh position={[0.44, 1.75, 0.05]} rotation={[0, 0, -0.12]} castShadow>
          <cylinderGeometry args={[0.11, 0.09, 0.85, 12]} />
          <meshStandardMaterial color="#D4A644" metalness={0.9} roughness={0.22} />
        </mesh>
        {/* Head */}
        <mesh position={[0, 2.52, 0]} castShadow>
          <sphereGeometry args={[0.24, segments, segments]} />
          <meshStandardMaterial color="#E0B758" metalness={0.92} roughness={0.2} />
        </mesh>
      </group>

      {hovered && (
        <Html position={[0, 5.1, 0]} center distanceFactor={20}>
          <div
            className="px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap pointer-events-none"
            style={{
              backgroundColor: 'rgba(20, 17, 16, 0.94)',
              color: '#F0E5D0',
              border: '1px solid #C99A36',
            }}
          >
            Sandeep Elangovan · Open About Gallery
          </div>
        </Html>
      )}
    </group>
  );

  return (
    <OptionalGlbModel
      url={assetConfig.models.statue}
      enabled={Boolean(manifest?.statue)}
      targetHeight={4.6}
      position={[0, 0.65, 7.2]}
      fallback={proceduralStatue}
    />
  );
}

export function PalmTree({ position }: { position: [number, number, number] }) {
  const fronds = [0, 1, 2, 3, 4, 5];
  return (
    <group position={position}>
      {/* Segmented curved trunk */}
      <mesh position={[0, 2.8, 0]} castShadow>
        <cylinderGeometry args={[0.16, 0.28, 5.6, 10]} />
        <meshStandardMaterial color="#594030" roughness={0.9} />
      </mesh>
      <group position={[0, 5.5, 0]}>
        {fronds.map((f) => {
          const angle = (f / fronds.length) * Math.PI * 2;
          return (
            <group key={f} rotation={[0, angle, 0]}>
              <mesh position={[0.95, 0.1, 0]} rotation={[0, 0, -0.35]} castShadow>
                <boxGeometry args={[2.1, 0.08, 0.55]} />
                <meshStandardMaterial color="#27472C" roughness={0.78} />
              </mesh>
            </group>
          );
        })}
      </group>
    </group>
  );
}

export function EstateLampPost({ position }: { position: [number, number, number] }) {
  return (
    <group position={position}>
      <mesh position={[0, 1.8, 0]} castShadow>
        <cylinderGeometry args={[0.07, 0.14, 3.6, 10]} />
        <meshStandardMaterial color="#1F1A19" metalness={0.8} roughness={0.35} />
      </mesh>
      <mesh position={[0, 3.7, 0]}>
        <sphereGeometry args={[0.22, 12, 12]} />
        <meshStandardMaterial
          color="#FFF2D2"
          emissive="#E0B758"
          emissiveIntensity={2.4}
        />
      </mesh>
      <pointLight position={[0, 3.7, 0]} intensity={2.2} distance={10} color="#FFD28A" />
    </group>
  );
}
