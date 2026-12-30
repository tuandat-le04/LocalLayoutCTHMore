import React, { useState } from 'react';

export function BilingualInput({
  label,
  value = { vi: '', en: '' },
  onChange,
  multiline = false,
  rows = 3,
  required = false,
  placeholderVi = 'Nhập nội dung tiếng Việt...',
  placeholderEn = 'Enter English content...',
}) {
  const [activeLang, setActiveLang] = useState('vi');
  const safeVal = typeof value === 'object' && value !== null ? value : { vi: String(value || ''), en: '' };

  const handleFieldChange = (text) => {
    onChange({
      ...safeVal,
      [activeLang]: text,
    });
  };

  return (
    <div className="space-y-1.5">
      <div className="flex items-center justify-between gap-2">
        <label className="block text-xs font-semibold text-slate-700">
          {label} {required && <span className="text-red-500">*</span>}
        </label>
        <div className="inline-flex rounded-lg bg-slate-100 p-0.5 text-[11px] font-semibold">
          <button
            type="button"
            onClick={() => setActiveLang('vi')}
            className={`px-2 py-0.5 rounded-md transition-colors cursor-pointer ${
              activeLang === 'vi'
                ? 'bg-[#0F1A41] text-white shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            VI
          </button>
          <button
            type="button"
            onClick={() => setActiveLang('en')}
            className={`px-2 py-0.5 rounded-md transition-colors cursor-pointer ${
              activeLang === 'en'
                ? 'bg-[#0F1A41] text-white shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            EN
          </button>
        </div>
      </div>

      {multiline ? (
        <textarea
          rows={rows}
          value={safeVal[activeLang] || ''}
          onChange={(e) => handleFieldChange(e.target.value)}
          placeholder={activeLang === 'vi' ? placeholderVi : placeholderEn}
          className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-200 rounded-xl focus:outline-none focus:border-[#0F1A41] transition-colors"
        />
      ) : (
        <input
          type="text"
          value={safeVal[activeLang] || ''}
          onChange={(e) => handleFieldChange(e.target.value)}
          placeholder={activeLang === 'vi' ? placeholderVi : placeholderEn}
          className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-200 rounded-xl focus:outline-none focus:border-[#0F1A41] transition-colors"
        />
      )}
    </div>
  );
}
