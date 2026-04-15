import { TrendUpIcon, TrendDownIcon } from './Icons';

const KPICard = ({ label, value, unit, status, trend, change, subtitle }) => {
  const isPositive = trend === 'up';
  const statusColors = {
    critical: {
      bg: 'bg-[#FEF2F2]',
      text: 'text-[#DC2626]',
      border: 'border-[#DC2626]',
    },
    warning: {
      bg: 'bg-[#FFFBEB]',
      text: 'text-[#D97706]',
      border: 'border-[#D97706]',
    },
    normal: {
      bg: 'bg-[#F0FDF4]',
      text: 'text-[#16A34A]',
      border: 'border-[#16A34A]',
    },
  };

  const colors = statusColors[status] || statusColors.normal;

  return (
    <div className="bg-white border border-[#E2E8F0] rounded-lg p-4 shadow-sm hover:shadow-md transition-shadow">
      <div className="flex items-start justify-between mb-2">
        <p className="text-xs font-medium uppercase tracking-wider text-[#64748B]">
          {label}
        </p>
        <span
          className={`inline-block px-2 py-0.5 text-[10px] font-semibold rounded ${colors.bg} ${colors.text} border ${colors.border}`}
        >
          {status?.toUpperCase() || 'NORMAL'}
        </span>
      </div>
      <p className="text-[28px] font-semibold text-[#1e293b] leading-none">
        {value}
        {unit && <span className="text-sm font-normal text-[#64748B] ml-1">{unit}</span>}
      </p>
      {change && (
        <div className="flex items-center gap-1 mt-2">
          <span
            className={`inline-flex items-center gap-0.5 text-xs font-medium ${
              isPositive ? 'text-[#16A34A]' : 'text-[#DC2626]'
            }`}
          >
            {isPositive ? <TrendUpIcon /> : <TrendDownIcon />}
            {change}
          </span>
          <span className="text-xs text-[#64748B]">vs yesterday</span>
        </div>
      )}
      {subtitle && (
        <p className="text-xs text-[#64748B] mt-1">{subtitle}</p>
      )}
    </div>
  );
};

export default KPICard;