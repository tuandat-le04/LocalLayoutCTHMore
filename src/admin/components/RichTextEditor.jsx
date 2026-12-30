import React, { useState } from 'react';
import { Bold, Italic, List, Link2, Heading2, Quote } from 'lucide-react';

export function RichTextEditor({ label, value = { vi: '', en: '' }, onChange }) {
  const [lang, setLang] = useState('vi');
  const safeVal = typeof value === 'object' && value !== null ? value : { vi: String(value || ''), en: '' };

  const insertSnippet = (tag) => {
    const current = safeVal[lang] || '';
    const snippets = {
      h2: '\n<h2>Tiêu đề mục</h2>\n',
      b: '<strong>Nội dung nhấn mạnh</strong>',
      i: '<em>Chữ nghiêng</em>',
      ul: '\n<ul>\n  <li>Ý thứ nhất</li>\n  <li>Ý thứ hai</li>\n</ul>\n',
      quote: '\n<blockquote>Trích dẫn nổi bật</blockquote>\n',
      link: '<a href="https://cityhousemore.com">Liên kết</a>',
    };
    onChange({
      ...safeVal,
      [lang]: current + (snippets[tag] || ''),
    });
  };

  return (
    <div className="space-y-1.5">
      <div className="flex items-center justify-between">
        <label className="block text-xs font-semibold text-slate-700">{label}</label>
        <div className="inline-flex rounded-lg bg-slate-100 p-0.5 text-[11px] font-semibold">
          <button
            type="button"
            onClick={() => setLang('vi')}
            className={`px-2 py-0.5 rounded-md cursor-pointer ${
              lang === 'vi' ? 'bg-[#0F1A41] text-white' : 'text-slate-600'
            }`}
          >
            VI
          </button>
          <button
            type="button"
            onClick={() => setLang('en')}
            className={`px-2 py-0.5 rounded-md cursor-pointer ${
              lang === 'en' ? 'bg-[#0F1A41] text-white' : 'text-slate-600'
            }`}
          >
            EN
          </button>
        </div>
      </div>

      <div className="border border-slate-200 rounded-xl overflow-hidden bg-white">
        <div className="flex items-center gap-1 px-3 py-2 bg-slate-50 border-b border-slate-200 flex-wrap">
          {[
            { id: 'h2', icon: Heading2, title: 'Tiêu đề H2' },
            { id: 'b', icon: Bold, title: 'In đậm' },
            { id: 'i', icon: Italic, title: 'In nghiêng' },
            { id: 'ul', icon: List, title: 'Danh sách' },
            { id: 'quote', icon: Quote, title: 'Trích dẫn' },
            { id: 'link', icon: Link2, title: 'Chèn liên kết' },
          ].map((btn) => {
            const Icon = btn.icon;
            return (
              <button
                key={btn.id}
                type="button"
                title={btn.title}
                onClick={() => insertSnippet(btn.id)}
                className="p-1.5 rounded-lg text-slate-600 hover:text-[#0F1A41] hover:bg-slate-200/70 transition-colors cursor-pointer"
              >
                <Icon className="w-4 h-4" />
              </button>
            );
          })}
          <span className="ml-auto text-[11px] text-slate-400">
            Hỗ trợ HTML / Văn bản ({lang.toUpperCase()})
          </span>
        </div>

        <textarea
          rows={7}
          value={safeVal[lang] || ''}
          onChange={(e) => onChange({ ...safeVal, [lang]: e.target.value })}
          placeholder={lang === 'vi' ? 'Soạn nội dung bài viết tiếng Việt...' : 'Compose English content...'}
          className="w-full p-3.5 text-sm focus:outline-none font-sans leading-relaxed"
        />
      </div>
    </div>
  );
}
