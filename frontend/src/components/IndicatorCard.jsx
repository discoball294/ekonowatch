import { TrendUpIcon, TrendDownIcon } from './Icons';

const Sparkline = ({ data, status }) => {
  if (!data || data.length === 0) return null;

  const min = Math.min(...data);
  const max = Math.max(...data);
  const range = max - min || 1;

  const width = 60;
  const height = 24;
  const padding = 2;

  const points = data.map((value, index) => {
    const x = padding + (index / (data.length - 1)) * (width - 2 * padding);
    const y = height - padding - ((value - min) / range) * (height - 2 * padding);
    return `${x},${y}`;
  });

  const pathD = `M ${points.join(' L ')}`;

  const statusColors = {
    critical: '#DC2626',
    warning: '#D97706',
    normal: '#16A34A',
  };

  const color = statusColors[status] || statusColors.normal;

  return (
    <svg width={width} height={height} className="overflow-visible">
      <path
        d={pathD}
        fill="none"
        stroke={color}
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
};

const IndicatorCard = ({
  no,
  name,
  domain,
  unit,
  referenceValue,
  actualValue,
  status,
  trend,
  sparklineData
}) => {
  const statusColors = {
    critical: {
      bg: 'bg-[#FEF2F2]',
      text: 'text-[#DC2626]',
      dot: 'bg-[#DC2626]',
    },
    warning: {
      bg: 'bg-[#FFFBEB]',
      text: 'text-[#D97706]',
      dot: 'bg-[#D97706]',
    },
    normal: {
      bg: 'bg-[#F0FDF4]',
      text: 'text-[#16A34A]',
      dot: 'bg-[#16A34A]',
    },
  };

  const domainColors = {
    Moneter: 'bg-[#EFF6FF] text-[#2563EB]',
    Fiskal: 'bg-[#F0FDF4] text-[#16A34A]',
    Sosial: 'bg-[#FDF4FF] text-[#9333EA]',
    Industri: 'bg-[#FFF7ED] text-[#EA580C]',
  };

  const colors = statusColors[status] || statusColors.normal;
  const domainBadge = domainColors[domain] || domainColors.Moneter;
  const isPositiveTrend = trend >= 0;

  return (
    <div className={`${colors.bg} border border-[#E2E8F0] rounded-lg p-4 shadow-sm hover:shadow-md transition-shadow min-w-[200px]`}>
      <div className="flex items-center justify-between mb-2">
        <div className="flex items-center gap-2">
          <span className="text-xs text-[#64748B]">No. {no}</span>
          <span className={`px-2 py-0.5 text-[10px] font-medium rounded ${domainBadge}`}>
            {domain}
          </span>
        </div>
        <div className={`w-2 h-2 rounded-full ${colors.dot}`} />
      </div>

      <h4 className="text-sm font-medium text-[#1e293b] mb-3 leading-snug">{name}</h4>

      <div className="flex items-end justify-between mb-3">
        <div>
          <p className="text-xl font-semibold text-[#1e293b] leading-none">{actualValue}</p>
          <p className="text-xs text-[#64748B] mt-0.5">{unit}</p>
        </div>
        <Sparkline data={sparklineData} status={status} />
      </div>

      <div className="border-t border-[#E2E8F0] pt-2">
        <p className="text-xs text-[#64748B] mb-1">
          Acuan: <span className="font-medium">{referenceValue}</span>
        </p>
        <div className="flex items-center gap-1">
          {trend !== 0 ? (
            <>
              <span className={`inline-flex items-center gap-0.5 text-xs font-medium ${isPositiveTrend ? 'text-[#16A34A]' : 'text-[#DC2626]'}`}>
                {isPositiveTrend ? <TrendUpIcon /> : <TrendDownIcon />}
                {trend > 0 ? '+' : ''}{trend}%
              </span>
              <span className="text-xs text-[#64748B]">vs bulan lalu</span>
            </>
          ) : (
            <span className="text-xs text-[#64748B]">vs bulan lalu</span>
          )}
        </div>
      </div>
    </div>
  );
};

export default IndicatorCard;