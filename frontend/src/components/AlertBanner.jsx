import { useState } from 'react';
import { ChevronUpIcon } from './Icons';

const AlertBanner = ({ alerts }) => {
  const [isCollapsed, setIsCollapsed] = useState(false);

  if (!alerts || alerts.length === 0) return null;

  return (
    <div className="bg-[#FEF2F2] border border-[#DC2626] rounded-lg overflow-hidden">
      <div
        className="flex items-center justify-between px-4 py-3 cursor-pointer"
        onClick={() => setIsCollapsed(!isCollapsed)}
      >
        <div className="flex items-center gap-3">
          <div className="w-2 h-2 bg-[#DC2626] rounded-full animate-pulse" />
          <span className="text-sm font-semibold text-[#DC2626]">
            {alerts.length} Indikator Kritis Terdeteksi
          </span>
        </div>
        <button className={`text-[#DC2626] transition-transform ${isCollapsed ? '-rotate-180' : ''}`}>
          <ChevronUpIcon />
        </button>
      </div>
      {!isCollapsed && (
        <div className="px-4 pb-4 space-y-2">
          {alerts.map((alert, index) => (
            <div
              key={index}
              className="flex items-center gap-2 text-sm text-[#991b1b]"
            >
              <span className="w-1 h-1 bg-[#DC2626] rounded-full" />
              <span>{alert}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default AlertBanner;