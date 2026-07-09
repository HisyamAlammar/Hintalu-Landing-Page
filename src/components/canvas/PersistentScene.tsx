import { useLocation } from 'react-router-dom';
import { Suspense } from 'react';
import { CameraRig } from './CameraRig';
import { Duck } from './Duck';
import { Egg } from './Egg';

export function PersistentScene() {
  const location = useLocation();
  const isHome = location.pathname === '/';

  return (
    <>
      <ambientLight intensity={0.5} />
      <directionalLight position={[10, 10, 5]} intensity={1} />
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
