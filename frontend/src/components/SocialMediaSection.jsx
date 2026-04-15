import { useState } from 'react';
import SentimentOverview from './SentimentOverview';
import KeywordsCloud from './KeywordsCloud';
import RecentPostsFeed from './RecentPostsFeed';

const SocialMediaSection = () => {
  const [selectedSources, setSelectedSources] = useState(['twitter', 'google', 'news']);
  const [dateRange, setDateRange] = useState('7d');

  const sources = [
    { id: 'twitter', label: 'Twitter/X' },
    { id: 'google', label: 'Google Trends' },
    { id: 'news', label: 'Berita Online' },
  ];

  const dateRanges = [
    { id: '24h', label: '24 Jam' },
    { id: '7d', label: '7 Hari' },
    { id: '30d', label: '30 Hari' },
  ];

  const toggleSource = (sourceId) => {
    setSelectedSources((prev) =>
      prev.includes(sourceId)
        ? prev.filter((s) => s !== sourceId)
        : [...prev, sourceId]
    );
  };

  return (
    <section className="space-y-4">
      <div className="bg-white border border-[#E2E8F0] rounded-lg p-5 shadow-sm">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div>
            <h2 className="text-base font-semibold text-[#1e293b]">Monitor Sosial Media</h2>
            <p className="text-xs text-[#64748B] mt-0.5">
              Analisis sentimen publik terhadap isu ekonomi · Diperbarui setiap 6 jam
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div className="flex gap-2">
              {sources.map((source) => (
                <button
                  key={source.id}
                  onClick={() => toggleSource(source.id)}
                  className={`px-3 py-1.5 text-xs font-medium rounded-full transition-colors ${
                    selectedSources.includes(source.id)
                      ? 'bg-[#1B3A6B] text-white'
                      : 'bg-[#F8FAFC] text-[#64748B] border border-[#E2E8F0] hover:bg-[#F1F5F9]'
                  }`}
                >
                  {source.label}
                </button>
              ))}
            </div>

            <select
              value={dateRange}
              onChange={(e) => setDateRange(e.target.value)}
              className="px-3 py-1.5 text-xs border border-[#E2E8F0] rounded-md focus:outline-none focus:ring-2 focus:ring-[#2563EB] bg-white"
            >
              {dateRanges.map((range) => (
                <option key={range.id} value={range.id}>
                  {range.label}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      <SentimentOverview />
      <KeywordsCloud />
      <RecentPostsFeed />
    </section>
  );
};

export default SocialMediaSection;