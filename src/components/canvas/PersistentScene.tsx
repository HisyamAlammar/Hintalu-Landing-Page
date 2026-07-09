import { Suspense } from 'react';
import { CameraRig } from './CameraRig';
import { Duck } from './Duck';
import { Egg } from './Egg';
import { useHintaluStore } from '../../store/useHintaluStore';

export function PersistentScene() {
  const cameraPreset = useHintaluStore((state) => state.cameraPreset);
  const isHome = cameraPreset === '/';

  return (
    <>
      <ambientLight intensity={0.6} />
      <directionalLight position={[10, 10, 5]} intensity={1.2} />
      <directionalLight position={[-5, 5, -5]} intensity={0.3} />
      <CameraRig />
      
      <Suspense fallback={null}>
        {isHome && (
          <>
            <Duck side="left" />
            <Duck side="right" />
          </>
        )}
        <Egg />
      </Suspense>
    </>
  );
}
