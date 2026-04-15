import { useDashboard } from '../context/DashboardContext';
import { CloseIcon } from './Icons';

const AlertHistorySidebar = () => {
  const { alertPanelOpen, closeAlertPanel, activeAlerts, markAllAsRead, unreadCount } = useDashboard();

  if (!alertPanelOpen) return null;

  const severityConfig = {
    critical: {
      border: 'border-l-[#DC2626]',
      bg: 'bg-[#FEF2F2]',
      icon: 'bg-[#DC2626]',
      label: 'KRITIS',
    },
    warning: {
      border: 'border-l-[#D97706]',
      bg: 'bg-[#FFFBEB]',
      icon: 'bg-[#D97706]',
      label: 'PERINGATAN',
    },
    info: {
      border: 'border-l-[#2563EB]',
      bg: 'bg-[#EFF6FF]',
      icon: 'bg-[#2563EB]',
      label: 'INFO',
    },
  };

  const BellIcon = () => (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M18 8A6 6 0 006 8c0 7-3 9-3 9h18s-3-2-3-9M13.73 21a2 2 0 01-3.46 0" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  );

  const WarningIcon = () => (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  );

  const InfoIcon = () => (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  );

  const getIcon = (severity) => {
    switch (severity) {
      case 'critical':
        return <WarningIcon />;
      case 'warning':
        return <BellIcon />;
      default:
        return <InfoIcon />;
    }
  };

  return (
    <>
      <div
        className="fixed inset-0 bg-black/50 z-40 transition-opacity duration-300"
        onClick={closeAlertPanel}
      />

      <aside
        className="fixed right-0 top-0 h-full w-80 bg-white border-l border-[#E2E8F0] z-50 flex flex-col shadow-xl transition-transform duration-300"
        style={{ transform: alertPanelOpen ? 'translateX(0)' : 'translateX(100%)' }}
      >
        <div className="flex items-center justify-between px-4 py-4 border-b border-[#E2E8F0]">
          <div className="flex items-center gap-2">
            <h2 className="text-sm font-semibold text-[#1e293b]">Notifikasi Alert</h2>
            {unreadCount > 0 && (
              <span className="px-1.5 py-0.5 text-[10px] font-bold bg-[#DC2626] text-white rounded-full">
                {unreadCount}
              </span>
            )}
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={markAllAsRead}
              className="text-xs text-[#2563EB] hover:text-[#1B3A6B] transition-colors"
            >
              Tandai semua dibaca
            </button>
            <button
              onClick={closeAlertPanel}
              className="p-1 text-[#64748B] hover:text-[#1e293b] transition-colors"
            >
              <CloseIcon />
            </button>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto">
          <div className="p-4 space-y-3">
            {activeAlerts.map((alert) => {
              const config = severityConfig[alert.severity];
              return (
                <div
                  key={alert.id}
                  className={`border-l-4 ${config.border} ${config.bg} rounded-r-lg p-3 transition-all duration-200 hover:shadow-sm cursor-pointer ${
                    !alert.read ? 'ring-1 ring-inset ring-[#E2E8F0]' : ''
                  }`}
                >
                  <div className="flex items-start gap-3">
                    <div className={`w-8 h-8 rounded-full ${config.icon} flex items-center justify-center text-white flex-shrink-0`}>
                      {getIcon(alert.severity)}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1">
                        <span className={`text-[10px] font-semibold ${config.icon.replace('bg-', 'text-')}`}>
                          {config.label}
                        </span>
                        {!alert.read && (
                          <span className="w-2 h-2 bg-[#2563EB] rounded-full" />
                        )}
                      </div>
                      <h4 className="text-sm font-medium text-[#1e293b] mb-1">{alert.title}</h4>
                      <p className="text-xs text-[#64748B] line-clamp-2">{alert.description}</p>
                      <div className="flex items-center justify-between mt-2">
                        <span className="text-[10px] text-[#94a3b8]">{alert.timestamp}</span>
                        <button className="text-xs text-[#2563EB] hover:text-[#1B3A6B] transition-colors">
                          Lihat detail →
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="p-4 border-t border-[#E2E8F0]">
          <button className="w-full py-2 text-sm font-medium text-[#2563EB] hover:bg-[#EFF6FF] rounded-lg transition-colors">
            Lihat semua 24 notifikasi →
          </button>
        </div>
      </aside>
    </>
  );
};

export default AlertHistorySidebar;