import { useState, useEffect } from 'react';
import { useDashboard } from '../context/DashboardContext';
import { CloseIcon } from './Icons';

const defaultThresholds = [
  { id: 1, name: 'Kurs Rupiah', min: '15.000', max: '16.900', telegram: true, email: true, wa: false, active: true },
  { id: 2, name: 'Harga Minyak', min: '-', max: '75', telegram: true, email: false, wa: false, active: true },
  { id: 3, name: 'IHSG', min: '7.000', max: '-', telegram: false, email: false, wa: true, active: true },
  { id: 4, name: 'BI-Rate', min: '4.5', max: '5.5', telegram: false, email: true, wa: false, active: false },
  { id: 5, name: 'Inflasi', min: '2.0', max: '4.0', telegram: true, email: false, wa: true, active: true },
];

const AlertThresholdModal = () => {
  const { thresholdModalOpen, closeThresholdModal } = useDashboard();
  const [thresholds, setThresholds] = useState(defaultThresholds);
  const [hasUnsavedChanges, setHasUnsavedChanges] = useState(false);
  const [showUnsavedWarning, setShowUnsavedWarning] = useState(false);

  useEffect(() => {
    const handleEscape = (e) => {
      if (e.key === 'Escape') {
        if (hasUnsavedChanges) {
          setShowUnsavedWarning(true);
        } else {
          closeThresholdModal();
        }
      }
    };

    if (thresholdModalOpen) {
      document.addEventListener('keydown', handleEscape);
      document.body.style.overflow = 'hidden';
    }

    return () => {
      document.removeEventListener('keydown', handleEscape);
      document.body.style.overflow = '';
    };
  }, [thresholdModalOpen, hasUnsavedChanges, closeThresholdModal]);

  const handleClose = () => {
    if (hasUnsavedChanges) {
      setShowUnsavedWarning(true);
    } else {
      closeThresholdModal();
    }
  };

  const handleSave = () => {
    setHasUnsavedChanges(false);
    closeThresholdModal();
  };

  const handleDiscard = () => {
    setHasUnsavedChanges(false);
    setThresholds(defaultThresholds);
    closeThresholdModal();
  };

  const updateThreshold = (id, field, value) => {
    setThresholds((prev) =>
      prev.map((t) => (t.id === id ? { ...t, [field]: value } : t))
    );
    setHasUnsavedChanges(true);
  };

  const toggleChannel = (id, channel) => {
    setThresholds((prev) =>
      prev.map((t) => (t.id === id ? { ...t, [channel]: !t[channel] } : t))
    );
    setHasUnsavedChanges(true);
  };

  const addCustomThreshold = () => {
    const newId = Math.max(...thresholds.map((t) => t.id)) + 1;
    setThresholds((prev) => [
      ...prev,
      { id: newId, name: 'Indicator Baru', min: '', max: '', telegram: false, email: false, wa: false, active: true },
    ]);
    setHasUnsavedChanges(true);
  };

  if (!thresholdModalOpen) return null;

  return (
    <>
      <div
        className="fixed inset-0 bg-black/50 z-40 transition-opacity duration-150"
        onClick={handleClose}
      />

      <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
        <div
          className="bg-white rounded-lg shadow-xl w-full max-w-[600px] max-h-[90vh] flex flex-col transition-all duration-150"
          onClick={(e) => e.stopPropagation()}
        >
          <div className="flex items-center justify-between px-6 py-4 border-b border-[#E2E8F0]">
            <div>
              <h2 className="text-base font-semibold text-[#1e293b]">Konfigurasi Threshold Alert</h2>
              <p className="text-xs text-[#64748B] mt-0.5">Atur batas nilai untuk notifikasi otomatis</p>
            </div>
            <button
              onClick={handleClose}
              className="p-1 text-[#64748B] hover:text-[#1e293b] transition-colors"
            >
              <CloseIcon />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto p-6">
            <div className="space-y-3">
              <div className="grid grid-cols-[2fr_1fr_1fr_2fr_80px] gap-3 text-xs font-medium text-[#64748B] pb-2 border-b border-[#E2E8F0]">
                <span>Indikator</span>
                <span>Min</span>
                <span>Max</span>
                <span>Channel</span>
                <span className="text-center">Aktif</span>
              </div>

              {thresholds.map((threshold) => (
                <div
                  key={threshold.id}
                  className="grid grid-cols-[2fr_1fr_1fr_2fr_80px] gap-3 items-center py-2 border-b border-[#F1F5F9]"
                >
                  <span className="text-sm text-[#1e293b] truncate">{threshold.name}</span>

                  <input
                    type="text"
                    value={threshold.min}
                    onChange={(e) => updateThreshold(threshold.id, 'min', e.target.value)}
                    placeholder="-"
                    className="w-full px-2 py-1.5 text-xs border border-[#E2E8F0] rounded focus:outline-none focus:ring-2 focus:ring-[#2563EB]"
                  />

                  <input
                    type="text"
                    value={threshold.max}
                    onChange={(e) => updateThreshold(threshold.id, 'max', e.target.value)}
                    placeholder="-"
                    className="w-full px-2 py-1.5 text-xs border border-[#E2E8F0] rounded focus:outline-none focus:ring-2 focus:ring-[#2563EB]"
                  />

                  <div className="flex items-center gap-3">
                    <label className="flex items-center gap-1 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={threshold.telegram}
                        onChange={() => toggleChannel(threshold.id, 'telegram')}
                        className="w-3.5 h-3.5 rounded border-[#E2E8F0] text-[#2563EB] focus:ring-[#2563EB]"
                      />
                      <span className="text-xs text-[#64748B]">Telegram</span>
                    </label>
                    <label className="flex items-center gap-1 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={threshold.email}
                        onChange={() => toggleChannel(threshold.id, 'email')}
                        className="w-3.5 h-3.5 rounded border-[#E2E8F0] text-[#2563EB] focus:ring-[#2563EB]"
                      />
                      <span className="text-xs text-[#64748B]">Email</span>
                    </label>
                    <label className="flex items-center gap-1 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={threshold.wa}
                        onChange={() => toggleChannel(threshold.id, 'wa')}
                        className="w-3.5 h-3.5 rounded border-[#E2E8F0] text-[#2563EB] focus:ring-[#2563EB]"
                      />
                      <span className="text-xs text-[#64748B]">WA</span>
                    </label>
                  </div>

                  <div className="flex justify-center">
                    <button
                      onClick={() => updateThreshold(threshold.id, 'active', !threshold.active)}
                      className={`relative w-10 h-5 rounded-full transition-colors duration-200 ${
                        threshold.active ? 'bg-[#16A34A]' : 'bg-[#E2E8F0]'
                      }`}
                    >
                      <span
                        className={`absolute top-0.5 w-4 h-4 bg-white rounded-full shadow transition-transform duration-200 ${
                          threshold.active ? 'left-5' : 'left-0.5'
                        }`}
                      />
                    </button>
                  </div>
                </div>
              ))}
            </div>

            <button
              onClick={addCustomThreshold}
              className="mt-4 w-full py-2 text-sm font-medium text-[#2563EB] border border-dashed border-[#2563EB] rounded-lg hover:bg-[#EFF6FF] transition-colors duration-200"
            >
              + Tambah Threshold Custom
            </button>
          </div>

          <div className="flex items-center justify-end gap-3 px-6 py-4 border-t border-[#E2E8F0]">
            <button
              onClick={handleClose}
              className="px-4 py-2 text-sm font-medium text-[#64748B] hover:bg-[#F8FAFC] rounded-lg transition-colors duration-200"
            >
              Batal
            </button>
            <button
              onClick={handleSave}
              className="px-4 py-2 text-sm font-medium text-white bg-[#1B3A6B] hover:bg-[#152d54] rounded-lg transition-colors duration-200"
            >
              Simpan
            </button>
          </div>
        </div>
      </div>

      {showUnsavedWarning && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
          <div className="bg-white rounded-lg shadow-xl p-6 max-w-sm w-full">
            <h3 className="text-sm font-semibold text-[#1e293b] mb-2">Perubahan Belum Tersimpan</h3>
            <p className="text-xs text-[#64748B] mb-4">
              Anda memiliki perubahan yang belum disimpan. Apakah Anda ingin menyimpan atau membuang perubahan?
            </p>
            <div className="flex items-center justify-end gap-3">
              <button
                onClick={() => setShowUnsavedWarning(false)}
                className="px-4 py-2 text-sm font-medium text-[#64748B] hover:bg-[#F8FAFC] rounded-lg transition-colors duration-200"
              >
                Tetap Edit
              </button>
              <button
                onClick={handleDiscard}
                className="px-4 py-2 text-sm font-medium text-[#DC2626] hover:bg-[#FEF2F2] rounded-lg transition-colors duration-200"
              >
                Buang
              </button>
              <button
                onClick={() => {
                  setShowUnsavedWarning(false);
                  handleSave();
                }}
                className="px-4 py-2 text-sm font-medium text-white bg-[#1B3A6B] hover:bg-[#152d54] rounded-lg transition-colors duration-200"
              >
                Simpan
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default AlertThresholdModal;