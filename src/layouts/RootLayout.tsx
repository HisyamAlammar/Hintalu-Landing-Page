import { useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { Canvas } from '@react-three/fiber';
import { PersistentScene } from '../components/canvas/PersistentScene';
import { useHintaluStore } from '../store/useHintaluStore';
import { AnimatePresence, motion } from 'framer-motion';
import { FloatingNavbar } from '../components/global/FloatingNavbar';
import { GlobalFooter } from '../components/global/GlobalFooter';
import { CtaModal } from '../components/global/CtaModal';

export function RootLayout() {
  const location = useLocation();
  const setCameraPreset = useHintaluStore((state) => state.setCameraPreset);

  useEffect(() => {
    setCameraPreset(location.pathname);
  }, [location.pathname, setCameraPreset]);

  return (
    <div className="relative w-full h-screen overflow-hidden bg-[var(--color-hintalu-bg-light)] text-[var(--color-hintalu-text-primary)] font-sans">
      {/* WebGL Layer - Persistent */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <Canvas camera={{ position: [0, 0, 5] }}>
          <PersistentScene />
        </Canvas>
      </div>

      {/* DOM Layer - Route Transitions */}
      <div className="relative z-10 w-full h-full overflow-y-auto overflow-x-hidden flex flex-col">
        <FloatingNavbar />
        <CtaModal />

        <AnimatePresence mode="wait">
          <motion.div
            key={location.pathname}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.6, ease: "easeInOut" }}
            className="flex-grow flex flex-col"
          >
            <div className="flex-grow">
              <Outlet />
            </div>
            <GlobalFooter />
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
