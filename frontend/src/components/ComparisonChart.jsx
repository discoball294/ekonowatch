import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  Cell,
} from 'recharts';

const indicatorsData = [
  { no:1, name:"Kurs Rupiah vs USD", actual:16919, reference:16500, status:"critical" },
  { no:2, name:"Harga Minyak", actual:100.53, reference:70, status:"critical" },
  { no:3, name:"IHSG", actual:7164, reference:9000, status:"critical" },
  { no:4, name:"BI-Rate", actual:4.75, reference:4.75, status:"normal" },
  { no:5, name:"SBN 10 Tahun", actual:6.85, reference:6.9, status:"normal" },
  { no:6, name:"Tingkat Inflasi", actual:0.68, reference:3, status:"warning" },
  { no:7, name:"Pertumbuhan Ekonomi", actual:5.11, reference:5.5, status:"warning" },
  { no:8, name:"PDB Nominal", actual:23820, reference:23820, status:"normal" },
  { no:9, name:"Tax Ratio to GDP", actual:10.08, reference:9.31, status:"normal" },
  { no:10, name:"Defisit Fiskal", actual:2.90, reference:3, status:"normal" },
  { no:11, name:"Cadangan Devisa", actual:151.9, reference:151.9, status:"normal" },
  { no:12, name:"Hutang Pemerintah", actual:9637, reference:9637, status:"warning" },
  { no:13, name:"Rasio Hutang/PDB", actual:40.46, reference:40.46, status:"normal" },
  { no:14, name:"Pengangguran Terbuka", actual:4.74, reference:4.74, status:"normal" },
  { no:15, name:"Jumlah Pengangguran", actual:7350000, reference:7350000, status:"normal" },
  { no:16, name:"Tingkat Kemiskinan", actual:8.25, reference:8.25, status:"normal" },
  { no:17, name:"Jumlah Orang Miskin", actual:23360000, reference:23360000, status:"normal" },
  { no:18, name:"Koefisien Gini", actual:0.363, reference:0.3, status:"warning" },
  { no:19, name:"PMI Manufaktur", actual:53.80, reference:53.80, status:"normal" },
  { no:20, name:"ICOR", actual:6.47, reference:6.47, status:"warning" },
  { no:21, name:"TFP", actual:1.80, reference:3.61, status:"critical" },
];

const calculateDeviation = (indicator) => {
  if (indicator.reference === 0) return 0;
  return Math.abs((indicator.actual - indicator.reference) / indicator.reference) * 100;
};

const sortedByDeviation = [...indicatorsData]
  .map((ind) => ({ ...ind, deviation: calculateDeviation(ind) }))
  .sort((a, b) => b.deviation - a.deviation)
  .slice(0, 8);

const chartData = sortedByDeviation.map((ind) => ({
  name: ind.name.length > 15 ? ind.name.substring(0, 15) + '...' : ind.name,
  fullName: ind.name,
  Aktual: ind.actual,
  Acuan: ind.reference,
  status: ind.status,
  deviation: ind.deviation,
}));

const statusColors = {
  critical: '#DC2626',
  warning: '#D97706',
  normal: '#16A34A',
};

const CustomTooltip = ({ active, payload }) => {
  if (active && payload && payload.length) {
    const data = payload[0]?.payload;
    if (!data) return null;
    return (
      <div className="bg-white border border-[#E2E8F0] rounded-lg p-3 shadow-lg">
        <p className="text-xs font-medium text-[#1e293b] mb-1">{data.fullName}</p>
        <p className="text-xs text-[#64748B]">
          Aktual: <span className="font-medium text-[#1e293b]">{data.Aktual?.toLocaleString()}</span>
        </p>
        <p className="text-xs text-[#64748B]">
          Acuan: <span className="font-medium text-[#1e293b]">{data.Acuan?.toLocaleString()}</span>
        </p>
        <p className="text-xs text-[#64748B]">
          Deviasi: <span className={`font-medium ${data.deviation > 5 ? 'text-[#DC2626]' : 'text-[#16A34A]'}`}>
            {data.deviation?.toFixed(1)}%
          </span>
        </p>
      </div>
    );
  }
  return null;
};

const ComparisonChart = () => {
  return (
    <div className="bg-white border border-[#E2E8F0] rounded-lg p-5 shadow-sm">
      <div className="mb-4">
        <h3 className="text-sm font-semibold text-[#1e293b]">Perbandingan Aktual vs Acuan</h3>
        <p className="text-xs text-[#64748B] mt-0.5">8 indikator dengan deviasi tertinggi</p>
      </div>

      <div className="h-[320px] overflow-y-auto">
        <ResponsiveContainer width="100%" height={320}>
          <BarChart
            layout="vertical"
            data={chartData}
            margin={{ top: 5, right: 30, left: 10, bottom: 5 }}
          >
            <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" horizontal={false} />
            <XAxis type="number" tick={{ fontSize: 11, fill: '#64748B' }} />
            <YAxis
              type="category"
              dataKey="name"
              tick={{ fontSize: 10, fill: '#64748B' }}
              width={100}
            />
            <Tooltip content={<CustomTooltip />} />
            <Legend
              wrapperStyle={{ fontSize: 12 }}
              formatter={(value) => (value === 'Aktual' ? 'Aktual' : 'Acuan')}
            />
            <Bar dataKey="Aktual" name="Aktual" radius={[0, 4, 4, 0]}>
              {chartData.map((entry, index) => (
                <Cell
                  key={`cell-${index}`}
                  fill={statusColors[entry.status] || '#2563EB'}
                />
              ))}
            </Bar>
            <Bar
              dataKey="Acuan"
              name="Acuan"
              fill="#94A3B8"
              strokeDasharray="5 5"
              radius={[0, 4, 4, 0]}
            />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default ComparisonChart;