import { COPY } from '../../content/copy';

export function HeroSplitScreen() {
  return (
    <section
      className="w-full h-screen flex flex-col md:flex-row overflow-hidden"
      style={{ position: 'relative', zIndex: 10 }}
    >
      {/* Kiri - Konvensional */}
      <div
        className="flex-1 flex flex-col justify-end p-8 md:p-16"
        style={{ background: 'var(--color-hintalu-bg-light)' }}
      >
        <div className="mb-24 md:mb-32">
          <p className="text-xs font-semibold uppercase tracking-widest mb-4" style={{ color: 'var(--color-hintalu-conventional)' }}>
            Konvensional
          </p>
          <h2 className="text-xl md:text-2xl lg:text-3xl font-semibold leading-snug" style={{ color: 'var(--color-hintalu-conventional)' }}>
            {COPY.home.heroSubKiri}
          </h2>
        </div>
      </div>
      
      {/* Kanan - Hintalu */}
      <div
        className="flex-1 flex flex-col justify-end p-8 md:p-16"
        style={{ background: 'var(--color-hintalu-primary)' }}
      >
        <div className="mb-24 md:mb-32">
          <p className="text-xs font-semibold uppercase tracking-widest text-white/60 mb-4">
            Hintalu
          </p>
          <h2 className="text-xl md:text-2xl lg:text-3xl font-semibold text-white leading-snug">
            {COPY.claimSafe.circularFeedEnvironment}.
            <br />
            <span style={{ color: 'var(--color-hintalu-accent-gold)' }}>
              Pakan terkontrol, biaya terukur.
            </span>
          </h2>
        </div>
      </div>
      
      {/* Center Headline — positioned at top-center, not overlapping side texts */}
      <div className="absolute inset-x-0 top-0 flex items-center justify-center h-full pointer-events-none px-4">
        <div className="text-center">
          <h1
            className="text-3xl sm:text-4xl md:text-6xl lg:text-7xl font-black tracking-tight leading-tight px-6 md:px-12 py-4 md:py-6 rounded-3xl shadow-2xl"
            style={{
              background: 'rgba(255, 255, 255, 0.92)',
              backdropFilter: 'blur(20px)',
              WebkitBackdropFilter: 'blur(20px)',
              color: 'var(--color-hintalu-text-primary)',
            }}
          >
            Pilih Masa Depan
            <br />
            Peternakan Itik Anda
          </h1>
        </div>
      </div>
    </section>
  );
}
