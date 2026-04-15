import { useState } from 'react';
import IndicatorCard from './IndicatorCard';
import { ChevronDownIcon } from './Icons';

const IndicatorSection = ({ domain, indicators }) => {
  const [isCollapsed, setIsCollapsed] = useState(false);

  const domainColors = {
    Moneter: { badge: 'bg-[#EFF6FF] text-[#2563EB]', count: 'bg-[#2563EB]' },
    Fiskal: { badge: 'bg-[#F0FDF4] text-[#16A34A]', count: 'bg-[#16A34A]' },
    Sosial: { badge: 'bg-[#FDF4FF] text-[#9333EA]', count: 'bg-[#9333EA]' },
    Industri: { badge: 'bg-[#FFF7ED] text-[#EA580C]', count: 'bg-[#EA580C]' },
  };

  const colors = domainColors[domain] || domainColors.Moneter;

  return (
    <section className="mb-6">
      <div className="flex items-center justify-between mb-4">
        <button
          onClick={() => setIsCollapsed(!isCollapsed)}
          className="flex items-center gap-3 group"
        >
          <span className={`transform transition-transform duration-200 ${isCollapsed ? '' : 'rotate-180'}`}>
            <ChevronDownIcon />
          </span>
          <h2 className="text-sm font-semibold text-[#1e293b]">{domain}</h2>
          <span className={`px-2 py-0.5 text-[10px] font-medium rounded ${colors.badge}`}>
            {indicators.length} Indikator
          </span>
        </button>
      </div>

      <div className={`grid gap-4 transition-all duration-300 ${
        isCollapsed ? 'grid-rows-0 opacity-0 h-0 overflow-hidden' : 'grid-rows-1 opacity-100'
      }`}
      style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))' }}>
        {indicators.map((indicator) => (
          <IndicatorCard
            key={indicator.no}
            no={indicator.no}
            name={indicator.name}
            domain={indicator.domain}
            unit={indicator.unit}
            referenceValue={indicator.reference}
            actualValue={indicator.actual}
            status={indicator.status}
            trend={indicator.trend}
            sparklineData={indicator.sparklineData}
          />
        ))}
      </div>
    </section>
  );
};

export default IndicatorSection;