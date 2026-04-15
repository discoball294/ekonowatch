import { useEffect } from 'react';
import Sidebar from '../components/Sidebar';
import TopBar from '../components/TopBar';
import CriticalAlertBanner from '../components/CriticalAlertBanner';
import MetricCard from '../components/MetricCard';
import IndicatorSection from '../components/IndicatorSection';
import TrendChartPanel from '../components/TrendChartPanel';
import ComparisonChart from '../components/ComparisonChart';
import StatusDistribution from '../components/StatusDistribution';
import SocialMediaSection from '../components/SocialMediaSection';
import AlertHistorySidebar from '../components/AlertHistorySidebar';
import AlertThresholdModal from '../components/AlertThresholdModal';
import ExportPanel from '../components/ExportPanel';
import { useDashboard } from '../context/DashboardContext';

const generateSparkline = (status) => {
  const baseValues = {
    critical: [16.5, 16.6, 16.7, 16.8, 16.85, 16.9, 16.919],
    warning: [3.0, 3.1, 3.0, 2.9, 2.8, 2.7, 2.68],
    normal: [5.0, 5.1, 5.05, 5.1, 5.12, 5.11, 5.11],
  };
  return baseValues[status] || baseValues.normal;
};

const indicatorsData = [
  { no:1, name:"Kurs Rupiah vs USD", domain:"Moneter", unit:"Rp", reference:"16.500–16.900", actual:"16.919", status:"critical", trend:+0.12, sparklineData: generateSparkline('critical') },
  { no:2, name:"Harga Minyak", domain:"Moneter", unit:"USD/Barrel", reference:"$70", actual:"$100.53", status:"critical", trend:+4.2, sparklineData: generateSparkline('critical') },
  { no:3, name:"IHSG", domain:"Moneter", unit:"N", reference:"9.000", actual:"7.164", status:"critical", trend:-2.1, sparklineData: generateSparkline('critical') },
  { no:4, name:"BI-Rate", domain:"Moneter", unit:"%", reference:"4,75%", actual:"4,75%", status:"normal", trend:0, sparklineData: generateSparkline('normal') },
  { no:5, name:"SBN 10 Tahun", domain:"Moneter", unit:"%", reference:"6,6–7,2%", actual:"6,85%", status:"normal", trend:-0.3, sparklineData: generateSparkline('normal') },
  { no:6, name:"Tingkat Inflasi", domain:"Moneter", unit:"%", reference:"2–4%", actual:"0,68%", status:"warning", trend:-0.5, sparklineData: generateSparkline('warning') },
  { no:7, name:"Pertumbuhan Ekonomi", domain:"Fiskal", unit:"%", reference:"5,2–5,8%", actual:"5,11%", status:"warning", trend:-0.2, sparklineData: generateSparkline('warning') },
  { no:8, name:"PDB Nominal", domain:"Fiskal", unit:"Rp", reference:"Rp 23.820 T", actual:"23.820 T", status:"normal", trend:+1.1, sparklineData: generateSparkline('normal') },
  { no:9, name:"Tax Ratio to GDP", domain:"Fiskal", unit:"%", reference:"9,31%", actual:"10,08%", status:"normal", trend:+0.4, sparklineData: generateSparkline('normal') },
  { no:10, name:"Defisit Fiskal", domain:"Fiskal", unit:"%", reference:"3%", actual:"2,90%", status:"normal", trend:-0.1, sparklineData: generateSparkline('normal') },
  { no:11, name:"Cadangan Devisa", domain:"Fiskal", unit:"USD", reference:"$151,9 M", actual:"$151,9 M", status:"normal", trend:0, sparklineData: generateSparkline('normal') },
  { no:12, name:"Hutang Pemerintah", domain:"Fiskal", unit:"Rp", reference:"9.637 T", actual:"9.637 T", status:"warning", trend:+0.8, sparklineData: generateSparkline('warning') },
  { no:13, name:"Rasio Hutang/PDB", domain:"Fiskal", unit:"%", reference:"40,46%", actual:"40,46%", status:"normal", trend:0, sparklineData: generateSparkline('normal') },
  { no:14, name:"Pengangguran Terbuka", domain:"Sosial", unit:"%", reference:"4,74%", actual:"4,74%", status:"normal", trend:0, sparklineData: generateSparkline('normal') },
  { no:15, name:"Jumlah Pengangguran", domain:"Sosial", unit:"orang", reference:"7.350.000", actual:"7.350.000", status:"normal", trend:0, sparklineData: generateSparkline('normal') },
  { no:16, name:"Tingkat Kemiskinan", domain:"Sosial", unit:"%", reference:"8,25%", actual:"8,25%", status:"normal", trend:0, sparklineData: generateSparkline('normal') },
  { no:17, name:"Jumlah Orang Miskin", domain:"Sosial", unit:"orang", reference:"23.360.000", actual:"23.360.000", status:"normal", trend:0, sparklineData: generateSparkline('normal') },
  { no:18, name:"Koefisien Gini", domain:"Sosial", unit:"N", reference:"0,3", actual:"0,363", status:"warning", trend:+0.02, sparklineData: generateSparkline('warning') },
  { no:19, name:"PMI Manufaktur", domain:"Industri", unit:"%", reference:"53,80", actual:"53,80", status:"normal", trend:0, sparklineData: generateSparkline('normal') },
  { no:20, name:"ICOR", domain:"Industri", unit:"N", reference:"6,47", actual:"6,47", status:"warning", trend:+0.3, sparklineData: generateSparkline('warning') },
  { no:21, name:"TFP", domain:"Industri", unit:"%", reference:"3,61%", actual:"1,80%", status:"critical", trend:-0.5, sparklineData: generateSparkline('critical') },
];

const metricCards = [
  { label: 'Indikator Kritis', value: 3, trend: +2, trendLabel: 'vs bulan lalu', color: 'red', domain: 'Moneter' },
  { label: 'Perlu Perhatian', value: 4, trend: 0, trendLabel: 'vs bulan lalu', color: 'amber', domain: 'Fiskal' },
  { label: 'Status Normal', value: 14, trend: +1, trendLabel: 'vs bulan lalu', color: 'green', domain: 'Sosial' },
  { label: 'Alert Terkirim', value: 7, trend: null, trendLabel: 'minggu ini', color: 'blue', domain: 'Industri' },
];

const Dashboard = () => {
  const {
    sidebarOpen,
    setSidebarOpen,
    alertDismissed,
    setAlertDismissed,
    toggleAlertPanel,
    closeAlertPanel,
    closeThresholdModal,
    handleRefresh,
    isRefreshing,
  } = useDashboard();

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') return;

      switch (e.key.toLowerCase()) {
        case 'r':
          handleRefresh();
          break;
        case 'n':
          toggleAlertPanel();
          break;
        case 'escape':
          closeAlertPanel();
          closeThresholdModal();
          break;
        default:
          break;
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [handleRefresh, toggleAlertPanel, closeAlertPanel, closeThresholdModal]);

  const groupedIndicators = {
    Moneter: indicatorsData.filter(i => i.domain === 'Moneter'),
    Fiskal: indicatorsData.filter(i => i.domain === 'Fiskal'),
    Sosial: indicatorsData.filter(i => i.domain === 'Sosial'),
    Industri: indicatorsData.filter(i => i.domain === 'Industri'),
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC]">
      <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />

      <div className="lg:ml-60">
        <TopBar onMenuClick={() => setSidebarOpen(true)} />

        <main className="p-4 lg:p-6 space-y-6">
          {!alertDismissed && (
            <CriticalAlertBanner
              message="⚠ 3 indikator melewati batas acuan: Kurs Rupiah (Rp 16.919), Harga Minyak ($100.53), IHSG (7.164). Klik untuk detail →"
              onDismiss={() => setAlertDismissed(true)}
            />
          )}

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 lg:gap-4">
            {metricCards.map((card, index) => (
              <MetricCard
                key={index}
                label={card.label}
                value={card.value}
                trend={card.trend}
                trendLabel={card.trendLabel}
                color={card.color}
                domain={card.domain}
              />
            ))}
          </div>

          <div className="space-y-6">
            <IndicatorSection domain="Moneter" indicators={groupedIndicators.Moneter} />
            <IndicatorSection domain="Fiskal" indicators={groupedIndicators.Fiskal} />
            <IndicatorSection domain="Sosial" indicators={groupedIndicators.Sosial} />
            <IndicatorSection domain="Industri" indicators={groupedIndicators.Industri} />
          </div>

          <TrendChartPanel />

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4" style={{ gridTemplateColumns: '1fr 1fr' }}>
            <ComparisonChart />
            <StatusDistribution />
          </div>

          <SocialMediaSection />

          <ExportPanel />
        </main>
      </div>

      <AlertHistorySidebar />
      <AlertThresholdModal />
    </div>
  );
};

export default Dashboard;