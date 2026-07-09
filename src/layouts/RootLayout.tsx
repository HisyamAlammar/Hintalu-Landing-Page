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
  const webglError = useHintaluStore((state) => state.webglError);
  const setWebglError = useHintaluStore((state) => state.setWebglError);

  useEffect(() => {
    setCameraPreset(location.pathname);
  }, [location.pathname, setCameraPreset]);

  return (
    <>
      {/* WebGL Layer - Persistent, z-8: above Bridge bg and text, below opaque sections */}
      <div className="fixed inset-0 z-8 pointer-events-none">
        {!webglError ? (
          <Canvas
            camera={{ position: [0, 0, 5] }}
            onCreated={({ gl }) => {
              const canvasEl = gl.domElement;
              const handleContextLost = (e: Event) => {
                e.preventDefault();
                setWebglError(true);
              };
              const handleContextRestored = () => {
                setWebglError(false);
              };
              canvasEl.addEventListener('webglcontextlost', handleContextLost);
              canvasEl.addEventListener('webglcontextrestored', handleContextRestored);
            }}
          >
            <PersistentScene />
          </Canvas>
        ) : (
          <div className="absolute inset-0 flex items-center justify-center bg-black/5 pointer-events-auto">
            <div className="bg-white/95 backdrop-blur-md p-6 rounded-2xl shadow-xl max-w-sm text-center border border-gray-100">
              <span className="text-4xl mb-3 block">⚠️</span>
              <h3 className="font-bold text-gray-900 text-lg mb-2">Platform Performa Statis</h3>
              <p className="text-xs text-gray-500 mb-4 leading-relaxed">
                Browser Anda mendeteksi hilangnya WebGL context. Platform beralih ke mode performa tinggi 2D.
              </p>
              <button 
                id="btn-restore-webgl"
                onClick={() => setWebglError(false)}
                className="px-6 py-2 bg-[var(--color-hintalu-primary)] text-white rounded-full text-xs font-semibold hover:bg-[var(--color-hintalu-primary-light)] transition-colors"
              >
                Muat Ulang 3D
              </button>
            </div>
          </div>
        )}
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
