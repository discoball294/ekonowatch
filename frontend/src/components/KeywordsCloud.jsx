const keywords = [
  { text: '#DolarNaik', size: 'large', sentiment: 'critical' },
  { text: '#IHSGAnjlok', size: 'large', sentiment: 'critical' },
  { text: '#SubsidiBBM', size: 'large', sentiment: 'critical' },
  { text: '#HargaMinyak', size: 'medium', sentiment: 'warning' },
  { text: '#EkonomiIndonesia', size: 'medium', sentiment: 'warning' },
  { text: '#InflasiRendah', size: 'medium', sentiment: 'positive' },
  { text: '#BiRate', size: 'small', sentiment: 'neutral' },
  { text: '#PMIExpansion', size: 'small', sentiment: 'positive' },
  { text: '#KemiskinanTurun', size: 'small', sentiment: 'positive' },
  { text: '#APBN2026', size: 'small', sentiment: 'neutral' },
];

const sizeClasses = {
  large: 'text-base px-3 py-1',
  medium: 'text-sm px-2.5 py-1',
  small: 'text-xs px-2 py-0.5',
};

const sentimentColors = {
  critical: 'bg-[#FEF2F2] text-[#DC2626] border-[#DC2626]',
  warning: 'bg-[#FFFBEB] text-[#D97706] border-[#D97706]',
  positive: 'bg-[#F0FDF4] text-[#16A34A] border-[#16A34A]',
  neutral: 'bg-[#F8FAFC] text-[#64748B] border-[#E2E8F0]',
};

const KeywordsCloud = () => {
  const handleKeywordClick = (keyword) => {
    console.log('Filter by keyword:', keyword);
  };

  return (
    <div className="bg-white border border-[#E2E8F0] rounded-lg p-5 shadow-sm">
      <h3 className="text-xs font-medium text-[#64748B] mb-4">Kata Kunci Viral Minggu Ini</h3>

      <div className="flex flex-wrap gap-2">
        {keywords.map((keyword) => (
          <button
            key={keyword.text}
            onClick={() => handleKeywordClick(keyword.text)}
            className={`rounded-full border transition-all hover:scale-105 hover:shadow-sm ${sizeClasses[keyword.size]} ${sentimentColors[keyword.sentiment]}`}
          >
            {keyword.text}
          </button>
        ))}
      </div>
    </div>
  );
};

export default KeywordsCloud;