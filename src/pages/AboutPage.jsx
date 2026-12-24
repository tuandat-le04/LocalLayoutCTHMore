import React, { useState } from 'react';
import PageHero from '../components/PageHero.jsx';
import Awards from '../components/sections/Awards.jsx';
import { useNavigation } from '../context/NavigationContext.jsx';
import { useLanguage } from '../context/LanguageContext.jsx';
import { SYSTEM_METRICS } from '../data/siteConfig.js';
import { timelineData, timelineDataEN } from '../data/timeline.js';
import { getCardStepTheme } from '../utils/cardProgression.js';
import {
  ArrowRight,
  ArrowUpRight,
  Building2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Compass,
  Cpu,
  Layers,
  Palette,
  Search,
  Settings,
  Tag,
  TrendingUp,
  Wallet,
} from 'lucide-react';

const JOURNEY_STEPS = [
  {
    num: '01',
    label: { vi: 'Khởi đầu', en: 'Beginning' },
    title: { vi: 'Từ vận hành thực tế', en: 'Built from real operating experience' },
    desc: {
      vi: 'Hiểu tài sản từ hoạt động vận hành thực tế, hành vi khách hàng và nhu cầu thị trường.',
      en: 'Understanding the asset through daily operations, guest behavior and real market demand.',
    },
  },
  {
    num: '02',
    label: { vi: 'Tích lũy', en: 'Accumulation' },
    title: { vi: 'Dữ liệu thị trường & trải nghiệm tài sản', en: 'Market data & asset experience' },
    desc: {
      vi: 'Dữ liệu vận hành và hiểu biết thị trường trở thành nền tảng cho các quyết định về sản phẩm và định vị.',
      en: 'Operating data and market insights become the foundation for better product and positioning decisions.',
    },
  },
  {
    num: '03',
    label: { vi: 'Hôm nay', en: 'Today' },
    title: {
      vi: 'Đồng hành xuyên suốt vòng đời bất động sản',
      en: 'Partnering across the real estate lifecycle',
    },
    desc: {
      vi: 'Từ định hướng đầu tư, phát triển sản phẩm đến tái định vị, khai thác và quản lý vận hành dài hạn.',
      en: 'From investment direction and product development to repositioning, commercialization and long-term operations.',
    },
  },
];

const LIFECYCLE_PILLARS = [
  {
    num: '01',
    title: { vi: 'Tư vấn Đầu tư & Phát triển', en: 'Investment & Development Advisory' },
    path: '/giai-phap/dau-tu-phat-trien-du-an',
    items: {
      vi: [
        'Đánh giá tiềm năng đầu tư & thị trường',
        'Xác lập mô hình & định vị sản phẩm',
        'Định hướng phát triển & hiệu quả tài sản',
      ],
      en: [
        'Investment potential & market assessment',
        'Business model & product positioning',
        'Development direction & asset performance',
      ],
    },
  },
  {
    num: '02',
    title: { vi: 'Tư vấn Cải tạo & Tái định vị', en: 'Renovation & Repositioning Advisory' },
    path: '/giai-phap/cai-tao-tai-dinh-vi',
    items: {
      vi: [
        'Đánh giá hiện trạng & tiềm năng tài sản',
        'Định hướng cải tạo & nâng cấp sản phẩm',
        'Tái định vị & nâng cao năng lực khai thác',
      ],
      en: [
        'Current condition & asset potential assessment',
        'Renovation & product upgrade direction',
        'Repositioning & commercial performance enhancement',
      ],
    },
  },
  {
    num: '03',
    title: { vi: 'Tư vấn Mô hình & Vận hành', en: 'Model & Operations Advisory' },
    path: '/giai-phap/khai-thac-van-hanh',
    items: {
      vi: [
        'Đánh giá & tái xác lập mô hình kinh doanh',
        'Định vị phân khúc & chiến lược khai thác',
        'Quản lý vận hành & tối ưu hiệu quả',
      ],
      en: [
        'Business model assessment & redefinition',
        'Segment positioning & commercial strategy',
        'Operations management & performance optimization',
      ],
    },
  },
];

const BRAND_ARCHITECTURE = [
  {
    code: '01',
    name: 'MARK',
    quest: 'Quest for Elite',
    desc: {
      vi: 'Sự tinh tuyển, riêng tư và chuẩn mực trải nghiệm dành cho phân khúc cao cấp.',
      en: 'Refinement, privacy, and experience standards for the premium segment.',
    },
  },
  {
    code: '02',
    name: 'SOUL',
    quest: 'Quest for Balance',
    desc: {
      vi: 'Cân bằng thể chất và cảm xúc thông qua không gian cùng trải nghiệm phục hồi.',
      en: 'Physical and emotional balance through restorative spaces and experiences.',
    },
  },
  {
    code: '03',
    name: 'VIBE',
    quest: 'Quest for Savor',
    desc: {
      vi: 'Kiến trúc giàu bản sắc, khuyến khích tận hưởng từng khoảnh khắc lưu trú.',
      en: 'Identity-rich architecture, encouraging the enjoyment of every stay moment.',
    },
  },
  {
    code: '04',
    name: 'TERA',
    quest: 'Quest for Reliability',
    desc: {
      vi: 'Sản phẩm lưu trú thiết yếu, ổn định, thuận tiện và đáng tin cậy.',
      en: 'Essential, stable, convenient, and reliable accommodation products.',
    },
  },
  {
    code: '05',
    name: 'NEST',
    quest: 'Quest for Calmness',
    desc: {
      vi: 'Không gian ấm cúng, linh hoạt cho nhu cầu lưu trú trung và dài hạn.',
      en: 'Cozy, flexible spaces for medium and long-term stay needs.',
    },
  },
];

const OPERATING_MODELS = [
  {
    since: 'FROM 2013',
    title: 'SERVICED APARTMENT',
    desc: {
      vi: 'Không gian căn hộ dành cho lưu trú dài hạn. Đầy đủ công năng sinh hoạt và dịch vụ thiết yếu, hướng đến chuyên gia, nhân sự doanh nghiệp và khách hàng cần một nơi ở ổn định như ngôi nhà.',
      en: 'Apartment-style spaces designed for long-term stays. Fully equipped for everyday living with essential services, tailored to professionals, corporate employees and guests seeking a stable home-like residence.',
    },
  },
  {
    since: 'FROM 2021',
    title: 'APARTHOTEL',
    desc: {
      vi: 'Không gian căn hộ. Linh hoạt thời gian lưu trú. Kết hợp công năng căn hộ với dịch vụ lưu trú chuyên nghiệp, phục vụ linh hoạt từ khách ngắn hạn đến dài hạn.',
      en: 'Apartment-style spaces with flexible lengths of stay. Combining the functionality of an apartment with professional hospitality services, serving both short- and long-stay guests.',
    },
  },
  {
    since: 'FROM 2025',
    title: 'HYBRID HOTEL',
    desc: {
      vi: 'Không gian căn hộ. Vận hành như khách sạn. Tập trung hoàn toàn vào lưu trú ngắn hạn, kết hợp không gian sống trọn vẹn, dịch vụ.',
      en: 'Apartment-style spaces operated like a hotel. Focused entirely on short stays, combining a complete living environment with professional hospitality services.',
    },
  },
];

const CORPORATE_NETWORK = [
  'THACO',
  'SUZUKI',
  'SHOPEE',
  'FPT',
  'SUMITOMO',
  'PwC',
  'DELOITTE',
  'KPMG',
  'ADIDAS',
  'NIKE',
  'CORPORATE',
  '300+',
];

const TRACK_RECORD_CASES = [
  {
    title: 'CityHouse VIBE City Oasis',
    flow: {
      vi: 'Tư vấn Đầu tư & Phát triển → Khai thác & Vận hành',
      en: 'Investment & Development Advisory → Commercial Operation & Management',
    },
    desc: {
      vi: 'Đồng hành từ định hướng mô hình đến xây dựng một sản phẩm lưu trú có khả năng khai thác ổn định tại khu vực trung tâm TP.HCM.',
      en: 'Partnering from business model direction to building a hospitality product with stable operating potential in central Ho Chi Minh City.',
    },
    path: '/dang-hoat-dong/cityhouse-vibe-city-oasis',
  },
  {
    title: 'CityHouse NEST MK Urban Quarter',
    flow: {
      vi: 'Quản lý Vận hành → Tư vấn Cải tạo & Nâng cấp → Tiếp tục Vận hành',
      en: 'Operations Management → Renovation & Upgrade Advisory → Continued Operations',
    },
    desc: {
      vi: 'Từ vận hành thực tế, CityHouse nhận diện những điểm cần thay đổi và tiếp tục đồng hành cùng Chủ sở hữu trong quá trình nâng cấp tài sản.',
      en: 'Through hands-on operations, CityHouse identifies areas for improvement and continues partnering with the Property Owner throughout the asset upgrade process.',
    },
    path: '/dang-hoat-dong',
  },
  {
    title: 'CityHouse NEST DC Urban Lumen',
    flow: {
      vi: 'Tư vấn Đầu tư & Phát triển → Vận hành → Cải tạo & Tái định vị → Vận hành',
      en: 'Investment & Development Advisory → Operations → Renovation & Repositioning → Operations',
    },
    desc: {
      vi: 'Một ví dụ về cách CityHouse có thể đồng hành với cùng một tài sản qua nhiều chu kỳ phát triển khác nhau.',
      en: 'An example of how CityHouse can accompany the same asset through multiple development cycles.',
    },
    path: '/dang-hoat-dong/cityhouse-nest-dc-urban-lumen',
  },
];

const CORE_CAPABILITIES = [
  {
    title: 'Market Research',
    Icon: Search,
    desc: {
      vi: 'Nghiên cứu thị trường & phân tích tiềm năng',
      en: 'Market research & potential analysis',
    },
  },
  {
    title: 'Product Development',
    Icon: Layers,
    desc: {
      vi: 'Phát triển sản phẩm & mô hình kinh doanh',
      en: 'Product development & business model',
    },
  },
  {
    title: 'Design',
    Icon: Palette,
    desc: {
      vi: 'Thiết kế trải nghiệm & không gian',
      en: 'Experience & spatial design',
    },
  },
  {
    title: 'Finance',
    Icon: Wallet,
    desc: {
      vi: 'Tài chính, thẩm định & hiệu quả đầu tư',
      en: 'Finance, appraisal & investment efficiency',
    },
  },
  {
    title: 'Brand',
    Icon: Tag,
    desc: {
      vi: 'Xây dựng thương hiệu & định vị tài sản',
      en: 'Brand building & asset positioning',
    },
  },
  {
    title: 'Revenue Management',
    Icon: TrendingUp,
    desc: {
      vi: 'Quản trị doanh thu & tối ưu hiệu quả',
      en: 'Revenue management & performance optimization',
    },
  },
  {
    title: 'Technology',
    Icon: Cpu,
    desc: {
      vi: 'Công nghệ, hệ thống & dữ liệu vận hành',
      en: 'Technology, systems & operating data',
    },
  },
  {
    title: 'Operations',
    Icon: Settings,
    desc: {
      vi: 'Quản lý vận hành & chất lượng dịch vụ',
      en: 'Operations management & service quality',
    },
  },
];

export default function AboutPage({ onOpenModal }) {
  const { navigate } = useNavigation();
  const { isEN } = useLanguage();
  const [activeMilestone, setActiveMilestone] = useState(0);

  const handleBookClick = () => {
    if (onOpenModal) {
      onOpenModal();
    } else {
      navigate('/tu-van');
    }
  };

  const scrollToTrackRecord = () => {
    const el = document.getElementById('track-record');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    } else {
      navigate('/dang-hoat-dong');
    }
  };

  const milestones = isEN ? timelineDataEN : timelineData;
  const selectedMilestone = activeMilestone !== null ? milestones[activeMilestone] || milestones[0] : null;

  return (
    <div className="about-page font-sans bg-[#F4EFEA] text-[#0F1A41]">
      {/* ── 1. Hero ── */}
      <PageHero
        variant="about"
        eyebrow="CityHouse"
        title={
          isEN ? (
            <>
              SUSTAINABLE ASSET MANAGEMENT
              <br />
              <em>FOR GENERATIONS</em>
            </>
          ) : (
            <>
              QUẢN LÝ GIA SẢN
              <br />
              <em>VỮNG BỀN GIA TỘC</em>
            </>
          )
        }
        description={
          isEN
            ? 'CityHouse partners with Property Owners throughout the real estate lifecycle — from investment direction and product development to renovation, repositioning, commercial operation and management. Pursuing one consistent objective: helping each asset generate effective cash flow today while building sustainable value for generations.'
            : 'CityHouse đồng hành cùng Chủ đầu tư xuyên suốt vòng đời bất động sản — từ định hướng đầu tư, phát triển sản phẩm, cải tạo và tái định vị đến khai thác và quản lý vận hành. Với mục tiêu nhất quán: giúp mỗi tài sản tạo dòng tiền hiệu quả hôm nay và bồi đắp giá trị bền vững qua nhiều thế hệ.'
        }
        actions={
          <>
            <button
              onClick={handleBookClick}
              className="font-sans inline-flex items-center gap-2 px-7 py-3.5 text-xs font-bold uppercase tracking-[0.15em] bg-[#B9887B] text-white hover:bg-[#A37367] rounded-full transition-all shadow-lg cursor-pointer"
            >
              <span>{isEN ? 'Schedule a Consultation' : 'Đặt lịch tư vấn'}</span>
              <ArrowUpRight size={15} />
            </button>
            <button
              onClick={scrollToTrackRecord}
              className="font-sans inline-flex items-center gap-2 px-7 py-3.5 text-xs font-bold uppercase tracking-[0.15em] border border-white/40 text-white hover:border-[#B9887B] hover:text-[#B9887B] rounded-full transition-all cursor-pointer"
            >
              <span>{isEN ? 'Explore CityHouse Projects' : 'Khám phá dấu ấn CityHouse'}</span>
              <ArrowRight size={15} />
            </button>
          </>
        }
      >
        <p className="mt-8 text-[11px] font-serif italic tracking-[0.18em] text-[#B9887B]/90">
          Distinctive Stays, Uniquely Crafted.
        </p>
      </PageHero>

      {/* Sticky Quick-Jump Bar */}
      <nav aria-label={isEN ? 'Section navigation' : 'Điều hướng nhanh'} className="sticky top-[64px] md:top-[72px] z-30 bg-[#FFFEFB]/95 backdrop-blur-md border-b border-[#0F1A41]/10 shadow-2xs">
        <div className="max-w-7xl mx-auto px-4 md:px-8 py-2.5 flex items-center gap-2 overflow-x-auto no-scrollbar">
          {[
            { id: 'history', label: isEN ? 'Milestones' : 'Lịch sử 15 năm' },
            { id: 'ecosystem', label: isEN ? 'Ecosystem' : 'Hệ sinh thái' },
            { id: 'lifecycle', label: isEN ? 'Lifecycle' : 'Vòng đời BĐS' },
            { id: 'brand-arch', label: isEN ? '5 Brands' : '5 Thương hiệu' },
            { id: 'models', label: isEN ? 'Models' : 'Mô hình' },
            { id: 'track-record', label: isEN ? 'Track Record' : 'Dấu ấn' },
            { id: 'capabilities', label: isEN ? 'Capabilities' : 'Năng lực' },
          ].map((nav) => (
            <button
              key={nav.id}
              type="button"
              onClick={() => {
                const el = document.getElementById(nav.id);
                if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
              }}
              className="px-3.5 py-1.5 rounded-full text-[11px] font-bold uppercase tracking-wider whitespace-nowrap shrink-0 bg-[#F4EFEA] hover:bg-[#0F1A41] text-[#0F1A41] hover:text-white border border-[#0F1A41]/10 transition-colors cursor-pointer"
            >
              {nav.label}
            </button>
          ))}
        </div>
      </nav>

      {/* ── 2. Lịch sử phát triển (15 năm phát triển và đồng hành — 5 mốc thời gian) ── */}
      <section id="history" className="scroll-mt-28 py-10 md:py-20 bg-[#F4EFEA] text-[#0F1A41] border-b border-[#0F1A41]/10">
        <div className="max-w-[1300px] mx-auto px-6 md:px-8">
          <div className="text-center max-w-2xl mx-auto mb-6 md:mb-12">
            <p className="text-[11px] font-bold tracking-[0.22em] text-[#B9887B] uppercase mb-2">
              {isEN ? 'CITYHOUSE MILESTONES' : 'DẤU ẤN CITYHOUSE'}
            </p>
            <h2 className="font-serif text-2xl sm:text-3xl md:text-4xl font-normal text-[#0F1A41] uppercase tracking-tight leading-tight">
              {isEN ? '15 Years of Growth & Partnership' : '15 năm phát triển và đồng hành'}
            </h2>
            <div className="mx-auto mt-4 h-[1px] w-10 bg-[#B9887B]/70" />
            <p className="mt-4 text-sm sm:text-base text-[#0F1A41]/75 leading-relaxed">
              {isEN
                ? 'From hands-on hospitality operations to an ecosystem of income-generating real estate, CityHouse has steadily expanded its capabilities in development, commercialization and asset management.'
                : 'Từ nền tảng vận hành lưu trú thực tế đến hệ sinh thái bất động sản dòng tiền, CityHouse từng bước mở rộng năng lực phát triển, khai thác và quản lý tài sản.'}
            </p>
          </div>

          {/* Minimalist Luxury Horizontal Timeline (same responsive pattern as HomePage) */}
          <div className="mx-auto max-w-5xl">
            {/* Hairline Tab Strip */}
            <div className="grid grid-cols-5 border-b border-[#0F1A41]/12">
              {milestones.map((item, idx) => {
                const isActive = activeMilestone === idx;
                return (
                  <button
                    key={item.year}
                    type="button"
                    aria-expanded={isActive}
                    onClick={() => setActiveMilestone(isActive ? null : idx)}
                    className="group relative pb-3.5 sm:pb-5 pt-1 px-0.5 sm:px-3 text-center transition-colors cursor-pointer focus:outline-none"
                  >
                    <span
                      className={`block font-serif text-[13px] sm:text-xl md:text-[26px] font-light leading-none tracking-tight whitespace-nowrap transition-colors duration-300 ${
                        isActive
                          ? 'text-[#0F1A41]'
                          : 'text-[#0F1A41]/35 group-hover:text-[#0F1A41]/75'
                      }`}
                    >
                      {item.year}
                    </span>
                    <span
                      className={`hidden md:block font-sans mt-2 text-[10px] font-bold uppercase tracking-[0.16em] line-clamp-1 transition-colors duration-300 ${
                        isActive
                          ? 'text-[#8A5A3D]'
                          : 'text-[#0F1A41]/40 group-hover:text-[#0F1A41]/70'
                      }`}
                    >
                      {item.tag}
                    </span>

                    {/* Active Underline Indicator */}
                    <span
                      className={`absolute left-2 right-2 sm:left-4 sm:right-4 -bottom-[1px] h-[2px] transition-all duration-300 ${
                        isActive
                          ? 'bg-[#8A5A3D] opacity-100'
                          : 'bg-[#8A5A3D]/40 opacity-0 group-hover:opacity-60'
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                );
              })}
            </div>

            {/* Editorial Split Detail Panel */}
            {selectedMilestone && (
              <div className="mt-5 md:mt-7 rounded-2xl bg-white border border-[#0F1A41]/10 shadow-sm overflow-hidden">
                <div className="grid grid-cols-1 md:grid-cols-12 items-stretch">
                  {/* Text & Controls */}
                  <div className="md:col-span-7 p-4 sm:p-9 lg:p-10 flex flex-col justify-between gap-4 sm:gap-6">
                    <div>
                      <div className="flex items-center justify-between gap-4 mb-3">
                        <span className="font-sans text-[10px] font-bold uppercase tracking-[0.22em] text-[#B9887B]">
                          0{activeMilestone + 1} / 0{milestones.length} &nbsp;·&nbsp; {selectedMilestone.year}
                        </span>
                        <button
                          type="button"
                          onClick={() => setActiveMilestone(null)}
                          className="font-sans inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-[0.18em] text-[#0F1A41]/45 hover:text-[#8A5A3D] transition-colors cursor-pointer"
                        >
                          <span>{isEN ? 'Close' : 'Thu gọn'}</span>
                          <ChevronDown size={13} className="rotate-180" />
                        </button>
                      </div>

                      <h3 className="font-serif text-xl sm:text-[26px] font-normal text-[#0F1A41] leading-snug">
                        {selectedMilestone.title}
                      </h3>
                      <div className="mt-3 mb-4 h-[1px] w-10 bg-[#B9887B]/60" />

                      <p className="font-sans text-sm sm:text-[15px] font-light leading-relaxed text-[#0F1A41]/75">
                        {selectedMilestone.desc}
                      </p>
                    </div>

                    {/* Minimalist Prev / Next */}
                    <div className="pt-4 border-t border-[#0F1A41]/8 flex items-center justify-between">
                      {activeMilestone > 0 ? (
                        <button
                          type="button"
                          onClick={() => setActiveMilestone(activeMilestone - 1)}
                          className="font-sans inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.16em] text-[#0F1A41]/60 hover:text-[#8A5A3D] transition-colors cursor-pointer"
                        >
                          <ChevronLeft size={14} />
                          <span>{isEN ? 'Previous' : 'Mốc trước'}</span>
                        </button>
                      ) : (
                        <span aria-hidden="true" />
                      )}

                      {activeMilestone < milestones.length - 1 ? (
                        <button
                          type="button"
                          onClick={() => setActiveMilestone(activeMilestone + 1)}
                          className="font-sans inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.16em] text-[#0F1A41]/60 hover:text-[#8A5A3D] transition-colors cursor-pointer"
                        >
                          <span>{isEN ? 'Next' : 'Mốc tiếp theo'}</span>
                          <ChevronRight size={14} />
                        </button>
                      ) : (
                        <span aria-hidden="true" />
                      )}
                    </div>
                  </div>

                  {/* Architectural Photo */}
                  <div className="md:col-span-5 relative aspect-[16/9] md:aspect-auto md:min-h-[300px] w-full overflow-hidden bg-[#E9E1D2]">
                    {selectedMilestone.image && (
                      <img
                        key={selectedMilestone.year}
                        src={selectedMilestone.image}
                        alt={`${selectedMilestone.year} - ${selectedMilestone.title}`}
                        loading="lazy"
                        className="absolute inset-0 w-full h-full object-cover object-center"
                      />
                    )}
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* ── 3. Hành trình CityHouse ── */}
      <section className="py-16 md:py-24 bg-[#FFFEFB] text-[#0F1A41] border-b border-[#0F1A41]/10">
        <div className="max-w-7xl mx-auto px-6 md:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            <div className="lg:col-span-6 space-y-6">
              <div>
                <p className="text-[11px] font-bold tracking-[0.22em] text-[#B9887B] uppercase mb-3 flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rotate-45 bg-[#B9887B]"></span>
                  {isEN ? 'CityHouse Journey' : 'Hành trình CityHouse'}
                </p>
                <h2 className="font-serif text-2xl sm:text-3xl md:text-4xl font-normal text-[#0F1A41] leading-[1.2] tracking-tight mb-5">
                  {isEN
                    ? 'More than a decade alongside hospitality real estate'
                    : 'Hơn một thập kỷ đồng hành cùng bất động sản lưu trú'}
                </h2>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
                {[
                  {
                    num: '01',
                    vi: 'Đầu tư & Phát triển',
                    en: 'Investment & Development',
                    path: '/giai-phap/dau-tu-phat-trien-du-an',
                  },
                  {
                    num: '02',
                    vi: 'Cải tạo & Tái định vị',
                    en: 'Renovation & Repositioning',
                    path: '/giai-phap/cai-tao-tai-dinh-vi',
                  },
                  {
                    num: '03',
                    vi: 'Khai thác & Vận hành',
                    en: 'Operations & Management',
                    path: '/giai-phap/khai-thac-van-hanh',
                  },
                ].map((cap, idx, arr) => {
                  const cardTheme = getCardStepTheme(idx, arr.length, { surface: 'white' });
                  return (
                    <button
                      key={cap.num}
                      type="button"
                      onClick={() => navigate(cap.path)}
                      className={`flex flex-col justify-start items-start h-full text-left p-4 rounded-xl ${cardTheme.card} ${cardTheme.cardHover} border shadow-[0_6px_22px_-8px_rgba(15,26,65,0.06)] hover:-translate-y-0.5 transition-all duration-300 cursor-pointer group`}
                    >
                      <span className={`font-serif text-xl font-bold ${cardTheme.accent} block mb-1.5`}>
                        {cap.num}
                      </span>
                      <span className={`text-xs font-semibold ${cardTheme.title} ${cardTheme.titleHover} transition-colors leading-snug block`}>
                        {isEN ? cap.en : cap.vi}
                      </span>
                    </button>
                  );
                })}
              </div>

              <div className="space-y-4 text-sm text-[#0F1A41]/80 leading-relaxed">
                <p>
                  {isEN
                    ? 'CityHouse began with hands-on experience in developing and operating hospitality real estate in Ho Chi Minh City.'
                    : 'Hành trình CityHouse bắt đầu từ kinh nghiệm phát triển và vận hành bất động sản lưu trú tại TP.HCM.'}
                </p>
                <p>
                  {isEN
                    ? 'From its first properties, CityHouse gradually built capabilities in product development, market positioning, branding, commercial exploitation and operations management.'
                    : 'Từ những tài sản đầu tiên, CityHouse từng bước tích lũy năng lực về phát triển sản phẩm, định vị thị trường, xây dựng thương hiệu, khai thác kinh doanh và quản lý vận hành.'}
                </p>
                <p>
                  {isEN ? (
                    <>
                      Over time, CityHouse has evolved from an{' '}
                      <strong className="text-[#0F1A41]">operator</strong> into a{' '}
                      <strong className="text-[#0F1A41]">
                        long-term partner accompanying Property Owners throughout multiple stages of the real estate lifecycle.
                      </strong>
                    </>
                  ) : (
                    <>
                      Qua thời gian, vai trò của CityHouse cũng mở rộng: từ{' '}
                      <strong className="text-[#0F1A41]">đơn vị vận hành</strong>, trở thành{' '}
                      <strong className="text-[#0F1A41]">
                        đối tác đồng hành cùng Chủ đầu tư trong nhiều giai đoạn của vòng đời bất động sản.
                      </strong>
                    </>
                  )}
                </p>
              </div>
            </div>

            <div className="lg:col-span-6 space-y-4">
              {JOURNEY_STEPS.map((step, idx) => {
                const cardTheme = getCardStepTheme(idx, JOURNEY_STEPS.length, { surface: 'white' });
                return (
                  <div
                    key={step.num}
                    className={`p-6 rounded-2xl ${cardTheme.card} ${cardTheme.cardHover} border flex items-start gap-5 transition-all duration-300 shadow-[0_8px_28px_-10px_rgba(15,26,65,0.06)]`}
                  >
                    <div className="shrink-0 flex flex-col items-center">
                      <div className={`w-12 h-12 rounded-xl flex items-center justify-center font-serif text-xl font-bold border ${cardTheme.iconBox}`}>
                        {step.num}
                      </div>
                      <span className={`text-[9.5px] font-bold uppercase tracking-[0.16em] mt-2 block ${cardTheme.accent}`}>
                        {isEN ? step.label.en : step.label.vi}
                      </span>
                    </div>

                    <div className={`pl-5 border-l ${cardTheme.divider}`}>
                      <h3 className={`font-serif text-lg sm:text-xl font-semibold mb-1.5 ${cardTheme.title}`}>
                        {isEN ? step.title.en : step.title.vi}
                      </h3>
                      <p className={`text-xs sm:text-sm leading-relaxed ${cardTheme.body}`}>
                        {isEN ? step.desc.en : step.desc.vi}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* ── 4. CityHouse hôm nay (An ecosystem built from real operating assets) ── */}
      <section id="ecosystem" className="scroll-mt-28 py-12 md:py-20 bg-[#0F1A41] text-white border-b border-white/10">
        <div className="max-w-7xl mx-auto px-6 md:px-8">
          <div className="max-w-3xl mb-12">
            <p className="text-[11px] font-bold tracking-[0.22em] text-[#B9887B] uppercase mb-3 flex items-center gap-2">
              <span className="w-1.5 h-1.5 rotate-45 bg-[#B9887B]"></span>
              {isEN ? 'CityHouse Today' : 'CityHouse hôm nay'}
            </p>
            <h2 className="font-serif text-2xl sm:text-3xl md:text-4xl font-normal text-white leading-[1.2] tracking-tight mb-4">
              {isEN
                ? 'An ecosystem built from real operating assets'
                : 'Một hệ sinh thái được xây dựng từ những tài sản thực'}
            </h2>
            <p className="text-sm sm:text-base text-white/75 leading-relaxed">
              {isEN
                ? "CityHouse does not measure its journey by the number of locations alone. What matters more is the value of the assets under management, the operating performance created and each property's ability to continue growing over time."
                : 'CityHouse không đo hành trình phát triển chỉ bằng số lượng địa điểm. Điều chúng tôi coi trọng hơn là giá trị bất động sản đang được quản lý, hiệu quả khai thác được tạo ra và khả năng tiếp tục phát triển của mỗi tài sản theo thời gian.'}
            </p>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-6">
            <div className="p-6 rounded-2xl bg-white/[0.04] border border-white/10 hover:border-[#B9887B]/50 transition-colors">
              <div className="font-serif text-4xl font-bold text-[#B9887B] mb-2">
                {SYSTEM_METRICS.properties}
              </div>
              <p className="text-xs font-semibold uppercase tracking-wider text-white/85">
                {isEN ? 'Operating Properties' : 'Bất động sản đang hoạt động'}
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-white/[0.04] border border-white/10 hover:border-[#B9887B]/50 transition-colors">
              <div className="font-serif text-4xl font-bold text-[#B9887B] mb-2">
                {isEN ? SYSTEM_METRICS.units.en : SYSTEM_METRICS.units.vi}
              </div>
              <p className="text-xs font-semibold uppercase tracking-wider text-white/85">
                {isEN ? 'Units Across the Portfolio' : 'Units trong hệ thống'}
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-white/[0.04] border border-white/10 hover:border-[#B9887B]/50 transition-colors">
              <div className="font-serif text-4xl font-bold text-[#B9887B] mb-2">
                {isEN ? SYSTEM_METRICS.aum.enPlus : '3.800+'}
              </div>
              <p className="text-xs font-semibold uppercase tracking-wider text-white/85">
                {isEN ? 'Billion VND Portfolio AUM' : 'Tỷ VNĐ tài sản quản lý'}
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-white/[0.04] border border-white/10 hover:border-[#B9887B]/50 transition-colors">
              <div className="font-serif text-4xl font-bold text-[#B9887B] mb-2">
                {isEN ? SYSTEM_METRICS.guests2025.en : SYSTEM_METRICS.guests2025.vi}
              </div>
              <p className="text-xs font-semibold uppercase tracking-wider text-white/85">
                {isEN ? 'Guest Stays in 2025' : 'Lượt khách trong năm 2025'}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── 5. Đồng hành xuyên suốt vòng đời bất động sản ── */}
      <section id="lifecycle" className="scroll-mt-28 py-12 md:py-20 bg-[#F4EFEA] text-[#0F1A41] border-b border-[#0F1A41]/10">
        <div className="max-w-7xl mx-auto px-6 md:px-8">
          <div className="max-w-3xl mb-12">
            <p className="text-[11px] font-bold tracking-[0.22em] text-[#B9887B] uppercase mb-3 flex items-center gap-2">
              <span className="w-1.5 h-1.5 rotate-45 bg-[#B9887B]"></span>
              CityHouse
            </p>
            <h2 className="font-serif text-2xl sm:text-3xl md:text-4xl font-normal text-[#0F1A41] leading-[1.2] tracking-tight mb-4">
              {isEN ? 'Partnering across the real estate lifecycle' : 'Đồng hành xuyên suốt vòng đời bất động sản'}
            </h2>
            <p className="text-sm sm:text-base text-[#0F1A41]/75 leading-relaxed">
              {isEN ? (
                <>
                  Not every property requires the same solution. That is why CityHouse approaches each asset from{' '}
                  <strong className="text-[#0F1A41]">its own specific equation</strong>.
                </>
              ) : (
                <>
                  Không phải mọi bất động sản đều cần cùng một giải pháp. Vì vậy, CityHouse tiếp cận mỗi bất động sản từ{' '}
                  <strong className="text-[#0F1A41]">bài toán riêng của chính tài sản đó</strong>.
                </>
              )}
            </p>
          </div>

          <div className="flex lg:grid lg:grid-cols-3 gap-5 lg:gap-6 overflow-x-auto lg:overflow-visible snap-x snap-mandatory no-scrollbar -mx-6 px-6 lg:mx-0 lg:px-0 pb-3 lg:pb-0">
            {LIFECYCLE_PILLARS.map((pillar, idx) => {
              const cardTheme = getCardStepTheme(idx, LIFECYCLE_PILLARS.length, { surface: 'cream' });
              return (
                <div
                  key={pillar.num}
                  onClick={() => navigate(pillar.path)}
                  className={`${cardTheme.card} ${cardTheme.cardHover} w-[82vw] sm:w-[58vw] lg:w-auto shrink-0 snap-start p-6 sm:p-7 rounded-2xl border shadow-sm transition-all duration-300 flex flex-col justify-between cursor-pointer group`}
                >
                  <div>
                    <span className={`font-serif text-3xl font-light ${cardTheme.accent} block mb-4`}>
                      {pillar.num}
                    </span>
                    <h3 className={`font-serif text-lg sm:text-xl font-semibold ${cardTheme.title} mb-4 ${cardTheme.titleHover} transition-colors`}>
                      {isEN ? pillar.title.en : pillar.title.vi}
                    </h3>
                    <ul className={`space-y-2.5 text-sm ${cardTheme.body}`}>
                      {(isEN ? pillar.items.en : pillar.items.vi).map((item, i) => (
                        <li key={i} className="flex items-start gap-2.5">
                          <span className={`w-1.5 h-1.5 rounded-full ${cardTheme.dot} mt-2 shrink-0`}></span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className={`mt-6 pt-4 border-t ${cardTheme.divider} flex items-center justify-between text-xs font-bold uppercase tracking-wider ${cardTheme.accent}`}>
                    <span>{isEN ? 'Explore scope' : 'Khám phá giải pháp'}</span>
                    <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
              );
            })}
          </div>

          <p className="mt-8 text-center font-serif italic text-base text-[#0F1A41]/75">
            {isEN
              ? 'One asset. One strategy across its lifecycle.'
              : 'Một tài sản. Một chiến lược xuyên suốt vòng đời.'}
          </p>
        </div>
      </section>

      {/* ── 6. Brand Architecture (5 thương hiệu — 5 chiến lược định vị) ── */}
      <section id="brand-arch" className="scroll-mt-28 py-12 md:py-20 bg-[#0A1128] text-white border-b border-white/10">
        <div className="max-w-7xl mx-auto px-6 md:px-8">
          <div className="max-w-3xl mb-12">
            <p className="text-[11px] font-bold tracking-[0.22em] text-[#B9887B] uppercase mb-3 flex items-center gap-2">
              <span className="w-1.5 h-1.5 rotate-45 bg-[#B9887B]"></span>
              Brand Architecture
            </p>
            <h2 className="font-serif text-2xl sm:text-3xl md:text-4xl font-normal text-white leading-[1.2] tracking-tight mb-4">
              {isEN ? '5 brands — 5 positioning strategies' : '5 thương hiệu — 5 chiến lược định vị'}
            </h2>
            <p className="text-sm sm:text-base text-white/75 leading-relaxed">
              {isEN
                ? 'CityHouse has developed a multi-brand architecture so each property can be positioned according to its characteristics, target market and commercial strategy — rather than applying one formula to every asset.'
                : 'CityHouse phát triển hệ thống đa thương hiệu để lựa chọn định vị phù hợp với đặc tính tài sản, thị trường mục tiêu và chiến lược khai thác — thay vì áp một công thức cho mọi bất động sản.'}
            </p>
          </div>

          <div className="flex lg:grid lg:grid-cols-5 gap-4 lg:gap-5 overflow-x-auto lg:overflow-visible snap-x snap-mandatory no-scrollbar -mx-6 px-6 lg:mx-0 lg:px-0 pb-3 lg:pb-0">
            {BRAND_ARCHITECTURE.map((brand) => (
              <div
                key={brand.name}
                onClick={() => navigate('/thuong-hieu')}
                className="w-[70vw] sm:w-[44vw] lg:w-auto shrink-0 snap-start p-5 sm:p-6 rounded-2xl bg-white/[0.04] border border-white/10 hover:border-[#B9887B] transition-all flex flex-col justify-between cursor-pointer group"
              >
                <div>
                  <span className="font-serif text-xl font-light text-[#B9887B]/60 group-hover:text-[#B9887B] transition-colors block mb-3">
                    {brand.code}
                  </span>
                  <h3 className="font-serif text-xl font-semibold text-white mb-1">{brand.name}</h3>
                  <div className="text-xs font-semibold text-[#B9887B] mb-3">{brand.quest}</div>
                  <p className="text-[13px] sm:text-sm text-white/75 leading-relaxed">
                    {isEN ? brand.desc.en : brand.desc.vi}
                  </p>
                </div>
                <div className="mt-5 pt-3 border-t border-white/10 flex items-center justify-between text-[10px] font-bold uppercase tracking-wider text-white/60 group-hover:text-[#B9887B]">
                  <span>{isEN ? 'Brand Profile' : 'Xem thương hiệu'}</span>
                  <ArrowRight size={12} />
                </div>
              </div>
            ))}
          </div>

          <div className="mt-8 p-6 rounded-2xl bg-white/[0.03] border border-[#B9887B]/25">
            <h4 className="font-serif text-lg font-semibold text-[#B9887B] mb-1.5">
              {isEN
                ? 'A brand is never chosen before the asset.'
                : 'Thương hiệu không được lựa chọn trước tài sản.'}
            </h4>
            <p className="text-xs sm:text-sm text-white/75 leading-relaxed">
              {isEN
                ? 'CityHouse starts from location, architecture, scale, market, target guests and commercial potential before determining the most fitting brand and operating model.'
                : 'CityHouse bắt đầu từ vị trí, kiến trúc, quy mô, thị trường, khách hàng mục tiêu và tiềm năng khai thác, sau đó mới xác lập thương hiệu và mô hình phù hợp.'}
            </p>
          </div>
        </div>
      </section>

      {/* ── 7. Mô hình khai thác (Serviced Apartment · Aparthotel · Hybrid Hotel) ── */}
      <section id="models" className="scroll-mt-28 py-12 md:py-20 bg-[#F4EFEA] text-[#0F1A41] border-b border-[#0F1A41]/10">
        <div className="max-w-7xl mx-auto px-6 md:px-8">
          <div className="max-w-3xl mb-12">
            <p className="text-[11px] font-bold tracking-[0.22em] text-[#B9887B] uppercase mb-3 flex items-center gap-2">
              <span className="w-1.5 h-1.5 rotate-45 bg-[#B9887B]"></span>
              {isEN ? 'Operating Models' : 'Mô hình khai thác'}
            </p>
            <h2 className="font-serif text-2xl sm:text-3xl md:text-4xl font-normal text-[#0F1A41] leading-[1.2] tracking-tight mb-4">
              {isEN ? 'One asset — multiple operating possibilities' : 'Một tài sản — nhiều khả năng khai thác'}
            </h2>
            <p className="text-sm sm:text-base text-[#0F1A41]/75 leading-relaxed">
              {isEN
                ? 'Not every hospitality property should become a hotel. CityHouse evaluates actual market demand to define the most suitable operating structure for each asset.'
                : 'Không phải mọi bất động sản lưu trú đều nên trở thành khách sạn. CityHouse đánh giá nhu cầu thực tế của từng thị trường để xác lập cấu trúc khai thác phù hợp.'}
            </p>
          </div>

          <div className="flex md:grid md:grid-cols-3 gap-5 md:gap-6 overflow-x-auto md:overflow-visible snap-x snap-mandatory no-scrollbar -mx-6 px-6 md:mx-0 md:px-0 pb-3 md:pb-0">
            {OPERATING_MODELS.map((model, idx) => {
              const cardTheme = getCardStepTheme(idx, OPERATING_MODELS.length, { surface: 'cream' });
              return (
                <div
                  key={model.title}
                  className={`${cardTheme.card} ${cardTheme.cardHover} w-[80vw] sm:w-[56vw] md:w-auto shrink-0 snap-start p-6 sm:p-7 rounded-2xl border shadow-sm transition-all flex flex-col justify-between`}
                >
                  <div>
                    <span className={`inline-block text-[10px] font-bold tracking-[0.2em] uppercase px-3 py-1 rounded-full border mb-4 ${cardTheme.tagChip}`}>
                      {model.since}
                    </span>
                    <h3 className={`font-serif text-xl font-semibold ${cardTheme.title} mb-3`}>{model.title}</h3>
                    <p className={`text-sm ${cardTheme.body} leading-relaxed`}>
                      {isEN ? model.desc.en : model.desc.vi}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

          <blockquote className="mt-10 p-6 rounded-2xl bg-white border-l-4 border-[#B9887B] font-serif italic text-base sm:text-lg text-[#0F1A41] shadow-sm">
            {isEN
              ? '“The operating model must serve the asset — not force the asset to serve a predefined model.”'
              : '“Mô hình vận hành phải phục vụ tài sản — không phải tài sản phục vụ một mô hình có sẵn.”'}
          </blockquote>
        </div>
      </section>

      {/* ── 8. Demand Network (300+ Doanh nghiệp & tập đoàn) ── */}
      <section className="py-16 md:py-24 bg-[#FFFEFB] text-[#0F1A41] border-b border-[#0F1A41]/10">
        <div className="max-w-7xl mx-auto px-6 md:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-6 space-y-5">
              <p className="text-[11px] font-bold tracking-[0.22em] text-[#B9887B] uppercase flex items-center gap-2">
                <span className="w-1.5 h-1.5 rotate-45 bg-[#B9887B]"></span>
                Demand Network
              </p>
              <h2 className="font-serif text-2xl sm:text-3xl md:text-4xl font-normal text-[#0F1A41] leading-[1.2] tracking-tight">
                {isEN
                  ? 'Commercial capabilities built from real market demand'
                  : 'Năng lực khai thác được xây dựng từ thị trường thực'}
              </h2>
              <p className="text-sm text-[#0F1A41]/80 leading-relaxed">
                {isEN
                  ? 'Through years of operations, CityHouse has built a corporate client network serving the accommodation needs of professionals, managers, employees and business partners in Ho Chi Minh City.'
                  : 'Qua nhiều năm vận hành, CityHouse xây dựng mạng lưới khách hàng doanh nghiệp phục vụ nhu cầu lưu trú của chuyên gia, quản lý, nhân sự và đối tác tại TP.HCM.'}
              </p>

              <div className="p-5 rounded-2xl bg-white border border-[#B9887B]/40 flex items-center gap-5 shadow-[0_8px_26px_-10px_rgba(15,26,65,0.08)]">
                <span className="font-serif text-4xl font-bold text-[#B9887B] shrink-0">300+</span>
                <p className="text-xs sm:text-sm font-medium text-[#0F1A41]/85 leading-relaxed">
                  {isEN
                    ? 'Companies & corporations in the CityHouse client network'
                    : 'Doanh nghiệp & tập đoàn trong mạng lưới khách hàng CityHouse'}
                </p>
              </div>

              <p className="text-xs sm:text-sm text-[#0F1A41]/75 leading-relaxed">
                {isEN
                  ? 'Market data and hands-on experience help us make product, positioning, pricing and operating-model decisions that are more closely aligned with real demand.'
                  : 'Từ các tập đoàn quốc tế đến những doanh nghiệp hàng đầu Việt Nam, mạng lưới này không chỉ tạo nên nguồn khách cho hệ thống mà còn giúp CityHouse liên tục hiểu rõ nhu cầu thực tế của thị trường lưu trú đô thị để đưa ra quyết định sát thực tế hơn.'}
              </p>
            </div>

            <div className="lg:col-span-6">
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {CORPORATE_NETWORK.map((partner) => (
                  <div
                    key={partner}
                    className={`py-4 px-4 rounded-xl border text-center font-sans text-xs font-bold tracking-[0.15em] uppercase transition-colors ${
                      partner === '300+'
                        ? 'bg-[#F4EFEA] text-[#B9887B] border-[#B9887B]/50 shadow-xs'
                        : 'bg-white text-[#0F1A41] border-[#0F1A41]/12 shadow-[0_4px_14px_rgba(15,26,65,0.04)] hover:border-[#B9887B]/60'
                    }`}
                  >
                    {partner}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── 9. Dấu ấn CityHouse (Mỗi tài sản là một bài toán khác nhau) ── */}
      <section id="track-record" className="scroll-mt-28 py-12 md:py-20 bg-[#F4EFEA] text-[#0F1A41] border-b border-[#0F1A41]/10">
        <div className="max-w-7xl mx-auto px-6 md:px-8">
          <div className="max-w-3xl mb-12">
            <p className="text-[11px] font-bold tracking-[0.22em] text-[#B9887B] uppercase mb-3 flex items-center gap-2">
              <span className="w-1.5 h-1.5 rotate-45 bg-[#B9887B]"></span>
              {isEN ? 'CityHouse Track Record' : 'Dấu ấn CityHouse'}
            </p>
            <h2 className="font-serif text-2xl sm:text-3xl md:text-4xl font-normal text-[#0F1A41] leading-[1.2] tracking-tight mb-4">
              {isEN ? 'Every asset presents a different challenge' : 'Mỗi tài sản là một bài toán khác nhau'}
            </h2>
            <p className="text-sm sm:text-base text-[#0F1A41]/75 leading-relaxed">
              {isEN
                ? "CityHouse's capabilities are reflected not only in the number of properties under operation, but in how we participate and create value at different stages of each asset."
                : 'Năng lực của CityHouse không chỉ được thể hiện qua số lượng bất động sản đang vận hành, mà qua cách chúng tôi tham gia và tạo giá trị tại từng giai đoạn khác nhau của tài sản.'}
            </p>
          </div>

          <div className="flex lg:grid lg:grid-cols-3 gap-5 lg:gap-6 overflow-x-auto lg:overflow-visible snap-x snap-mandatory no-scrollbar -mx-6 px-6 lg:mx-0 lg:px-0 pb-3 lg:pb-0">
            {TRACK_RECORD_CASES.map((item) => (
              <div
                key={item.title}
                className="w-[82vw] sm:w-[58vw] lg:w-auto shrink-0 snap-start bg-white p-6 sm:p-7 rounded-2xl border border-[#0F1A41]/10 shadow-sm hover:shadow-xl transition-all flex flex-col justify-between"
              >
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#B9887B] block mb-2">
                    Selected Project
                  </span>
                  <h3 className="font-serif text-xl font-semibold text-[#0F1A41] mb-3">{item.title}</h3>
                  <div className="p-3 rounded-xl bg-[#F4EFEA] border border-[#0F1A41]/8 text-xs font-semibold text-[#0F1A41] mb-4 leading-relaxed">
                    {isEN ? item.flow.en : item.flow.vi}
                  </div>
                  <p className="text-sm text-[#0F1A41]/75 leading-relaxed">
                    {isEN ? item.desc.en : item.desc.vi}
                  </p>
                </div>
                <div className="mt-6 pt-4 border-t border-[#0F1A41]/10">
                  <button
                    onClick={() => navigate(item.path)}
                    className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#0F1A41] hover:text-[#B9887B] transition-colors cursor-pointer"
                  >
                    <span>{isEN ? 'View Project' : 'Xem dự án'}</span>
                    <ArrowRight size={14} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── 10. Đội ngũ đồng hành & 8 Năng lực cốt lõi ── */}
      <section id="capabilities" className="scroll-mt-28 py-12 md:py-20 bg-[#FFFEFB] text-[#0F1A41] border-b border-[#0F1A41]/10">
        <div className="max-w-7xl mx-auto px-6 md:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center mb-14">
            <div className="lg:col-span-6 space-y-4">
              <p className="text-[11px] font-bold tracking-[0.22em] text-[#B9887B] uppercase flex items-center gap-2">
                <span className="w-1.5 h-1.5 rotate-45 bg-[#B9887B]"></span>
                {isEN ? 'Integrated Team' : 'Đội ngũ đồng hành'}
              </p>
              <h2 className="font-serif text-2xl sm:text-3xl md:text-4xl font-normal text-[#0F1A41] leading-[1.2] tracking-tight">
                {isEN ? 'More than an operator' : 'Không chỉ là một đơn vị vận hành'}
              </h2>
              <p className="text-sm text-[#0F1A41]/80 leading-relaxed">
                {isEN
                  ? 'Behind every asset is the coordination of multiple capabilities: market research, product development, design, finance, branding, commercial strategy, revenue management, technology and operations.'
                  : 'Phía sau mỗi tài sản là sự phối hợp giữa nhiều năng lực: nghiên cứu thị trường, phát triển sản phẩm, thiết kế, tài chính, thương hiệu, kinh doanh, quản trị doanh thu, công nghệ và vận hành.'}
              </p>
              <p className="text-sm text-[#0F1A41]/80 leading-relaxed">
                {isEN ? (
                  <>
                    The CityHouse team partners with Property Owners from asset direction to development, commercialization and operations management — with one shared objective:{' '}
                    <strong className="text-[#0F1A41]">
                      generating commercial performance today without compromising the long-term value of the asset.
                    </strong>
                  </>
                ) : (
                  <>
                    Đội ngũ CityHouse đồng hành cùng Chủ đầu tư từ định hướng tài sản đến phát triển, khai thác và quản lý vận hành — với cùng một mục tiêu:{' '}
                    <strong className="text-[#0F1A41]">
                      tạo ra hiệu quả kinh doanh trong hiện tại nhưng không đánh đổi giá trị dài hạn của bất động sản.
                    </strong>
                  </>
                )}
              </p>
            </div>

            <div className="lg:col-span-6">
              <div className="relative aspect-[16/10] w-full rounded-2xl overflow-hidden border border-[#0F1A41]/10 shadow-md bg-[#0F1A41]">
                <img
                  src="https://cityhousemore.com/uploads/b810c46ef2e5a1410010b30aac5981d6a1.jpeg"
                  alt={isEN ? 'CityHouse space' : 'Không gian CityHouse'}
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0F1A41]/90 via-[#0F1A41]/25 to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 text-white">
                  <div className="inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.2em] text-[#B9887B] mb-1">
                    <Building2 size={13} />
                    <span>CH · {isEN ? 'One team – Multiple capabilities – One goal' : 'Một đội ngũ – Nhiều năng lực – Cùng một mục tiêu'}</span>
                  </div>
                  <p className="font-serif text-base sm:text-lg font-medium">
                    {isEN
                      ? 'Turning real estate potential into sustainable value.'
                      : 'Biến tiềm năng của bất động sản thành giá trị bền vững.'}
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div>
            <h3 className="font-serif text-2xl font-bold text-[#0F1A41] mb-6">
              {isEN ? 'CityHouse Core Capabilities' : 'Các năng lực cốt lõi của CityHouse'}
            </h3>
            <div className="flex sm:grid sm:grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-4 overflow-x-auto sm:overflow-visible snap-x snap-mandatory no-scrollbar -mx-6 px-6 sm:mx-0 sm:px-0 pb-3 sm:pb-0">
              {CORE_CAPABILITIES.map(({ title, Icon, desc }, idx) => {
                const cardTheme = getCardStepTheme(idx, CORE_CAPABILITIES.length, { surface: 'white' });
                return (
                  <div
                    key={title}
                    className={`w-[72vw] sm:w-auto shrink-0 snap-start p-5 rounded-2xl ${cardTheme.card} ${cardTheme.cardHover} border shadow-[0_6px_22px_-8px_rgba(15,26,65,0.08)] transition-all`}
                  >
                    <div className={`w-9 h-9 rounded-xl border flex items-center justify-center mb-3 ${cardTheme.iconBox}`}>
                      <Icon size={17} strokeWidth={1.5} />
                    </div>
                    <h4 className={`font-serif text-base font-semibold ${cardTheme.title} mb-1.5`}>{title}</h4>
                    <p className={`text-sm ${cardTheme.body} leading-relaxed`}>
                      {isEN ? desc.en : desc.vi}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* ── 11. CityHouse Philosophy & Start with the Asset CTA ── */}
      <section className="py-16 md:py-24 bg-[#0A1128] text-white border-b border-white/10">
        <div className="max-w-5xl mx-auto px-6 md:px-8 text-center">
          <p className="text-[11px] font-bold tracking-[0.25em] text-[#B9887B] uppercase mb-3">
            CityHouse Philosophy
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl font-normal text-white mb-6">
            Distinctive Stays, Uniquely Crafted.
          </h2>
          <p className="text-sm sm:text-base text-white/75 max-w-2xl mx-auto leading-relaxed mb-8">
            {isEN
              ? 'Every asset has a different location, architecture, customer profile — and a different potential.'
              : 'Mỗi tài sản có một vị trí khác nhau, một kiến trúc khác nhau, một nhóm khách hàng khác nhau — và một tiềm năng khác nhau.'}
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-3xl mx-auto text-left mb-14">
            <div className="p-6 rounded-2xl bg-[#1E2F6B] border border-white/15">
              <div className="text-[11px] uppercase tracking-wider text-white/65 mb-2">
                {isEN ? 'CityHouse does not begin with the question' : 'CityHouse không bắt đầu bằng câu hỏi'}
              </div>
              <p className="font-serif italic text-lg text-white/85">
                {isEN ? '“How should we operate this asset?”' : '“Chúng ta sẽ vận hành tài sản này như thế nào?”'}
              </p>
            </div>
            <div className="p-6 rounded-2xl bg-[#0F1A41] border border-[#B9887B]/50">
              <div className="text-[11px] uppercase tracking-wider text-[#B9887B] font-bold mb-2">
                {isEN ? 'Instead, we begin by asking' : 'Mà bắt đầu bằng câu hỏi'}
              </div>
              <p className="font-serif italic text-lg text-white">
                {isEN ? '“What could this asset become?”' : '“Tài sản này có thể trở thành điều gì?”'}
              </p>
            </div>
          </div>

          <div className="pt-10 border-t border-white/10">
            <p className="text-[11px] font-bold tracking-[0.22em] text-[#B9887B] uppercase mb-3">
              {isEN ? 'Start with the Asset' : 'Bắt đầu từ tài sản'}
            </p>
            <h3 className="font-serif text-2xl sm:text-3xl font-normal text-white mb-4">
              {isEN ? "Start with the asset's potential value" : 'Bắt đầu từ giá trị tiềm năng của tài sản'}
            </h3>
            <p className="text-xs sm:text-sm text-white/75 max-w-2xl mx-auto leading-relaxed mb-8">
              {isEN
                ? "Whether a property is in the idea stage, under development, already operating or in need of repositioning, CityHouse can work with Property Owners to reassess the asset's current position, market potential and next stage of growth."
                : 'Dù bất động sản đang ở giai đoạn ý tưởng, phát triển, vận hành hay cần được tái định vị, CityHouse có thể cùng Chủ đầu tư đánh giá lại vị trí hiện tại của tài sản, tiềm năng thị trường và những lựa chọn phát triển tiếp theo.'}
            </p>

            <div className="flex flex-wrap items-center justify-center gap-4">
              <button
                onClick={handleBookClick}
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#B9887B] hover:bg-[#A37367] text-white text-xs font-bold uppercase tracking-[0.15em] transition-all cursor-pointer shadow-lg"
              >
                <span>{isEN ? 'Schedule an Asset Consultation' : 'Đặt lịch tham vấn tài sản'}</span>
                <ArrowUpRight size={15} />
              </button>
              <button
                onClick={() => navigate('/dang-hoat-dong')}
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full border border-white/35 hover:border-[#B9887B] text-white hover:text-[#B9887B] text-xs font-bold uppercase tracking-[0.15em] transition-all cursor-pointer"
              >
                <span>{isEN ? 'Explore CityHouse Projects' : 'Khám phá dấu ấn CityHouse'}</span>
                <Compass size={15} />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* CityHouse Awards Component */}
      <Awards />
    </div>
  );
}
