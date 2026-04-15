import { useState, useEffect } from 'react';

const CriticalAlertBanner = ({ message, onDismiss }) => {
  const [isVisible, setIsVisible] = useState(false);
  const [isDismissed, setIsDismissed] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const handleDismiss = () => {
    setIsVisible(false);
    setTimeout(() => {
      setIsDismissed(true);
      onDismiss && onDismiss();
    }, 300);
  };

  if (isDismissed) return null;

  return (
    <div
      className={`bg-[#FEF2F2] border-l-4 border-[#DC2626] rounded-lg overflow-hidden transition-all duration-300 ${
        isVisible ? 'max-h-40 opacity-100 translate-y-0' : 'max-h-0 opacity-0 -translate-y-2'
      }`}
    >
      <div className="px-4 py-3 flex items-start justify-between gap-3">
        <div className="flex items-start gap-3">
          <span className="text-lg leading-none mt-0.5">⚠</span>
          <p className="text-sm text-[#991b1b] leading-relaxed">
            {message}
          </p>
        </div>
        <button
          onClick={handleDismiss}
          className="text-[#DC2626] hover:text-[#991b1b] transition-colors p-1 -mr-1 -mt-0.5"
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M18 6L6 18M6 6l12 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
          </svg>
        </button>
      </div>
    </div>
  );
};

export default CriticalAlertBanner;