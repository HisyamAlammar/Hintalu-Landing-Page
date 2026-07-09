import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const data = [
  { month: 'Bulan 1', konvensional: 4000, hintalu: 4000 },
  { month: 'Bulan 2', konvensional: 4300, hintalu: 4050 },
  { month: 'Bulan 3', konvensional: 4800, hintalu: 4100 },
  { month: 'Bulan 4', konvensional: 4500, hintalu: 4050 },
  { month: 'Bulan 5', konvensional: 5200, hintalu: 4100 },
  { month: 'Bulan 6', konvensional: 5500, hintalu: 4150 },
];

export function FeedCostCalculator() {
  return (
    <div className="w-full h-[400px] bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
      <h3 className="text-xl font-bold mb-6 text-gray-800 text-center">Proyeksi Feed Cost (per ekor)</h3>
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart
          data={data}
          margin={{ top: 10, right: 30, left: 0, bottom: 0 }}
        >
          <defs>
            <linearGradient id="colorKonvensional" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#9CA3AF" stopOpacity={0.8}/>
              <stop offset="95%" stopColor="#9CA3AF" stopOpacity={0}/>
            </linearGradient>
            <linearGradient id="colorHintalu" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#4A8B6F" stopOpacity={0.8}/>
              <stop offset="95%" stopColor="#4A8B6F" stopOpacity={0}/>
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" vertical={false} opacity={0.4} />
          <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{fill: '#6B7280', fontSize: 12}} dy={10} />
          <YAxis axisLine={false} tickLine={false} tick={{fill: '#6B7280', fontSize: 12}} dx={-10} tickFormatter={(val) => `Rp ${val}`} />
          <Tooltip 
            contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)' }}
            formatter={(value: any) => [`Rp ${value}`, 'Biaya']}
          />
          <Area type="monotone" dataKey="konvensional" name="Pakan Konvensional" stroke="#9CA3AF" fillOpacity={1} fill="url(#colorKonvensional)" />
          <Area type="monotone" dataKey="hintalu" name="Ekosistem Hintalu" stroke="#4A8B6F" fillOpacity={1} fill="url(#colorHintalu)" />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}
