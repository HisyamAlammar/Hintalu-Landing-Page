import { useEffect } from 'react';
import { useHintaluStore } from '../store/useHintaluStore';
import { ProductCtaButton } from '../components/global/ProductCtaButton';
import { COPY } from '../content/copy';
import { useSEO } from '../hooks/useSEO';

export function Produk() {
  const setEggInteractive = useHintaluStore((state) => state.setEggInteractive);
  const webglError = useHintaluStore((state) => state.webglError);

  useSEO(
    "Produk Telur Itik Premium - Hintalu",
    "Telur itik premium kaya Omega-3, dihasilkan dari Controlled Circular Feed Environment. Jaminan kualitas dan konsistensi supply B2B."
  );

  useEffect(() => {
    setEggInteractive(true);
    return () => setEggInteractive(false);
  }, [setEggInteractive]);

  return (
    <div
      className="w-full min-h-screen pt-32 px-8 md:px-24 relative"
      style={{ background: 'transparent', zIndex: 10 }}
    >
      {/* Hero Produk */}
      <div className="flex flex-col md:flex-row items-center justify-between min-h-[60vh] gap-12">
        <div className="w-full md:w-1/2">
          <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-4">
            {COPY.produk.heroValueProp}
          </h1>
          <p className="text-lg text-[var(--color-hintalu-text-muted)] mb-8">
            Setiap telur dihasilkan dari ekosistem pakan sirkular yang terukur,
            menjamin kualitas dan konsistensi supply.
          </p>
          <div className="flex gap-4">
            <ProductCtaButton id="cta-prod-wa" mode="whatsapp" />
            <ProductCtaButton id="cta-prod-modal" mode="modal-form" />
          </div>
          
          <p className="mt-8 text-sm text-gray-400 italic">
            * Drag/geser telur di kanan layar untuk melihat detail 3D.
          </p>
        </div>

        {/* Static 2D Egg Fallback when WebGL fails */}
        {webglError && (
          <div className="w-full md:w-1/2 flex items-center justify-center p-8 pointer-events-auto">
            <div className="w-64 h-80 bg-gradient-to-b from-[#FFFDF9] to-[#F1ECE1] rounded-[50%_50%_50%_50%/_60%_60%_40%_40%] shadow-2xl border border-yellow-100/50 flex flex-col items-center justify-center p-6 text-center transform rotate-12 transition-transform hover:scale-105 duration-300">
              <span className="text-xs font-semibold tracking-widest text-[var(--color-hintalu-accent-gold)] uppercase mb-2">Hintalu Premium</span>
              <span className="text-sm font-semibold text-[var(--color-hintalu-primary)] mb-4">Telur Itik Sirkular</span>
              <div className="w-16 h-0.5 bg-[var(--color-hintalu-accent-gold)]/30 mb-4" />
              <span className="text-[10px] font-semibold text-gray-400 uppercase tracking-wider">{COPY.claimSafe.circularFeedEnvironment}</span>
            </div>
          </div>
        )}
      </div>

      {/* Spesifikasi — DESIGN §B.3 */}
      <div className="max-w-4xl mx-auto py-16">
        <h2 className="text-2xl font-bold mb-8 text-gray-900">Spesifikasi</h2>
        <ul className="space-y-6">
          {COPY.produk.specs.map((spec, i) => (
            <li key={i} className="flex items-start gap-4">
              <span className="mt-1 bg-[var(--color-hintalu-accent-gold)] text-white w-6 h-6 rounded-full flex items-center justify-center text-xs flex-shrink-0 font-bold">✓</span>
              <span className="text-gray-800 font-medium">{spec}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Rencana Distribusi — PRD §8.3, COPY §3, DESIGN §B.3 */}
      <div className="max-w-4xl mx-auto py-16 border-t border-gray-200">
        <h2 className="text-2xl font-bold mb-4 text-gray-900">{COPY.produk.distribusiHeader}</h2>
        <p className="text-[var(--color-hintalu-text-muted)] mb-8 leading-relaxed">
          {COPY.produk.distribusiBody}
        </p>
      </div>

      {/* CTA Daftar Minat */}
      <div className="max-w-4xl mx-auto py-16 border-t border-gray-200 text-center">
        <ProductCtaButton id="cta-prod-footer-wa" mode="whatsapp" className="text-lg px-8 py-3" />
      </div>
    </div>
  );
}
