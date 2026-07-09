export function HeroSplitScreen() {
  return (
    <section className="relative w-full h-screen flex flex-col md:flex-row">
      {/* Kiri - Konvensional */}
      <div className="flex-1 bg-[var(--color-hintalu-bg-light)] flex items-center justify-center relative p-8">
        <div className="absolute inset-0 opacity-10 flex items-center justify-center pointer-events-none">
          <div className="w-64 h-32 border-4 border-dashed border-[var(--color-hintalu-conventional)] rounded-xl flex items-center justify-center text-[var(--color-hintalu-conventional)] font-bold text-xl text-center p-4">
            Conventional Carton Placeholder
          </div>
        </div>
        <div className="relative z-10 text-center md:text-right md:pr-12 md:border-r border-gray-300">
          <h2 className="text-3xl md:text-5xl font-bold text-gray-800 leading-tight">
            Ketergantungan pakan pabrikan.<br />
            <span className="text-[var(--color-hintalu-conventional)]">Biaya naik-turun tak terkendali.</span>
          </h2>
        </div>
      </div>
      
      {/* Kanan - Hintalu */}
      <div className="flex-1 bg-[#F59030] flex items-center justify-center relative p-8">
        <div className="absolute inset-0 opacity-10 flex items-center justify-center pointer-events-none">
          <div className="w-64 h-32 border-4 border-dashed border-white rounded-xl flex items-center justify-center text-white font-bold text-xl text-center p-4">
            Premium Carton Placeholder
          </div>
        </div>
        <div className="relative z-10 text-center md:text-left md:pl-12">
          <h2 className="text-3xl md:text-5xl font-bold text-white leading-tight">
            Controlled Circular Feed Environment.<br />
            <span className="text-[#FFECC7]">Pakan terkontrol, biaya terukur.</span>
          </h2>
        </div>
      </div>
      
      {/* Center Headline */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex flex-col items-center w-full max-w-4xl px-4 pointer-events-none">
        <h1 className="text-4xl md:text-7xl font-black text-center tracking-tight bg-white/90 backdrop-blur-md px-8 md:px-12 py-6 rounded-[3rem] shadow-2xl">
          Pilih Masa Depan<br/>Peternakan Itik Anda
        </h1>
      </div>
    </section>
  );
}
