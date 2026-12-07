import { useRef, useState } from 'react';
import * as THREE from 'three';
import { useFrame } from '@react-three/fiber';
import { Html } from '@react-three/drei';
import type { PortfolioProject } from '../../data/projects';

interface VehicleProp {
  project: PortfolioProject;
  position: [number, number, number];
  rotation?: [number, number, number];
  onSelect: (project: PortfolioProject) => void;
  segments?: number;
}

export function LuxuryCarModel({
  project,
  position,
  rotation = [0, 0, 0],
  onSelect,
  segments = 20,
}: VehicleProp) {
  const groupRef = useRef<THREE.Group>(null);
  const [hovered, setHovered] = useState(false);

  useFrame((_, delta) => {
    if (!groupRef.current) return;
    const targetScale = hovered ? 1.035 : 1;
    groupRef.current.scale.x = THREE.MathUtils.damp(
      groupRef.current.scale.x,
      targetScale,
      9,
      delta,
    );
    groupRef.current.scale.y = THREE.MathUtils.damp(
      groupRef.current.scale.y,
      targetScale,
      9,
      delta,
    );
    groupRef.current.scale.z = THREE.MathUtils.damp(
      groupRef.current.scale.z,
      targetScale,
      9,
      delta,
    );
  });

  const wheelPositions: [number, number, number][] = [
    [-1.08, 0.36, 1.42],
    [1.08, 0.36, 1.42],
    [-1.08, 0.36, -1.38],
    [1.08, 0.36, -1.38],
  ];

  return (
    <group
      ref={groupRef}
      position={position}
      rotation={rotation}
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
        onSelect(project);
      }}
    >
      {/* Under-car soft contact shadow */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.02, 0]}>
        <planeGeometry args={[2.7, 5.1]} />
        <meshBasicMaterial color="#090707" transparent opacity={0.55} depthWrite={false} />
      </mesh>

      {/* Lower aerodynamic splitter */}
      <mesh position={[0, 0.24, 0]} castShadow receiveShadow>
        <boxGeometry args={[2.16, 0.14, 4.58]} />
        <meshStandardMaterial color="#181414" roughness={0.55} metalness={0.3} />
      </mesh>

      {/* Sculpted main body hull */}
      <mesh position={[0, 0.56, 0]} castShadow receiveShadow>
        <boxGeometry args={[2.06, 0.52, 4.38]} />
        <meshPhysicalMaterial
          color={project.vehicleAccentHex}
          metalness={0.78}
          roughness={0.22}
          clearcoat={1}
          clearcoatRoughness={0.08}
        />
      </mesh>

      {/* Front hood slope */}
      <mesh position={[0, 0.72, 1.32]} rotation={[0.14, 0, 0]} castShadow>
        <boxGeometry args={[1.82, 0.24, 1.55]} />
        <meshPhysicalMaterial
          color={project.vehicleAccentHex}
          metalness={0.78}
          roughness={0.2}
          clearcoat={1}
        />
      </mesh>

      {/* Glass Canopy / Cabin */}
      <mesh position={[0, 0.98, -0.18]} castShadow>
        <boxGeometry args={[1.56, 0.44, 1.95]} />
        <meshStandardMaterial color="#15171C" roughness={0.08} metalness={0.92} />
      </mesh>

      {/* Gold side trim blades */}
      <mesh position={[-1.04, 0.55, -0.1]}>
        <boxGeometry args={[0.04, 0.12, 2.5]} />
        <meshStandardMaterial color="#C99A36" metalness={0.92} roughness={0.2} />
      </mesh>
      <mesh position={[1.04, 0.55, -0.1]}>
        <boxGeometry args={[0.04, 0.12, 2.5]} />
        <meshStandardMaterial color="#C99A36" metalness={0.92} roughness={0.2} />
      </mesh>

      {/* Rear aerodynamic wing */}
      <mesh position={[0, 1.02, -2.02]} castShadow>
        <boxGeometry args={[1.95, 0.06, 0.34]} />
        <meshStandardMaterial color="#1D1817" roughness={0.4} metalness={0.5} />
      </mesh>

      {/* Headlights */}
      <mesh position={[-0.74, 0.58, 2.2]}>
        <boxGeometry args={[0.36, 0.1, 0.06]} />
        <meshStandardMaterial
          color="#FFF3D1"
          emissive="#FFE4A0"
          emissiveIntensity={2.2}
        />
      </mesh>
      <mesh position={[0.74, 0.58, 2.2]}>
        <boxGeometry args={[0.36, 0.1, 0.06]} />
        <meshStandardMaterial
          color="#FFF3D1"
          emissive="#FFE4A0"
          emissiveIntensity={2.2}
        />
      </mesh>

      {/* Cherry-red rear tail light bar */}
      <mesh position={[0, 0.68, -2.2]}>
        <boxGeometry args={[1.76, 0.08, 0.05]} />
        <meshStandardMaterial
          color="#C8233C"
          emissive="#A6283E"
          emissiveIntensity={2}
        />
      </mesh>

      {/* Wheels & Gold Caliper Rims */}
      {wheelPositions.map((wp, idx) => (
        <group key={idx} position={wp}>
          <mesh rotation={[0, 0, Math.PI / 2]} castShadow>
            <cylinderGeometry args={[0.36, 0.36, 0.28, segments]} />
            <meshStandardMaterial color="#141212" roughness={0.82} metalness={0.1} />
          </mesh>
          <mesh rotation={[0, 0, Math.PI / 2]}>
            <cylinderGeometry args={[0.23, 0.23, 0.3, segments]} />
            <meshStandardMaterial color="#C99A36" roughness={0.22} metalness={0.92} />
          </mesh>
        </group>
      ))}

      {hovered && (
        <Html position={[0, 1.85, 0]} center distanceFactor={18}>
          <div
            className="px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap pointer-events-none"
            style={{
              backgroundColor: 'rgba(20, 17, 16, 0.94)',
              color: '#F0E5D0',
              border: '1px solid #C99A36',
            }}
          >
            {project.title} · Inspect Project
          </div>
        </Html>
      )}
    </group>
  );
}

export function SportBikeModel({
  project,
  position,
  rotation = [0, 0, 0],
  onSelect,
  segments = 16,
}: VehicleProp) {
  const groupRef = useRef<THREE.Group>(null);
  const [hovered, setHovered] = useState(false);

  useFrame((_, delta) => {
    if (!groupRef.current) return;
    const targetScale = hovered ? 1.05 : 1;
    groupRef.current.scale.setScalar(
      THREE.MathUtils.damp(groupRef.current.scale.x, targetScale, 9, delta),
    );
  });

  return (
    <group
      ref={groupRef}
      position={position}
      rotation={rotation}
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
        onSelect(project);
      }}
    >
      {/* Ground shadow */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.02, 0]}>
        <planeGeometry args={[1.1, 2.6]} />
        <meshBasicMaterial color="#090707" transparent opacity={0.5} depthWrite={false} />
      </mesh>

      {/* Front & Rear Tires */}
      {[0.78, -0.78].map((zPos, i) => (
        <group key={i} position={[0, 0.34, zPos]}>
          <mesh rotation={[0, 0, Math.PI / 2]} castShadow>
            <cylinderGeometry args={[0.34, 0.34, 0.18, segments]} />
            <meshStandardMaterial color="#141212" roughness={0.8} />
          </mesh>
          <mesh rotation={[0, 0, Math.PI / 2]}>
            <cylinderGeometry args={[0.21, 0.21, 0.2, segments]} />
            <meshStandardMaterial color="#C99A36" metalness={0.9} roughness={0.22} />
          </mesh>
        </group>
      ))}

      {/* Chassis Engine Core */}
      <mesh position={[0, 0.52, 0]} castShadow>
        <boxGeometry args={[0.36, 0.36, 1.1]} />
        <meshStandardMaterial color="#241F1E" metalness={0.7} roughness={0.35} />
      </mesh>

      {/* Sculpted Fairing & Fuel Tank */}
      <mesh position={[0, 0.78, 0.22]} rotation={[-0.2, 0, 0]} castShadow>
        <boxGeometry args={[0.42, 0.32, 0.85]} />
        <meshPhysicalMaterial
          color={project.vehicleAccentHex}
          metalness={0.75}
          roughness={0.2}
          clearcoat={1}
        />
      </mesh>

      {/* Tail Seat */}
      <mesh position={[0, 0.82, -0.46]} rotation={[0.18, 0, 0]} castShadow>
        <boxGeometry args={[0.34, 0.16, 0.72]} />
        <meshStandardMaterial color="#1A1515" roughness={0.7} />
      </mesh>

      {/* Front Forks & Handlebars */}
      <mesh position={[0, 0.84, 0.68]} rotation={[0.35, 0, 0]}>
        <cylinderGeometry args={[0.04, 0.04, 0.78, 10]} />
        <meshStandardMaterial color="#C99A36" metalness={0.9} roughness={0.2} />
      </mesh>
      <mesh position={[0, 1.06, 0.48]}>
        <boxGeometry args={[0.72, 0.05, 0.06]} />
        <meshStandardMaterial color="#1E1A19" metalness={0.8} roughness={0.25} />
      </mesh>

      {/* Headlight */}
      <mesh position={[0, 0.86, 0.76]}>
        <boxGeometry args={[0.18, 0.12, 0.08]} />
        <meshStandardMaterial
          color="#FFF3D1"
          emissive="#FFE4A0"
          emissiveIntensity={2}
        />
      </mesh>

      {hovered && (
        <Html position={[0, 1.5, 0]} center distanceFactor={16}>
          <div
            className="px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap pointer-events-none"
            style={{
              backgroundColor: 'rgba(20, 17, 16, 0.94)',
              color: '#F0E5D0',
              border: '1px solid #C99A36',
            }}
          >
            {project.title} · Inspect Tool
          </div>
        </Html>
      )}
    </group>
  );
}
