const ChartArea = () => {
  const data = [
    { month: 'Jan', value: 42 },
    { month: 'Feb', value: 48 },
    { month: 'Mar', value: 45 },
    { month: 'Apr', value: 52 },
    { month: 'Mei', value: 58 },
    { month: 'Jun', value: 55 },
    { month: 'Jul', value: 62 },
    { month: 'Agu', value: 68 },
    { month: 'Sep', value: 64 },
    { month: 'Okt', value: 72 },
    { month: 'Nov', value: 78 },
    { month: 'Des', value: 82 },
  ];

  const maxValue = Math.max(...data.map((d) => d.value));

  return (
    <div className="bg-white border border-[#E2E8F0] rounded-lg p-5 shadow-sm">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-sm font-semibold text-[#1e293b]">
            Indeks Ekonomi Indonesia
          </h3>
          <p className="text-xs text-[#64748B] mt-0.5">
            Tren 12 Bulan Terakhir
          </p>
        </div>
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 bg-[#2563EB] rounded-full" />
            <span className="text-xs text-[#64748B]">Indeks</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-8 h-0.5 bg-[#E2E8F0]" />
            <span className="text-xs text-[#64748B]">Target</span>
          </div>
        </div>
      </div>

      <div className="relative h-48">
        <div className="absolute inset-0 flex items-end">
          {data.map((item, index) => (
            <div
              key={index}
              className="flex-1 flex flex-col items-center gap-2"
            >
              <div
                className="w-full max-w-6 bg-[#2563EB] rounded-t transition-all duration-300 hover:bg-[#1B3A6B]"
                style={{ height: `${(item.value / maxValue) * 100}%` }}
              />
              <span className="text-[10px] text-[#64748B]">{item.month}</span>
            </div>
          ))}
        </div>
        <div
          className="absolute left-0 right-0 border-t-2 border-dashed border-[#E2E8F0] pointer-events-none"
          style={{ bottom: `${(75 / maxValue) * 100}%` }}
        >
          <span className="absolute -top-4 -left-2 text-[10px] text-[#64748B]">Target</span>
        </div>
      </div>

      <div className="mt-6 grid grid-cols-3 gap-4 pt-4 border-t border-[#E2E8F0]">
        <div>
          <p className="text-xs text-[#64748B]">Tertinggi</p>
          <p className="text-lg font-semibold text-[#1e293b]">82</p>
          <p className="text-xs text-[#64748B]">Des 2025</p>
        </div>
        <div>
          <p className="text-xs text-[#64748B]">Terendah</p>
          <p className="text-lg font-semibold text-[#1e293b]">42</p>
          <p className="text-xs text-[#64748B]">Jan 2025</p>
        </div>
        <div>
          <p className="text-xs text-[#64748B]">Rata-rata</p>
          <p className="text-lg font-semibold text-[#1e293b]">60.5</p>
          <p className="text-xs text-[#64748B]">+8.2% YoY</p>
        </div>
      </div>
    </div>
  );
};

export default ChartArea;