import { useEffect } from 'react';
import { useHintaluStore } from '../store/useHintaluStore';
import { ProductCtaButton } from '../components/global/ProductCtaButton';
import { COPY } from '../content/copy';

export function Produk() {
  const setEggInteractive = useHintaluStore((state) => state.setEggInteractive);

  useEffect(() => {
    setEggInteractive(true);
    return () => setEggInteractive(false);
  }, [setEggInteractive]);

  return (
    <div className="w-full min-h-screen pt-32 px-8 md:px-24 relative z-10">
      {/* Hero Produk */}
      <div className="flex items-center min-h-[60vh] pointer-events-none">
        <div className="w-full md:w-1/2 pointer-events-auto">
          <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-4">
            {COPY.produk.heroValueProp}
          </h1>
          <p className="text-lg text-[var(--color-hintalu-text-muted)] mb-8">
            Setiap telur dihasilkan dari ekosistem pakan sirkular yang terukur,
            menjamin kualitas dan konsistensi supply.
          </p>
          <p className="text-sm text-gray-400 italic mb-8">
            * Drag/geser telur di kanan layar untuk melihat detail 3D.
          </p>
        </div>
      </div>

      {/* Spesifikasi — DESIGN §B.3 */}
      <div className="max-w-4xl mx-auto py-16">
        <h2 className="text-2xl font-bold mb-8 text-gray-900">Spesifikasi</h2>
        <ul className="space-y-6">
          {COPY.produk.specs.map((spec, i) => (
            <li key={i} className="flex items-start gap-4">
              <span className="mt-1 bg-[var(--color-hintalu-accent-gold)] text-white w-6 h-6 rounded-full flex items-center justify-center text-xs flex-shrink-0">✓</span>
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
        <ProductCtaButton mode="whatsapp" className="text-lg px-8 py-3" />
      </div>
    </div>
  );
}
