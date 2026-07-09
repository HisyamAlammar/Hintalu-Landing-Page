import { COPY } from '../../content/copy';

const milestones = [
  { quarter: "Q3 2026", title: "Validasi Pakan Sirkular", desc: "Pilot batch pertama pakan internal (BSFL + Azolla)" },
  { quarter: "Q4 2026", title: "Validasi Produk Telur", desc: "Uji lab Omega-3, pembentukan batch traceability" },
  { quarter: "Q1 2027", title: "Pilot Mitra Peternak", desc: "Kolaborasi dengan 2-3 peternak mitra awal" },
  { quarter: "Q2 2027", title: "Validasi Pasar", desc: "Distribusi terbatas untuk feedback buyer awal" },
];

export function RoadmapValidasi() {
  return (
    <section
      className="py-24 px-8 md:px-24"
      style={{ background: 'white', position: 'relative', zIndex: 10 }}
    >
      <div className="max-w-4xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-4 text-gray-900">
          {COPY.home.roadmapHeader}
        </h2>
        {/* Disclaimer wajib tampil jelas — COPY §2.6 */}
        <p className="text-center text-sm text-[var(--color-hintalu-projected)] mb-16 font-medium border border-dashed border-[var(--color-hintalu-projected)] rounded-full px-6 py-2 w-fit mx-auto">
          {COPY.home.roadmapDisclaimer}
        </p>

        <div className="relative">
          {/* Dashed line — DESIGN §B.2 Section 5 */}
          <div className="absolute left-6 md:left-1/2 top-0 bottom-0 w-px border-l-2 border-dashed border-[var(--color-hintalu-projected)]" />

          <div className="space-y-12">
            {milestones.map((m, i) => (
              <div key={i} className={`relative flex items-start gap-8 ${i % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'}`}>
                {/* Dot */}
                <div className="absolute left-6 md:left-1/2 w-3 h-3 rounded-full bg-[var(--color-hintalu-projected)] -translate-x-1/2 mt-2 z-10" />

                <div className={`ml-14 md:ml-0 md:w-1/2 ${i % 2 === 0 ? 'md:pr-16 md:text-right' : 'md:pl-16'}`}>
                  <span className="inline-block text-xs font-semibold text-[var(--color-hintalu-projected)] border border-dashed border-[var(--color-hintalu-projected)] rounded-full px-3 py-1 mb-2">
                    Projected — {m.quarter}
                  </span>
                  <h3 className="text-lg font-bold text-gray-900">{m.title}</h3>
                  <p className="text-sm text-[var(--color-hintalu-text-muted)]">{m.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
