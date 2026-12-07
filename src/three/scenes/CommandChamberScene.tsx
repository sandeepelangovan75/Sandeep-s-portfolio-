import { useMemo, useState } from 'react';
import { Html } from '@react-three/drei';
import { getHerringboneTexture, getSignboardTexture } from '../textures';

export type CommandComputerId = 'computer-01' | 'computer-02';

interface CommandChamberSceneProps {
  onSelectComputer: (computer: CommandComputerId) => void;
}

export function CommandChamberScene({
  onSelectComputer,
}: CommandChamberSceneProps) {
  const [hoveredDesk, setHoveredDesk] = useState<CommandComputerId | null>(null);
  const floorTex = useMemo(() => getHerringboneTexture(5), []);
  const screen01Tex = useMemo(
    () => getSignboardTexture('COMPUTER 01', 'IDENTITY · CONTACT · RESUME', 'cherry-gold'),
    [],
  );
  const screen02Tex = useMemo(
    () => getSignboardTexture('COMPUTER 02', 'TECHNICAL ARSENAL', 'gold-obsidian'),
    [],
  );

  return (
    <group>
      {/* Herringbone Hardwood Floor */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]} receiveShadow>
        <planeGeometry args={[22, 18]} />
        <meshStandardMaterial map={floorTex} roughness={0.36} />
      </mesh>

      {/* Matte Black Luxury Acoustic Walls */}
      <mesh position={[0, 3.6, -4.4]} receiveShadow>
        <boxGeometry args={[18, 7.2, 0.35]} />
        <meshStandardMaterial color="#141213" roughness={0.7} metalness={0.2} />
      </mesh>
      <mesh position={[-7.6, 3.6, 1.2]}>
        <boxGeometry args={[0.35, 7.2, 13]} />
        <meshStandardMaterial color="#141213" roughness={0.7} />
      </mesh>
      <mesh position={[7.6, 3.6, 1.2]}>
        <boxGeometry args={[0.35, 7.2, 13]} />
        <meshStandardMaterial color="#141213" roughness={0.7} />
      </mesh>

      {/* Cherry-Red Vertical LED Architectural Light Strips (matching reference photo) */}
      {[-6.8, -3.2, 3.2, 6.8].map((xPos, i) => (
        <mesh key={i} position={[xPos, 3.4, -4.18]}>
          <boxGeometry args={[0.07, 5.8, 0.06]} />
          <meshStandardMaterial
            color="#D92644"
            emissive="#B81D36"
            emissiveIntensity={2.8}
          />
        </mesh>
      ))}
      <mesh position={[-7.38, 3.4, -1.6]}>
        <boxGeometry args={[0.06, 5.6, 0.07]} />
        <meshStandardMaterial
          color="#D92644"
          emissive="#B81D36"
          emissiveIntensity={2.6}
        />
      </mesh>
      <mesh position={[7.38, 3.4, -1.6]}>
        <boxGeometry args={[0.06, 5.6, 0.07]} />
        <meshStandardMaterial
          color="#D92644"
          emissive="#B81D36"
          emissiveIntensity={2.6}
        />
      </mesh>

      {/* Gold Wall Framing & Upper Tech Showcase Shelf */}
      <mesh position={[0, 4.15, -4.12]} castShadow>
        <boxGeometry args={[7.4, 0.1, 0.65]} />
        <meshStandardMaterial color="#1F1B1A" roughness={0.4} metalness={0.5} />
      </mesh>
      <mesh position={[0, 4.12, -3.8]}>
        <boxGeometry args={[7.4, 0.03, 0.04]} />
        <meshStandardMaterial color="#C99A36" metalness={0.92} roughness={0.2} />
      </mesh>

      {/* Wall-Mounted Technology Display Frames */}
      {[-2.4, -0.8, 0.8, 2.4].map((xPos, i) => (
        <group key={i} position={[xPos, 4.95, -4.16]}>
          <mesh castShadow>
            <boxGeometry args={[1.05, 1.05, 0.14]} />
            <meshStandardMaterial color="#1B1716" roughness={0.4} />
          </mesh>
          <mesh position={[0, 0, 0.08]}>
            <boxGeometry args={[0.88, 0.88, 0.03]} />
            <meshStandardMaterial
              color={i % 2 === 0 ? '#781D2D' : '#C99A36'}
              emissive={i % 2 === 0 ? '#781D2D' : '#C99A36'}
              emissiveIntensity={0.85}
            />
          </mesh>
        </group>
      ))}

      {/* Cherry-Red Floor Glow Accent */}
      <pointLight position={[0, 0.8, -1.2]} intensity={3.2} distance={10} color="#C8233C" />

      {/* PRIMARY DESK — COMPUTER 01 (Three-Monitor Setup: Personal Identity & Contact) */}
      <group
        position={[-2.2, 0, -2.2]}
        onClick={(e) => {
          e.stopPropagation();
          onSelectComputer('computer-01');
        }}
        onPointerOver={() => {
          setHoveredDesk('computer-01');
          document.body.style.cursor = 'pointer';
        }}
        onPointerOut={() => {
          setHoveredDesk(null);
          document.body.style.cursor = 'auto';
        }}
      >
        {/* Desk Top & Gold Edge */}
        <mesh position={[0, 0.92, 0]} castShadow receiveShadow>
          <boxGeometry args={[4.2, 0.1, 1.35]} />
          <meshStandardMaterial color="#181515" roughness={0.32} metalness={0.4} />
        </mesh>
        <mesh position={[0, 0.92, 0.69]}>
          <boxGeometry args={[4.2, 0.04, 0.03]} />
          <meshStandardMaterial color="#C99A36" metalness={0.9} roughness={0.2} />
        </mesh>
        {/* Legs */}
        {[-1.9, 1.9].map((lx) => (
          <mesh key={lx} position={[lx, 0.45, 0]} castShadow>
            <boxGeometry args={[0.12, 0.9, 1.1]} />
            <meshStandardMaterial color="#141110" metalness={0.6} roughness={0.4} />
          </mesh>
        ))}

        {/* Center Ultrawide Monitor */}
        <mesh position={[0, 1.58, -0.25]} castShadow>
          <boxGeometry args={[1.95, 1.04, 0.08]} />
          <meshStandardMaterial color="#110F0F" roughness={0.35} />
        </mesh>
        <mesh position={[0, 1.58, -0.2]}>
          <planeGeometry args={[1.82, 0.92]} />
          <meshStandardMaterial
            map={screen01Tex}
            emissive="#A6283E"
            emissiveIntensity={0.45}
          />
        </mesh>

        {/* Left & Right Angled Monitors */}
        <group position={[-1.46, 1.58, -0.02]} rotation={[0, 0.42, 0]}>
          <mesh castShadow>
            <boxGeometry args={[0.92, 1.02, 0.07]} />
            <meshStandardMaterial color="#110F0F" roughness={0.35} />
          </mesh>
          <mesh position={[0, 0, 0.04]}>
            <planeGeometry args={[0.82, 0.9]} />
            <meshStandardMaterial
              color="#781D2D"
              emissive="#A6283E"
              emissiveIntensity={0.65}
            />
          </mesh>
        </group>

        <group position={[1.46, 1.58, -0.02]} rotation={[0, -0.42, 0]}>
          <mesh castShadow>
            <boxGeometry args={[0.92, 1.02, 0.07]} />
            <meshStandardMaterial color="#110F0F" roughness={0.35} />
          </mesh>
          <mesh position={[0, 0, 0.04]}>
            <planeGeometry args={[0.82, 0.9]} />
            <meshStandardMaterial
              color="#781D2D"
              emissive="#A6283E"
              emissiveIntensity={0.65}
            />
          </mesh>
        </group>

        {/* Ergonomic Gaming Chair */}
        <group position={[0, 0, 1.25]}>
          <mesh position={[0, 0.48, 0]} castShadow>
            <boxGeometry args={[0.68, 0.12, 0.64]} />
            <meshStandardMaterial color="#1E1A1A" roughness={0.65} />
          </mesh>
          <mesh position={[0, 1.02, 0.26]} rotation={[-0.1, 0, 0]} castShadow>
            <boxGeometry args={[0.62, 1.05, 0.14]} />
            <meshStandardMaterial color="#251A1C" roughness={0.6} />
          </mesh>
          <mesh position={[0, 0.24, 0]}>
            <cylinderGeometry args={[0.06, 0.06, 0.46, 10]} />
            <meshStandardMaterial color="#C99A36" metalness={0.85} roughness={0.25} />
          </mesh>
          <mesh position={[0, 0.05, 0]}>
            <cylinderGeometry args={[0.42, 0.42, 0.06, 12]} />
            <meshStandardMaterial color="#181515" metalness={0.7} />
          </mesh>
        </group>

        {hoveredDesk === 'computer-01' && (
          <Html position={[0, 2.55, 0]} center distanceFactor={10}>
            <div
              className="px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap pointer-events-none"
              style={{
                backgroundColor: 'rgba(20, 17, 16, 0.95)',
                color: '#F0E5D0',
                border: '1px solid #C99A36',
              }}
            >
              Computer 01 · Identity, Contact & Resume
            </div>
          </Html>
        )}
      </group>

      {/* SECONDARY DESK — COMPUTER 02 (Dual-Monitor Setup: Technical Arsenal) */}
      <group
        position={[3.4, 0, -1.4]}
        rotation={[0, -0.35, 0]}
        onClick={(e) => {
          e.stopPropagation();
          onSelectComputer('computer-02');
        }}
        onPointerOver={() => {
          setHoveredDesk('computer-02');
          document.body.style.cursor = 'pointer';
        }}
        onPointerOut={() => {
          setHoveredDesk(null);
          document.body.style.cursor = 'auto';
        }}
      >
        <mesh position={[0, 0.92, 0]} castShadow receiveShadow>
          <boxGeometry args={[3.2, 0.1, 1.25]} />
          <meshStandardMaterial color="#181515" roughness={0.32} metalness={0.4} />
        </mesh>
        <mesh position={[0, 0.92, 0.64]}>
          <boxGeometry args={[3.2, 0.04, 0.03]} />
          <meshStandardMaterial color="#C99A36" metalness={0.9} roughness={0.2} />
        </mesh>
        {[-1.4, 1.4].map((lx) => (
          <mesh key={lx} position={[lx, 0.45, 0]} castShadow>
            <boxGeometry args={[0.12, 0.9, 1.0]} />
            <meshStandardMaterial color="#141110" metalness={0.6} roughness={0.4} />
          </mesh>
        ))}

        {/* Dual Monitors */}
        {[-0.68, 0.68].map((mx, i) => (
          <group
            key={i}
            position={[mx, 1.54, -0.22]}
            rotation={[0, i === 0 ? 0.14 : -0.14, 0]}
          >
            <mesh castShadow>
              <boxGeometry args={[1.24, 0.92, 0.07]} />
              <meshStandardMaterial color="#110F0F" roughness={0.35} />
            </mesh>
            <mesh position={[0, 0, 0.04]}>
              <planeGeometry args={[1.14, 0.82]} />
              <meshStandardMaterial
                map={screen02Tex}
                emissive="#C99A36"
                emissiveIntensity={0.35}
              />
            </mesh>
          </group>
        ))}

        {/* Second Chair */}
        <group position={[0, 0, 1.2]}>
          <mesh position={[0, 0.48, 0]} castShadow>
            <boxGeometry args={[0.66, 0.12, 0.62]} />
            <meshStandardMaterial color="#1E1A1A" roughness={0.65} />
          </mesh>
          <mesh position={[0, 1.0, 0.25]} rotation={[-0.1, 0, 0]} castShadow>
            <boxGeometry args={[0.6, 1.0, 0.14]} />
            <meshStandardMaterial color="#251A1C" roughness={0.6} />
          </mesh>
          <mesh position={[0, 0.24, 0]}>
            <cylinderGeometry args={[0.06, 0.06, 0.46, 10]} />
            <meshStandardMaterial color="#C99A36" metalness={0.85} roughness={0.25} />
          </mesh>
          <mesh position={[0, 0.05, 0]}>
            <cylinderGeometry args={[0.4, 0.4, 0.06, 12]} />
            <meshStandardMaterial color="#181515" metalness={0.7} />
          </mesh>
        </group>

        {hoveredDesk === 'computer-02' && (
          <Html position={[0, 2.45, 0]} center distanceFactor={10}>
            <div
              className="px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap pointer-events-none"
              style={{
                backgroundColor: 'rgba(20, 17, 16, 0.95)',
                color: '#F0E5D0',
                border: '1px solid #C99A36',
              }}
            >
              Computer 02 · Technical Arsenal Dashboard
            </div>
          </Html>
        )}
      </group>
    </group>
  );
}
