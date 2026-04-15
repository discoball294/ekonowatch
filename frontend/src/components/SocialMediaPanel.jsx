const socialPosts = [
  {
    platform: 'twitter',
    author: '@ekonomi_ri',
    time: '2 jam lalu',
    content: 'Inflasi April 2026保持在 3.2% sesuai ekspektasi. BPS melaporkan terkendali di уровень nasional #EkonomiRI',
    sentiment: 'positive',
    likes: 234,
    retweets: 89,
  },
  {
    platform: 'facebook',
    author: 'Kementerian Keuangan RI',
    time: '4 jam lalu',
    content: 'Realisasi APBN Q1 2026 menunjukkan defisit lebih rendah dari target. Pengelolaan fiskal tetap terjaga baik...',
    sentiment: 'positive',
    likes: 567,
    shares: 123,
  },
  {
    platform: 'instagram',
    author: '@bank_indonesia',
    time: '6 jam lalu',
    content: 'BI Rate tetap 6% menjaga stabilitas moneter. Perekonomian nasional tetap kokoh di tengah tantangan global.',
    sentiment: 'neutral',
    likes: 1203,
    comments: 89,
  },
  {
    platform: 'news',
    author: 'Kompas.com',
    time: '8 jam lalu',
    content: 'Ekonomi Digital Indonesia tumbuh 18% jadi sektor penggerak utama ekonomi domestik sepanjang 2026.',
    sentiment: 'positive',
    reads: '15.2K',
  },
];

const SocialMediaPanel = () => {
  const getPlatformIcon = (platform) => {
    const icons = {
      twitter: (
        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
          <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
        </svg>
      ),
      facebook: (
        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
          <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
        </svg>
      ),
      instagram: (
        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
          <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
        </svg>
      ),
      news: (
        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
          <path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-5 14H7v-2h7v2zm3-4H7v-2h10v2zm0-4H7V7h10v2z" />
        </svg>
      ),
    };
    return icons[platform] || icons.news;
  };

  const getSentimentColor = (sentiment) => {
    switch (sentiment) {
      case 'positive':
        return 'bg-[#F0FDF4] text-[#16A34A]';
      case 'negative':
        return 'bg-[#FEF2F2] text-[#DC2626]';
      default:
        return 'bg-[#F8FAFC] text-[#64748B]';
    }
  };

  const getPlatformColor = (platform) => {
    switch (platform) {
      case 'twitter':
        return 'text-[#1DA1F2]';
      case 'facebook':
        return 'text-[#1877F2]';
      case 'instagram':
        return 'text-[#E4405F]';
      default:
        return 'text-[#64748B]';
    }
  };

  return (
    <div className="bg-white border border-[#E2E8F0] rounded-lg p-5 shadow-sm">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h3 className="text-sm font-semibold text-[#1e293b]">
            Media Sosial & News Monitor
          </h3>
          <p className="text-xs text-[#64748B] mt-0.5">
            Update real-time dari berbagai platform
          </p>
        </div>
        <span className="px-2 py-1 text-[10px] font-medium bg-[#F0FDF4] text-[#16A34A] rounded">
          +12 POSTingan baru
        </span>
      </div>

      <div className="space-y-4">
        {socialPosts.map((post, index) => (
          <div
            key={index}
            className="p-3 bg-[#F8FAFC] rounded-lg hover:bg-[#F1F5F9] transition-colors"
          >
            <div className="flex items-start justify-between mb-2">
              <div className="flex items-center gap-2">
                <span className={getPlatformColor(post.platform)}>
                  {getPlatformIcon(post.platform)}
                </span>
                <span className="text-xs font-medium text-[#1e293b]">
                  {post.author}
                </span>
                <span className="text-xs text-[#94a3b8]">•</span>
                <span className="text-xs text-[#94a3b8]">{post.time}</span>
              </div>
              <span
                className={`px-2 py-0.5 text-[10px] font-medium rounded ${getSentimentColor(
                  post.sentiment
                )}`}
              >
                {post.sentiment === 'positive'
                  ? 'Positif'
                  : post.sentiment === 'negative'
                  ? 'Negatif'
                  : 'Netral'}
              </span>
            </div>
            <p className="text-sm text-[#475569] leading-relaxed mb-2">
              {post.content}
            </p>
            <div className="flex items-center gap-4 text-xs text-[#94a3b8]">
              {post.likes !== undefined && (
                <span className="flex items-center gap-1">
                  <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                  </svg>
                  {post.likes}
                </span>
              )}
              {post.retweets !== undefined && (
                <span className="flex items-center gap-1">
                  <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 19l-7-7 7-7M3 5l7 7-7 7" />
                  </svg>
                  {post.retweets}
                </span>
              )}
              {post.shares !== undefined && (
                <span className="flex items-center gap-1">
                  <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z" />
                  </svg>
                  {post.shares}
                </span>
              )}
              {post.comments !== undefined && (
                <span className="flex items-center gap-1">
                  <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                  </svg>
                  {post.comments}
                </span>
              )}
              {post.reads !== undefined && (
                <span className="flex items-center gap-1">
                  <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                  </svg>
                  {post.reads} reads
                </span>
              )}
            </div>
          </div>
        ))}
      </div>

      <button className="w-full mt-4 py-2 text-sm font-medium text-[#2563EB] hover:bg-[#F8FAFC] rounded-lg transition-colors">
        Lihat Semua Postingan
      </button>
    </div>
  );
};

export default SocialMediaPanel;