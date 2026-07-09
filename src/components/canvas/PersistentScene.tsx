import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { CameraRig } from './CameraRig';
import * as THREE from 'three';

export function PersistentScene() {
  const cubeRef = useRef<THREE.Mesh>(null);

  useFrame((_, delta) => {
    if (cubeRef.current) {
      cubeRef.current.rotation.x += delta * 0.5;
      cubeRef.current.rotation.y += delta * 0.5;
    }
  });

  return (
    <>
      <ambientLight intensity={0.5} />
      <directionalLight position={[10, 10, 5]} intensity={1} />
      <CameraRig />
      {/* Placeholder Cube */}
      <mesh ref={cubeRef}>
        <boxGeometry args={[1, 1, 1]} />
        <meshStandardMaterial color="#D4A94E" />
      </mesh>
    </>
  );
}
