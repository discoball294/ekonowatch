import { ChartIcon, DashboardIcon, MoneterIcon, FiskalIcon, KesejahteraanIcon, IndustriIcon, SocialIcon, LaporanIcon, AlertIcon, LogoutIcon } from './Icons';
import { useDashboard } from '../context/DashboardContext';

const menuItems = [
  { id: 'dashboard', label: 'Dashboard', icon: DashboardIcon, active: true },
  { id: 'moneter', label: 'Indikator Moneter', icon: MoneterIcon },
  { id: 'fiskal', label: 'Fiskal & Stabilitas', icon: FiskalIcon },
  { id: 'kesejahteraan', label: 'Kesejahteraan Sosial', icon: KesejahteraanIcon },
  { id: 'industri', label: 'Industri', icon: IndustriIcon },
  { id: 'sosial', label: 'Sosial Media Monitor', icon: SocialIcon },
  { id: 'laporan', label: 'Laporan & Export', icon: LaporanIcon },
  { id: 'pengaturan', label: 'Pengaturan Alert', icon: AlertIcon, isModal: true },
];

const Sidebar = ({ isOpen, onClose }) => {
  const { openThresholdModal } = useDashboard();

  const handleMenuClick = (item) => {
    if (item.isModal) {
      openThresholdModal();
    }
    if (onClose) onClose();
  };

  return (
    <>
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={onClose}
        />
      )}
      <aside
        className={`fixed left-0 top-0 h-full w-60 bg-white border-r border-[#E2E8F0] z-50 flex flex-col transition-transform duration-300 lg:translate-x-0 ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="p-5 border-b border-[#E2E8F0]">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-[#1B3A6B] rounded-lg flex items-center justify-center text-white">
              <ChartIcon />
            </div>
            <span className="text-lg font-semibold text-[#1B3A6B]">EkonomiWatch</span>
          </div>
        </div>

        <nav className="flex-1 p-4 overflow-y-auto">
          <ul className="space-y-1">
            {menuItems.map((item) => (
              <li key={item.id}>
                <button
                  onClick={() => handleMenuClick(item)}
                  className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                    item.active
                      ? 'bg-[#1B3A6B] text-white'
                      : 'text-[#64748B] hover:bg-[#F8FAFC] hover:text-[#1B3A6B]'
                  }`}
                >
                  <item.icon />
                  <span>{item.label}</span>
                </button>
              </li>
            ))}
          </ul>
        </nav>

        <div className="p-4 border-t border-[#E2E8F0]">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 bg-[#2563EB] rounded-full flex items-center justify-center text-white text-sm font-medium">
              BS
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-[#1e293b] truncate">Budi Santoso</p>
              <p className="text-xs text-[#64748B]">Analis Ekonomi</p>
            </div>
            <button className="p-2 text-[#64748B] hover:text-[#DC2626] transition-colors">
              <LogoutIcon />
            </button>
          </div>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;