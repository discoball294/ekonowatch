import { PieChart, Pie, Cell, ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip, Legend } from 'recharts';

const sentimentData = [
  { name: 'Negatif', value: 58, color: '#DC2626', count: 48200 },
  { name: 'Netral', value: 22, color: '#94A3B8', count: 18300 },
  { name: 'Positif', value: 20, color: '#16A34A', count: 16600 },
];

const volumeData = [
  { day: 'Sen', kurs: 18, minyak: 15, ihsg: 19 },
  { day: 'Sel', kurs: 21, minyak: 16, ihsg: 24 },
  { day: 'Rab', kurs: 19, minyak: 18, ihsg: 21 },
  { day: 'Kam', kurs: 25, minyak: 22, ihsg: 24 },
  { day: 'Jum', kurs: 23, minyak: 20, ihsg: 25 },
  { day: 'Sab', kurs: 28, minyak: 26, ihsg: 25 },
  { day: 'Min', kurs: 32, minyak: 28, ihsg: 24 },
];

const topIssues = [
  { rank: 1, topic: 'Kurs & Dolar', mentions: '48.2k', sentiment: 'Negatif', sentimentColor: '#DC2626', trend: '↑23%', trendDir: 'up' },
  { rank: 2, topic: 'Harga Minyak/BBM', mentions: '31.5k', sentiment: 'Negatif', sentimentColor: '#DC2626', trend: '↑15%', trendDir: 'up' },
  { rank: 3, topic: 'IHSG & Saham', mentions: '19.8k', sentiment: 'Negatif', sentimentColor: '#DC2626', trend: '↑8%', trendDir: 'up' },
  { rank: 4, topic: 'BI Rate', mentions: '8.2k', sentiment: 'Netral', sentimentColor: '#94A3B8', trend: '→0%', trendDir: 'neutral' },
  { rank: 5, topic: 'Inflasi', mentions: '6.7k', sentiment: 'Positif', sentimentColor: '#16A34A', trend: '↓5%', trendDir: 'down' },
];

const CustomTooltip = ({ active, payload }) => {
  if (active && payload && payload.length) {
    const data = payload[0].payload;
    const total = data.kurs + data.minyak + data.ihsg;
    return (
      <div className="bg-white border border-[#E2E8F0] rounded-lg p-3 shadow-lg text-xs">
        <p className="font-medium text-[#1e293b] mb-1">{data.day}</p>
        <p className="text-[#DC2626]">Kurs: {data.kurs}k</p>
        <p className="text-[#D97706]">Minyak: {data.minyak}k</p>
        <p className="text-[#9333EA]">IHSG: {data.ihsg}k</p>
        <p className="font-medium text-[#1e293b] mt-1 border-t pt-1">Total: {total}k</p>
      </div>
    );
  }
  return null;
};

const SentimentScoreCard = () => {
  const total = sentimentData.reduce((sum, d) => sum + d.count, 0);
  const dominant = sentimentData[0];

  return (
    <div className="bg-[#F8FAFC] rounded-lg p-4">
      <h3 className="text-xs font-medium text-[#64748B] mb-3">Skor Sentimen</h3>

      <div className="flex flex-col items-center">
        <div className="relative w-[120px] h-[120px]">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={sentimentData}
                cx="50%"
                cy="50%"
                innerRadius={35}
                outerRadius={55}
                paddingAngle={2}
                dataKey="value"
                stroke="none"
                startAngle={90}
                endAngle={-270}
              >
                {sentimentData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
            </PieChart>
          </ResponsiveContainer>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span className="text-lg font-semibold text-[#1e293b]">{dominant.value}%</span>
            <span className="text-[10px] text-[#64748B]">Dominan</span>
          </div>
        </div>

        <div className="mt-3 w-full space-y-2">
          {sentimentData.map((item) => (
            <div key={item.name} className="flex items-center justify-between text-xs">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full" style={{ backgroundColor: item.color }} />
                <span className="text-[#64748B]">{item.name}</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="font-medium text-[#1e293b]">{item.value}%</span>
                <span className="text-[#94A3B8]">({(item.count / 1000).toFixed(1)}k)</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

const VolumeTrendCard = () => {
  return (
    <div className="bg-[#F8FAFC] rounded-lg p-4">
      <h3 className="text-xs font-medium text-[#64748B] mb-3">Volume Trend (7 Hari)</h3>

      <div className="h-[100px]">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={volumeData} margin={{ top: 5, right: 5, left: 0, bottom: 0 }}>
            <defs>
              <linearGradient id="colorKurs" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#DC2626" stopOpacity={0.3} />
                <stop offset="95%" stopColor="#DC2626" stopOpacity={0} />
              </linearGradient>
              <linearGradient id="colorMinyak" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#D97706" stopOpacity={0.3} />
                <stop offset="95%" stopColor="#D97706" stopOpacity={0} />
              </linearGradient>
              <linearGradient id="colorIHSG" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#9333EA" stopOpacity={0.3} />
                <stop offset="95%" stopColor="#9333EA" stopOpacity={0} />
              </linearGradient>
            </defs>
            <XAxis dataKey="day" tick={{ fontSize: 10, fill: '#64748B' }} axisLine={false} tickLine={false} />
            <YAxis hide />
            <Tooltip content={<CustomTooltip />} />
            <Area type="monotone" dataKey="kurs" stackId="1" stroke="#DC2626" fill="url(#colorKurs)" strokeWidth={2} />
            <Area type="monotone" dataKey="minyak" stackId="1" stroke="#D97706" fill="url(#colorMinyak)" strokeWidth={2} />
            <Area type="monotone" dataKey="ihsg" stackId="1" stroke="#9333EA" fill="url(#colorIHSG)" strokeWidth={2} />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      <div className="flex items-center justify-center gap-4 mt-2 text-[10px]">
        <div className="flex items-center gap-1">
          <div className="w-2 h-0.5 bg-[#DC2626]" />
          <span className="text-[#64748B]">Kurs</span>
        </div>
        <div className="flex items-center gap-1">
          <div className="w-2 h-0.5 bg-[#D97706]" />
          <span className="text-[#64748B]">Minyak</span>
        </div>
        <div className="flex items-center gap-1">
          <div className="w-2 h-0.5 bg-[#9333EA]" />
          <span className="text-[#64748B]">IHSG</span>
        </div>
      </div>
    </div>
  );
};

const TopIssuesCard = () => {
  return (
    <div className="bg-[#F8FAFC] rounded-lg p-4">
      <h3 className="text-xs font-medium text-[#64748B] mb-3">Top Isu</h3>

      <div className="space-y-1">
        {topIssues.map((issue) => (
          <div
            key={issue.rank}
            className="flex items-center gap-2 py-1.5 px-2 rounded hover:bg-[#EFF6FF] transition-colors cursor-pointer"
          >
            <span className="w-4 text-[10px] font-medium text-[#64748B]">{issue.rank}</span>
            <span className="flex-1 text-xs text-[#1e293b] truncate">{issue.topic}</span>
            <span className="text-[10px] text-[#64748B]">{issue.mentions}</span>
            <span className="text-[10px] font-medium" style={{ color: issue.sentimentColor }}>
              {issue.sentiment.charAt(0)}
            </span>
            <span className={`text-[10px] ${issue.trendDir === 'up' ? 'text-[#DC2626]' : issue.trendDir === 'down' ? 'text-[#16A34A]' : 'text-[#64748B]'}`}>
              {issue.trend}
            </span>
          </div>
        ))}
      </div>

      <button className="w-full mt-3 py-1.5 text-xs text-[#2563EB] hover:bg-[#EFF6FF] rounded transition-colors">
        Lihat semua →
      </button>
    </div>
  );
};

const SentimentOverview = () => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
      <SentimentScoreCard />
      <VolumeTrendCard />
      <TopIssuesCard />
    </div>
  );
};

export default SentimentOverview;