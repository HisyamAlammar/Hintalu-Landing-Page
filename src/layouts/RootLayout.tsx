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
    <>
      {/* WebGL Layer - Persistent, z-8: above Bridge bg and text, below opaque sections */}
      <div className="fixed inset-0 z-8 pointer-events-none">
        <Canvas camera={{ position: [0, 0, 5] }}>
          <PersistentScene />
        </Canvas>
      </div>

      {/* DOM Layer - Normal document flow, scrolls naturally */}
      <div className="relative min-h-screen bg-transparent text-[var(--color-hintalu-text-primary)] font-sans">
        <FloatingNavbar />
        <CtaModal />

        <AnimatePresence mode="wait">
          <motion.main
            key={location.pathname}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.6, ease: "easeInOut" }}
          >
            <Outlet />
            <GlobalFooter />
          </motion.main>
        </AnimatePresence>
      </div>
    </>
  );
}
