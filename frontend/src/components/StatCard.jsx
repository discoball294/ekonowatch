import { TrendUpIcon, TrendDownIcon } from './Icons';

const StatCard = ({ label, value, change, changeLabel, trend, icon: Icon }) => {
  const isPositive = trend === 'up';

  return (
    <div className="bg-white border border-[#E2E8F0] rounded-lg p-4 shadow-sm">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-xs font-medium uppercase tracking-wider text-[#64748B] mb-1">
            {label}
          </p>
          <p className="text-2xl font-semibold text-[#1e293b]">{value}</p>
          <div className="flex items-center gap-1 mt-2">
            <span
              className={`inline-flex items-center gap-1 text-xs font-medium ${
                isPositive ? 'text-[#16A34A]' : 'text-[#DC2626]'
              }`}
            >
              {isPositive ? <TrendUpIcon /> : <TrendDownIcon />}
              {change}
            </span>
            <span className="text-xs text-[#64748B]">{changeLabel}</span>
          </div>
        </div>
        {Icon && (
          <div className="w-10 h-10 bg-[#F8FAFC] rounded-lg flex items-center justify-center text-[#1B3A6B]">
            <Icon />
          </div>
        )}
      </div>
    </div>
  );
};

export default StatCard;