import { useState } from 'react';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ReferenceArea,
  ResponsiveContainer,
  BarChart,
  Bar,
} from 'recharts';

const indicatorOptions = [
  { name: 'Kurs Rupiah', domain: 'Moneter', unit: 'Rp', color: '#DC2626' },
  { name: 'Harga Minyak', domain: 'Moneter', unit: 'USD/Barrel', color: '#DC2626' },
  { name: 'IHSG', domain: 'Moneter', unit: 'N', color: '#DC2626' },
  { name: 'BI-Rate', domain: 'Moneter', unit: '%', color: '#16A34A' },
  { name: 'SBN 10 Tahun', domain: 'Moneter', unit: '%', color: '#16A34A' },
  { name: 'Tingkat Inflasi', domain: 'Moneter', unit: '%', color: '#D97706' },
  { name: 'Pertumbuhan Ekonomi', domain: 'Fiskal', unit: '%', color: '#D97706' },
  { name: 'PDB Nominal', domain: 'Fiskal', unit: 'Rp', color: '#16A34A' },
  { name: 'Tax Ratio to GDP', domain: 'Fiskal', unit: '%', color: '#16A34A' },
  { name: 'Defisit Fiskal', domain: 'Fiskal', unit: '%', color: '#16A34A' },
  { name: 'Cadangan Devisa', domain: 'Fiskal', unit: 'USD', color: '#16A34A' },
  { name: 'Hutang Pemerintah', domain: 'Fiskal', unit: 'Rp', color: '#D97706' },
  { name: 'Rasio Hutang/PDB', domain: 'Fiskal', unit: '%', color: '#16A34A' },
  { name: 'Pengangguran Terbuka', domain: 'Sosial', unit: '%', color: '#16A34A' },
  { name: 'Jumlah Pengangguran', domain: 'Sosial', unit: 'orang', color: '#16A34A' },
  { name: 'Tingkat Kemiskinan', domain: 'Sosial', unit: '%', color: '#16A34A' },
  { name: 'Jumlah Orang Miskin', domain: 'Sosial', unit: 'orang', color: '#16A34A' },
  { name: 'Koefisien Gini', domain: 'Sosial', unit: 'N', color: '#D97706' },
  { name: 'PMI Manufaktur', domain: 'Industri', unit: '%', color: '#16A34A' },
  { name: 'ICOR', domain: 'Industri', unit: 'N', color: '#D97706' },
  { name: 'TFP', domain: 'Industri', unit: '%', color: '#DC2626' },
];

const mockDataCache = {};

const generateMockData = (indicatorName) => {
  if (mockDataCache[indicatorName]) return mockDataCache[indicatorName];

  const months = ['Apr 25', 'Mei 25', 'Jun 25', 'Jul 25', 'Agu 25', 'Sep 25', 'Okt 25', 'Nov 25', 'Des 25', 'Jan 26', 'Feb 26', 'Mar 26'];

  const baseValues = {
    'Kurs Rupiah': 16100,
    'Harga Minyak': 78,
    'IHSG': 7500,
    'BI-Rate': 6,
    'SBN 10 Tahun': 6.8,
    'Tingkat Inflasi': 2.8,
    'Pertumbuhan Ekonomi': 5.0,
    'PDB Nominal': 22000,
    'Tax Ratio to GDP': 10.5,
    'Defisit Fiskal': 2.5,
    'Cadangan Devisa': 140,
    'Hutang Pemerintah': 9500,
    'Rasio Hutang/PDB': 38,
    'Pengangguran Terbuka': 5.2,
    'Jumlah Pengangguran': 7200000,
    'Tingkat Kemiskinanan': 9.0,
    'Jumlah Orang Miskin': 26000000,
    'Koefisien Gini': 0.38,
    'PMI Manufaktur': 52,
    'ICOR': 5.8,
    'TFP': 2.1,
  };

  const base = baseValues[indicatorName] || 100;
  const variance = base * 0.05;

  const data = months.map((month, i) => {
    const progress = i / (months.length - 1);
    const trend = indicatorName === 'Kurs Rupiah' || indicatorName === 'Harga Minyak' ? 1 : (indicatorName === 'IHSG' ? 0.95 : 1);
    const noise = (Math.random() - 0.5) * variance;
    const value = base + (base * (trend - 1) * progress) + noise;
    return {
      month,
      value: Math.round(value * 100) / 100,
      minRef: base * 0.98,
      maxRef: base * 1.02,
    };
  });

  mockDataCache[indicatorName] = data;
  return data;
};

const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    const data = payload[0].payload;
    return (
      <div className="bg-white border border-[#E2E8F0] rounded-lg p-3 shadow-lg">
        <p className="text-xs font-medium text-[#64748B] mb-1">{label}</p>
        <p className="text-sm font-semibold text-[#1e293b]">
          Nilai: {data.value.toLocaleString()}
        </p>
        <p className="text-xs text-[#64748B]">
          Acuan: {data.minRef.toLocaleString()} – {data.maxRef.toLocaleString()}
        </p>
      </div>
    );
  }
  return null;
};

const TrendChartPanel = () => {
  const [selectedIndicator, setSelectedIndicator] = useState('Kurs Rupiah');
  const [chartType, setChartType] = useState('line');

  const data = generateMockData(selectedIndicator);
  const indicator = indicatorOptions.find((i) => i.name === selectedIndicator);

  return (
    <div className="bg-white border border-[#E2E8F0] rounded-lg p-5 shadow-sm">
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-6">
        <div>
          <h3 className="text-sm font-semibold text-[#1e293b]">Tren Historis Indikator</h3>
          <p className="text-xs text-[#64748B] mt-0.5">Data 12 bulan terakhir</p>
        </div>
        <div className="flex items-center gap-3">
          <select
            value={selectedIndicator}
            onChange={(e) => setSelectedIndicator(e.target.value)}
            className="px-3 py-1.5 text-sm border border-[#E2E8F0] rounded-md focus:outline-none focus:ring-2 focus:ring-[#2563EB] bg-white"
          >
            {indicatorOptions.map((ind) => (
              <option key={ind.name} value={ind.name}>
                {ind.name}
              </option>
            ))}
          </select>
          <div className="flex border border-[#E2E8F0] rounded-md overflow-hidden">
            {['line', 'bar', 'area'].map((type) => (
              <button
                key={type}
                onClick={() => setChartType(type)}
                className={`px-3 py-1.5 text-xs font-medium transition-colors ${
                  chartType === type
                    ? 'bg-[#1B3A6B] text-white'
                    : 'bg-white text-[#64748B] hover:bg-[#F8FAFC]'
                }`}
              >
                {type === 'line' ? 'Garis' : type === 'bar' ? 'Batang' : 'Area'}
              </button>
            ))}
          </div>
        </div>
      </div>

      <ResponsiveContainer width="100%" height={280}>
        {chartType === 'bar' ? (
          <BarChart data={data} margin={{ top: 5, right: 20, left: 0, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
            <XAxis dataKey="month" tick={{ fontSize: 11, fill: '#64748B' }} />
            <YAxis tick={{ fontSize: 11, fill: '#64748B' }} />
            <Tooltip content={<CustomTooltip />} />
            <Legend wrapperStyle={{ fontSize: 12 }} />
            <ReferenceArea x1="Apr 25" x2="Mar 26" y1={data[0]?.minRef} y2={data[0]?.maxRef} fill="#FEF9C3" fillOpacity={0.5} />
            <Bar dataKey="value" name={selectedIndicator} fill={indicator?.color || '#2563EB'} radius={[4, 4, 0, 0]} />
          </BarChart>
        ) : (
          <LineChart data={data} margin={{ top: 5, right: 20, left: 0, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
            <XAxis dataKey="month" tick={{ fontSize: 11, fill: '#64748B' }} />
            <YAxis tick={{ fontSize: 11, fill: '#64748B' }} />
            <Tooltip content={<CustomTooltip />} />
            <Legend wrapperStyle={{ fontSize: 12 }} />
            {chartType === 'area' && (
              <ReferenceArea x1="Apr 25" x2="Mar 26" y1={data[0]?.minRef} y2={data[0]?.maxRef} fill="#FEF9C3" fillOpacity={0.5} />
            )}
            <Line
              type="monotone"
              dataKey="value"
              name={selectedIndicator}
              stroke={indicator?.color || '#2563EB'}
              strokeWidth={2}
              dot={false}
              activeDot={{ r: 6, fill: indicator?.color || '#2563EB' }}
            />
          </LineChart>
        )}
      </ResponsiveContainer>

      <div className="mt-4 pt-4 border-t border-[#E2E8F0] flex items-center gap-6 text-xs text-[#64748B]">
        <div className="flex items-center gap-2">
          <div className="w-4 h-0.5 bg-[#E2E8F0]" />
          <span>Kisaran Acuan</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-4 h-0.5 bg-[#DC2626]" />
          <span>Indikator Kritikal</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-4 h-0.5 bg-[#D97706]" />
          <span>Perlu Perhatian</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-4 h-0.5 bg-[#16A34A]" />
          <span>Normal</span>
        </div>
      </div>
    </div>
  );
};

export default TrendChartPanel;