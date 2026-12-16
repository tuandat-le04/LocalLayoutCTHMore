import React, { useState, useEffect } from 'react';
import {
  insightsCategories,
  insightsArticles,
  insightsCaseStudies,
  insightsCategoriesEN,
  insightsArticlesEN,
  insightsCaseStudiesEN,
} from '../data/insights.js';
import { ArrowUpRight, ArrowRight, Clock, X, CheckCircle2 } from 'lucide-react';
import { useNavigation } from '../context/NavigationContext.jsx';
import { useLanguage } from '../context/LanguageContext.jsx';
import HeroBackground from '../components/HeroBackground.jsx';

export default function InsightsPage() {
  const [activeTab, setActiveTab] = useState('all');
  const [selectedArticle, setSelectedArticle] = useState(null);
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const { navigate } = useNavigation();
  const { isEN } = useLanguage();

  const categories = isEN ? insightsCategoriesEN : insightsCategories;
  const articles = isEN ? insightsArticlesEN : insightsArticles;
  const caseStudies = isEN ? insightsCaseStudiesEN : insightsCaseStudies;

  const filteredArticles = activeTab === 'all'
    ? articles
    : articles.filter((a) => a.category === activeTab);

  const featuredArticle = activeTab === 'all'
    ? (articles.find((a) => a.isFeatured) || articles[0])
    : null;

  const gridArticles = featuredArticle
    ? filteredArticles.filter((a) => a.id !== featuredArticle.id)
    : filteredArticles;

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

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail('');
  };

  return (
    <div className="insights-page font-sans">
      {/* Hero */}
      <section className="inner-hero section-pad relative overflow-hidden font-sans">
        <HeroBackground variant="insights" />
        <div className="relative z-10">
        <p className="text-[11px] font-bold tracking-[0.22em] text-[#EAB2A2] uppercase mb-4 flex items-center gap-2 font-sans">
          <span className="w-6 h-px bg-[#B9887B]"></span>
          CityHouse Insights
        </p>
        <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl text-white leading-[1.12] font-normal mb-5">
          {isEN ? (
            <>
              <span className="block">Insights</span>
              <span className="block text-[#EAB2A2] font-serif italic mt-1">Perspectives from operations.</span>
            </>
          ) : (
            <>
              <span className="block">Góc Nhìn</span>
              <span className="block text-[#EAB2A2] font-serif italic mt-1">Góc nhìn từ vận hành.</span>
            </>
          )}
        </h1>
        <p className="lead text-sm sm:text-base md:text-lg text-white/75 max-w-2xl leading-relaxed font-normal font-sans">
          {isEN
            ? 'Market analysis, investment strategy, and lessons shaped by real estate development, management, and actual operations.'
            : 'Phân tích thị trường, chiến lược đầu tư và những bài học được hình thành từ quá trình phát triển, quản lý và vận hành bất động sản thực tế.'}
        </p>
        <nav className="mt-8 flex items-center gap-2 text-xs text-white/50">
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              navigate('/');
            }}
            className="hover:text-[#EAB2A2] transition-colors"
          >
            {isEN ? 'Home' : 'Trang chủ'}
          </a>
          <span>›</span>
          <span className="text-white/80">{isEN ? 'Insights' : 'Góc Nhìn'}</span>
        </nav>
        </div>
      </section>

      {/* Insights Library & Filter Tabs */}
      <section className="section-pad bg-[#F4EFEA] text-[#0F1A41]">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
          <div className="max-w-2xl">
            <div className="mb-3 flex items-center gap-3">
              <span className="h-px w-8 bg-[#B9887B]"></span>
              <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#B9887B]">
                {isEN ? 'Insights Library' : 'Thư viện góc nhìn'}
              </span>
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl font-medium text-[#0A1128] leading-[1.15]">
              {isEN ? 'Explore by topic.' : 'Khám phá theo chủ đề.'}
            </h2>
          </div>
          <p className="max-w-md text-xs sm:text-sm text-[#0F1A41]/70 leading-relaxed">
            {isEN
              ? 'Insights for investors, asset owners, partners and real estate management teams.'
              : 'Nội dung dành cho chủ đầu tư, chủ sở hữu tài sản, đối tác và đội ngũ quản lý bất động sản.'}
          </p>
        </div>

        {/* Filter Tabs */}
        <div className="flex gap-2 mb-10 overflow-x-auto pb-2 border-y border-[#0F1A41]/10 py-4">
          {categories.map((tab) => (
            <button
              key={tab.id}
              type="button"
              className={`shrink-0 font-sans text-xs px-4 py-2 border rounded-full transition-all cursor-pointer ${
                activeTab === tab.id
                  ? 'bg-[#0A1128] text-white border-[#0A1128]'
                  : 'bg-white text-[#0F1A41]/75 border-[#0F1A41]/15 hover:border-[#0A1128]'
              }`}
              onClick={() => setActiveTab(tab.id)}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Featured Article Spotlight */}
        {featuredArticle && (
          <div className="mb-12 bg-white border border-[#B9887B]/25 rounded-2xl overflow-hidden grid grid-cols-1 lg:grid-cols-12 shadow-[0_20px_50px_-12px_rgba(16,28,66,0.08)]">
            <div className="lg:col-span-6 relative min-h-[280px] lg:min-h-[380px] bg-[#0A1128] overflow-hidden">
              <img
                src={featuredArticle.image}
                alt={featuredArticle.title}
                className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
                loading="lazy"
              />
              <span className="absolute top-4 left-4 px-3 py-1 bg-[#0A1128]/90 text-[#F4EFEA] text-[10px] font-bold tracking-[0.14em] uppercase rounded-full border border-white/20">
                {isEN ? 'Featured article' : 'Bài viết nổi bật'}
              </span>
            </div>

            <div className="lg:col-span-6 p-6 sm:p-8 lg:p-10 flex flex-col justify-between">
              <div>
                <div className="flex flex-wrap items-center gap-3 text-[11px] font-sans uppercase tracking-wider text-[#0F1A41]/60 mb-4">
                  <span className="text-[#B9887B] font-bold">{featuredArticle.categoryLabel}</span>
                  <span>•</span>
                  <span className="flex items-center gap-1">
                    <Clock size={12} className="text-[#B9887B]" /> {featuredArticle.readTime}
                  </span>
                </div>

                <h3 className="font-serif text-2xl sm:text-3xl font-medium text-[#0A1128] leading-[1.25] mb-4">
                  {featuredArticle.title}
                </h3>

                <p className="text-xs sm:text-sm text-[#0F1A41]/75 leading-relaxed mb-6">
                  {featuredArticle.excerpt}
                </p>
              </div>

              <div className="pt-4 border-t border-[#0F1A41]/10 flex items-center justify-between gap-4">
                <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#B9887B]">
                  CityHouse Insights
                </span>
                <button
                  type="button"
                  onClick={() => setSelectedArticle(featuredArticle)}
                  className="px-5 py-2.5 bg-[#0A1128] hover:bg-[#1C2D6B] text-white text-xs font-bold uppercase tracking-[0.12em] rounded-full transition-colors inline-flex items-center gap-2 cursor-pointer"
                >
                  <span>{isEN ? 'Read analysis' : 'Đọc bài phân tích'}</span>
                  <ArrowUpRight size={14} />
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Articles Grid */}
        {gridArticles.length === 0 ? (
          <div className="py-16 text-center text-sm text-[#0F1A41]/60 bg-white rounded-2xl border border-[#0F1A41]/10">
            {isEN ? 'No articles found.' : 'Chưa có bài viết nào.'}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {gridArticles.map((article) => (
              <article
                key={article.id}
                onClick={() => setSelectedArticle(article)}
                className="bg-white border border-[#B9887B]/20 rounded-2xl overflow-hidden flex flex-col shadow-[0_4px_20px_rgba(16,28,66,0.04)] hover:shadow-xl hover:border-[#B9887B]/50 transition-all duration-300 hover:-translate-y-1 group cursor-pointer"
              >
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
                    <span className="flex items-center gap-1 font-medium">
                      <Clock size={11} className="text-[#B9887B]" /> {article.readTime}
                    </span>
                  </div>

                  <h3 className="font-serif text-lg font-bold text-[#101C42] mb-2.5 leading-snug group-hover:text-[#8F5B4A] transition-colors">
                    {article.title}
                  </h3>

                  <p className="text-xs text-[#101C42]/70 leading-relaxed mb-6 flex-grow line-clamp-3">
                    {article.excerpt}
                  </p>

                  <div className="border-t border-[#101C42]/10 pt-3.5 flex justify-between items-center text-xs font-sans">
                    <span className="text-[#101C42]/50 font-medium">CityHouse Insights</span>
                    <span className="font-bold flex items-center gap-1 text-[#101C42] group-hover:text-[#8F5B4A] uppercase tracking-wider text-[11px] transition-colors">
                      <span>{isEN ? 'Read article' : 'Đọc bài viết'}</span>
                      <ArrowUpRight size={13} />
                    </span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>

      {/* Proven Impact — Case Studies from Operating Assets */}
      <section className="section-pad bg-[#0A1128] text-white">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-12">
          <div className="lg:col-span-7">
            <div className="mb-4 flex items-center gap-3">
              <span className="h-px w-8 bg-[#B9887B]"></span>
              <span className="text-[10px] font-bold uppercase tracking-[0.22em] text-[#EAB2A2]">
                {isEN ? 'Proven Impact' : 'Dấu ấn được kiểm chứng'}
              </span>
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-medium text-[#EAB2A2] leading-[1.12]">
              {isEN ? (
                <>
                  Case studies from
                  <span className="block">operating assets.</span>
                </>
              ) : (
                <>
                  Case study từ tài sản
                  <span className="block">đang vận hành.</span>
                </>
              )}
            </h2>
          </div>
          <p className="lg:col-span-5 text-xs sm:text-sm text-slate-300 leading-relaxed font-light">
            {isEN
              ? 'Stories showing how CityHouse approaches asset value from different starting points, operating conditions and market contexts.'
              : 'Những câu chuyện cho thấy CityHouse tiếp cận giá trị tài sản theo từng điểm khởi đầu khác nhau.'}
          </p>
        </div>

        <div className="border-t border-white/15">
          {caseStudies.map((cs) => (
            <div
              key={cs.index}
              className="group grid grid-cols-[36px_1fr_24px] sm:grid-cols-[48px_100px_1fr_26px] lg:grid-cols-[56px_150px_1fr_160px_30px] gap-x-4 sm:gap-x-6 items-center border-b border-white/15 py-6 lg:py-7 hover:bg-white/[0.025] transition-colors"
            >
              <span className="text-xs font-medium text-[#B9887B]">{cs.index}</span>
              <strong className="hidden sm:block text-sm font-semibold tracking-wide text-[#EAB2A2]">
                {cs.brand}
              </strong>
              <div className="min-w-0">
                <span className="block sm:hidden text-[10px] font-bold uppercase tracking-wider text-[#B9887B] mb-1">
                  {cs.brand}
                </span>
                {cs.url ? (
                  <a
                    href={cs.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block"
                  >
                    <h3 className="font-serif text-base md:text-lg font-medium text-[#EAB2A2] group-hover:text-white transition-colors leading-snug">
                      {cs.title}
                    </h3>
                  </a>
                ) : (
                  <h3 className="font-serif text-base md:text-lg font-medium text-[#EAB2A2] group-hover:text-white transition-colors leading-snug">
                    {cs.title}
                  </h3>
                )}
                <p className="mt-1.5 text-xs text-slate-400 font-light leading-relaxed max-w-2xl">
                  {cs.description}
                </p>
                <span className="mt-2 block lg:hidden text-[11px] text-slate-400">{cs.time}</span>
              </div>
              <span className="hidden lg:block text-right text-xs text-slate-400 font-light">
                {cs.time}
              </span>
              <ArrowRight size={18} className="text-[#B9887B] group-hover:translate-x-1 transition-transform" />
            </div>
          ))}
        </div>
      </section>

      {/* CityHouse Monthly Insights — Newsletter CTA */}
      <section className="section-pad bg-[#0F1A41] text-white border-t border-white/10">
        <div className="max-w-4xl mx-auto text-center">
          <div className="mb-4 inline-flex items-center gap-3">
            <span className="h-px w-8 bg-[#B9887B]"></span>
            <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#EAB2A2]">
              CityHouse Monthly Insights
            </span>
            <span className="h-px w-8 bg-[#B9887B]"></span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-medium text-[#EAB2A2] leading-[1.1] mb-4">
            {isEN ? (
              <>
                New perspectives,
                <span className="block">delivered monthly.</span>
              </>
            ) : (
              <>
                Nhận góc nhìn mới
                <span className="block">mỗi tháng.</span>
              </>
            )}
          </h2>
          <p className="max-w-xl mx-auto text-xs sm:text-sm text-slate-300 font-light leading-relaxed mb-8">
            {isEN
              ? 'Market analysis, operating lessons and case studies for property owners and investors.'
              : 'Phân tích thị trường, bài học vận hành và case study dành cho chủ sở hữu bất động sản.'}
          </p>

          {subscribed ? (
            <div className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white/10 border border-[#EAB2A2]/40 text-sm text-[#EAB2A2]">
              <CheckCircle2 size={16} />
              <span>
                {isEN ? 'Subscribed successfully!' : 'Đăng ký nhận bản tin thành công!'}
              </span>
            </div>
          ) : (
            <form
              onSubmit={handleSubscribe}
              className="max-w-lg mx-auto flex flex-col sm:flex-row gap-3"
            >
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder={isEN ? 'Your email' : 'Email của Anh/Chị'}
                className="flex-1 px-5 py-3 rounded-full bg-white/10 border border-white/20 text-white placeholder-white/50 text-xs sm:text-sm focus:outline-none focus:border-[#EAB2A2]"
              />
              <button
                type="submit"
                className="px-6 py-3 rounded-full bg-[#B9887B] hover:bg-[#966453] text-white text-xs font-bold uppercase tracking-wider transition-colors inline-flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>{isEN ? 'Subscribe' : 'Đăng ký nhận bản tin'}</span>
                <ArrowRight size={14} />
              </button>
            </form>
          )}

          <p className="mt-4 text-[11px] text-white/50">
            {isEN
              ? 'No spam. You can unsubscribe at any time.'
              : 'Không gửi thư rác. Anh/Chị có thể hủy đăng ký bất cứ lúc nào.'}
          </p>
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
            className="bg-white text-[#0F1A41] rounded-2xl max-w-3xl w-full max-h-[90vh] overflow-y-auto shadow-2xl border border-[#0F1A41]/15"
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
                <span>{selectedArticle.readTime}</span>
              </div>

              <h2 id="insight-modal-title" className="font-serif text-2xl sm:text-3xl font-bold text-[#0F1A41] leading-snug">
                {selectedArticle.title}
              </h2>

              {selectedArticle.excerpt && (
                <p className="text-sm text-[#0F1A41]/85 leading-relaxed font-medium border-l-2 border-[#B9887B] pl-4">
                  {selectedArticle.excerpt}
                </p>
              )}

              {/* Full Article Body */}
              {Array.isArray(selectedArticle.blocks) && selectedArticle.blocks.length > 0 && (
                <div className="space-y-3.5 pt-2 text-[#0F1A41]/85">
                  {selectedArticle.blocks.map((block, idx) => {
                    if (block.type === 'heading') {
                      return (
                        <h3 key={idx} className="font-serif text-lg sm:text-xl font-semibold text-[#0F1A41] pt-2">
                          {block.text}
                        </h3>
                      );
                    }
                    if (block.type === 'bullet') {
                      return (
                        <div key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm leading-relaxed">
                          <CheckCircle2 size={15} className="text-[#8F5B4A] shrink-0 mt-0.5" />
                          <span>{block.text}</span>
                        </div>
                      );
                    }
                    return (
                      <p key={idx} className="text-xs sm:text-sm leading-relaxed">
                        {block.text}
                      </p>
                    );
                  })}
                </div>
              )}

              {/* End-of-article CTA */}
              <div className="p-5 rounded-xl bg-[#0F1A41] text-white flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <p className="text-xs sm:text-sm text-white/90 leading-relaxed">
                  {isEN
                    ? 'Facing a similar decision with your property? Speak with a CityHouse More specialist.'
                    : 'Bạn đang cân nhắc phương án tối ưu cho tài sản của mình? Trao đổi với chuyên gia CityHouse More.'}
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
