import { useMemo, useRef, useState } from 'react';
import * as THREE from 'three';
import { useFrame } from '@react-three/fiber';
import { Html } from '@react-three/drei';
import { personalConfig } from '../../config/personal';
import {
  portfolioProjects,
  shelfCategories,
  type PortfolioProject,
  type ProjectShelfCategory,
} from '../../data/projects';
import { getHerringboneTexture, getSignboardTexture } from '../textures';

interface RoyalLibrarySceneProps {
  onSelectProject: (project: PortfolioProject) => void;
}

interface Book3DProps {
  project: PortfolioProject;
  position: [number, number, number];
  onSelect: (project: PortfolioProject) => void;
}

function Book3D({ project, position, onSelect }: Book3DProps) {
  const ref = useRef<THREE.Group>(null);
  const [hovered, setHovered] = useState(false);

  useFrame((_, delta) => {
    if (!ref.current) return;
    const targetZ = hovered ? position[2] + 0.28 : position[2];
    ref.current.position.z = THREE.MathUtils.damp(
      ref.current.position.z,
      targetZ,
      10,
      delta,
    );
  });

  return (
    <group
      ref={ref}
      position={position}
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
      {/* Leather Book Cover */}
      <mesh castShadow>
        <boxGeometry args={[0.24, 0.78, 0.52]} />
        <meshStandardMaterial
          color={project.bookSpineHex}
          roughness={0.58}
          metalness={0.18}
        />
      </mesh>
      {/* Gold Spine Banding */}
      <mesh position={[0, 0.24, 0.265]}>
        <boxGeometry args={[0.22, 0.05, 0.015]} />
        <meshStandardMaterial color="#C99A36" metalness={0.92} roughness={0.22} />
      </mesh>
      <mesh position={[0, -0.24, 0.265]}>
        <boxGeometry args={[0.22, 0.05, 0.015]} />
        <meshStandardMaterial color="#C99A36" metalness={0.92} roughness={0.22} />
      </mesh>

      {hovered && (
        <Html position={[0, 0.62, 0.3]} center distanceFactor={11}>
          <div
            className="px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap pointer-events-none"
            style={{
              backgroundColor: 'rgba(20, 17, 16, 0.95)',
              color: '#F0E5D0',
              border: '1px solid #C99A36',
            }}
          >
            {project.title} · {project.shelfCategory}
          </div>
        </Html>
      )}
    </group>
  );
}

export function RoyalLibraryScene({ onSelectProject }: RoyalLibrarySceneProps) {
  const floorWood = useMemo(() => getHerringboneTexture(6), []);
  /* Mandatory architectural frieze above bookshelves: HELIO-DRAKON */
  const helioDrakonSign = useMemo(
    () =>
      getSignboardTexture(
        personalConfig.libraryHeader,
        'ROYAL ARCHIVE OF CREATIONS',
        'gold-obsidian',
      ),
    [],
  );

  // Dynamically group projects by shelf category and calculate shelf rows
  const shelfColumns = useMemo(() => {
    const booksPerRow = 6;
    return shelfCategories.map((category: ProjectShelfCategory, colIdx: number) => {
      const books = portfolioProjects.filter((p) => p.shelfCategory === category);
      const rowCount = Math.max(3, Math.ceil(books.length / booksPerRow) + 1);
      const xOffset = (colIdx - (shelfCategories.length - 1) / 2) * 3.4;
      return {
        category,
        books,
        rowCount,
        booksPerRow,
        xOffset,
      };
    });
  }, []);

  return (
    <group>
      {/* Library Hardwood Floor */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]} receiveShadow>
        <planeGeometry args={[26, 22]} />
        <meshStandardMaterial map={floorWood} roughness={0.35} />
      </mesh>

      {/* Crimson Reading Rug */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.02, 2.2]}>
        <planeGeometry args={[8.4, 5.2]} />
        <meshStandardMaterial color="#5E1522" roughness={0.88} />
      </mesh>

      {/* Dark Walnut Back Library Wall */}
      <mesh position={[0, 4.4, -4.4]} receiveShadow>
        <boxGeometry args={[24, 8.8, 0.4]} />
        <meshStandardMaterial color="#1C1411" roughness={0.75} />
      </mesh>

      {/* Prominent HELIO-DRAKON Frieze Mounted Above the Bookshelves */}
      <group position={[0, 6.15, -3.95]}>
        <mesh castShadow>
          <boxGeometry args={[9.4, 1.85, 0.28]} />
          <meshStandardMaterial color="#C99A36" metalness={0.88} roughness={0.24} />
        </mesh>
        <mesh position={[0, 0, 0.16]}>
          <planeGeometry args={[8.9, 1.55]} />
          <meshStandardMaterial map={helioDrakonSign} roughness={0.28} />
        </mesh>
        <pointLight position={[0, 0.4, 1.8]} intensity={3.0} distance={10} color="#FFD78E" />
      </group>

      {/* Dynamically Generated Wooden Bookshelves */}
      {shelfColumns.map((col) => {
        const shelfTex = getSignboardTexture(col.category.toUpperCase(), undefined, 'cherry-gold');
        const totalHeight = col.rowCount * 1.1 + 0.6;
        return (
          <group key={col.category} position={[col.xOffset, 0, -3.85]}>
            {/* Walnut Cabinet Back & Pillars */}
            <mesh position={[0, totalHeight / 2, -0.24]} castShadow receiveShadow>
              <boxGeometry args={[3.0, totalHeight, 0.12]} />
              <meshStandardMaterial color="#2C1B14" roughness={0.68} />
            </mesh>
            <mesh position={[-1.45, totalHeight / 2, 0.08]} castShadow>
              <boxGeometry args={[0.16, totalHeight, 0.68]} />
              <meshStandardMaterial color="#3B241A" roughness={0.6} />
            </mesh>
            <mesh position={[1.45, totalHeight / 2, 0.08]} castShadow>
              <boxGeometry args={[0.16, totalHeight, 0.68]} />
              <meshStandardMaterial color="#3B241A" roughness={0.6} />
            </mesh>

            {/* Category Plaque atop Shelf Unit */}
            <mesh position={[0, totalHeight + 0.25, 0.25]}>
              <planeGeometry args={[2.5, 0.48]} />
              <meshStandardMaterial map={shelfTex} roughness={0.35} />
            </mesh>

            {/* Shelf Planks */}
            {Array.from({ length: col.rowCount + 1 }, (_, rIdx) => (
              <mesh
                key={rIdx}
                position={[0, rIdx * 1.1 + 0.2, 0.08]}
                castShadow
                receiveShadow
              >
                <boxGeometry args={[2.86, 0.1, 0.64]} />
                <meshStandardMaterial color="#3E261B" roughness={0.55} />
              </mesh>
            ))}

            {/* Dynamic Clickable Project Books */}
            {col.books.map((book, bIdx) => {
              const row = Math.floor(bIdx / col.booksPerRow);
              const slot = bIdx % col.booksPerRow;
              const x = -0.95 + slot * 0.36;
              const y = (col.rowCount - 1 - row) * 1.1 + 0.64;
              return (
                <Book3D
                  key={book.id}
                  project={book}
                  position={[x, y, 0.14]}
                  onSelect={onSelectProject}
                />
              );
            })}
          </group>
        );
      })}

      {/* Center Library Reading Table */}
      <group position={[0, 0, 2.2]}>
        <mesh position={[0, 0.85, 0]} castShadow receiveShadow>
          <boxGeometry args={[3.8, 0.14, 1.8]} />
          <meshStandardMaterial color="#342017" roughness={0.42} metalness={0.12} />
        </mesh>
        {[-1.6, 1.6].map((lx) =>
          [-0.7, 0.7].map((lz) => (
            <mesh key={`${lx}_${lz}`} position={[lx, 0.42, lz]} castShadow>
              <boxGeometry args={[0.14, 0.84, 0.14]} />
              <meshStandardMaterial color="#C99A36" metalness={0.85} roughness={0.28} />
            </mesh>
          )),
        )}
      </group>
    </group>
  );
}
