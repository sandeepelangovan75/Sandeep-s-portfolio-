import { useMemo, useState } from 'react';
import { Html } from '@react-three/drei';
import {
  experienceMilestones,
  experienceSectionsOrder,
  type ExperienceSectionKey,
  type MilestoneItem,
} from '../../data/experience';
import { getMarbleTexture, getSignboardTexture } from '../textures';

interface ExperienceHallSceneProps {
  onSelectMilestone: (milestone: MilestoneItem) => void;
  isSoftwareGl: boolean;
}

export function ExperienceHallScene({
  onSelectMilestone,
  isSoftwareGl,
}: ExperienceHallSceneProps) {
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const floorMarble = useMemo(() => getMarbleTexture('ivory', 6), []);
  const wallMarble = useMemo(() => getMarbleTexture('dark', 4), []);

  // Automatically hide empty categories
  const activeMilestones = useMemo(() => {
    const grouped: { section: ExperienceSectionKey; items: MilestoneItem[] }[] = [];
    for (const section of experienceSectionsOrder) {
      const items = experienceMilestones.filter((m) => m.section === section);
      if (items.length > 0) {
        grouped.push({ section, items });
      }
    }
    return grouped.flatMap((g) => g.items);
  }, []);

  const hallTitle = useMemo(
    () => getSignboardTexture('ACHIEVEMENT GALLERY', 'MILESTONES & CREDENTIALS', 'gold-obsidian'),
    [],
  );

  return (
    <group>
      {/* Marble Hallway Floor */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, -2]} receiveShadow>
        <planeGeometry args={[18, 28]} />
        <meshStandardMaterial map={floorMarble} roughness={0.28} metalness={0.14} />
      </mesh>

      {/* Royal Crimson Hallway Runner */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.02, -2]}>
        <planeGeometry args={[2.8, 22]} />
        <meshStandardMaterial color="#781D2D" roughness={0.85} />
      </mesh>

      {/* Left & Right Marble Gallery Walls */}
      <mesh position={[-6.4, 3.5, -2]} receiveShadow>
        <boxGeometry args={[0.4, 7.0, 26]} />
        <meshStandardMaterial map={wallMarble} roughness={0.4} />
      </mesh>
      <mesh position={[6.4, 3.5, -2]} receiveShadow>
        <boxGeometry args={[0.4, 7.0, 26]} />
        <meshStandardMaterial map={wallMarble} roughness={0.4} />
      </mesh>

      {/* Back End Wall Plaque */}
      <mesh position={[0, 3.5, -14.5]}>
        <boxGeometry args={[13.2, 7.0, 0.4]} />
        <meshStandardMaterial map={wallMarble} roughness={0.4} />
      </mesh>
      <mesh position={[0, 4.2, -14.25]}>
        <planeGeometry args={[6.6, 1.4]} />
        <meshStandardMaterial map={hallTitle} roughness={0.3} />
      </mesh>

      {/* Dynamically Generated Glass Display Cabinets & Framed Milestones */}
      {activeMilestones.map((item, idx) => {
        const isLeft = idx % 2 === 0;
        const zPos = 3.2 - Math.floor(idx / 2) * 4.5;
        const xCabinet = isLeft ? -3.8 : 3.8;
        const xFrame = isLeft ? -6.12 : 6.12;
        const frameRotY = isLeft ? Math.PI / 2 : -Math.PI / 2;
        const plaqueTex = getSignboardTexture(
          item.section.toUpperCase(),
          item.period.toUpperCase(),
          'cherry-gold',
        );

        return (
          <group key={item.id}>
            {/* Glass Display Cabinet */}
            <group
              position={[xCabinet, 0, zPos]}
              onClick={(e) => {
                e.stopPropagation();
                onSelectMilestone(item);
              }}
              onPointerOver={() => {
                setHoveredId(item.id);
                document.body.style.cursor = 'pointer';
              }}
              onPointerOut={() => {
                setHoveredId(null);
                document.body.style.cursor = 'auto';
              }}
            >
              {/* Dark Pedestal */}
              <mesh position={[0, 0.55, 0]} castShadow receiveShadow>
                <boxGeometry args={[1.4, 1.1, 1.4]} />
                <meshStandardMaterial color="#1F1918" roughness={0.35} />
              </mesh>
              {/* Gold Rim */}
              <mesh position={[0, 1.13, 0]}>
                <boxGeometry args={[1.48, 0.08, 1.48]} />
                <meshStandardMaterial color="#C99A36" metalness={0.9} roughness={0.22} />
              </mesh>
              {/* Golden Trophy / Artifact Inside */}
              <mesh position={[0, 1.55, 0]} castShadow>
                <octahedronGeometry args={[0.26, 0]} />
                <meshStandardMaterial color="#E0B758" metalness={0.94} roughness={0.18} />
              </mesh>
              {/* Glass Showcase Enclosure */}
              <mesh position={[0, 1.72, 0]}>
                <boxGeometry args={[1.28, 1.1, 1.28]} />
                <meshPhysicalMaterial
                  color="#F0E5D0"
                  transparent
                  opacity={isSoftwareGl ? 0.25 : 0.22}
                  roughness={0.05}
                  metalness={0.1}
                  depthWrite={false}
                />
              </mesh>

              {hoveredId === item.id && (
                <Html position={[0, 2.55, 0]} center distanceFactor={11}>
                  <div
                    className="px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap pointer-events-none"
                    style={{
                      backgroundColor: 'rgba(20, 17, 16, 0.94)',
                      color: '#F0E5D0',
                      border: '1px solid #C99A36',
                    }}
                  >
                    {item.section} · {item.title}
                  </div>
                </Html>
              )}
            </group>

            {/* Framed Wall Milestone */}
            <group
              position={[xFrame, 2.7, zPos]}
              rotation={[0, frameRotY, 0]}
              onClick={(e) => {
                e.stopPropagation();
                onSelectMilestone(item);
              }}
              onPointerOver={() => {
                setHoveredId(item.id);
                document.body.style.cursor = 'pointer';
              }}
              onPointerOut={() => {
                setHoveredId(null);
                document.body.style.cursor = 'auto';
              }}
            >
              <mesh castShadow>
                <boxGeometry args={[2.5, 1.35, 0.1]} />
                <meshStandardMaterial color="#C99A36" metalness={0.9} roughness={0.22} />
              </mesh>
              <mesh position={[0, 0, 0.06]}>
                <planeGeometry args={[2.3, 1.15]} />
                <meshStandardMaterial map={plaqueTex} roughness={0.32} />
              </mesh>
            </group>
          </group>
        );
      })}
    </group>
  );
}
