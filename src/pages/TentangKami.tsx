import { COPY } from '../content/copy';
import { useSEO } from '../hooks/useSEO';

export function TentangKami() {
  useSEO(
    "Tentang Kami & Tim - Hintalu",
    "Ketahui misi, founder credibility, dan status kepatuhan regulasi Phase 0 (Research & Pre-Pilot) dari platform agritech Hintalu."
  );
  return (
    <div className="min-h-screen pt-32 pb-24 px-8 md:px-24 bg-[var(--color-hintalu-bg-light)] relative z-10">
      <div className="max-w-4xl mx-auto">
        {/* Narasi Misi — DESIGN §B.6 */}
        <section className="mb-20">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-8">Tentang Hintalu</h1>
          <p className="text-lg text-[var(--color-hintalu-text-muted)] leading-relaxed">
            Hintalu lahir dari pertanyaan sederhana: mengapa peternak itik harus sepenuhnya bergantung pada pakan pabrikan
            yang harganya fluktuatif? Kami membangun ekosistem <em>{COPY.claimSafe.circularFeedEnvironment}</em> yang
            memberi peternak kontrol lebih besar atas biaya produksi, sambil meningkatkan potensi kualitas nutrisi telur.
          </p>
        </section>

        {/* Founder Credibility — PRD §8.6 ABT-001, DESIGN §B.6 */}
        <section className="mb-20 bg-white rounded-2xl p-8 shadow-sm border border-gray-100">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Founder & Tim</h2>
          <div className="flex flex-col md:flex-row gap-8 items-start">
            <div className="w-24 h-24 rounded-full bg-[var(--color-hintalu-primary)]/10 flex items-center justify-center text-3xl flex-shrink-0">
              👤
            </div>
            <div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Abyan Hisyam Al'ammar</h3>
              <p className="text-[var(--color-hintalu-text-muted)] leading-relaxed">
                {COPY.tentangKami.founderTemplate(
                  "Abyan Hisyam Al'ammar",
                  "ilmu komputer dan rekayasa perangkat lunak",
                  "data modeling, backend engineering, dan pengembangan sistem IoT"
                )}
              </p>
              <p className="text-sm text-gray-400 mt-3">
                Mahasiswa Fakultas Ilmu Komputer, Universitas Amikom Yogyakarta.
              </p>
            </div>
          </div>
        </section>

        {/* Status Compliance — PRD §8.6 ABT-002, DESIGN §B.6 */}
        <section className="bg-[var(--color-hintalu-bg-dark)] rounded-2xl p-8 text-white">
          <div className="flex items-center gap-4 mb-6">
            <span className="inline-block text-sm font-semibold text-[var(--color-hintalu-accent-gold)] bg-[var(--color-hintalu-accent-gold)]/15 border border-dashed border-[var(--color-hintalu-accent-gold)] rounded-full px-4 py-1.5">
              {COPY.tentangKami.complianceBadge}
            </span>
          </div>
          <h2 className="text-2xl font-bold mb-4">Status Regulasi & Kepatuhan</h2>
          <p className="text-gray-300 leading-relaxed">
            {COPY.tentangKami.complianceBody}
          </p>
          <p className="text-gray-400 text-sm mt-6 italic">
            Hintalu berkomitmen pada transparansi. Seluruh data dan proyeksi yang ditampilkan di platform ini
            diberi label status yang jelas ({COPY.claimSafe.modeledEstimate}) untuk membedakan asumsi dari hasil terukur.
          </p>
        </section>
      </div>
    </div>
  );
}
