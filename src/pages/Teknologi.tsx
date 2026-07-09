import { COPY } from '../content/copy';
import { useSEO } from '../hooks/useSEO';

export function Teknologi() {
  const cards = COPY.home.coreValueCards;

  useSEO(
    "Teknologi & Infrastruktur Sirkular - Hintalu",
    "Deep dive ke 4 pilar infrastruktur Hintalu: Sensor & Barn Monitoring, Circular Protein Loop, Biomass Loop, dan Early Warning Early Detection."
  );

  return (
    <div className="min-h-screen pt-32 pb-24 px-8 md:px-24 bg-[var(--color-hintalu-bg-light)] relative z-10">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Teknologi & Infrastruktur
          </h1>
          <p className="text-lg text-[var(--color-hintalu-text-muted)] max-w-2xl mx-auto">
            Empat pilar infrastruktur yang memungkinkan {COPY.claimSafe.circularFeedEnvironment}.
          </p>
        </div>

        {/* Bento Grid 2x2 — DESIGN §B.4 */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {cards.map((card, i) => (
            <div
              key={i}
              className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100 hover:shadow-md hover:border-[var(--color-hintalu-primary)]/30 transition-all duration-300 group"
            >
              <div className="w-12 h-12 rounded-xl bg-[var(--color-hintalu-primary)]/10 flex items-center justify-center mb-5 group-hover:bg-[var(--color-hintalu-primary)]/20 transition-colors">
                <span className="text-xl">
                  {['📡', '🔄', '🌿', '📊'][i]}
                </span>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">{card.title}</h3>
              <p className="text-[var(--color-hintalu-text-muted)] leading-relaxed">{card.desc}</p>
            </div>
          ))}
        </div>

        <p className="text-center text-sm text-[var(--color-hintalu-text-muted)] mt-12 italic">
          Tingkat otomasi bersifat semi-automated. Sistem dirancang untuk mendukung keputusan peternak, bukan menggantikannya.
        </p>
      </div>
    </div>
  );
}
