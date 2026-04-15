import { createContext, useContext, useState, useCallback } from 'react';

const DashboardContext = createContext(null);

export const useDashboard = () => {
  const context = useContext(DashboardContext);
  if (!context) {
    throw new Error('useDashboard must be used within DashboardProvider');
  }
  return context;
};

export const DashboardProvider = ({ children }) => {
  const [selectedPeriod, setSelectedPeriod] = useState('Bulanan');
  const [alertPanelOpen, setAlertPanelOpen] = useState(false);
  const [thresholdModalOpen, setThresholdModalOpen] = useState(false);
  const [alertDismissed, setAlertDismissed] = useState(false);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [activeAlerts, setActiveAlerts] = useState([
    {
      id: 1,
      severity: 'critical',
      title: 'Kurs Rupiah melampaui batas atas',
      description: 'Nilai aktual Rp 16.919 melebihi acuan Rp 16.900',
      timestamp: '2 jam lalu',
      read: false,
    },
    {
      id: 2,
      severity: 'critical',
      title: 'Harga Minyak ICP jauh di atas APBN',
      description: 'ICP $100.53 vs acuan $70 (+43.6%)',
      timestamp: '4 jam lalu',
      read: false,
    },
    {
      id: 3,
      severity: 'warning',
      title: 'Pertumbuhan Ekonomi di bawah target',
      description: '5.11% vs target 5.2-5.8%',
      timestamp: '6 jam lalu',
      read: false,
    },
    {
      id: 4,
      severity: 'warning',
      title: 'Koefisien Gini meningkat',
      description: '0.363 melampaui acuan 0.3',
      timestamp: '1 hari lalu',
      read: true,
    },
    {
      id: 5,
      severity: 'info',
      title: 'TFP Update: data baru tersedia',
      description: 'Bank Indonesia merilis data TFP terbaru',
      timestamp: '2 hari lalu',
      read: true,
    },
  ]);

  const unreadCount = activeAlerts.filter((a) => !a.read).length;

  const markAllAsRead = useCallback(() => {
    setActiveAlerts((prev) => prev.map((alert) => ({ ...alert, read: true })));
  }, []);

  const toggleAlertPanel = useCallback(() => {
    setAlertPanelOpen((prev) => !prev);
  }, []);

  const closeAlertPanel = useCallback(() => {
    setAlertPanelOpen(false);
  }, []);

  const openThresholdModal = useCallback(() => {
    setThresholdModalOpen(true);
  }, []);

  const closeThresholdModal = useCallback(() => {
    setThresholdModalOpen(false);
  }, []);

  const handleRefresh = useCallback(() => {
    setIsRefreshing(true);
    setTimeout(() => setIsRefreshing(false), 1500);
  }, []);

  const value = {
    selectedPeriod,
    setSelectedPeriod,
    alertPanelOpen,
    setAlertPanelOpen,
    toggleAlertPanel,
    closeAlertPanel,
    thresholdModalOpen,
    setThresholdModalOpen,
    openThresholdModal,
    closeThresholdModal,
    alertDismissed,
    setAlertDismissed,
    activeAlerts,
    unreadCount,
    markAllAsRead,
    isRefreshing,
    handleRefresh,
  };

  return (
    <DashboardContext.Provider value={value}>
      {children}
    </DashboardContext.Provider>
  );
};

export default DashboardContext;