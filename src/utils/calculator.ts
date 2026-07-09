/**
 * Feed Cost Calculator — Pure TypeScript arithmetic logic
 * Referensi: TRD §5.1–5.2, Unit Economics & Financial Model Section 8–9
 */

export interface SimulationInput {
  duckCount: number;
  internalFeedRatio: number; // Percentage 0-100
  commercialFeedPricePerKg: number; // default asumsi: IDR 10,000
  feedIntakePerDuckPerDay: number; // default asumsi: 0.13 kg (dari Data Room)
  eggsPerDuckPerDay: number; // default asumsi: 0.65 (dari Data Room)
}

export interface SimulationOutput {
  conventionalFeedCostPerEgg: number;
  hintaluFeedCostPerEgg: number;
  feedCostReductionPercent: number;
  projectedGrossMarginPercent: number;
  dataSourceType: "Modeled Estimate";
  assumptionNote: string;
}

// Konstanta asumsi — didokumentasikan secara eksplisit, bukan magic number tersembunyi.
// Internal feed TIDAK gratis: mencakup tenaga kerja, listrik, air, penyusutan alat,
// sesuai prinsip "Correct Feed Cost Logic" (Unit Economics & Financial Model, Section 9.4).
const INTERNAL_FEED_COST_RATIO_ASSUMPTION = 0.6; // internal feed cost diasumsikan 60% dari harga komersial

export const DEFAULT_INPUT: SimulationInput = {
  duckCount: 100,
  internalFeedRatio: 40,
  commercialFeedPricePerKg: 10000,
  feedIntakePerDuckPerDay: 0.13,
  eggsPerDuckPerDay: 0.65,
};

export function calculateEconomics(input: SimulationInput): SimulationOutput {
  const {
    duckCount,
    internalFeedRatio,
    commercialFeedPricePerKg,
    feedIntakePerDuckPerDay,
    eggsPerDuckPerDay,
  } = input;

  // Baseline konvensional (Unit Economics Section 9.1 & Data Room Section 3.1)
  const conventionalDailyFeedCost = duckCount * feedIntakePerDuckPerDay * commercialFeedPricePerKg;
  const conventionalFeedCostPerEgg = conventionalDailyFeedCost / (duckCount * eggsPerDuckPerDay);

  // Model Hintalu: sebagian pakan digantikan pakan internal dengan biaya produksi riil,
  // bukan potongan harga arbitrer dari harga komersial.
  const internalRatio = internalFeedRatio / 100;
  const blendedFeedCostPerKg =
    internalRatio * (commercialFeedPricePerKg * INTERNAL_FEED_COST_RATIO_ASSUMPTION) +
    (1 - internalRatio) * commercialFeedPricePerKg;

  const hintaluDailyFeedCost = duckCount * feedIntakePerDuckPerDay * blendedFeedCostPerKg;
  const hintaluFeedCostPerEgg = hintaluDailyFeedCost / (duckCount * eggsPerDuckPerDay);

  // Feed Cost Reduction Formula (Unit Economics Section 9.5)
  const feedCostReductionPercent =
    ((conventionalFeedCostPerEgg - hintaluFeedCostPerEgg) / conventionalFeedCostPerEgg) * 100;

  return {
    conventionalFeedCostPerEgg: Math.round(conventionalFeedCostPerEgg),
    hintaluFeedCostPerEgg: Math.round(hintaluFeedCostPerEgg),
    feedCostReductionPercent: Math.round(feedCostReductionPercent),
    projectedGrossMarginPercent: Math.round(feedCostReductionPercent),
    dataSourceType: "Modeled Estimate",
    assumptionNote:
      "Estimasi biaya internal mengasumsikan biaya produksi (tenaga kerja, listrik, air, penyusutan alat) — bukan pakan gratis. Berdasarkan model, belum data lapangan terukur.",
  };
}
