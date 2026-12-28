import React, { useState } from 'react';
import PageHero from '../components/PageHero.jsx';
import Awards from '../components/sections/Awards.jsx';
import { useNavigation } from '../context/NavigationContext.jsx';
import { useLanguage } from '../context/LanguageContext.jsx';
import { SYSTEM_METRICS } from '../data/siteConfig.js';
import { timelineData, timelineDataEN } from '../data/timeline.js';
import TimelineYear from '../components/common/TimelineYear.jsx';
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
    title: { vi: 'Tư vấn Mô hình & Quản lý Vận hành', en: 'Model & Operations Advisory' },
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
    name: 'SOUL',
    quest: 'Quest for Balance',
    desc: {
      vi: 'Hướng đến sự cân bằng giữa nghỉ ngơi, sức khỏe và nhịp sống đô thị.',
      en: 'Oriented toward balance between rest, wellness, and urban rhythm.',
    },
  },
  {
    code: '02',
    name: 'MARK',
    quest: 'Quest for Elite',
    desc: {
      vi: 'Đề cao sự riêng tư, tinh tế và trải nghiệm cá nhân hóa.',
      en: 'Prioritizing privacy, refinement, and personalized experiences.',
    },
  },
  {
    code: '03',
    name: 'VIBE',
    quest: 'Quest for Savor',
    desc: {
      vi: 'Giàu trải nghiệm, có cá tính thiết kế và kết nối với nhịp sống thành phố.',
      en: 'Rich in experience, distinctive in design, and connected to the city rhythm.',
    },
  },
  {
    code: '04',
    name: 'NEST',
    quest: 'Quest for Calmness',
    desc: {
      vi: 'Hướng đến cảm giác ổn định, riêng tư và gần gũi như một ngôi nhà.',
      en: 'Offering stability, privacy, and the warmth of a true home.',
    },
  },
  {
    code: '05',
    name: 'TERA',
    quest: 'Quest for Reliability',
    desc: {
      vi: 'Thực tế, hiệu quả và đáng tin cậy cho nhu cầu lưu trú linh hoạt.',
      en: 'Practical, efficient, and reliable for flexible stay needs.',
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

const CORPORATE_PARTNER_LOGOS = [
  { name: 'AEON', src: '/images/partners/aeon-tOPM7ntzTs.webp' },
  { name: 'Bosch', src: '/images/partners/bosch-bzsB5pTaTg.webp' },
  { name: 'FPT', src: '/images/partners/fpt-ZqwBEM3w16.webp' },
  { name: 'DHL', src: '/images/partners/dhl-zP3Og8TkMM.webp' },
  { name: 'H&M', src: '/images/partners/hm-ilUkVCfzW7.webp' },
  { name: 'Doosan', src: '/images/partners/doosan-LqD3sdtsoq.webp' },
  { name: 'CJ Foods', src: '/images/partners/cjfood-NKlvbandeY.webp' },
  { name: 'Cathay Life', src: '/images/partners/cathay-life-oRxM6XatWJ.webp' },
  { name: 'Garena', src: '/images/partners/garena-l6jqsmZZKn.webp' },
  { name: 'Hansol', src: '/images/partners/hansol-TrbxsbDkBU.webp' },
  { name: 'British International School HCMC', src: '/images/partners/british-SvxrnPj9bo.webp' },
  { name: 'CRCC', src: '/images/partners/crcc-xUm7UH5qUV.webp' },
  { name: 'Daikin', src: '/images/partners/12-tkevv8T0bG.webp' },
  { name: 'TOTO', src: '/images/partners/8-PxMSNm60KX.webp' },
  { name: 'An Gia', src: '/images/partners/1-kSARO4Cv6K.webp' },
];

const ECOSYSTEM_PARTNER_LOGOS = [
  { name: 'Booking.com', src: '/images/partners/2-B8owsxn27Y.webp' },
  { name: 'Agoda', src: '/images/partners/11-wSV4Ed9GBg.webp' },
  { name: 'Traveloka', src: '/images/partners/9-rn8s02ZlB9.webp' },
  { name: 'VietQR', src: '/images/partners/vietqr-uK1BYjWqYu.webp' },
  { name: 'OnePay', src: '/images/partners/onepay-i0d24Z0D0C.webp' },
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
            ? 'CityHouse partners with Property Owners across the hospitality real estate lifecycle — from investment, renovation, and repositioning to operations, driving steady cash flow and lasting value.'
            : 'CityHouse đồng hành cùng Chủ đầu tư xuyên suốt vòng đời bất động sản lưu trú — từ đầu tư, cải tạo, tái định vị đến vận hành, giúp tài sản tạo dòng tiền hiệu quả và bền vững qua nhiều thế hệ.'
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

      {/* ── 2. Lịch sử phát triển (15 năm phát triển và đồng hành — 5 mốc thời gian) ── */}
      <section id="history" className="scroll-mt-28 py-10 md:py-20 bg-[#F4EFEA] text-[#0F1A41] border-b border-[#0F1A41]/10">
        <div className="max-w-[1300px] mx-auto px-6 md:px-8">
          <div className="text-center max-w-2xl mx-auto mb-6 md:mb-12">
            <p className="text-[11px] font-bold tracking-[0.22em] text-[#B9887B] uppercase mb-2">
              {isEN ? 'CITYHOUSE MILESTONES' : 'DẤU ẤN CITYHOUSE'}
            </p>
            <h2 className="font-serif text-2xl sm:text-3xl md:text-4xl font-normal text-[#0F1A41] uppercase tracking-tight leading-[1.2]">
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
                    className="group relative flex flex-col items-center justify-start pb-3.5 sm:pb-5 pt-1 px-0.5 sm:px-3 text-center transition-colors cursor-pointer focus:outline-none"
                  >
                    <TimelineYear
                      year={item.year}
                      className={`font-serif text-[15px] sm:text-xl md:text-[26px] font-light leading-none tracking-tight transition-colors duration-300 ${isActive
                        ? 'text-[#0F1A41]'
                        : 'text-[#0F1A41]/35 group-hover:text-[#0F1A41]/75'
                        }`}
                    />
                    <span
                      className={`hidden md:block font-sans mt-2 text-[10px] font-bold uppercase tracking-[0.16em] line-clamp-1 transition-colors duration-300 ${isActive
                        ? 'text-[#8A5A3D]'
                        : 'text-[#0F1A41]/40 group-hover:text-[#0F1A41]/70'
                        }`}
                    >
                      {item.tag}
                    </span>

                    {/* Active Underline Indicator */}
                    <span
                      className={`absolute left-2 right-2 sm:left-4 sm:right-4 -bottom-[1px] h-[2px] transition-all duration-300 ${isActive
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
                        <span className="font-sans text-[10px] font-bold uppercase tracking-[0.22em] text-[#B9887B] lining-nums tabular-nums">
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
      <section className="py-10 md:py-16 bg-[#FFFEFB] text-[#0F1A41] border-b border-[#0F1A41]/10">
        <div className="max-w-7xl mx-auto px-6 md:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-start">
            <div className="lg:col-span-6 space-y-5">
              <div>
                <p className="text-[11px] font-bold tracking-[0.22em] text-[#B9887B] uppercase mb-2 flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rotate-45 bg-[#B9887B]"></span>
                  {isEN ? 'CityHouse Journey' : 'Hành trình CityHouse'}
                </p>
                <h2 className="font-serif text-2xl sm:text-3xl md:text-4xl font-normal text-[#0F1A41] leading-[1.2] tracking-tight">
                  {isEN
                    ? 'More than a decade alongside hospitality real estate'
                    : 'Hơn một thập kỷ đồng hành cùng bất động sản lưu trú'}
                </h2>
                <div className="mt-4 h-[1px] w-12 bg-[#B9887B]/70" />
              </div>

              <div className="space-y-3 text-sm sm:text-[15px] text-[#0F1A41]/75 leading-relaxed font-light">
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
                      <strong className="font-medium text-[#0F1A41]">operator</strong> into a{' '}
                      <strong className="font-medium text-[#0F1A41]">
                        long-term partner accompanying Property Owners throughout multiple stages of the real estate lifecycle.
                      </strong>
                    </>
                  ) : (
                    <>
                      Qua thời gian, vai trò của CityHouse cũng mở rộng: từ{' '}
                      <strong className="font-medium text-[#0F1A41]">đơn vị vận hành</strong>, trở thành{' '}
                      <strong className="font-medium text-[#0F1A41]">
                        đối tác đồng hành cùng Chủ đầu tư trong nhiều giai đoạn của vòng đời bất động sản.
                      </strong>
                    </>
                  )}
                </p>
              </div>

              <div className="pt-4 border-t border-[#0F1A41]/10 grid grid-cols-3 gap-2.5 sm:gap-4">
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
                ].map((cap) => (
                  <button
                    key={cap.num}
                    type="button"
                    onClick={() => navigate(cap.path)}
                    className="group text-left py-1.5 transition-colors cursor-pointer"
                  >
                    <span className="font-serif text-xs sm:text-sm text-[#B9887B] block mb-0.5">{cap.num}</span>
                    <span className="text-[11px] sm:text-xs font-semibold text-[#0F1A41] group-hover:text-[#B9887B] transition-colors leading-snug inline-flex items-center gap-1">
                      <span>{isEN ? cap.en : cap.vi}</span>
                      <ArrowRight size={11} className="hidden sm:inline opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all shrink-0" />
                    </span>
                  </button>
                ))}
              </div>
            </div>

            <div className="lg:col-span-6 divide-y divide-[#0F1A41]/12 border-t border-b border-[#0F1A41]/12">
              {JOURNEY_STEPS.map((step) => (
                <div
                  key={step.num}
                  className="py-4 sm:py-5 flex items-start gap-4 sm:gap-7 group"
                >
                  <div className="shrink-0 w-14 sm:w-16 pt-0.5">
                    <span className="font-serif text-xl sm:text-2xl font-light text-[#B9887B] block leading-none">
                      {step.num}
                    </span>
                    <span className="text-[9.5px] sm:text-[10px] font-bold uppercase tracking-[0.14em] text-[#0F1A41]/45 mt-1.5 block">
                      {isEN ? step.label.en : step.label.vi}
                    </span>
                  </div>

                  <div className="flex-1">
                    <h3 className="font-serif text-base sm:text-xl font-normal text-[#0F1A41] mb-1">
                      {isEN ? step.title.en : step.title.vi}
                    </h3>
                    <p className="text-xs sm:text-sm leading-relaxed text-[#0F1A41]/70 font-light">
                      {isEN ? step.desc.en : step.desc.vi}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── 4. CityHouse hôm nay (An ecosystem built from real operating assets) ── */}
      <section id="ecosystem" className="scroll-mt-28 py-10 md:py-16 bg-[#0F1A41] text-white border-b border-white/10">
        <div className="max-w-7xl mx-auto px-6 md:px-8">
          <div className="max-w-3xl mb-7 md:mb-10">
            <p className="text-[11px] font-bold tracking-[0.22em] text-[#B9887B] uppercase mb-2 flex items-center gap-2">
              <span className="w-1.5 h-1.5 rotate-45 bg-[#B9887B]"></span>
              {isEN ? 'CityHouse Today' : 'CityHouse hôm nay'}
            </p>
            <h2 className="font-serif text-2xl sm:text-3xl md:text-4xl font-normal text-white leading-[1.2] tracking-tight mb-3">
              {isEN
                ? 'An ecosystem built from real operating assets'
                : 'Một hệ sinh thái được xây dựng từ những tài sản thực'}
            </h2>
            <p className="text-xs sm:text-base text-white/70 leading-relaxed font-light">
              {isEN
                ? "CityHouse does not measure its journey by the number of locations alone. What matters more is the value of the assets under management, the operating performance created and each property's ability to continue growing over time."
                : 'CityHouse không đo hành trình phát triển chỉ bằng số lượng địa điểm. Điều chúng tôi coi trọng hơn là giá trị bất động sản đang được quản lý, hiệu quả khai thác được tạo ra và khả năng tiếp tục phát triển của mỗi tài sản theo thời gian.'}
            </p>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 border-t border-b border-white/12">
            <div className="py-5 sm:py-7 pr-4 sm:pr-7 lg:pl-0">
              <div className="font-serif text-2xl sm:text-4xl lg:text-5xl font-light text-[#B9887B] mb-1.5 sm:mb-2.5 tracking-tight">
                {SYSTEM_METRICS.properties}
              </div>
              <p className="text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.12em] sm:tracking-[0.16em] text-white/75 leading-relaxed">
                {isEN ? 'Operating Properties' : 'Bất động sản đang hoạt động'}
              </p>
            </div>

            <div className="py-5 sm:py-7 pl-5 sm:pl-7 border-l border-white/12 lg:px-7">
              <div className="font-serif text-2xl sm:text-4xl lg:text-5xl font-light text-[#B9887B] mb-1.5 sm:mb-2.5 tracking-tight">
                {isEN ? SYSTEM_METRICS.units.en : SYSTEM_METRICS.units.vi}
              </div>
              <p className="text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.12em] sm:tracking-[0.16em] text-white/75 leading-relaxed">
                {isEN ? 'Units Across the Portfolio' : 'Units trong hệ thống'}
              </p>
            </div>

            <div className="py-5 sm:py-7 pr-4 sm:pr-7 border-t border-white/12 lg:border-t-0 lg:border-l lg:px-7">
              <div className="font-serif text-2xl sm:text-4xl lg:text-5xl font-light text-[#B9887B] mb-1.5 sm:mb-2.5 tracking-tight">
                {isEN ? SYSTEM_METRICS.aum.enPlus : '3.800+'}
              </div>
              <p className="text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.12em] sm:tracking-[0.16em] text-white/75 leading-relaxed">
                {isEN ? 'Billion VND Portfolio AUM' : 'Tỷ VNĐ giá trị tài sản đang quản lý'}
              </p>
            </div>

            <div className="py-5 sm:py-7 pl-5 sm:pl-7 border-t border-l border-white/12 lg:border-t-0 lg:pr-0 lg:pl-7">
              <div className="font-serif text-2xl sm:text-4xl lg:text-5xl font-light text-[#B9887B] mb-1.5 sm:mb-2.5 tracking-tight">
                {isEN ? SYSTEM_METRICS.guests2025.en : SYSTEM_METRICS.guests2025.vi}
              </div>
              <p className="text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.12em] sm:tracking-[0.16em] text-white/75 leading-relaxed">
                {isEN ? 'Guest Stays in 2025' : 'Lượt khách trong năm 2025'}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── 5. Đồng hành xuyên suốt vòng đời bất động sản ── */}
      <section id="lifecycle" className="scroll-mt-28 py-10 md:py-16 bg-[#F4EFEA] text-[#0F1A41] border-b border-[#0F1A41]/10">
        <div className="max-w-7xl mx-auto px-6 md:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-6 md:mb-10">
            <div className="max-w-3xl">
              <p className="text-[11px] font-bold tracking-[0.22em] text-[#B9887B] uppercase mb-2 flex items-center gap-2">
                <span className="w-1.5 h-1.5 rotate-45 bg-[#B9887B]"></span>
                CityHouse
              </p>
              <h2 className="font-serif text-2xl sm:text-3xl md:text-4xl font-normal text-[#0F1A41] leading-[1.2] tracking-tight mb-2">
                {isEN ? 'Partnering across the real estate lifecycle' : 'Đồng hành xuyên suốt vòng đời bất động sản'}
              </h2>
              <p className="text-xs sm:text-base text-[#0F1A41]/75 leading-relaxed font-light">
                {isEN ? (
                  <>
                    Not every property requires the same solution. That is why CityHouse approaches each asset from{' '}
                    <strong className="font-medium text-[#0F1A41]">its own specific equation</strong>.
                  </>
                ) : (
                  <>
                    Không phải mọi bất động sản đều cần cùng một giải pháp. Vì vậy, CityHouse tiếp cận mỗi bất động sản từ{' '}
                    <strong className="font-medium text-[#0F1A41]">bài toán riêng của chính tài sản đó</strong>.
                  </>
                )}
              </p>
            </div>
            <span className="lg:hidden font-sans text-[10px] font-semibold uppercase tracking-[0.16em] text-[#0F1A41]/45 flex items-center gap-1 shrink-0">
              <span>{isEN ? 'Swipe' : 'Vuốt'}</span>
              <ArrowRight size={11} />
            </span>
          </div>

          <div className="flex lg:grid lg:grid-cols-3 gap-3.5 lg:gap-0 overflow-x-auto lg:overflow-visible snap-x snap-mandatory no-scrollbar -mx-6 px-6 lg:mx-0 lg:px-0 lg:border-t lg:border-[#0F1A41]/15 lg:divide-x lg:divide-[#0F1A41]/12">
            {LIFECYCLE_PILLARS.map((pillar) => (
              <div
                key={pillar.num}
                onClick={() => navigate(pillar.path)}
                className="w-[80vw] max-w-[310px] sm:w-[48vw] lg:w-auto lg:max-w-none shrink-0 snap-start rounded-2xl lg:rounded-none border border-[#0F1A41]/12 lg:border-0 bg-[#FFFEFB] lg:bg-transparent p-5 lg:py-8 lg:px-8 first:lg:pl-0 last:lg:pr-0 flex flex-col justify-between cursor-pointer group"
              >
                <div>
                  <span className="font-serif text-xl sm:text-2xl font-light text-[#B9887B] block mb-2.5">
                    {pillar.num}
                  </span>
                  <h3 className="font-serif text-lg sm:text-2xl font-normal text-[#0F1A41] mb-3.5 group-hover:text-[#8A5A3D] transition-colors">
                    {isEN ? pillar.title.en : pillar.title.vi}
                  </h3>
                  <ul className="space-y-2 text-xs sm:text-sm text-[#0F1A41]/75 font-light">
                    {(isEN ? pillar.items.en : pillar.items.vi).map((item, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <span className="w-1 h-1 rounded-full bg-[#B9887B] mt-2 shrink-0"></span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="mt-5 pt-3.5 border-t border-[#0F1A41]/10 flex items-center justify-between text-[11px] font-bold uppercase tracking-[0.16em] text-[#0F1A41]/70 group-hover:text-[#8A5A3D] transition-colors">
                  <span>{isEN ? 'Explore scope' : 'Khám phá giải pháp'}</span>
                  <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            ))}
          </div>

          <p className="mt-7 md:mt-10 text-center font-serif italic text-sm sm:text-lg text-[#0F1A41]/70">
            {isEN
              ? 'One asset. One strategy across its lifecycle.'
              : 'Một tài sản. Một chiến lược xuyên suốt vòng đời.'}
          </p>
        </div>
      </section>

      {/* ── 6. Brand Architecture (5 thương hiệu — 5 chiến lược định vị) ── */}
      <section id="brand-arch" className="scroll-mt-28 py-10 md:py-14 bg-[#0A1128] text-white border-b border-white/10">
        <div className="max-w-7xl mx-auto px-6 md:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6 md:mb-8">
            <div className="max-w-2xl">
              <p className="text-[11px] font-bold tracking-[0.22em] text-[#B9887B] uppercase mb-2 flex items-center gap-2">
                <span className="w-1.5 h-1.5 rotate-45 bg-[#B9887B]"></span>
                Brand Architecture
              </p>
              <h2 className="font-serif text-xl sm:text-3xl md:text-4xl font-normal text-white leading-[1.2] tracking-tight mb-2">
                {isEN ? '5 brands — 5 positioning strategies' : '5 thương hiệu - 5 chiến lược định vị'}
              </h2>
              <p className="text-xs sm:text-sm text-white/70 leading-relaxed font-light">
                {isEN
                  ? 'CityHouse has developed a multi-brand architecture so each property can be positioned according to its characteristics, target market and commercial strategy — rather than applying one formula to every asset.'
                  : 'CityHouse phát triển hệ thống đa thương hiệu để lựa chọn định vị phù hợp với đặc tính tài sản, thị trường mục tiêu và chiến lược khai thác — thay vì áp một công thức cho mọi bất động sản.'}
              </p>
            </div>
            <div className="flex items-center justify-between md:justify-end gap-4 shrink-0">
              <button
                type="button"
                onClick={() => navigate('/thuong-hieu')}
                className="font-sans inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.15em] text-white/85 hover:text-[#B9887B] transition-colors cursor-pointer px-4 py-2 rounded-full border border-white/20 hover:border-[#B9887B]"
              >
                <span>{isEN ? 'EXPLORE 5 BRANDS' : 'XEM HỆ THƯƠNG HIỆU'}</span>
                <ArrowRight size={13} />
              </button>
              <span className="lg:hidden font-sans text-[10px] font-semibold uppercase tracking-[0.16em] text-white/45 flex items-center gap-1">
                <span>{isEN ? 'Swipe' : 'Vuốt'}</span>
                <ArrowRight size={11} />
              </span>
            </div>
          </div>

          <div className="flex lg:grid lg:grid-cols-5 gap-3 lg:gap-0 overflow-x-auto lg:overflow-visible snap-x snap-mandatory no-scrollbar -mx-6 px-6 lg:mx-0 lg:px-0 lg:border-t lg:border-b lg:border-white/12 lg:divide-x lg:divide-white/12">
            {BRAND_ARCHITECTURE.map((brand) => (
              <div
                key={brand.name}
                onClick={() => navigate('/thuong-hieu')}
                className="w-[64vw] max-w-[235px] lg:w-auto lg:max-w-none shrink-0 snap-start rounded-xl lg:rounded-none border border-white/12 lg:border-0 bg-white/[0.03] lg:bg-transparent p-4 lg:py-5 lg:px-5 first:lg:pl-0 last:lg:pr-0 flex flex-col justify-between cursor-pointer group hover:bg-white/[0.05] lg:hover:bg-white/[0.02] hover:border-[#B9887B]/50 transition-colors"
              >
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-serif text-xs font-light text-[#B9887B]/80 group-hover:text-[#B9887B] transition-colors">
                      {brand.code}
                    </span>
                    <ArrowRight size={13} className="text-white/35 group-hover:text-[#B9887B] group-hover:translate-x-0.5 transition-all" />
                  </div>
                  <h3 className="font-serif text-xl font-normal text-white tracking-wide mb-0.5">{brand.name}</h3>
                  <div className="text-[10px] font-medium tracking-[0.12em] uppercase text-[#B9887B] mb-2">{brand.quest}</div>
                  <p className="text-xs text-white/70 leading-relaxed font-light">
                    {isEN ? brand.desc.en : brand.desc.vi}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-6 md:mt-8 flex flex-col md:flex-row md:items-baseline gap-1.5 md:gap-8">
            <h4 className="font-serif italic text-base sm:text-lg text-[#B9887B] shrink-0">
              {isEN
                ? 'A brand is never chosen before the asset.'
                : 'Thương hiệu không được lựa chọn trước tài sản.'}
            </h4>
            <p className="text-xs sm:text-sm text-white/65 leading-relaxed font-light">
              {isEN
                ? 'CityHouse starts from location, architecture, scale, market, target guests and commercial potential before determining the most fitting brand and operating model.'
                : 'CityHouse bắt đầu từ vị trí, kiến trúc, quy mô, thị trường, khách hàng mục tiêu và tiềm năng khai thác, sau đó mới xác lập thương hiệu và mô hình phù hợp.'}
            </p>
          </div>
        </div>
      </section>

      {/* ── 7. Mô hình khai thác (Serviced Apartment · Aparthotel · Hybrid Hotel) ── */}
      <section id="models" className="scroll-mt-28 py-10 md:py-16 bg-[#F4EFEA] text-[#0F1A41] border-b border-[#0F1A41]/10">
        <div className="max-w-7xl mx-auto px-6 md:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-6 md:mb-10">
            <div className="max-w-3xl">
              <p className="text-[11px] font-bold tracking-[0.22em] text-[#B9887B] uppercase mb-2 flex items-center gap-2">
                <span className="w-1.5 h-1.5 rotate-45 bg-[#B9887B]"></span>
                {isEN ? 'Operating Models' : 'Mô hình khai thác'}
              </p>
              <h2 className="font-serif text-2xl sm:text-3xl md:text-4xl font-normal text-[#0F1A41] leading-[1.2] tracking-tight mb-2">
                {isEN ? 'One asset — multiple operating possibilities' : 'Một tài sản - nhiều khả năng khai thác'}
              </h2>
              <p className="text-xs sm:text-base text-[#0F1A41]/75 leading-relaxed font-light">
                {isEN
                  ? 'Not every hospitality property should become a hotel. CityHouse evaluates actual market demand to define the most suitable operating structure for each asset.'
                  : 'Không phải mọi bất động sản lưu trú đều nên trở thành khách sạn. CityHouse đánh giá nhu cầu thực tế của từng thị trường để xác lập cấu trúc khai thác phù hợp.'}
              </p>
            </div>
            <span className="md:hidden font-sans text-[10px] font-semibold uppercase tracking-[0.16em] text-[#0F1A41]/45 flex items-center gap-1 shrink-0">
              <span>{isEN ? 'Swipe' : 'Vuốt'}</span>
              <ArrowRight size={11} />
            </span>
          </div>

          <div className="flex md:grid md:grid-cols-3 gap-3.5 md:gap-0 overflow-x-auto md:overflow-visible snap-x snap-mandatory no-scrollbar -mx-6 px-6 md:mx-0 md:px-0 md:border-t md:border-b md:border-[#0F1A41]/15 md:divide-x md:divide-[#0F1A41]/12">
            {OPERATING_MODELS.map((model) => (
              <div
                key={model.title}
                className="w-[78vw] max-w-[300px] md:w-auto md:max-w-none shrink-0 snap-start rounded-2xl md:rounded-none border border-[#0F1A41]/12 md:border-0 bg-[#FFFEFB] md:bg-transparent p-5 md:py-8 md:px-8 first:md:pl-0 last:md:pr-0 flex flex-col justify-between"
              >
                <div>
                  <span className="inline-block text-[10px] font-bold tracking-[0.2em] uppercase text-[#B9887B] mb-2">
                    {model.since}
                  </span>
                  <h3 className="font-serif text-lg sm:text-2xl font-normal text-[#0F1A41] mb-2 tracking-wide">{model.title}</h3>
                  <p className="text-xs sm:text-sm text-[#0F1A41]/75 leading-relaxed font-light">
                    {isEN ? model.desc.en : model.desc.vi}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <blockquote className="mt-7 md:mt-9 pl-4 sm:pl-6 border-l-2 border-[#B9887B] font-serif italic text-sm sm:text-xl text-[#0F1A41]/90 max-w-3xl">
            {isEN
              ? '“The operating model must serve the asset — not force the asset to serve a predefined model.”'
              : '“Mô hình vận hành phải phục vụ tài sản — không phải tài sản phục vụ một mô hình có sẵn.”'}
          </blockquote>
        </div>
      </section>

      {/* ── 8. Demand Network (300+ Doanh nghiệp & tập đoàn) ── */}
      <section className="py-10 md:py-16 bg-[#FFFEFB] text-[#0F1A41] border-b border-[#0F1A41]/10">
        <div className="max-w-7xl mx-auto px-6 md:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div className="lg:col-span-5 space-y-4">
              <p className="text-[11px] font-bold tracking-[0.22em] text-[#B9887B] uppercase flex items-center gap-2">
                <span className="w-1.5 h-1.5 rotate-45 bg-[#B9887B]"></span>
                Demand Network
              </p>
              <h2 className="font-serif text-2xl sm:text-3xl md:text-4xl font-normal text-[#0F1A41] leading-[1.2] tracking-tight">
                {isEN
                  ? 'Commercial capabilities built from real market demand'
                  : 'Năng lực khai thác được xây dựng từ thị trường thực'}
              </h2>
              <p className="text-xs sm:text-sm text-[#0F1A41]/75 leading-relaxed font-light">
                {isEN
                  ? 'Through years of operations, CityHouse has built a corporate client network serving the accommodation needs of professionals, managers, employees and business partners in Ho Chi Minh City.'
                  : 'Qua nhiều năm vận hành, CityHouse xây dựng mạng lưới khách hàng doanh nghiệp phục vụ nhu cầu lưu trú của chuyên gia, quản lý, nhân sự và đối tác tại TP.HCM.'}
              </p>

              <div className="py-3.5 sm:py-4 border-t border-b border-[#0F1A41]/12 flex items-baseline gap-4">
                <span className="font-serif text-3xl sm:text-5xl font-light text-[#B9887B] shrink-0">300+</span>
                <p className="text-xs sm:text-sm font-medium text-[#0F1A41]/80 leading-relaxed">
                  {isEN
                    ? 'Companies & corporations in the CityHouse client network'
                    : 'Doanh nghiệp & tập đoàn trong mạng lưới khách hàng CityHouse'}
                </p>
              </div>

              <p className="text-xs sm:text-sm text-[#0F1A41]/70 leading-relaxed font-light">
                {isEN
                  ? 'From international corporations to leading Vietnamese enterprises, this network not only brings guests into the system but also helps CityHouse continuously understand real urban hospitality demand.'
                  : 'Từ các tập đoàn quốc tế đến những doanh nghiệp hàng đầu Việt Nam, mạng lưới này không chỉ tạo nên nguồn khách cho hệ thống mà còn giúp CityHouse liên tục hiểu rõ nhu cầu thực tế của thị trường lưu trú đô thị.'}
              </p>
              <p className="text-xs sm:text-sm text-[#0F1A41]/70 leading-relaxed font-light">
                {isEN
                  ? 'Market data and hands-on experience help us make product, positioning, pricing and operating-model decisions that are more closely aligned with real demand.'
                  : 'Chính dữ liệu và kinh nghiệm từ thị trường giúp chúng tôi đưa ra các quyết định về sản phẩm, định vị, giá bán và mô hình khai thác sát với nhu cầu thực tế hơn.'}
              </p>
            </div>

            <div className="lg:col-span-7 space-y-4">
              <div className="grid grid-cols-3 sm:grid-cols-4 border-t border-l border-[#0F1A41]/10 bg-white">
                {CORPORATE_PARTNER_LOGOS.map((partner) => (
                  <div
                    key={partner.name}
                    title={partner.name}
                    className="group h-16 sm:h-24 px-3 py-2 border-r border-b border-[#0F1A41]/10 flex items-center justify-center bg-white hover:bg-[#F4EFEA]/45 transition-colors duration-300"
                  >
                    <img
                      src={partner.src}
                      alt={partner.name}
                      loading="lazy"
                      className="max-h-10 sm:max-h-14 w-auto max-w-[85%] object-contain mix-blend-multiply group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                ))}
                <div className="h-16 sm:h-24 px-3 py-2 border-r border-b border-[#0F1A41]/10 flex flex-col items-center justify-center bg-[#F4EFEA]/65 text-center">
                  <span className="font-serif text-xl sm:text-3xl font-light text-[#B9887B] leading-none">
                    300+
                  </span>
                  <span className="mt-1 font-sans text-[9px] sm:text-[10px] font-semibold tracking-[0.14em] uppercase text-[#0F1A41]/60">
                    {isEN ? 'Partners' : 'Đối tác'}
                  </span>
                </div>
              </div>

              <div className="pt-1">
                <p className="text-[10px] font-semibold tracking-[0.2em] uppercase text-[#0F1A41]/45 mb-2.5">
                  {isEN ? 'Distribution & Payment Ecosystem' : 'Hệ sinh thái phân phối & thanh toán'}
                </p>
                <div className="grid grid-cols-5 border-t border-l border-[#0F1A41]/10 bg-white">
                  {ECOSYSTEM_PARTNER_LOGOS.map((partner) => (
                    <div
                      key={partner.name}
                      title={partner.name}
                      className="group h-12 sm:h-16 px-2 sm:px-3 py-2 border-r border-b border-[#0F1A41]/10 flex items-center justify-center bg-white hover:bg-[#F4EFEA]/45 transition-colors duration-300"
                    >
                      <img
                        src={partner.src}
                        alt={partner.name}
                        loading="lazy"
                        className="max-h-6 sm:max-h-9 w-auto max-w-[88%] object-contain mix-blend-multiply group-hover:scale-105 transition-transform duration-300"
                      />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── 9. Dấu ấn CityHouse (Mỗi tài sản là một bài toán khác nhau) ── */}
      <section id="track-record" className="scroll-mt-28 py-10 md:py-16 bg-[#F4EFEA] text-[#0F1A41] border-b border-[#0F1A41]/10">
        <div className="max-w-7xl mx-auto px-6 md:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-6 md:mb-10">
            <div className="max-w-3xl">
              <p className="text-[11px] font-bold tracking-[0.22em] text-[#B9887B] uppercase mb-2 flex items-center gap-2">
                <span className="w-1.5 h-1.5 rotate-45 bg-[#B9887B]"></span>
                {isEN ? 'CityHouse Track Record' : 'Dấu ấn CityHouse'}
              </p>
              <h2 className="font-serif text-2xl sm:text-3xl md:text-4xl font-normal text-[#0F1A41] leading-[1.2] tracking-tight mb-2">
                {isEN ? 'Every asset presents a different challenge' : 'Mỗi tài sản là một bài toán khác nhau'}
              </h2>
              <p className="text-xs sm:text-base text-[#0F1A41]/75 leading-relaxed font-light">
                {isEN
                  ? "CityHouse's capabilities are reflected not only in the number of properties under operation, but in how we participate and create value at different stages of each asset."
                  : 'Năng lực của CityHouse không chỉ được thể hiện qua số lượng bất động sản đang vận hành, mà qua cách chúng tôi tham gia và tạo giá trị tại từng giai đoạn khác nhau của tài sản.'}
              </p>
            </div>
            <span className="lg:hidden font-sans text-[10px] font-semibold uppercase tracking-[0.16em] text-[#0F1A41]/45 flex items-center gap-1 shrink-0">
              <span>{isEN ? 'Swipe' : 'Vuốt'}</span>
              <ArrowRight size={11} />
            </span>
          </div>

          <div className="flex lg:grid lg:grid-cols-3 gap-3.5 lg:gap-0 overflow-x-auto lg:overflow-visible snap-x snap-mandatory no-scrollbar -mx-6 px-6 lg:mx-0 lg:px-0 lg:border-t lg:border-[#0F1A41]/15 lg:divide-x lg:divide-[#0F1A41]/12">
            {TRACK_RECORD_CASES.map((item) => (
              <div
                key={item.title}
                onClick={() => navigate(item.path)}
                className="w-[82vw] max-w-[320px] sm:w-[50vw] lg:w-auto lg:max-w-none shrink-0 snap-start rounded-2xl lg:rounded-none border border-[#0F1A41]/12 lg:border-0 bg-[#FFFEFB] lg:bg-transparent p-5 lg:py-8 lg:px-8 first:lg:pl-0 last:lg:pr-0 flex flex-col justify-between cursor-pointer group"
              >
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#B9887B] block mb-2">
                    Selected Project
                  </span>
                  <h3 className="font-serif text-lg sm:text-2xl font-normal text-[#0F1A41] mb-2.5 group-hover:text-[#8A5A3D] transition-colors">
                    {item.title}
                  </h3>
                  <div className="text-[11px] sm:text-xs font-medium text-[#0F1A41]/80 pb-3 mb-3 border-b border-[#0F1A41]/10 leading-relaxed">
                    {isEN ? item.flow.en : item.flow.vi}
                  </div>
                  <p className="text-xs sm:text-sm text-[#0F1A41]/70 leading-relaxed font-light">
                    {isEN ? item.desc.en : item.desc.vi}
                  </p>
                </div>
                <div className="mt-5 flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.16em] text-[#0F1A41]/75 group-hover:text-[#8A5A3D] transition-colors">
                  <span>{isEN ? 'View Project' : 'Xem dự án'}</span>
                  <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── 10. Đội ngũ đồng hành & 8 Năng lực cốt lõi ── */}
      <section id="capabilities" className="scroll-mt-28 py-10 md:py-16 bg-[#FFFEFB] text-[#0F1A41] border-b border-[#0F1A41]/10">
        <div className="max-w-7xl mx-auto px-6 md:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center mb-10 md:mb-12">
            <div className="lg:col-span-6 space-y-4">
              <p className="text-[11px] font-bold tracking-[0.22em] text-[#B9887B] uppercase flex items-center gap-2">
                <span className="w-1.5 h-1.5 rotate-45 bg-[#B9887B]"></span>
                {isEN ? 'Integrated Team' : 'Đội ngũ đồng hành'}
              </p>
              <h2 className="font-serif text-2xl sm:text-3xl md:text-4xl font-normal text-[#0F1A41] leading-[1.2] tracking-tight">
                {isEN ? 'More than an operator' : 'Không chỉ là một đơn vị vận hành'}
              </h2>
              <p className="text-xs sm:text-sm text-[#0F1A41]/75 leading-relaxed font-light">
                {isEN
                  ? 'Behind every asset is the coordination of multiple capabilities: market research, product development, design, finance, branding, commercial strategy, revenue management, technology and operations.'
                  : 'Phía sau mỗi tài sản là sự phối hợp giữa nhiều năng lực: nghiên cứu thị trường, phát triển sản phẩm, thiết kế, tài chính, thương hiệu, kinh doanh, quản trị doanh thu, công nghệ và vận hành.'}
              </p>
              <p className="text-xs sm:text-sm text-[#0F1A41]/75 leading-relaxed font-light">
                {isEN ? (
                  <>
                    The CityHouse team partners with Property Owners from asset direction to development, commercialization and operations management — with one shared objective:{' '}
                    <strong className="font-medium text-[#0F1A41]">
                      generating commercial performance today without compromising the long-term value of the asset.
                    </strong>
                  </>
                ) : (
                  <>
                    Đội ngũ CityHouse đồng hành cùng Chủ đầu tư từ định hướng tài sản đến phát triển, khai thác và quản lý vận hành — với cùng một mục tiêu:{' '}
                    <strong className="font-medium text-[#0F1A41]">
                      tạo ra hiệu quả kinh doanh trong hiện tại nhưng không đánh đổi giá trị dài hạn của bất động sản.
                    </strong>
                  </>
                )}
              </p>
            </div>

            <div className="lg:col-span-6">
              <div className="relative aspect-[16/10] w-full rounded-xl overflow-hidden bg-[#0F1A41]">
                <img
                  src="https://cityhousemore.com/uploads/b810c46ef2e5a1410010b30aac5981d6a1.jpeg"
                  alt={isEN ? 'CityHouse space' : 'Không gian CityHouse'}
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0F1A41]/85 via-[#0F1A41]/20 to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 sm:bottom-5 sm:left-5 sm:right-5 text-white">
                  <div className="inline-flex items-center gap-2 text-[9.5px] sm:text-[10px] font-bold uppercase tracking-[0.18em] text-[#B9887B] mb-1">
                    <Building2 size={13} />
                    <span>CH · {isEN ? 'One team – Multiple capabilities – One goal' : 'Một đội ngũ – Nhiều năng lực – Cùng một mục tiêu'}</span>
                  </div>
                  <p className="font-serif text-sm sm:text-lg font-normal">
                    {isEN
                      ? 'Turning real estate potential into sustainable value.'
                      : 'Biến tiềm năng của bất động sản thành giá trị bền vững.'}
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div>
            <h3 className="font-serif text-xl sm:text-2xl font-normal text-[#0F1A41] mb-5 md:mb-7">
              {isEN ? 'CityHouse Core Capabilities' : 'Các năng lực cốt lõi của CityHouse'}
            </h3>
            <div className="grid grid-cols-2 lg:grid-cols-4 border-t border-[#0F1A41]/12">
              {CORE_CAPABILITIES.map(({ title, Icon, desc }, idx) => (
                <div
                  key={title}
                  className={`py-4 sm:py-5 border-b border-[#0F1A41]/12 flex flex-col sm:flex-row items-start gap-2.5 sm:gap-4 group ${
                    idx % 2 === 1 ? 'pl-3.5 sm:pl-6 lg:pl-0 border-l sm:border-l-0 border-[#0F1A41]/10' : 'pr-3.5 sm:pr-6'
                  }`}
                >
                  <div className="shrink-0 w-8 h-8 sm:w-9 sm:h-9 rounded-full border border-[#0F1A41]/15 flex items-center justify-center text-[#B9887B] group-hover:border-[#B9887B] transition-colors">
                    <Icon size={15} strokeWidth={1.5} />
                  </div>
                  <div>
                    <h4 className="font-serif text-sm sm:text-base font-medium text-[#0F1A41] mb-0.5 sm:mb-1 leading-snug">{title}</h4>
                    <p className="text-[11px] sm:text-[13px] text-[#0F1A41]/70 leading-relaxed font-light">
                      {isEN ? desc.en : desc.vi}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── 11. CityHouse Philosophy & Start with the Asset CTA ── */}
      <section className="py-10 md:py-16 bg-[#0A1128] text-white border-b border-white/10">
        <div className="max-w-5xl mx-auto px-6 md:px-8 text-center">
          <p className="text-[11px] font-bold tracking-[0.25em] text-[#B9887B] uppercase mb-2">
            CityHouse Philosophy
          </p>
          <h2 className="font-serif text-2xl sm:text-3xl md:text-4xl font-normal text-white leading-[1.2] tracking-tight mb-4">
            Distinctive Stays, Uniquely Crafted.
          </h2>
          <p className="text-xs sm:text-base text-white/70 max-w-2xl mx-auto leading-relaxed font-light mb-7 md:mb-10">
            {isEN
              ? 'Every asset has a different location, architecture, customer profile — and a different potential.'
              : 'Mỗi tài sản có một vị trí khác nhau, một kiến trúc khác nhau, một nhóm khách hàng khác nhau — và một tiềm năng khác nhau.'}
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 max-w-3xl mx-auto text-left border-t border-b border-white/12 divide-y sm:divide-y-0 sm:divide-x divide-white/12 mb-8 md:mb-12">
            <div className="py-4 sm:py-6 sm:pr-7">
              <div className="text-[10px] font-bold uppercase tracking-[0.18em] text-white/50 mb-1.5">
                {isEN ? 'CityHouse does not begin with the question' : 'CityHouse không bắt đầu bằng câu hỏi'}
              </div>
              <p className="font-serif italic text-base sm:text-xl text-white/70">
                {isEN ? '“How should we operate this asset?”' : '“Chúng ta sẽ vận hành tài sản này như thế nào?”'}
              </p>
            </div>
            <div className="py-4 sm:py-6 sm:pl-7">
              <div className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#B9887B] mb-1.5">
                {isEN ? 'Instead, we begin by asking' : 'Mà bắt đầu bằng câu hỏi'}
              </div>
              <p className="font-serif italic text-base sm:text-xl text-white">
                {isEN ? '“What could this asset become?”' : '“Tài sản này có thể trở thành điều gì?”'}
              </p>
            </div>
          </div>

          <div>
            <p className="text-[11px] font-bold tracking-[0.22em] text-[#B9887B] uppercase mb-2">
              {isEN ? 'Start with the Asset' : 'Bắt đầu từ tài sản'}
            </p>
            <h3 className="font-serif text-xl sm:text-3xl font-normal text-white mb-3">
              {isEN ? "Start with the asset's potential value" : 'Bắt đầu từ giá trị tiềm năng của tài sản'}
            </h3>
            <p className="text-xs sm:text-sm text-white/70 max-w-2xl mx-auto leading-relaxed font-light mb-6">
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
