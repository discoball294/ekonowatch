import { useState } from 'react';
import { BellIcon, RefreshIcon, ChevronDownIcon, MenuIcon } from './Icons';
import { useDashboard } from '../context/DashboardContext';

const TopBar = ({ onMenuClick }) => {
  const { isRefreshing, handleRefresh, toggleAlertPanel, unreadCount, selectedPeriod, setSelectedPeriod } = useDashboard();
  const [showPeriodDropdown, setShowPeriodDropdown] = useState(false);

  const periods = ['Harian', 'Mingguan', 'Bulanan'];

  return (
    <header className="h-14 bg-white border-b border-[#E2E8F0] flex items-center justify-between px-4 lg:px-6">
      <div className="flex items-center gap-4">
        <button
          onClick={onMenuClick}
          className="lg:hidden p-2 text-[#64748B] hover:text-[#1B3A6B] transition-colors"
        >
          <MenuIcon />
        </button>
        <h1 className="text-xl font-semibold text-[#1B3A6B]">Dashboard Overview</h1>
      </div>

      <div className="hidden md:flex items-center gap-6">
        <span className="text-sm text-[#64748B]">
          Update: 14 Apr 2026, 08.00 WIB
        </span>

        <button
          onClick={handleRefresh}
          className="flex items-center gap-2 px-3 py-1.5 text-sm font-medium text-[#1B3A6B] border border-[#E2E8F0] rounded-md hover:bg-[#F8FAFC] transition-colors"
        >
          <RefreshIcon spinning={isRefreshing} />
          <span>Refresh</span>
        </button>

        <div className="relative">
          <button
            onClick={() => setShowPeriodDropdown(!showPeriodDropdown)}
            className="flex items-center gap-2 px-3 py-1.5 text-sm font-medium text-[#1B3A6B] border border-[#E2E8F0] rounded-md hover:bg-[#F8FAFC] transition-colors"
          >
            <span>{selectedPeriod}</span>
            <ChevronDownIcon />
          </button>
          {showPeriodDropdown && (
            <div className="absolute right-0 mt-1 w-32 bg-white border border-[#E2E8F0] rounded-md shadow-lg z-10">
              {periods.map((p) => (
                <button
                  key={p}
                  onClick={() => {
                    setSelectedPeriod(p);
                    setShowPeriodDropdown(false);
                  }}
                  className={`w-full px-3 py-2 text-left text-sm hover:bg-[#F8FAFC] ${
                    p === selectedPeriod ? 'text-[#2563EB] font-medium' : 'text-[#64748B]'
                  }`}
                >
                  {p}
                </button>
              ))}
            </div>
          )}
        </div>

        <button
          onClick={toggleAlertPanel}
          className="relative p-2 text-[#64748B] hover:text-[#1B3A6B] transition-colors"
        >
          <BellIcon />
          {unreadCount > 0 && (
            <span className="absolute top-1 right-1 w-4 h-4 bg-[#DC2626] text-white text-[10px] font-bold rounded-full flex items-center justify-center">
              {unreadCount}
            </span>
          )}
        </button>

        <div className="w-8 h-8 bg-[#2563EB] rounded-full flex items-center justify-center text-white text-sm font-medium">
          BS
        </div>
      </div>

      <div className="flex md:hidden items-center gap-3">
        <button
          onClick={toggleAlertPanel}
          className="relative p-2 text-[#64748B]"
        >
          <BellIcon />
          {unreadCount > 0 && (
            <span className="absolute top-1 right-1 w-4 h-4 bg-[#DC2626] text-white text-[10px] font-bold rounded-full flex items-center justify-center">
              {unreadCount}
            </span>
          )}
        </button>
        <div className="w-8 h-8 bg-[#2563EB] rounded-full flex items-center justify-center text-white text-sm font-medium">
          BS
        </div>
      </div>
    </header>
  );
};

export default TopBar;