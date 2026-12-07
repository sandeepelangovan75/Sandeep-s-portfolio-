import { useEffect, useState, type ReactNode } from 'react';
import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { assetConfig, type ModelManifest } from '../config/assets';

let manifestPromise: Promise<ModelManifest | null> | null = null;

export function useModelManifest(): ModelManifest | null {
  const [manifest, setManifest] = useState<ModelManifest | null>(null);

  useEffect(() => {
    if (!manifestPromise) {
      manifestPromise = fetch(assetConfig.models.manifestUrl)
        .then((res) => (res.ok ? (res.json() as Promise<ModelManifest>) : null))
        .catch(() => null);
    }
    let mounted = true;
    manifestPromise.then((data) => {
      if (mounted) setManifest(data);
    });
    return () => {
      mounted = false;
    };
  }, []);

  return manifest;
}

interface OptionalGlbModelProps {
  url: string;
  enabled: boolean;
  targetHeight?: number;
  position?: [number, number, number];
  rotation?: [number, number, number];
  fallback: ReactNode;
}

/* Renders custom GLB model when enabled in public/assets/models/manifest.json;
 * otherwise renders procedural 3D geometry cleanly with zero 404 console errors.
 */
export function OptionalGlbModel({
  url,
  enabled,
  targetHeight,
  position = [0, 0, 0],
  rotation = [0, 0, 0],
  fallback,
}: OptionalGlbModelProps) {
  const [loadedScene, setLoadedScene] = useState<THREE.Group | null>(null);

  useEffect(() => {
    if (!enabled) {
      setLoadedScene(null);
      return;
    }

    let cancelled = false;
    const loader = new GLTFLoader();

    loader.load(
      url,
      (gltf) => {
        if (cancelled) return;
        const root = gltf.scene.clone(true);
        root.traverse((obj) => {
          if ((obj as THREE.Mesh).isMesh) {
            obj.castShadow = true;
            obj.receiveShadow = true;
          }
        });

        // Normalize bottom-center pivot & optional height
        const box = new THREE.Box3().setFromObject(root);
        const size = new THREE.Vector3();
        const center = new THREE.Vector3();
        box.getSize(size);
        box.getCenter(center);

        if (targetHeight && size.y > 0) {
          const scaleFactor = targetHeight / size.y;
          root.scale.multiplyScalar(scaleFactor);
          box.setFromObject(root);
          box.getCenter(center);
        }

        root.position.set(-center.x, -box.min.y, -center.z);
        setLoadedScene(root);
      },
      undefined,
      () => {
        if (!cancelled) setLoadedScene(null);
      },
    );

    return () => {
      cancelled = true;
    };
  }, [url, enabled, targetHeight]);

  if (enabled && loadedScene) {
    return (
      <group position={position} rotation={rotation}>
        <primitive object={loadedScene} />
      </group>
    );
  }

  return (
    <group position={position} rotation={rotation}>
      {fallback}
    </group>
  );
}
