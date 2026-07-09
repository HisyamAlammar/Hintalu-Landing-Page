import { HeroSplitScreen } from './home/HeroSplitScreen';
import { BridgeTypography } from './home/BridgeTypography';

export function Home() {
  return (
    <div className="w-full flex flex-col">
      <HeroSplitScreen />
      <BridgeTypography />
      <div className="min-h-screen bg-[var(--color-hintalu-bg-light)] flex flex-col items-center justify-center px-8 relative z-10">
        <h2 className="text-4xl font-bold text-center">Kenapa Telur Hintalu?</h2>
        <p className="mt-8 text-[var(--color-hintalu-text-muted)] text-center max-w-2xl">
          Targeting Omega-3 Enrichment — nutrisi unggul, menyasar standar premium.<br />
          Traceability penuh — setiap batch tercatat dari pakan hingga panen.
        </p>
      </div>
    </div>
  );
}
