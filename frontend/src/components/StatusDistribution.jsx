import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip } from 'recharts';

const data = [
  { name: 'Critical', value: 3, color: '#DC2626' },
  { name: 'Warning', value: 4, color: '#D97706' },
  { name: 'Normal', value: 14, color: '#16A34A' },
];

const totalIndicators = 21;

const CustomTooltip = ({ active, payload }) => {
  if (active && payload && payload.length) {
    const item = payload[0];
    const percentage = ((item.value / totalIndicators) * 100).toFixed(0);
    return (
      <div className="bg-white border border-[#E2E8F0] rounded-lg p-3 shadow-lg">
        <p className="text-xs font-medium" style={{ color: item.payload.color }}>
          {item.name}
        </p>
        <p className="text-sm font-semibold text-[#1e293b]">
          {item.value} Indikator ({percentage}%)
        </p>
      </div>
    );
  }
  return null;
};

const CustomLegend = ({ payload }) => {
  return (
    <div className="flex flex-col gap-2 mt-4">
      {payload.map((entry, index) => {
        const percentage = ((entry.value / totalIndicators) * 100).toFixed(0);
        return (
          <div key={index} className="flex items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <div
                className="w-3 h-3 rounded-full"
                style={{ backgroundColor: entry.color }}
              />
              <span className="text-xs text-[#64748B]">{entry.value}</span>
            </div>
            <span className="text-xs font-medium text-[#1e293b]">
              {entry.payload.name === 'Critical' ? 'Kritis' :
               entry.payload.name === 'Warning' ? 'Perhatian' : 'Normal'}
            </span>
            <span className="text-xs text-[#64748B]">{percentage}%</span>
          </div>
        );
      })}
    </div>
  );
};

const StatusDistribution = () => {
  return (
    <div className="bg-white border border-[#E2E8F0] rounded-lg p-5 shadow-sm">
      <div className="mb-4">
        <h3 className="text-sm font-semibold text-[#1e293b]">Distribusi Status</h3>
        <p className="text-xs text-[#64748B] mt-0.5">Ringkasan indikator berdasarkan status</p>
      </div>

      <div className="relative">
        <ResponsiveContainer width="100%" height={200}>
          <PieChart>
            <Pie
              data={data}
              cx="50%"
              cy="50%"
              innerRadius={55}
              outerRadius={80}
              paddingAngle={2}
              dataKey="value"
              stroke="none"
            >
              {data.map((entry, index) => (
                <Cell
                  key={`cell-${index}`}
                  fill={entry.color}
                />
              ))}
            </Pie>
            <Tooltip content={<CustomTooltip />} />
            <Legend
              content={<CustomLegend />}
              verticalAlign="bottom"
              align="center"
            />
          </PieChart>
        </ResponsiveContainer>

        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-center pointer-events-none">
          <p className="text-2xl font-semibold text-[#1e293b]">{totalIndicators}</p>
          <p className="text-xs text-[#64748B]">Indikator</p>
        </div>
      </div>

      <div className="mt-4 pt-4 border-t border-[#E2E8F0] grid grid-cols-3 gap-4">
        <div className="text-center">
          <p className="text-lg font-semibold text-[#DC2626]">3</p>
          <p className="text-[10px] text-[#64748B]">Kritis</p>
        </div>
        <div className="text-center">
          <p className="text-lg font-semibold text-[#D97706]">4</p>
          <p className="text-[10px] text-[#64748B]">Perhatian</p>
        </div>
        <div className="text-center">
          <p className="text-lg font-semibold text-[#16A34A]">14</p>
          <p className="text-[10px] text-[#64748B]">Normal</p>
        </div>
      </div>
    </div>
  );
};

export default StatusDistribution;