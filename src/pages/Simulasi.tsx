import { useState, useMemo } from 'react';
import { calculateEconomics, DEFAULT_INPUT, type SimulationInput } from '../utils/calculator';
import { InfoTooltip } from '../components/global/InfoTooltip';
import { ProductCtaButton } from '../components/global/ProductCtaButton';
import { COPY } from '../content/copy';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { useSEO } from '../hooks/useSEO';

export function Simulasi() {
  const [input, setInput] = useState<SimulationInput>(DEFAULT_INPUT);
  const output = useMemo(() => calculateEconomics(input), [input]);

  useSEO(
    "Simulasi Stabilitas Feed Cost - Hintalu",
    "Hitung dan bandingkan estimasi stabilitas biaya pakan sirkular Hintalu vs pakan konvensional pabrikan secara real-time."
  );

  const chartData = [
    { name: 'Konvensional', cost: output.conventionalFeedCostPerEgg },
    { name: 'Hintalu', cost: output.hintaluFeedCostPerEgg },
  ];

  const updateField = (field: keyof SimulationInput, value: number) => {
    setInput(prev => ({ ...prev, [field]: value }));
  };

  return (
    <div className="min-h-screen pt-32 pb-24 px-8 md:px-24 flex flex-col items-center bg-[var(--color-hintalu-bg-light)] relative z-10">
      <div className="w-full max-w-5xl">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            {COPY.simulasi.header}
          </h1>
          <p className="text-lg text-[var(--color-hintalu-text-muted)] max-w-2xl mx-auto">
            Bandingkan biaya pakan konvensional dengan ekosistem pakan sirkular Hintalu.
          </p>
        </div>

        {/* Dashboard 2-column layout — DESIGN §B.5 */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* KIRI: Slider Input */}
          <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 space-y-8">
            <h3 className="text-lg font-bold text-gray-800">Parameter Input</h3>

            {/* Jumlah Itik */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Jumlah Itik: <span className="font-bold text-[var(--color-hintalu-primary)]">{input.duckCount}</span>
              </label>
              <input
                id="slider-duck-count"
                type="range" min={10} max={500} step={10}
                value={input.duckCount}
                onChange={(e) => updateField('duckCount', Number(e.target.value))}
                className="w-full accent-[var(--color-hintalu-primary)]"
              />
              <div className="flex justify-between text-xs text-gray-400 mt-1"><span>10</span><span>500</span></div>
            </div>

            {/* Internal Feed Ratio */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Internal Feed Ratio: <span className="font-bold text-[var(--color-hintalu-primary)]">{input.internalFeedRatio}%</span>
                <InfoTooltip text={COPY.simulasi.tooltipInternal} />
              </label>
              <input
                id="slider-feed-ratio"
                type="range" min={0} max={80} step={5}
                value={input.internalFeedRatio}
                onChange={(e) => updateField('internalFeedRatio', Number(e.target.value))}
                className="w-full accent-[var(--color-hintalu-primary)]"
              />
              <div className="flex justify-between text-xs text-gray-400 mt-1"><span>0%</span><span>80%</span></div>
            </div>

            {/* Harga Pakan Komersial */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Harga Pakan Komersial (/kg): <span className="font-bold text-[var(--color-hintalu-primary)]">Rp {input.commercialFeedPricePerKg.toLocaleString('id-ID')}</span>
              </label>
              <input
                id="slider-feed-price"
                type="range" min={5000} max={20000} step={500}
                value={input.commercialFeedPricePerKg}
                onChange={(e) => updateField('commercialFeedPricePerKg', Number(e.target.value))}
                className="w-full accent-[var(--color-hintalu-primary)]"
              />
              <div className="flex justify-between text-xs text-gray-400 mt-1"><span>Rp 5.000</span><span>Rp 20.000</span></div>
            </div>
          </div>

          {/* KANAN: Output */}
          <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 flex flex-col">
            <h3 className="text-lg font-bold text-gray-800 mb-2">Hasil Kalkulasi</h3>
            <span className="inline-block text-xs font-semibold text-[var(--color-hintalu-projected)] bg-[var(--color-hintalu-projected)]/10 border border-dashed border-[var(--color-hintalu-projected)] rounded-full px-3 py-1 mb-6 w-fit">
              {COPY.simulasi.labelOutput}
            </span>

            {/* Number Display */}
            <div className="grid grid-cols-2 gap-4 mb-6">
              <div className="text-center p-4 bg-gray-50 rounded-xl">
                <p className="text-xs text-gray-500 mb-1">Konvensional</p>
                <p className="text-3xl font-bold text-[var(--color-hintalu-conventional)] tabular-nums">
                  Rp {output.conventionalFeedCostPerEgg.toLocaleString('id-ID')}
                </p>
                <p className="text-xs text-gray-400">per telur</p>
              </div>
              <div className="text-center p-4 bg-[var(--color-hintalu-primary)]/5 rounded-xl border border-[var(--color-hintalu-primary)]/20">
                <p className="text-xs text-gray-500 mb-1">Hintalu</p>
                <p className="text-3xl font-bold text-[var(--color-hintalu-primary)] tabular-nums">
                  Rp {output.hintaluFeedCostPerEgg.toLocaleString('id-ID')}
                </p>
                <p className="text-xs text-gray-400">per telur</p>
              </div>
            </div>

            <div className="text-center mb-6 p-3 bg-[var(--color-hintalu-accent-gold)]/10 rounded-lg">
              <p className="text-sm text-gray-600">Estimasi Pengurangan Biaya</p>
              <p className="text-4xl font-bold text-[var(--color-hintalu-accent-gold)] tabular-nums">
                {output.feedCostReductionPercent}%
              </p>
            </div>

            {/* Chart */}
            <div className="flex-grow min-h-[200px]">
              <ResponsiveContainer width="100%" height={200}>
                <BarChart data={chartData} barCategoryGap="30%">
                  <CartesianGrid strokeDasharray="3 3" vertical={false} opacity={0.3} />
                  <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: '#6B7280', fontSize: 12 }} />
                  <YAxis axisLine={false} tickLine={false} tick={{ fill: '#6B7280', fontSize: 11 }} tickFormatter={(v) => `Rp${v}`} />
                  <Tooltip formatter={(value: any) => [`Rp ${Number(value).toLocaleString('id-ID')}`, 'Biaya/telur']} />
                  <Bar dataKey="cost" radius={[8, 8, 0, 0]}>
                    <Cell fill="#9CA3AF" />
                    <Cell fill="#4A8B6F" />
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>

            <p className="text-xs text-[var(--color-hintalu-text-muted)] text-center mt-4 italic">
              {COPY.simulasi.captionGrafik}
            </p>
          </div>
        </div>

        {/* CTA */}
        <div className="mt-16 flex flex-col items-center bg-white p-8 rounded-2xl shadow-sm border border-gray-100 text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Mulai Transformasi Peternakan Anda</h2>
          <p className="text-[var(--color-hintalu-text-muted)] mb-8 max-w-xl">
            Tingkatkan margin profit Anda dengan mengontrol biaya pakan secara mandiri.
          </p>
          <ProductCtaButton id="cta-sim-modal" mode="modal-form" />
        </div>
      </div>
    </div>
  );
}
