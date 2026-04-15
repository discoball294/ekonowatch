import { useState } from 'react';

const ExportPanel = () => {
  const [showScheduleForm, setShowScheduleForm] = useState(false);
  const [frequency, setFrequency] = useState('Mingguan');
  const [recipients, setRecipients] = useState(['analis@ekonomi.go.id']);
  const [newRecipient, setNewRecipient] = useState('');
  const [exportFormat, setExportFormat] = useState('Keduanya');

  const handleAddRecipient = () => {
    if (newRecipient && !recipients.includes(newRecipient)) {
      setRecipients([...recipients, newRecipient]);
      setNewRecipient('');
    }
  };

  const handleRemoveRecipient = (email) => {
    setRecipients(recipients.filter((r) => r !== email));
  };

  const handleDownloadPDF = () => {
    console.log('Downloading PDF...');
  };

  const handleExportExcel = () => {
    console.log('Exporting Excel...');
  };

  const handleSaveSchedule = () => {
    console.log('Saving schedule:', { frequency, recipients, exportFormat });
    setShowScheduleForm(false);
  };

  return (
    <div className="bg-white border border-[#E2E8F0] rounded-lg p-5 shadow-sm">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h3 className="text-sm font-semibold text-[#1e293b]">Export & Laporan</h3>
          <p className="text-xs text-[#64748B] mt-0.5">Unduh atau jadwalkan laporan ekonomi</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <button
          onClick={handleDownloadPDF}
          className="flex items-center justify-center gap-2 px-4 py-3 bg-[#2563EB] hover:bg-[#1d4ed8] text-white text-sm font-medium rounded-lg transition-colors duration-200 shadow-sm"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
          </svg>
          Download PDF
        </button>

        <button
          onClick={handleExportExcel}
          className="flex items-center justify-center gap-2 px-4 py-3 bg-[#16A34A] hover:bg-[#15803d] text-white text-sm font-medium rounded-lg transition-colors duration-200 shadow-sm"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 17v-2m3 2v-4m3 4v-6m2 10H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
          </svg>
          Export Excel
        </button>

        <button
          onClick={() => setShowScheduleForm(!showScheduleForm)}
          className={`flex items-center justify-center gap-2 px-4 py-3 text-sm font-medium rounded-lg border transition-colors duration-200 ${
            showScheduleForm
              ? 'bg-[#F8FAFC] border-[#E2E8F0] text-[#64748B]'
              : 'border-[#E2E8F0] text-[#1B3A6B] hover:bg-[#F8FAFC]'
          }`}
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
          </svg>
          Jadwalkan Laporan
        </button>
      </div>

      {showScheduleForm && (
        <div className="mt-6 pt-6 border-t border-[#E2E8F0]">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-medium text-[#64748B] mb-2">Frekuensi</label>
              <div className="flex gap-2">
                {['Harian', 'Mingguan', 'Bulanan'].map((freq) => (
                  <button
                    key={freq}
                    onClick={() => setFrequency(freq)}
                    className={`flex-1 px-3 py-2 text-xs font-medium rounded-md border transition-colors duration-200 ${
                      frequency === freq
                        ? 'bg-[#1B3A6B] text-white border-[#1B3A6B]'
                        : 'bg-white text-[#64748B] border-[#E2E8F0] hover:bg-[#F8FAFC]'
                    }`}
                  >
                    {freq}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium text-[#64748B] mb-2">Format</label>
              <div className="flex gap-2">
                {['PDF', 'Excel', 'Keduanya'].map((fmt) => (
                  <button
                    key={fmt}
                    onClick={() => setExportFormat(fmt)}
                    className={`flex-1 px-3 py-2 text-xs font-medium rounded-md border transition-colors duration-200 ${
                      exportFormat === fmt
                        ? 'bg-[#1B3A6B] text-white border-[#1B3A6B]'
                        : 'bg-white text-[#64748B] border-[#E2E8F0] hover:bg-[#F8FAFC]'
                    }`}
                  >
                    {fmt}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium text-[#64748B] mb-2">Penerima</label>
              <div className="flex gap-2">
                <input
                  type="email"
                  value={newRecipient}
                  onChange={(e) => setNewRecipient(e.target.value)}
                  placeholder="email@domain.com"
                  className="flex-1 px-3 py-2 text-xs border border-[#E2E8F0] rounded-md focus:outline-none focus:ring-2 focus:ring-[#2563EB]"
                />
                <button
                  onClick={handleAddRecipient}
                  className="px-3 py-2 text-xs font-medium text-[#2563EB] border border-[#2563EB] rounded-md hover:bg-[#EFF6FF] transition-colors duration-200"
                >
                  +
                </button>
              </div>
            </div>
          </div>

          <div className="mt-3 flex flex-wrap gap-2">
            {recipients.map((email) => (
              <span
                key={email}
                className="inline-flex items-center gap-1 px-2 py-1 text-xs bg-[#F8FAFC] text-[#64748B] rounded-full border border-[#E2E8F0]"
              >
                {email}
                <button
                  onClick={() => handleRemoveRecipient(email)}
                  className="ml-1 text-[#94a3b8] hover:text-[#DC2626] transition-colors"
                >
                  ×
                </button>
              </span>
            ))}
          </div>

          <div className="mt-4 flex justify-end">
            <button
              onClick={handleSaveSchedule}
              className="px-4 py-2 text-sm font-medium text-white bg-[#1B3A6B] hover:bg-[#152d54] rounded-lg transition-colors duration-200"
            >
              Simpan Jadwal
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default ExportPanel;