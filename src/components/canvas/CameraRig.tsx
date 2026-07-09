import { useFrame } from '@react-three/fiber';
import { useHintaluStore, CAMERA_PRESETS } from '../../store/useHintaluStore';
import * as THREE from 'three';
import { useRef } from 'react';

export function CameraRig() {
  const cameraPreset = useHintaluStore((state) => state.cameraPreset);
  const targetPosition = useRef(new THREE.Vector3());
  const targetLookAt = useRef(new THREE.Vector3());

  useFrame((state) => {
    const preset = CAMERA_PRESETS[cameraPreset as keyof typeof CAMERA_PRESETS] || CAMERA_PRESETS["/"];
    
    targetPosition.current.set(preset.position[0], preset.position[1], preset.position[2]);
    targetLookAt.current.set(preset.target[0], preset.target[1], preset.target[2]);

    // lerp camera position
    state.camera.position.lerp(targetPosition.current, 0.05);
    
    // lerp lookAt - simple approach for sprint 1
    state.camera.lookAt(targetLookAt.current);
  });

  return null;
}
