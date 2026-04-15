import { useState } from 'react';

const posts = [
  {
    id: 1,
    avatar: 'AH',
    avatarColor: 'bg-[#2563EB]',
    name: '@analyst_handle',
    platform: 'Twitter/X',
    time: '2 jam lalu',
    text: 'Dolar tembus 16.919, tertinggi dalam setahun. Dampaknya ke subsidi BBM bisa sangat besar tahun ini.',
    tags: ['#DolarNaik', '#EkonomiIndonesia'],
    sentiment: 'negative',
    sentimentLabel: 'NEGATIF',
    engagement: { likes: 234, retweets: 89, comments: 45 },
  },
  {
    id: 2,
    avatar: 'RW',
    avatarColor: 'bg-[#16A34A]',
    name: '@riset_watch',
    platform: 'Twitter/X',
    time: '5 jam lalu',
    text: 'PMI Manufaktur 53,80 masih ekspansif. Sektor industri tetap tumbuh meski tekanan global meningkat.',
    tags: ['#PMIExpansion', '#Manufaktur'],
    sentiment: 'positive',
    sentimentLabel: 'POSITIF',
    engagement: { likes: 156, retweets: 67, comments: 23 },
  },
  {
    id: 3,
    avatar: 'KE',
    avatarColor: 'bg-[#9333EA]',
    name: '@katadata_id',
    platform: 'Berita Online',
    time: '8 jam lalu',
    text: 'Harga minyak ICP capai $100.53 per barel, subsidi BBM berpotensi membengkak Rp 50 triliun.',
    tags: ['#HargaMinyak', '#SubsidiBBM', '#APBN'],
    sentiment: 'negative',
    sentimentLabel: 'NEGATIF',
    engagement: { views: '12.4k', likes: 445, retweets: 312 },
  },
];

const sentimentStyles = {
  negative: {
    badge: 'bg-[#FEF2F2] text-[#DC2626]',
    border: 'border-l-[#DC2626]',
  },
  positive: {
    badge: 'bg-[#F0FDF4] text-[#16A34A]',
    border: 'border-l-[#16A34A]',
  },
  neutral: {
    badge: 'bg-[#F8FAFC] text-[#64748B]',
    border: 'border-l-[#94A3B8]',
  },
};

const RecentPostsFeed = () => {
  const [activeTab, setActiveTab] = useState('semua');

  const tabs = [
    { id: 'semua', label: 'Semua' },
    { id: 'negatif', label: 'Negatif' },
    { id: 'positif', label: 'Positif' },
  ];

  const filteredPosts = activeTab === 'semua'
    ? posts
    : posts.filter((post) =>
        activeTab === 'negatif' ? post.sentiment === 'negative' : post.sentiment === 'positive'
      );

  return (
    <div className="bg-white border border-[#E2E8F0] rounded-lg p-5 shadow-sm">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-sm font-semibold text-[#1e293b]">Postingan Terkait Isu Kritis</h3>

        <div className="flex border border-[#E2E8F0] rounded-md overflow-hidden">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-3 py-1.5 text-xs font-medium transition-colors ${
                activeTab === tab.id
                  ? 'bg-[#1B3A6B] text-white'
                  : 'bg-white text-[#64748B] hover:bg-[#F8FAFC]'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      <div className="space-y-4">
        {filteredPosts.map((post) => {
          const styles = sentimentStyles[post.sentiment];
          return (
            <div
              key={post.id}
              className={`border-l-4 ${styles.border} bg-[#F8FAFC] rounded-lg p-4 hover:bg-[#F1F5F9] transition-colors`}
            >
              <div className="flex items-start gap-3">
                <div className={`w-10 h-10 rounded-full ${post.avatarColor} flex items-center justify-center text-white text-sm font-medium`}>
                  {post.avatar}
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-sm font-medium text-[#1e293b]">{post.name}</span>
                    <span className="text-xs text-[#94a3b8]">·</span>
                    <span className="text-xs text-[#64748B]">{post.platform}</span>
                    <span className="text-xs text-[#94a3b8]">·</span>
                    <span className="text-xs text-[#64748B]">{post.time}</span>
                  </div>

                  <p className="text-sm text-[#475569] leading-relaxed mb-2">
                    {post.text}
                  </p>

                  <div className="flex flex-wrap gap-2 mb-3">
                    {post.tags.map((tag) => (
                      <span
                        key={tag}
                        className="text-xs text-[#2563EB] hover:underline cursor-pointer"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className="flex items-center justify-between">
                    <span className={`px-2 py-0.5 text-[10px] font-semibold rounded ${styles.badge}`}>
                      {post.sentimentLabel}
                    </span>

                    <div className="flex items-center gap-4 text-xs text-[#94a3b8]">
                      {post.engagement.views && (
                        <span className="flex items-center gap-1">
                          <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                          </svg>
                          {post.engagement.views}
                        </span>
                      )}
                      <span className="flex items-center gap-1">
                        <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                        </svg>
                        {post.engagement.likes}
                      </span>
                      <span className="flex items-center gap-1">
                        <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 19l-7-7 7-7M3 5l7 7-7 7" />
                        </svg>
                        {post.engagement.retweets}
                      </span>
                      <span className="flex items-center gap-1">
                        <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                        </svg>
                        {post.engagement.comments}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <button className="w-full mt-4 py-2 text-sm font-medium text-[#2563EB] hover:bg-[#F8FAFC] rounded-lg transition-colors">
        Lihat semua postingan →
      </button>
    </div>
  );
};

export default RecentPostsFeed;