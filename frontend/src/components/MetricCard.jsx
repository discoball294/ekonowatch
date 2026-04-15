import { TrendUpIcon, TrendDownIcon } from './Icons';

const MetricCard = ({ label, value, trend, trendLabel, color, domain }) => {
  const colorMap = {
    red: {
      bg: 'bg-[#FEF2F2]',
      iconBg: 'bg-[#DC2626]',
      text: 'text-[#DC2626]',
      trendUp: 'text-[#DC2626]',
      trendDown: 'text-[#16A34A]',
    },
    amber: {
      bg: 'bg-[#FFFBEB]',
      iconBg: 'bg-[#D97706]',
      text: 'text-[#D97706]',
      trendUp: 'text-[#16A34A]',
      trendDown: 'text-[#16A34A]',
    },
    green: {
      bg: 'bg-[#F0FDF4]',
      iconBg: 'bg-[#16A34A]',
      text: 'text-[#16A34A]',
      trendUp: 'text-[#16A34A]',
      trendDown: 'text-[#DC2626]',
    },
    blue: {
      bg: 'bg-[#EFF6FF]',
      iconBg: 'bg-[#2563EB]',
      text: 'text-[#2563EB]',
      trendUp: 'text-[#16A34A]',
      trendDown: 'text-[#DC2626]',
    },
  };

  const colors = colorMap[color] || colorMap.blue;
  const isPositiveTrend = trend >= 0;

  return (
    <div className={`${colors.bg} border border-[#E2E8F0] rounded-lg p-4 shadow-sm`}>
      <div className="flex items-start justify-between mb-3">
        <div className={`w-4 h-4 rounded-full ${colors.iconBg}`} />
      </div>
      <p className="text-xs text-[#64748B] mb-1">{label}</p>
      <p className="text-[28px] font-semibold text-[#1e293b] leading-none mb-2">{value}</p>
      <div className="flex items-center gap-1 mb-3">
        {trend !== 0 ? (
          <>
            <span className={`inline-flex items-center gap-0.5 text-xs font-medium ${isPositiveTrend ? colors.trendUp : colors.trendDown}`}>
              {isPositiveTrend ? <TrendUpIcon /> : <TrendDownIcon />}
              {trend > 0 ? '+' : ''}{trend}%
            </span>
            <span className="text-xs text-[#64748B]">{trendLabel}</span>
          </>
        ) : (
          <span className="text-xs text-[#64748B]">{trendLabel}</span>
        )}
      </div>
      <span className={`inline-block px-2 py-0.5 text-[10px] font-medium rounded ${colors.iconBg} text-white`}>
        {domain}
      </span>
    </div>
  );
};

export default MetricCard;