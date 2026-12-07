import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { useThree } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import type { OrbitControls as OrbitControlsImpl } from 'three-stdlib';
import { roomSpecs, type RoomId } from '../config/rooms';

export interface CameraFocusTarget {
  position: [number, number, number];
  target: [number, number, number];
}

interface CameraRigProps {
  activeRoom: RoomId;
  customFocus: CameraFocusTarget | null;
  isMobile: boolean;
  isSoftwareGl: boolean;
  reducedMotion: boolean;
}

export function CameraRig({
  activeRoom,
  customFocus,
  isMobile,
  isSoftwareGl,
  reducedMotion,
}: CameraRigProps) {
  const { camera } = useThree();
  const controlsRef = useRef<OrbitControlsImpl | null>(null);
  const activeTweenRef = useRef<gsap.core.Tween | null>(null);
  const targetTweenRef = useRef<gsap.core.Tween | null>(null);

  const stopTweens = () => {
    activeTweenRef.current?.kill();
    targetTweenRef.current?.kill();
    activeTweenRef.current = null;
    targetTweenRef.current = null;
  };

  useEffect(() => {
    const spec = roomSpecs[activeRoom];
    const desiredPos = customFocus
      ? customFocus.position
      : isMobile
        ? spec.mobileCameraPosition
        : spec.cameraPosition;
    const desiredTarget = customFocus
      ? customFocus.target
      : isMobile
        ? spec.mobileCameraTarget
        : spec.cameraTarget;

    stopTweens();

    if (reducedMotion || isSoftwareGl) {
      camera.position.set(desiredPos[0], desiredPos[1], desiredPos[2]);
      if (controlsRef.current) {
        controlsRef.current.target.set(
          desiredTarget[0],
          desiredTarget[1],
          desiredTarget[2],
        );
        controlsRef.current.update();
      }
      return;
    }

    activeTweenRef.current = gsap.to(camera.position, {
      x: desiredPos[0],
      y: desiredPos[1],
      z: desiredPos[2],
      duration: 1.05,
      ease: 'power3.out',
    });

    if (controlsRef.current) {
      targetTweenRef.current = gsap.to(controlsRef.current.target, {
        x: desiredTarget[0],
        y: desiredTarget[1],
        z: desiredTarget[2],
        duration: 1.05,
        ease: 'power3.out',
        onUpdate: () => {
          controlsRef.current?.update();
        },
      });
    }

    return () => {
      stopTweens();
    };
  }, [activeRoom, customFocus, isMobile, isSoftwareGl, reducedMotion, camera]);

  const isExterior = activeRoom === 'estate';

  return (
    <OrbitControls
      ref={controlsRef}
      makeDefault
      enableDamping={!isSoftwareGl}
      dampingFactor={0.07}
      enablePan={false}
      minDistance={isExterior ? 10 : 3.2}
      maxDistance={isExterior ? 42 : 15}
      minPolarAngle={0.22}
      maxPolarAngle={Math.PI / 2 - 0.05}
      onStart={stopTweens}
    />
  );
}
