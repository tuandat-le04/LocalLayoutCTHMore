import React, { useState, useEffect } from 'react';
import { insightsCategories, insightsArticles, insightsCategoriesEN, insightsArticlesEN } from '../data/insights.js';
import { ArrowUpRight, Clock, BookOpen, Calendar, TrendingUp, FileText, ShieldCheck, X, UserCheck, CheckCircle2 } from 'lucide-react';
import { useNavigation } from '../context/NavigationContext.jsx';
import { useLanguage } from '../context/LanguageContext.jsx';

export default function InsightsPage() {
  const [activeTab, setActiveTab] = useState('all');
  const [selectedArticle, setSelectedArticle] = useState(null);
  const { navigate } = useNavigation();
  const { isEN } = useLanguage();

  const categories = isEN ? insightsCategoriesEN : insightsCategories;
  const articles = isEN ? insightsArticlesEN : insightsArticles;

  const filteredArticles = activeTab === 'all'
    ? articles
    : articles.filter(a => a.category === activeTab);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setSelectedArticle(null);
    };
    if (selectedArticle) {
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedArticle]);

  const relatedArticles = selectedArticle
    ? articles.filter((a) => a.id !== selectedArticle.id).slice(0, 2)
    : [];

  return (
    <div className="insights-page font-sans">
      {/* Hero */}
      <section className="inner-hero section-pad font-sans">
        <p className="text-[11px] font-bold tracking-[0.25em] text-[#B9887B] uppercase mb-4 flex items-center gap-2 font-sans">
          <span className="w-1.5 h-1.5 rotate-45 bg-[#B9887B]"></span>
          {isEN ? 'CITYHOUSE INSIGHTS — EXPERT PERSPECTIVES' : 'CITYHOUSE INSIGHTS - GÓC NHÌN CHUYÊN GIA'}
        </p>
        <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl text-white leading-[1.18] font-normal mb-5">
          {isEN ? (
            <>
              <span className="block">Market Intelligence</span>{' '}
              <span className="block text-[#B9887B] font-serif italic">& Operational Reality</span>
            </>
          ) : (
            <>
              <span className="block">Nghiên cứu thị trường</span>{' '}
              <span className="block text-[#B9887B] font-serif italic">và thực tiễn vận hành</span>
            </>
          )}
        </h1>
        <p className="lead text-sm sm:text-base md:text-lg text-[#F4EFEA]/80 max-w-2xl leading-relaxed font-normal font-sans">
          {isEN
            ? 'Where CityHouse More specialists share empirical data analytics, hospitality sector shifts, and practical asset yield optimization frameworks.'
            : 'Nơi đội ngũ chuyên gia CityHouse More chia sẻ những phân tích dữ liệu chuyên sâu, xu hướng chuyển dịch của thị trường lưu trú và kinh nghiệm thực chiến tối ưu hóa tài sản.'}
        </p>
      </section>

      {/* Featured Article Banner - Luxury Strategic Briefing Dossier */}
      <section className="section-pad bg-[#F4EFEA] text-[#0F1A41] pb-0">
        <div className="bg-white border border-[#B9887B]/25 rounded-2xl overflow-hidden grid grid-cols-1 lg:grid-cols-12 shadow-[0_20px_50px_-12px_rgba(16,28,66,0.08)] ring-1 ring-black/[0.03]">
          {/* Left Column: Visual Cover & Proof (5 Cols) */}
          <div className="lg:col-span-5 relative overflow-hidden bg-[#0A1128] min-h-[320px] lg:min-h-full flex flex-col justify-between p-6 sm:p-8">
            <img
              src="https://cityhousemore.com/uploads/gallery/gallery-1782195854670-640977.webp"
              alt="Báo cáo nghiên cứu thị trường CityHouse More 2026"
              className="w-full h-full object-cover absolute inset-0 transition-transform duration-700 hover:scale-105"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0A1128] via-[#0A1128]/50 to-black/25 pointer-events-none" />

            {/* Top Badges */}
            <div className="relative z-10 flex flex-wrap items-center gap-2">
              <span className="px-3 py-1 bg-[#0A1128]/90 backdrop-blur-md text-[#F4EFEA] font-sans text-[10px] font-bold tracking-[0.16em] rounded-full uppercase border border-white/20 shadow-sm flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-[#B9887B]"></span>
                {isEN ? '2026 SPOTLIGHT REPORT' : 'BÁO CÁO TIÊU ĐIỂM 2026'}
              </span>
              <span className="px-3 py-1 bg-[#B9887B] text-white font-sans text-[10px] font-bold tracking-[0.14em] rounded-full uppercase">
                EXECUTIVE SUMMARY
              </span>
            </div>

            {/* Bottom Citation Overlay */}
            <div className="relative z-10 mt-auto pt-6 text-white">
              <div className="bg-[#0A1128]/90 backdrop-blur-md border border-[#B9887B]/30 p-4 rounded-xl shadow-lg">
                <p className="text-[11px] font-sans text-[#B9887B] uppercase tracking-[0.16em] mb-1.5 flex items-center gap-2 font-bold">
                  <ShieldCheck size={14} className="text-[#B9887B]" />
                  {isEN ? 'Proprietary Verified Field Survey' : 'Dữ liệu khảo sát thực chứng độc quyền'}
                </p>
                <p className="text-xs text-white/85 leading-relaxed font-sans font-normal">
                  {isEN
                    ? 'Surveyed from 40+ central hospitality properties and 1,850+ serviced apartments operating in HCMC.'
                    : 'Khảo sát từ 35+ tòa nhà lưu trú trung tâm và 1.850+ căn hộ dịch vụ đang vận hành tại TP.HCM.'}
                </p>
              </div>
            </div>
          </div>

          {/* Right Column: Rich Editorial Dossier (7 Cols) */}
          <div className="lg:col-span-7 p-6 sm:p-8 lg:p-10 flex flex-col justify-between bg-white">
            <div>
              {/* Meta Header */}
              <div className="flex flex-wrap items-center gap-2.5 sm:gap-3 font-sans text-xs mb-4">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-bold tracking-[0.16em] uppercase bg-[#101C42] text-[#F4EFEA]">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#B9887B]"></span>
                  {isEN ? 'MARKET & INVESTMENT' : 'THỊ TRƯỜNG & ĐẦU TƯ'}
                </span>
                <span className="text-[#101C42]/20 font-serif">/</span>
                <span className="text-[#101C42]/65 font-medium text-[11px] flex items-center gap-1.5">
                  <Calendar size={12} className="text-[#B9887B]" /> 10.02.2026
                </span>
                <span className="text-[#101C42]/20 font-serif">/</span>
                <span className="text-[#101C42]/65 font-medium text-[11px] flex items-center gap-1.5">
                  <Clock size={12} className="text-[#B9887B]" /> {isEN ? '6 min read' : '6 phút đọc'}
                </span>
              </div>

              {/* Title */}
              <h2 className="font-serif text-2xl sm:text-3xl lg:text-[30px] font-medium mb-3.5 leading-[1.28] text-[#101C42] tracking-tight">
                {isEN ? (
                  <>
                    Resilient Cash Flow in Urban Hospitality Real Estate:{' '}
                    <span className="font-serif italic text-[#B9887B] block sm:inline">
                      2026 Strategic Shifts
                    </span>
                  </>
                ) : (
                  <>
                    Dòng tiền bền vững trong bất động sản lưu trú đô thị:{' '}
                    <span className="font-serif italic text-[#B9887B] block sm:inline">
                      Xu hướng dịch chuyển 2026
                    </span>
                  </>
                )}
              </h2>

              {/* Lead Summary with Luxury Accent Line */}
              <p className="text-xs sm:text-[13.5px] text-[#101C42]/80 leading-relaxed mb-5 font-sans border-l-2 border-[#B9887B] pl-4 py-0.5">
                {isEN
                  ? 'Research highlights a major transition from rigid long-term leasing to agile Hybrid Living models, blending corporate business travel with short-stay leisure to sustain 92%+ occupancy and grow net revenue by up to 30%.'
                  : 'Nghiên cứu chỉ ra sự chuyển dịch mạnh mẽ từ mô hình thuê thuần dài hạn sang mô hình lưu trú linh hoạt (Hybrid Living) kết hợp ngắn hạn du lịch và trung hạn chuyên gia công tác, giúp công suất phòng duy trì trên 92% và gia tăng doanh thu thuần tới 30%.'}
              </p>

              {/* 3 Key Takeaways: Refined Clean Editorial Box */}
              <div className="bg-[#FAF9F6] rounded-xl border border-[#0F1A41]/10 p-5 mb-5 font-sans">
                <div className="flex items-center justify-between mb-3.5 pb-2.5 border-b border-[#0F1A41]/10">
                  <span className="font-sans text-[11px] font-bold uppercase tracking-[0.16em] text-[#101C42] flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rotate-45 bg-[#B9887B]"></span>
                    {isEN ? '3 KEY TAKEAWAYS FOR REAL ESTATE OWNERS' : '3 ĐÚC KẾT THEN CHỐT CHO CHỦ SỞ HỮU BẤT ĐỘNG SẢN'}
                  </span>
                  <span className="text-[10px] font-sans font-semibold tracking-wider text-[#B9887B] uppercase">
                    CITYHOUSE RESEARCH
                  </span>
                </div>

                <div className="space-y-3">
                  {/* Item 1 */}
                  <div className="flex items-start gap-3">
                    <span className="font-serif text-[#B9887B] font-bold text-base leading-none mt-0.5 tracking-tight w-5 shrink-0">
                      01
                    </span>
                    <p className="text-xs leading-relaxed text-[#101C42]/85">
                      {isEN ? (
                        <>
                          <strong className="text-[#101C42] font-semibold">65% long-stay share:</strong> Secures strong baseline cash flow covering OPEX even during low-tourism seasons.
                        </>
                      ) : (
                        <>
                          <strong className="text-[#101C42] font-semibold">Tỷ trọng 65% khách dài hạn:</strong> Đảm bảo dòng tiền móng vững chắc bù đắp chi phí vận hành ngay cả trong mùa thấp điểm du lịch.
                        </>
                      )}
                    </p>
                  </div>

                  <div className="h-[1px] bg-[#0F1A41]/8" />

                  {/* Item 2 */}
                  <div className="flex items-start gap-3">
                    <span className="font-serif text-[#B9887B] font-bold text-base leading-none mt-0.5 tracking-tight w-5 shrink-0">
                      02
                    </span>
                    <p className="text-xs leading-relaxed text-[#101C42]/85">
                      {isEN ? (
                        <>
                          <strong className="text-[#101C42] font-semibold">+25 – 35% Average Daily Rate (ADR):</strong> Captures high-margin international leisure travelers on weekends and holidays.
                        </>
                      ) : (
                        <>
                          <strong className="text-[#101C42] font-semibold">Tăng 25 – 35% giá phòng bình quân (ADR):</strong> Khai thác tệp khách quốc tế ngắn hạn vào cuối tuần và mùa cao điểm lễ hội.
                        </>
                      )}
                    </p>
                  </div>

                  <div className="h-[1px] bg-[#0F1A41]/8" />

                  {/* Item 3 */}
                  <div className="flex items-start gap-3">
                    <span className="font-serif text-[#B9887B] font-bold text-base leading-none mt-0.5 tracking-tight w-5 shrink-0">
                      03
                    </span>
                    <p className="text-xs leading-relaxed text-[#101C42]/85">
                      {isEN ? (
                        <>
                          <strong className="text-[#101C42] font-semibold">Digitization & Multi-Channel OTAs:</strong> Reduces up to 40% in traditional broker commissions, ensuring audited transparency.
                        </>
                      ) : (
                        <>
                          <strong className="text-[#101C42] font-semibold">Số hóa & Đa kênh OTA:</strong> Cắt giảm tới 40% chi phí hoa hồng môi giới truyền thống, minh bạch dòng tiền hàng tháng.
                        </>
                      )}
                    </p>
                  </div>
                </div>
              </div>

              {/* 3 Metric Chips: High-End Architectural Stat Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-6">
                <div className="bg-[#FAF9F6] rounded-xl p-3.5 border border-[#0F1A41]/8 text-center transition-all group">
                  <span className="font-serif text-xl sm:text-2xl font-bold text-[#101C42] block tracking-tight group-hover:text-[#B9887B] transition-colors">
                    92%+
                  </span>
                  <span className="text-[10px] sm:text-[11px] font-sans uppercase tracking-[0.12em] text-[#101C42]/65 font-semibold block mt-1">
                    {isEN ? 'Actual Occupancy' : 'Công suất thực tế'}
                  </span>
                  <span className="text-[9.5px] font-sans text-[#B9887B] font-medium hidden sm:block mt-0.5">
                    {isEN ? 'Year-round stability' : 'Duy trì quanh năm'}
                  </span>
                </div>

                <div className="bg-[#FAF9F6] rounded-xl p-3.5 border border-[#0F1A41]/8 text-center transition-all group">
                  <span className="font-serif text-xl sm:text-2xl font-bold text-[#B9887B] block tracking-tight">
                    +30%
                  </span>
                  <span className="text-[10px] sm:text-[11px] font-sans uppercase tracking-[0.12em] text-[#101C42]/65 font-semibold block mt-1">
                    {isEN ? 'Net Revenue' : 'Doanh thu thuần'}
                  </span>
                  <span className="text-[9.5px] font-sans text-[#B9887B] font-medium hidden sm:block mt-0.5">
                    {isEN ? 'Hybrid Model' : 'Mô hình Hybrid'}
                  </span>
                </div>

                <div className="bg-[#FAF9F6] rounded-xl p-3.5 border border-[#0F1A41]/8 text-center transition-all group">
                  <span className="font-serif text-xl sm:text-2xl font-bold text-[#101C42] block tracking-tight group-hover:text-[#B9887B] transition-colors">
                    1.850+
                  </span>
                  <span className="text-[10px] sm:text-[11px] font-sans uppercase tracking-[0.12em] text-[#101C42]/65 font-semibold block mt-1">
                    {isEN ? 'Surveyed Units' : 'Phòng khảo sát'}
                  </span>
                  <span className="text-[9.5px] font-sans text-[#B9887B] font-medium hidden sm:block mt-0.5">
                    {isEN ? '40+ HCMC properties' : '35+ tòa nhà TP.HCM'}
                  </span>
                </div>
              </div>
            </div>

            {/* Footer Actions & Source */}
            <div className="pt-4 border-t border-[#0F1A41]/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <span className="text-xs text-[#0F1A41]/60 font-sans">
                {isEN
                  ? 'Published by CityHouse More Research Council'
                  : 'Được xuất bản bởi Hội Đồng Nghiên Cứu CityHouse More'}
              </span>

              <button
                onClick={() => navigate('/contact')}
                className="w-full sm:w-auto px-6 py-3 bg-[#101C42] hover:bg-[#1C2D6B] text-white font-sans text-xs font-bold uppercase tracking-[0.14em] rounded-full transition-all duration-300 shadow-sm hover:shadow-md flex items-center justify-center gap-2 group cursor-pointer"
              >
                <span>{isEN ? 'REQUEST FULL BRIEFING (PDF)' : 'ĐĂNG KÝ NHẬN BẢN ĐẦY ĐỦ (PDF)'}</span>
                <ArrowUpRight size={14} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Filter Tabs and Articles Grid */}
      <section className="section-pad bg-[#F4EFEA] text-[#0F1A41]">
        <div className="flex gap-2 mb-10 overflow-x-auto pb-2">
          {categories.map(tab => (
            <button
              key={tab.id}
              className={`font-sans text-xs px-5 py-2.5 border rounded-full transition-all cursor-pointer ${activeTab === tab.id
                ? 'bg-[#0F1A41] text-white border-[#0F1A41]'
                : 'bg-white text-[#0F1A41]/70 border-[#0F1A41]/15 hover:border-[#0F1A41]'
                }`}
              onClick={() => setActiveTab(tab.id)}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredArticles.map(article => (
            <article key={article.id} className="bg-white border border-[#B9887B]/20 rounded-2xl overflow-hidden flex flex-col shadow-[0_4px_20px_rgba(16,28,66,0.04)] hover:shadow-xl hover:border-[#B9887B]/50 transition-all duration-300 hover:-translate-y-1 group ring-1 ring-black/[0.02]">
              <div className="aspect-[16/10] overflow-hidden bg-gray-100">
                <img
                  src={article.image}
                  alt={article.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  loading="lazy"
                />
              </div>

              <div className="p-6 flex flex-col flex-grow">
                <div className="flex justify-between items-center text-[10px] font-sans uppercase text-[#101C42]/60 mb-2.5">
                  <span className="text-[#B9887B] font-bold tracking-wider">{article.categoryLabel}</span>
                  <span className="flex items-center gap-1 font-medium"><Clock size={11} className="text-[#B9887B]" /> {article.readTime}</span>
                </div>

                <h3 className="font-serif text-lg font-bold text-[#101C42] mb-2 leading-snug group-hover:text-[#8F5B4A] transition-colors">{article.title}</h3>
                {article.author && (
                  <p className="text-[11px] font-medium text-[#8F5B4A] mb-2 flex items-center gap-1.5">
                    <UserCheck size={12} className="shrink-0" />
                    <span>{article.author}</span>
                  </p>
                )}
                <p className="text-xs text-[#101C42]/70 leading-relaxed mb-6 flex-grow">{article.excerpt}</p>

                <div className="border-t border-[#101C42]/10 pt-3.5 flex justify-between items-center text-xs font-sans">
                  <span className="text-[#101C42]/50 font-medium">{article.date}</span>
                  <button
                    type="button"
                    onClick={() => setSelectedArticle(article)}
                    className="font-bold flex items-center gap-1 text-[#101C42] hover:text-[#8F5B4A] uppercase tracking-wider text-[11px] transition-colors cursor-pointer"
                  >
                    <span>{isEN ? 'READ ARTICLE' : 'ĐỌC BÀI VIẾT'}</span>
                    <ArrowUpRight size={13} />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Article Detail Reader Modal */}
      {selectedArticle && (
        <div
          className="fixed inset-0 z-[70] bg-black/55 backdrop-blur-xs flex items-center justify-center p-4 sm:p-6"
          onClick={() => setSelectedArticle(null)}
          role="dialog"
          aria-modal="true"
          aria-labelledby="insight-modal-title"
        >
          <div
            className="bg-white text-[#0F1A41] rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl border border-[#0F1A41]/15"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative aspect-[16/8] bg-[#0F1A41] overflow-hidden">
              <img
                src={selectedArticle.image}
                alt={selectedArticle.title}
                className="w-full h-full object-cover"
              />
              <button
                type="button"
                onClick={() => setSelectedArticle(null)}
                aria-label={isEN ? 'Close article' : 'Đóng bài viết'}
                className="absolute top-4 right-4 w-9 h-9 rounded-full bg-[#0F1A41]/85 text-white hover:bg-[#0F1A41] flex items-center justify-center cursor-pointer transition-colors"
              >
                <X size={18} />
              </button>
            </div>

            <div className="p-6 sm:p-8 space-y-5">
              <div className="flex flex-wrap items-center gap-3 text-[11px] font-semibold text-[#8F5B4A] uppercase tracking-wider">
                <span>{selectedArticle.categoryLabel}</span>
                <span>•</span>
                <span>{selectedArticle.date}</span>
                <span>•</span>
                <span>{selectedArticle.readTime}</span>
              </div>

              <h2 id="insight-modal-title" className="font-serif text-2xl sm:text-3xl font-bold text-[#0F1A41] leading-snug">
                {selectedArticle.title}
              </h2>

              {(selectedArticle.author || selectedArticle.dataSource) && (
                <div className="p-3.5 rounded-xl bg-[#FAF8F5] border border-[#0F1A41]/10 text-xs text-[#0F1A41]/80 space-y-1">
                  {selectedArticle.author && (
                    <div>
                      <strong>{isEN ? 'Author:' : 'Nhóm chuyên gia:'}</strong> {selectedArticle.author}
                    </div>
                  )}
                  {selectedArticle.dataSource && (
                    <div>
                      <strong>{isEN ? 'Data Source:' : 'Nguồn dữ liệu:'}</strong> {selectedArticle.dataSource}
                    </div>
                  )}
                </div>
              )}

              <p className="text-sm text-[#0F1A41]/85 leading-relaxed">
                {selectedArticle.excerpt}
              </p>

              {Array.isArray(selectedArticle.keyTakeaways) && selectedArticle.keyTakeaways.length > 0 && (
                <div className="space-y-2.5 pt-2">
                  <h3 className="font-sans text-xs font-bold uppercase tracking-wider text-[#0F1A41]">
                    {isEN ? 'Key Takeaways' : 'Điểm cốt lõi cần lưu ý'}
                  </h3>
                  <ul className="space-y-2">
                    {selectedArticle.keyTakeaways.map((point, idx) => (
                      <li key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-[#0F1A41]/85 leading-relaxed">
                        <CheckCircle2 size={15} className="text-[#8F5B4A] shrink-0 mt-0.5" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* End-of-article CTA */}
              <div className="p-5 rounded-xl bg-[#0F1A41] text-white flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <p className="text-xs sm:text-sm text-white/90 leading-relaxed">
                  {selectedArticle.ctaText ||
                    (isEN
                      ? 'Facing a similar challenge with your property? Speak with a CityHouse specialist.'
                      : 'Bạn đang gặp vấn đề tương tự với tài sản của mình? Trao đổi với chuyên gia CityHouse.')}
                </p>
                <a
                  href="/contact"
                  onClick={(e) => {
                    if (!e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey) {
                      e.preventDefault();
                      setSelectedArticle(null);
                      navigate('/contact');
                    }
                  }}
                  className="shrink-0 inline-flex items-center justify-center gap-1.5 px-5 py-2.5 rounded-full bg-[#B9887B] hover:bg-[#966453] text-white text-xs font-bold uppercase tracking-wider transition-colors"
                >
                  <span>{isEN ? 'Consult Now' : 'Trao đổi ngay'}</span>
                  <ArrowUpRight size={14} />
                </a>
              </div>

              {/* Related Articles */}
              {relatedArticles.length > 0 && (
                <div className="pt-4 border-t border-[#0F1A41]/10">
                  <h4 className="font-sans text-xs font-bold uppercase tracking-wider text-[#0F1A41]/60 mb-3">
                    {isEN ? 'Related Articles' : 'Bài viết liên quan'}
                  </h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {relatedArticles.map((rel) => (
                      <button
                        key={rel.id}
                        type="button"
                        onClick={() => setSelectedArticle(rel)}
                        className="text-left p-3 rounded-xl border border-[#0F1A41]/10 hover:border-[#966453] transition-colors cursor-pointer"
                      >
                        <div className="text-[10px] font-bold uppercase text-[#8F5B4A] mb-1">{rel.categoryLabel}</div>
                        <div className="font-serif text-sm font-semibold text-[#0F1A41] line-clamp-2">{rel.title}</div>
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

