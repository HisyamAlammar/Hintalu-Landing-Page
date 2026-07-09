import { Link } from 'react-router-dom';
import { HeroSplitScreen } from './home/HeroSplitScreen';
import { BridgeTypography } from './home/BridgeTypography';
import { ScrollingCards } from '../components/ui/ScrollingCards';
import { RoadmapValidasi } from '../components/ui/RoadmapValidasi';
import { COPY } from '../content/copy';
import { useHintaluStore } from '../store/useHintaluStore';
import { useSEO } from '../hooks/useSEO';

export function Home() {
  const openModal = useHintaluStore((state) => state.openModal);

  useSEO(
    "Hintalu - Pilih Masa Depan Peternakan Itik Anda",
    "Hintalu membangun ekosistem Controlled Circular Feed Environment untuk menstabilkan feed cost per egg dan menghasilkan telur premium kaya Omega-3."
  );

  return (
    <div className="w-full">
      {/* ══════ SECTION 1: HERO ══════ */}
      <HeroSplitScreen />

      {/* ══════ SECTION 2: BRIDGE 3D (pinned) ══════ */}
      <BridgeTypography />

      {/* ══════ SECTION 3: KENAPA TELUR HINTALU ══════ */}
      <section
        className="py-24 px-8 md:px-24"
        style={{ background: 'var(--color-hintalu-bg-light)', position: 'relative', zIndex: 10 }}
      >
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-12">
            Kenapa Telur Hintalu?
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12 text-left">
            <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
              <div className="w-10 h-10 rounded-lg flex items-center justify-center mb-4" style={{ background: 'rgba(212, 169, 78, 0.15)' }}>
                <span className="text-lg">🥚</span>
              </div>
              <p className="text-gray-800 font-medium leading-relaxed">{COPY.home.kenapaP1}</p>
            </div>
            <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
              <div className="w-10 h-10 rounded-lg flex items-center justify-center mb-4" style={{ background: 'rgba(212, 169, 78, 0.15)' }}>
                <span className="text-lg">📋</span>
              </div>
              <p className="text-gray-800 font-medium leading-relaxed">{COPY.home.kenapaP2}</p>
            </div>
          </div>
          <Link
            to="/produk"
            className="inline-block font-semibold hover:underline text-lg"
            style={{ color: 'var(--color-hintalu-primary)' }}
          >
            {COPY.home.kenapaCta}
          </Link>
        </div>
      </section>

      {/* ══════ SECTION 4: CORE VALUE (Infinite Cards) ══════ */}
      <ScrollingCards />

      {/* ══════ SECTION 5: ROADMAP VALIDASI ══════ */}
      <RoadmapValidasi />

      {/* ══════ SECTION 6: CTA BRANCHING ══════ */}
      <section
        className="py-24 px-8 md:px-24"
        style={{ background: 'var(--color-hintalu-bg-dark)', position: 'relative', zIndex: 10 }}
      >
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-8">Siap Melangkah?</h2>
          <div className="flex flex-col md:flex-row gap-4 justify-center">
            <Link
              id="cta-branch-simulasi"
              to="/simulasi"
              className="px-8 py-3 rounded-full font-medium transition-colors"
              style={{ background: 'rgba(255,255,255,0.1)', border: '1px solid rgba(255,255,255,0.3)', color: 'white' }}
            >
              Jelajahi Simulasi
            </Link>
            <Link
              id="cta-branch-teknologi"
              to="/teknologi"
              className="px-8 py-3 rounded-full font-medium transition-colors"
              style={{ background: 'rgba(255,255,255,0.1)', border: '1px solid rgba(255,255,255,0.3)', color: 'white' }}
            >
              Lihat Teknologi
            </Link>
            <button
              id="cta-branch-modal"
              onClick={openModal}
              className="px-8 py-3 rounded-full font-bold shadow-lg transition-all hover:brightness-110"
              style={{ background: 'var(--color-hintalu-accent-gold)', color: 'white' }}
            >
              Kolaborasi Sekarang
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
