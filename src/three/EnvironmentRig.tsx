import { useEffect } from 'react';
import * as THREE from 'three';
import { useThree } from '@react-three/fiber';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import type { RoomId } from '../config/rooms';

interface EnvironmentRigProps {
  activeRoom: RoomId;
  shadowsEnabled: boolean;
}

export function EnvironmentRig({
  activeRoom,
  shadowsEnabled,
}: EnvironmentRigProps) {
  const { gl, scene } = useThree();

  useEffect(() => {
    const pmrem = new THREE.PMREMGenerator(gl);
    const roomEnv = new RoomEnvironment();
    const envTarget = pmrem.fromScene(roomEnv, 0.04);
    scene.environment = envTarget.texture;
    roomEnv.dispose();
    pmrem.dispose();

    return () => {
      scene.environment = null;
      envTarget.dispose();
    };
  }, [gl, scene]);

  const isExterior = activeRoom === 'estate';
  const isCommand = activeRoom === 'command';

  return (
    <>
      <color
        attach="background"
        args={[isExterior ? '#181214' : isCommand ? '#0D0B0C' : '#151110']}
      />
      <fog
        attach="fog"
        args={[
          isExterior ? '#181214' : isCommand ? '#0D0B0C' : '#151110',
          isExterior ? 38 : 18,
          isExterior ? 95 : 44,
        ]}
      />

      {/* Warm/cool hemisphere fill */}
      <hemisphereLight
        args={[
          isExterior ? '#FFD8A8' : isCommand ? '#E0B758' : '#F6E6C9',
          isCommand ? '#2A0B12' : '#261D19',
          isCommand ? 0.55 : 0.8,
        ]}
      />

      {/* Warm Key Light */}
      <directionalLight
        position={isExterior ? [18, 26, 20] : [6, 10, 8]}
        intensity={isExterior ? 2.1 : isCommand ? 1.2 : 1.6}
        color={isExterior ? '#FFE0B2' : '#FFF1D6'}
        castShadow={shadowsEnabled}
        shadow-mapSize-width={1024}
        shadow-mapSize-height={1024}
        shadow-camera-near={1}
        shadow-camera-far={70}
        shadow-camera-left={-26}
        shadow-camera-right={26}
        shadow-camera-top={26}
        shadow-camera-bottom={-26}
        shadow-bias={-0.0005}
        shadow-normalBias={0.02}
      />

      {/* Rim / Cherry Accent Fill */}
      <directionalLight
        position={[-14, 10, -14]}
        intensity={isCommand ? 1.35 : 0.65}
        color={isCommand ? '#A6283E' : '#C99A36'}
      />
    </>
  );
}
