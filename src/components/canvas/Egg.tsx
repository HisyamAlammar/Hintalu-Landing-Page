import { useRef, useEffect } from 'react';
import { useFrame } from '@react-three/fiber';
import { useGLTF } from '@react-three/drei';
import * as THREE from 'three';
import { useHintaluStore } from '../../store/useHintaluStore';

export function Egg() {
  const groupRef = useRef<THREE.Group>(null);
  const { scene } = useGLTF('/egg.glb');
  const isDragging = useRef(false);
  const previousMousePosition = useRef({ x: 0, y: 0 });
  const targetRotation = useRef(new THREE.Vector2(0, 0));

  useEffect(() => {
    const handlePointerDown = (e: PointerEvent) => {
      if (!useHintaluStore.getState().eggInteractive) return;
      isDragging.current = true;
      previousMousePosition.current = { x: e.clientX, y: e.clientY };
    };
    const handlePointerUp = () => { isDragging.current = false; };
    const handlePointerMove = (e: PointerEvent) => {
      if (!isDragging.current || !useHintaluStore.getState().eggInteractive) return;
      const deltaX = e.clientX - previousMousePosition.current.x;
      const deltaY = e.clientY - previousMousePosition.current.y;
      targetRotation.current.x += deltaY * 0.01;
      targetRotation.current.y += deltaX * 0.01;
      previousMousePosition.current = { x: e.clientX, y: e.clientY };
    };

    window.addEventListener('pointerdown', handlePointerDown);
    window.addEventListener('pointerup', handlePointerUp);
    window.addEventListener('pointermove', handlePointerMove);
    return () => {
      window.removeEventListener('pointerdown', handlePointerDown);
      window.removeEventListener('pointerup', handlePointerUp);
      window.removeEventListener('pointermove', handlePointerMove);
    };
  }, []);

  useFrame((_, delta) => {
    if (!groupRef.current) return;
    const progress = useHintaluStore.getState().scrollProgress;
    
    // Scale egg based on progress. Reveal after progress 0.6
    const COLLISION_POINT = 0.6;
    let targetScale = 0;
    
    // For routes other than Home, egg should probably be visible immediately
    // but for Sprint 3 we focus on Home's logic. We'll refine visibility per route later.
    if (window.location.pathname === '/' || window.location.pathname === '') {
      if (progress > COLLISION_POINT) {
        const p = (progress - COLLISION_POINT) / (1 - COLLISION_POINT);
        targetScale = THREE.MathUtils.clamp(p * 1.5, 0, 1.2);
      }
    } else if (window.location.pathname === '/produk') {
      targetScale = 1.5;
    }
    
    groupRef.current.scale.lerp(new THREE.Vector3(targetScale, targetScale, targetScale), 0.1);

    const interactive = useHintaluStore.getState().eggInteractive;
    if (interactive && (window.location.pathname === '/' || window.location.pathname === '')) {
      groupRef.current.rotation.x = THREE.MathUtils.lerp(groupRef.current.rotation.x, targetRotation.current.x, 0.1);
      groupRef.current.rotation.y = THREE.MathUtils.lerp(groupRef.current.rotation.y, targetRotation.current.y, 0.1);
    } else {
      groupRef.current.rotation.y += delta * 0.2;
    }
  });

  return (
    <group ref={groupRef} scale={0}>
      <primitive object={scene} />
    </group>
  );
}

useGLTF.preload('/egg.glb');
