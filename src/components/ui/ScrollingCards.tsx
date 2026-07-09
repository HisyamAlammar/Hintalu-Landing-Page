import { COPY } from '../../content/copy';
import { useRef } from 'react';

export function ScrollingCards() {
  const trackRef = useRef<HTMLDivElement>(null);

  return (
    <section
      className="py-24 overflow-hidden"
      style={{ background: 'var(--color-hintalu-bg-light)', position: 'relative', zIndex: 10 }}
    >
      <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-gray-900">
        Core Value — Pilar Teknologi Hintalu
      </h2>

      {/* Infinite Auto-Scrolling Cards — PRD §8.2 HOM-003, DESIGN §B.2 Section 4 */}
      <div
        ref={trackRef}
        className="flex gap-6 animate-scroll-x hover:[animation-play-state:paused] w-max"
      >
        {/* Double cards for infinite loop illusion */}
        {[...COPY.home.coreValueCards, ...COPY.home.coreValueCards].map((card, i) => (
          <div
            key={i}
            className="w-80 flex-shrink-0 bg-white rounded-2xl p-8 shadow-sm border border-gray-100 hover:shadow-md hover:border-[var(--color-hintalu-primary)]/30 transition-all duration-300"
          >
            <div className="w-10 h-10 rounded-lg bg-[var(--color-hintalu-primary)]/10 flex items-center justify-center mb-4">
              <span className="text-lg">{['📡', '🔄', '🌿', '📊'][i % 4]}</span>
            </div>
            <h3 className="text-lg font-bold text-gray-900 mb-2">{card.title}</h3>
            <p className="text-sm text-[var(--color-hintalu-text-muted)] leading-relaxed">{card.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
