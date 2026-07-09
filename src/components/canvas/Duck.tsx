import { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import { useGLTF } from '@react-three/drei';
import * as THREE from 'three';
import { useHintaluStore } from '../../store/useHintaluStore';
import { useTabVisible } from '../../hooks/useTabVisible';

interface DuckProps {
  side: 'left' | 'right';
}

export function Duck({ side }: DuckProps) {
  const groupRef = useRef<THREE.Group>(null);
  const { scene } = useGLTF('/duck.glb');
  const clonedScene = useMemo(() => scene.clone(), [scene]);
  const isVisible = useTabVisible();
  
  const startX = side === 'left' ? -15 : 15;
  const endX = side === 'left' ? -1.5 : 1.5;
  const leaveX = side === 'left' ? 15 : -15;

  useFrame(() => {
    if (!isVisible) return;
    if (!groupRef.current) return;
    const progress = useHintaluStore.getState().scrollProgress;
    
    let currentX = startX;
    if (progress < 0.5) {
      const p = progress / 0.5;
      currentX = THREE.MathUtils.lerp(startX, endX, p);
    } else {
      const p = (progress - 0.5) / 0.5;
      currentX = THREE.MathUtils.lerp(endX, leaveX, p);
    }

    groupRef.current.position.x = currentX;
    groupRef.current.position.y = -1.5 + Math.sin(progress * Math.PI * 4) * 0.2; // bobbing centered at -1.5
    
    const targetYRot = side === 'left' ? Math.PI / 2 : -Math.PI / 2;
    groupRef.current.rotation.y = THREE.MathUtils.lerp(groupRef.current.rotation.y, targetYRot, 0.1);
  });

  return (
    <group ref={groupRef} position={[startX, -1.5, 0]}>
      <primitive object={clonedScene} scale={3} />
    </group>
  );
}

useGLTF.preload('/duck.glb');
