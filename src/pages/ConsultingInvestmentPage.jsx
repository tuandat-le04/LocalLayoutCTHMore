import React, { useState } from 'react';
import LuxuryIcon, { LuxuryCheckBadge } from '../components/common/LuxuryIcon.jsx';
import {
  ArrowUpRight,
  ChevronRight,
  FileText,
  ShieldCheck,
  Calendar,
  Phone,
  Mail,
  Home
} from 'lucide-react';
import { useNavigation } from '../context/NavigationContext.jsx';
import { useLanguage } from '../context/LanguageContext.jsx';
import ContactForm from '../components/ContactForm.jsx';
import HeroBackground from '../components/HeroBackground.jsx';
import { SYSTEM_METRICS } from '../data/siteConfig.js';
import { getCardStepTheme } from '../utils/cardProgression.js';

const STARTING_POINTS = {
  vi: [
    {
      badge: 'ĐIỂM KHỞI ĐẦU 01',
      title: 'Chưa lựa chọn bất động sản',
      desc: 'Đánh giá vị trí, nguồn cầu, mô hình khả thi và những giới hạn cần xem xét trước khi ra quyết định đầu tư.',
    },
    {
      badge: 'ĐIỂM KHỞI ĐẦU 02',
      title: 'Đã có đất hoặc đang phát triển',
      desc: 'Xác định mô hình, phân khúc, cơ cấu sản phẩm, công năng và định hướng thiết kế trước khi hoàn thiện dự án.',
    },
    {
      badge: 'ĐIỂM KHỞI ĐẦU 03',
      title: 'Đã hoàn thành nhưng chưa khai thác',
      desc: 'Rà soát sản phẩm hiện hữu, định vị thương hiệu, xây dựng giá và chuẩn bị hệ thống đưa tài sản vào vận hành.',
    },
  ],
  en: [
    {
      badge: 'STARTING POINT 01',
      title: 'No Property Selected Yet',
      desc: 'Evaluate location, demand drivers, viable models, and key constraints before making an investment decision.',
    },
    {
      badge: 'STARTING POINT 02',
      title: 'Land Owned or Under Development',
      desc: 'Define the model, segment, product mix, functionality, and design direction before completing the project.',
    },
    {
      badge: 'STARTING POINT 03',
      title: 'Completed but Unexploited',
      desc: 'Review the existing product, position the brand, establish pricing, and prepare systems for operational launch.',
    },
  ],
};

const ASSET_PERSPECTIVE_VALUES = {
  vi: [
    {
      num: '01',
      icon: 'building',
      title: 'Đầu tư có cơ sở',
      desc: 'Đánh giá tài sản từ nguồn cầu, khả năng khai thác, nguồn vốn và mục tiêu sở hữu.',
    },
    {
      num: '02',
      icon: 'compass',
      title: 'Sản phẩm có khả năng vận hành',
      desc: 'Kết nối thiết kế, trải nghiệm, vệ sinh, bảo trì và hiệu quả thương mại.',
    },
    {
      num: '03',
      icon: 'finance',
      title: 'Thương hiệu có sức cạnh tranh',
      desc: 'Tạo sự nhất quán giữa không gian, dịch vụ, hình ảnh và chiến lược kinh doanh.',
    },
  ],
  en: [
    {
      num: '01',
      icon: 'building',
      title: 'Grounded Investment',
      desc: 'Evaluate assets from demand, operational capability, capital, and ownership goals.',
    },
    {
      num: '02',
      icon: 'compass',
      title: 'Operable Products',
      desc: 'Connect design, experience, hygiene, maintenance, and commercial efficiency.',
    },
    {
      num: '03',
      icon: 'finance',
      title: 'Competitive Brands',
      desc: 'Create consistency between space, service, image, and business strategy.',
    },
  ],
};

const PILLARS = {
  vi: [
    {
      tabLabel: 'Chiến lược đầu tư',
      title: 'Chiến Lược Đầu Tư & Lựa Chọn Bất Động Sản',
      text: 'Một quyết định đầu tư phù hợp cần bắt đầu từ khả năng khai thác thực tế, không chỉ từ giá trị đất hoặc doanh thu kỳ vọng.',
      img: 'https://cityhousemore.com/uploads/gallery/gallery-1786613447212-358391.png',
      items: [
        'Khảo sát vị trí và hiện trạng tài sản',
        'Nghiên cứu nguồn cầu và đối thủ cạnh tranh',
        'So sánh các mô hình khai thác khả thi',
        'Đánh giá yêu cầu đầu tư và khả năng chuyển đổi',
        'Đề xuất phương án phù hợp với nguồn vốn',
      ],
    },
    {
      tabLabel: 'Mô hình & sản phẩm',
      title: 'Phát Triển Mô Hình & Sản Phẩm',
      text: 'Phát triển cấu trúc sản phẩm dựa trên nhu cầu thực tế của khách hàng mục tiêu và khả năng vận hành dài hạn.',
      img: 'https://cityhousemore.com/uploads/gallery/gallery-1782188869260-747061.webp',
      items: [
        'Xác định mô hình và phân khúc sản phẩm',
        'Phát triển chân dung khách hàng mục tiêu',
        'Đề xuất cơ cấu phòng, căn hộ và tiện ích',
        'Rà soát thiết kế từ góc độ vận hành',
        'Xây dựng tiêu chuẩn sản phẩm và trải nghiệm',
      ],
    },
    {
      tabLabel: 'Thương hiệu & thương mại',
      title: 'Định Vị Thương Hiệu & Thương Mại Hóa',
      text: 'Xây dựng thương hiệu dựa trên giá trị thật của bất động sản, phân khúc khách hàng và trải nghiệm sản phẩm.',
      img: 'https://cityhousemore.com/uploads/gallery/gallery-1782195171956-882833.webp',
      items: [
        'Xác định định vị và lựa chọn thương hiệu',
        'Phát triển câu chuyện và ngôn ngữ hình ảnh',
        'Xác lập tiêu chuẩn dịch vụ',
        'Xây dựng cấu trúc giá và chiến lược phân phối',
        'Chuẩn bị nội dung cùng kế hoạch tiền khai trương',
      ],
    },
  ],
  en: [
    {
      tabLabel: 'Investment Strategy',
      title: 'Investment Strategy & Property Selection',
      text: 'A suitable investment decision must start with actual operational viability, not just land value or expected revenue.',
      img: 'https://cityhousemore.com/uploads/gallery/gallery-1786613447212-358391.png',
      items: [
        'Survey location and property status',
        'Research demand and competitors',
        'Compare viable operational models',
        'Assess investment requirements and conversion feasibility',
        'Propose financial-fit solutions',
      ],
    },
    {
      tabLabel: 'Model & Product',
      title: 'Model & Product Development',
      text: 'Develop a product structure based on the actual needs of target customers and long-term operational capabilities.',
      img: 'https://cityhousemore.com/uploads/gallery/gallery-1782188869260-747061.webp',
      items: [
        'Define model and product segment',
        'Develop target customer personas',
        'Propose room structure and amenities',
        'Review design from operational perspective',
        'Build product and experience standards',
      ],
    },
    {
      tabLabel: 'Brand & Commercial',
      title: 'Brand Positioning & Commercialization',
      text: 'Build a brand based on the true value of the real estate, customer segments, and product experience.',
      img: 'https://cityhousemore.com/uploads/gallery/gallery-1782195171956-882833.webp',
      items: [
        'Determine positioning and select brand',
        'Develop story and visual language',
        'Establish service standards',
        'Build pricing structure and distribution strategy',
        'Prepare pre-opening content and plan',
      ],
    },
  ],
};

const DESIGN_PRINCIPLES = {
  vi: [
    {
      num: '01',
      title: 'Hành trình khách hàng',
      desc: 'Lối tiếp cận, sảnh, thang máy, phòng và các điểm chạm dịch vụ.',
    },
    {
      num: '02',
      title: 'Luồng vận hành',
      desc: 'Vệ sinh, kho, kỹ thuật, nhân sự và quy trình luân chuyển phòng.',
    },
    {
      num: '03',
      title: 'Vật liệu & bảo trì',
      desc: 'Độ bền, chi phí thay thế và khả năng duy trì chất lượng thẩm mỹ.',
    },
    {
      num: '04',
      title: 'Khả năng chuyển đổi',
      desc: 'Mức độ linh hoạt khi nhu cầu thị trường hoặc mô hình kinh doanh thay đổi.',
    },
  ],
  en: [
    {
      num: '01',
      title: 'Customer Journey',
      desc: 'Approach, lobby, elevators, rooms, and service touchpoints.',
    },
    {
      num: '02',
      title: 'Operational Flow',
      desc: 'Hygiene, storage, technical, HR, and room turnover processes.',
    },
    {
      num: '03',
      title: 'Materials & Maintenance',
      desc: 'Durability, replacement costs, and ability to maintain aesthetic quality.',
    },
    {
      num: '04',
      title: 'Conversion Capability',
      desc: 'Flexibility when market demands or business models change.',
    },
  ],
};

const COLLECTION_BRANDS = {
  vi: [
    {
      num: '01',
      code: 'MARK',
      tagline: 'Quest for Elite',
      desc: 'Sự tinh tuyển, riêng tư và chuẩn mực trải nghiệm dành cho phân khúc cao cấp.',
    },
    {
      num: '02',
      code: 'SOUL',
      tagline: 'Quest for Balance',
      desc: 'Cân bằng thể chất và cảm xúc thông qua không gian cùng trải nghiệm phục hồi.',
    },
    {
      num: '03',
      code: 'VIBE',
      tagline: 'Quest for Savor',
      desc: 'Kiến trúc giàu bản sắc, khuyến khích tận hưởng từng khoảnh khắc lưu trú.',
    },
    {
      num: '04',
      code: 'TERA',
      tagline: 'Quest for Reliability',
      desc: 'Sản phẩm lưu trú thiết yếu, ổn định, thuận tiện và đáng tin cậy.',
    },
    {
      num: '05',
      code: 'NEST',
      tagline: 'Quest for Calmness',
      desc: 'Không gian ấm cúng, linh hoạt cho nhu cầu lưu trú trung và dài hạn.',
    },
  ],
  en: [
    {
      num: '01',
      code: 'MARK',
      tagline: 'Quest for Elite',
      desc: 'Refinement, privacy, and experience standards for the premium segment.',
    },
    {
      num: '02',
      code: 'SOUL',
      tagline: 'Quest for Balance',
      desc: 'Physical and emotional balance through restorative spaces and experiences.',
    },
    {
      num: '03',
      code: 'VIBE',
      tagline: 'Quest for Savor',
      desc: 'Identity-rich architecture, encouraging the enjoyment of every stay moment.',
    },
    {
      num: '04',
      code: 'TERA',
      tagline: 'Quest for Reliability',
      desc: 'Essential, stable, convenient, and reliable accommodation products.',
    },
    {
      num: '05',
      code: 'NEST',
      tagline: 'Quest for Calmness',
      desc: 'Cozy, flexible spaces for medium and long-term stay needs.',
    },
  ],
};

const PROCESS_STEPS = {
  vi: [
    {
      num: '01',
      title: 'Tiếp nhận mục tiêu',
      desc: 'Làm rõ nguồn lực, kỳ vọng dòng tiền, thời gian và mục tiêu sở hữu tài sản.',
    },
    {
      num: '02',
      title: 'Khảo sát & nghiên cứu',
      desc: 'Đánh giá vị trí, hiện trạng, nguồn cầu, cạnh tranh và khả năng hấp thụ.',
    },
    {
      num: '03',
      title: 'So sánh phương án',
      desc: 'Đối chiếu doanh thu, chi phí, vốn đầu tư và mức độ vận hành.',
    },
    {
      num: '04',
      title: 'Phát triển sản phẩm',
      desc: 'Xác định phân khúc, cơ cấu phòng, công năng, tiện ích và dịch vụ.',
    },
    {
      num: '05',
      title: 'Định vị & thương mại hóa',
      desc: 'Xây dựng thương hiệu, cấu trúc giá, phân phối và kế hoạch ra thị trường.',
    },
    {
      num: '06',
      title: 'Chuẩn bị khai trương',
      desc: 'Thiết lập kinh doanh, vận hành, nhân sự, công nghệ và nội dung.',
    },
    {
      num: '07',
      title: 'Đo lường & tối ưu',
      desc: 'Điều chỉnh sản phẩm, giá bán, kênh phân phối và chi phí theo dữ liệu.',
    },
  ],
  en: [
    {
      num: '01',
      title: 'Receive Goals',
      desc: 'Clarify resources, cash flow expectations, timeline, and asset ownership goals.',
    },
    {
      num: '02',
      title: 'Survey & Research',
      desc: 'Evaluate location, status, demand, competition, and absorption capacity.',
    },
    {
      num: '03',
      title: 'Compare Options',
      desc: 'Compare revenue, costs, investment capital, and operational level.',
    },
    {
      num: '04',
      title: 'Product Development',
      desc: 'Determine segment, room structure, functions, amenities, and services.',
    },
    {
      num: '05',
      title: 'Positioning & Commercialization',
      desc: 'Build brand, pricing structure, distribution, and go-to-market plan.',
    },
    {
      num: '06',
      title: 'Pre-opening Preparation',
      desc: 'Setup business, operations, HR, technology, and content.',
    },
    {
      num: '07',
      title: 'Measure & Optimize',
      desc: 'Adjust product, pricing, distribution channels, and costs based on data.',
    },
  ],
};

const DELIVERABLES_ITEMS = {
  vi: [
    'Báo cáo khảo sát hiện trạng',
    'Nghiên cứu thị trường và đối thủ',
    'Phân tích khách hàng mục tiêu',
    'So sánh mô hình khai thác',
    'Đề xuất mô hình kinh doanh',
    'Cơ cấu phòng hoặc căn hộ',
    'Định hướng công năng & thiết kế',
    'Danh mục tiện ích & dịch vụ',
    'Tiêu chuẩn sản phẩm',
    'Phương án định vị thương hiệu',
    'Cấu trúc giá dự kiến',
    'Chiến lược kinh doanh & phân phối',
    'Kế hoạch tiền khai trương',
    'Đề xuất hệ thống vận hành',
    'Các giả định tài chính',
    'Kế hoạch đo lường hiệu suất',
  ],
  en: [
    'Current status survey report',
    'Market & competitor research',
    'Target customer analysis',
    'Operational model comparison',
    'Business model proposal',
    'Room or apartment mix',
    'Functional & design orientation',
    'Amenities & services list',
    'Product standards',
    'Brand positioning strategy',
    'Projected pricing structure',
    'Business & distribution strategy',
    'Pre-opening plan',
    'Operating system proposal',
    'Financial assumptions',
    'Performance measurement plan',
  ],
};

export default function ConsultingInvestmentPage({ onOpenModal }) {
  const { navigate } = useNavigation();
  const { isEN } = useLanguage();
  const langKey = isEN ? 'en' : 'vi';
  const [activePillar, setActivePillar] = useState(0);

  const startingPoints = STARTING_POINTS[langKey];
  const valueCards = ASSET_PERSPECTIVE_VALUES[langKey];
  const pillars = PILLARS[langKey];
  const currentPillar = pillars[activePillar];
  const designPrinciples = DESIGN_PRINCIPLES[langKey];
  const collectionBrands = COLLECTION_BRANDS[langKey];
  const processSteps = PROCESS_STEPS[langKey];
  const deliverables = DELIVERABLES_ITEMS[langKey];

  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const handleCta = () => {
    if (onOpenModal) {
      onOpenModal();
    } else {
      scrollToSection('tu-van-form');
    }
  };

  return (
    <div className="consulting-investment-page font-sans bg-[#F4EFEA]">
      {/* ── Breadcrumb ── */}
      <div className="bg-[#0F1A41] border-b border-white/10 py-3 px-6 text-xs text-white/60 font-sans">
        <div className="max-w-7xl mx-auto flex items-center gap-2">
          <button onClick={() => navigate('/')} className="hover:text-white flex items-center gap-1 cursor-pointer">
            <Home size={12} />
            <span>{isEN ? 'Home' : 'Trang chủ'}</span>
          </button>
          <span>/</span>
          <button onClick={() => navigate('/giai-phap')} className="hover:text-white cursor-pointer">
            {isEN ? 'Solutions' : 'Giải pháp'}
          </button>
          <span>/</span>
          <span className="text-[#B9887B] font-medium">
            {isEN ? 'Investment & Development' : 'Đầu tư & Phát triển'}
          </span>
        </div>
      </div>

      {/* ── 1. Hero Banner + 3 Starting Points ── */}
      <section className="inner-hero section-pad relative overflow-hidden bg-[#0F1A41] text-white font-sans">
        <HeroBackground variant="investment" />
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 text-[#B9887B] text-xs font-bold uppercase tracking-wider mb-5 border border-white/15">
            <span className="w-1.5 h-1.5 rounded-full bg-[#B9887B]"></span>
            {isEN ? 'INVESTMENT & PROJECT DEVELOPMENT SOLUTIONS' : 'GIẢI PHÁP ĐẦU TƯ & PHÁT TRIỂN DỰ ÁN'}
          </div>

          <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl lg:text-[52px] text-white font-normal leading-[1.15] tracking-tight max-w-4xl mb-4">
            {isEN ? 'Build the right model.' : 'Xây dựng đúng mô hình.'}<br />
            <span className="text-[#B9887B] font-serif italic">
              {isEN ? 'From the very beginning.' : 'Ngay từ điểm khởi đầu.'}
            </span>
          </h1>

          <p className="lead text-sm sm:text-base md:text-[17px] text-[#F4EFEA]/80 max-w-3xl leading-[1.7] mt-4 font-normal font-sans">
            {isEN
              ? 'CityHouse accompanies from opportunity research, property evaluation, and product development to brand positioning, commercialization, and operational launch.'
              : 'CityHouse đồng hành từ nghiên cứu cơ hội, đánh giá bất động sản và phát triển sản phẩm đến định vị thương hiệu, thương mại hóa và chuẩn bị đưa dự án vào khai thác.'}
          </p>

          <div className="flex flex-wrap gap-4 mt-8 font-sans">
            <button
              onClick={handleCta}
              className="inline-flex items-center gap-2 px-7 py-3.5 text-xs font-bold uppercase tracking-[0.15em] rounded-full cursor-pointer transition-all duration-300 shadow-xl hover:shadow-2xl text-white font-sans"
              style={{
                backgroundColor: '#B9887B',
                boxShadow: '0 6px 24px rgba(185, 136, 123, 0.45)',
              }}
            >
              <Calendar size={15} />
              <span>{isEN ? 'BOOK PROJECT EVALUATION' : 'ĐĂNG KÝ ĐÁNH GIÁ DỰ ÁN'}</span>
              <ArrowUpRight size={16} />
            </button>
            <button
              onClick={() => scrollToSection('ba-tru-cot')}
              className="inline-flex items-center gap-2 px-6 py-3.5 text-xs font-bold uppercase tracking-[0.15em] border border-white/30 text-white hover:border-[#B9887B] hover:text-[#B9887B] transition-all rounded-full font-sans cursor-pointer"
            >
              <span>{isEN ? 'EXPLORE SOLUTIONS' : 'KHÁM PHÁ GIẢI PHÁP'}</span>
              <ChevronRight size={16} />
            </button>
          </div>

          {/* 3 Starting Points Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-10 pt-8 border-t border-white/10">
            {startingPoints.map((sp, idx) => {
              const cardTheme = getCardStepTheme(idx, startingPoints.length, { surface: 'dark' });
              return (
                <button
                  key={idx}
                  onClick={() => scrollToSection('ba-tru-cot')}
                  className={`text-left p-5 rounded-2xl border backdrop-blur-sm transition-all duration-300 flex flex-col justify-between group cursor-pointer ${cardTheme.card} ${cardTheme.cardHover}`}
                >
                  <div>
                    <div className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#B9887B] mb-2">
                      {sp.badge}
                    </div>
                    <h2 className="font-serif text-lg sm:text-xl font-bold text-white mb-2 group-hover:text-[#B9887B] transition-colors">
                      {sp.title}
                    </h2>
                    <p className="text-xs text-white/75 leading-relaxed mb-4">
                      {sp.desc}
                    </p>
                  </div>
                  <div className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-[#B9887B]">
                    <span>{isEN ? 'Explore scope' : 'Khám phá phạm vi'}</span>
                    <ChevronRight size={14} className="group-hover:translate-x-1 transition-transform" />
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── 2. Asset Development Perspective ── */}
      <section className="py-16 md:py-24 bg-white text-[#0F1A41] border-b border-[#0F1A41]/10">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
            {/* Left Column: Perspective & 3 Value Pillars */}
            <div className="lg:col-span-6 flex flex-col justify-between">
              <div>
                <div className="inline-flex items-center gap-2 font-sans text-[11px] uppercase tracking-[0.2em] text-[#B9887B] font-bold mb-3">
                  <span className="w-1.5 h-1.5 rotate-45 bg-[#B9887B]"></span>
                  {isEN ? 'ASSET DEVELOPMENT PERSPECTIVE' : 'GÓC NHÌN PHÁT TRIỂN TÀI SẢN'}
                </div>
                <h2 className="font-serif text-3xl sm:text-4xl text-[#0F1A41] leading-tight mb-4 font-normal">
                  {isEN ? 'Not just completing' : 'Không chỉ hoàn thành'}<br />
                  <span className="italic text-[#B9887B]">
                    {isEN ? 'a building.' : 'một công trình.'}
                  </span>
                </h2>
                <p className="text-sm text-[#0F1A41]/75 leading-relaxed font-normal mb-3">
                  {isEN
                    ? "The value of real estate is not solely determined by location, scale, or total investment. Long-term efficiency also depends on selecting the right model, developing the right product, and creating an experience that meets the market's actual needs."
                    : 'Giá trị của bất động sản không chỉ được quyết định bởi vị trí, quy mô hay tổng vốn đầu tư. Hiệu quả dài hạn còn phụ thuộc vào việc lựa chọn đúng mô hình, phát triển đúng sản phẩm và tạo ra trải nghiệm phù hợp với nhu cầu thực tế của thị trường.'}
                </p>
                <p className="text-sm text-[#0F1A41]/85 leading-relaxed font-medium mb-6">
                  {isEN
                    ? "CityHouse's goal is to form an asset capable of operating efficiently, generating stable cash flow, and maintaining competitiveness in the long term."
                    : 'Mục tiêu của CityHouse là hình thành một tài sản có khả năng vận hành hiệu quả, tạo dòng tiền ổn định và duy trì sức cạnh tranh trong dài hạn.'}
                </p>

                <div className="space-y-3.5">
                  {valueCards.map((vc, idx) => {
                    const cardTheme = getCardStepTheme(idx, valueCards.length, { surface: 'white' });
                    return (
                      <div
                        key={vc.num}
                        className={`group p-4 sm:p-4.5 rounded-2xl border transition-all duration-300 ${cardTheme.card} ${cardTheme.cardHover}`}
                      >
                        <div className="flex items-start gap-3.5">
                          <div className={`w-10 h-10 rounded-xl border flex items-center justify-center shrink-0 mt-0.5 shadow-xs transition-all duration-300 ${cardTheme.iconBox}`}>
                            <LuxuryIcon name={vc.icon} size={18} strokeWidth={1.4} />
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center justify-between gap-2 mb-1">
                              <strong className={`font-serif text-sm sm:text-[15px] font-bold ${cardTheme.title} ${cardTheme.titleHover} transition-colors`}>
                                {vc.title}
                              </strong>
                              <span className={`font-sans text-[11px] font-bold tracking-widest ${cardTheme.accent} shrink-0`}>
                                {vc.num}
                              </span>
                            </div>
                            <p className={`text-xs ${cardTheme.body} leading-relaxed`}>
                              {vc.desc}
                            </p>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Right Column: Featured Project Proof & Operational Commitment */}
            <div className="lg:col-span-6 flex flex-col justify-between gap-4">
              <div className="relative rounded-2xl overflow-hidden border border-[#0F1A41]/10 shadow-lg bg-[#0F1A41] group aspect-[16/10] min-h-[280px] sm:min-h-[300px]">
                <img
                  src="https://cityhousemore.com/uploads/gallery/gallery-1782203499266-983125.webp"
                  alt={isEN ? 'CityHouse More Investment Advisory' : 'Tư vấn đầu tư dự án CityHouse More'}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0F1A41]/85 via-[#0F1A41]/20 to-transparent"></div>

                <div className="absolute top-4 left-4 bg-[#0F1A41]/80 backdrop-blur-md px-3.5 py-1.5 rounded-full border border-white/15 text-white flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#B9887B] animate-pulse"></span>
                  <span className="font-sans text-[10.5px] uppercase tracking-wider font-bold">
                    {isEN ? 'Featured Asset: CityHouse Collection' : 'Hệ sinh thái bảo chứng: CityHouse Collection'}
                  </span>
                </div>

                <div className="absolute bottom-2.5 sm:bottom-3 left-2.5 sm:left-3 right-2.5 sm:right-3 grid grid-cols-3 gap-1.5 sm:gap-2">
                  <div className="bg-[#0F1A41]/85 backdrop-blur-md border border-white/10 rounded-lg p-2 text-center text-white">
                    <div className="font-serif text-base sm:text-lg font-bold text-[#B9887B] leading-none mb-0.5">{SYSTEM_METRICS.properties}</div>
                    <div className="text-[10px] text-white/70 uppercase tracking-tight">
                      {isEN ? 'Active Buildings' : 'Tòa nhà vận hành'}
                    </div>
                  </div>
                  <div className="bg-[#0F1A41]/85 backdrop-blur-md border border-white/10 rounded-lg p-2 text-center text-white">
                    <div className="font-serif text-base sm:text-lg font-bold text-[#B9887B] leading-none mb-0.5">5</div>
                    <div className="text-[10px] text-white/70 uppercase tracking-tight">
                      {isEN ? 'Brand Models' : 'Định vị thương hiệu'}
                    </div>
                  </div>
                  <div className="bg-[#0F1A41]/85 backdrop-blur-md border border-white/10 rounded-lg p-2 text-center text-white">
                    <div className="font-serif text-base sm:text-lg font-bold text-[#B9887B] leading-none mb-0.5">15+</div>
                    <div className="text-[10px] text-white/70 uppercase tracking-tight">
                      {isEN ? 'Years Experience' : 'Năm kinh nghiệm'}
                    </div>
                  </div>
                </div>
              </div>

              <div className="p-5 sm:p-6 rounded-2xl bg-[#0F1A41] text-white border border-[#B9887B]/25 shadow-md flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between gap-2 mb-2.5 pb-2.5 border-b border-white/10">
                    <div className="flex items-center gap-2 text-[#B9887B] text-xs font-bold uppercase tracking-wider">
                      <LuxuryIcon name="shieldCheck" size={15} strokeWidth={1.3} />
                      <span>{isEN ? 'Operational Commitment' : 'Cam kết đồng hành khai thác'}</span>
                    </div>
                    <span className="text-[10.5px] text-[#B9887B] uppercase tracking-wider font-semibold">
                      {isEN ? 'Verified Performance' : 'Thực chứng vận hành'}
                    </span>
                  </div>

                  <p className="font-serif text-xs sm:text-[13px] text-white/90 italic leading-relaxed mb-3.5">
                    {isEN
                      ? '"We accompany investors from the initial research and product development decisions all the way through to market launch and long-term operational optimization."'
                      : '"Chúng tôi đồng hành từ quyết định đầu tư, phát triển sản phẩm, định vị thương hiệu đến lúc tài sản chính thức gia nhập thị trường và tối ưu vận hành dài hạn."'}
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-2 border-t border-white/10 text-[11px] text-white/75">
                  <div className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rotate-45 bg-[#B9887B] shrink-0"></span>
                    <span>{isEN ? 'Strategy linked to real operations' : 'Chiến lược gắn với thực tế vận hành'}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rotate-45 bg-[#B9887B] shrink-0"></span>
                    <span>{isEN ? 'Project-specific financial modeling' : 'Mô hình tài chính theo từng dự án'}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── 3. Three Pillars of Development (Interactive Tabs) ── */}
      <section id="ba-tru-cot" className="py-20 md:py-28 text-[#0F1A41]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
            <div>
              <p className="eyebrow eyebrow-accent flex items-center gap-1.5 mb-3 text-[#B9887B]">
                <span className="w-2 h-2 rounded-full bg-[#B9887B]"></span>
                {isEN ? 'THREE PILLARS OF DEVELOPMENT' : 'BA TRỤ CỘT PHÁT TRIỂN'}
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl text-[#0F1A41] leading-snug">
                {isEN ? 'From investment decision' : 'Từ quyết định đầu tư'}<br />
                <em>{isEN ? 'to commercialization.' : 'đến khả năng thương mại hóa.'}</em>
              </h2>
            </div>

            {/* Interactive Tab Buttons */}
            <div className="flex flex-wrap gap-2">
              {pillars.map((p, idx) => (
                <button
                  key={idx}
                  onClick={() => setActivePillar(idx)}
                  className={`px-4 py-2.5 rounded-full text-xs font-bold uppercase tracking-wider transition-all cursor-pointer border ${
                    activePillar === idx
                      ? 'bg-[#0F1A41] text-white border-[#0F1A41] shadow-md'
                      : 'bg-white text-[#0F1A41]/75 border-[#0F1A41]/15 hover:border-[#B9887B] hover:text-[#0F1A41]'
                  }`}
                >
                  {p.tabLabel}
                </button>
              ))}
            </div>
          </div>

          {/* Active Pillar Card */}
          <div className="grid grid-cols-1 lg:grid-cols-12 rounded-2xl overflow-hidden bg-white border border-[#0F1A41]/10 shadow-xl">
            <div className="lg:col-span-6 relative overflow-hidden aspect-[16/10] lg:aspect-auto lg:h-full lg:min-h-[460px] bg-[#0F1A41]">
              <img
                src={currentPillar.img}
                alt={currentPillar.title}
                className="absolute inset-0 w-full h-full object-cover object-center"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0F1A41]/60 via-transparent to-transparent"></div>
              <div className="absolute bottom-5 left-5 bg-[#0F1A41]/85 backdrop-blur-md text-white px-4 py-1.5 rounded-full border border-white/15 text-xs font-bold tracking-widest">
                0{activePillar + 1} / 03
              </div>
            </div>

            <div className="lg:col-span-6 p-8 sm:p-10 flex flex-col justify-between">
              <div>
                <div className="text-xs font-bold uppercase tracking-[0.2em] text-[#B9887B] mb-2">
                  0{activePillar + 1} / 03 · {currentPillar.tabLabel}
                </div>
                <h3 className="font-serif text-2xl sm:text-3xl font-bold text-[#0F1A41] mb-4 leading-snug">
                  {currentPillar.title}
                </h3>
                <p className="text-sm text-[#0F1A41]/75 leading-relaxed mb-6 font-normal">
                  {currentPillar.text}
                </p>

                <div className="space-y-3 pt-5 border-t border-[#0F1A41]/10 mb-8">
                  {currentPillar.items.map((item, idx) => (
                    <div key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-[#0F1A41]/85">
                      <LuxuryCheckBadge size="sm" className="mt-0.5" />
                      <span className="leading-relaxed">{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <button
                  onClick={() => scrollToSection('tu-van-form')}
                  className="inline-flex items-center gap-2 px-6 py-3 text-xs font-bold uppercase tracking-[0.15em] rounded-full bg-[#0F1A41] text-white hover:bg-[#B9887B] transition-colors cursor-pointer"
                >
                  <span>{isEN ? 'Talk to CityHouse' : 'Trao đổi cùng CityHouse'}</span>
                  <ArrowUpRight size={15} />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── 4. Design Linked to Operations ── */}
      <section className="py-20 md:py-24 bg-white text-[#0F1A41] border-t border-[#0F1A41]/10">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-5">
              <p className="eyebrow eyebrow-accent flex items-center gap-1.5 mb-3 text-[#B9887B]">
                <span className="w-2 h-2 rounded-full bg-[#B9887B]"></span>
                {isEN ? 'DESIGN LINKED TO OPERATIONS' : 'THIẾT KẾ GẮN VỚI VẬN HÀNH'}
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl text-[#0F1A41] leading-snug mb-4">
                {isEN ? 'Every space must support' : 'Mỗi không gian cần hỗ trợ'}<br />
                <em>{isEN ? 'how the asset works.' : 'cách tài sản hoạt động.'}</em>
              </h2>
              <p className="text-sm text-[#0F1A41]/75 leading-relaxed font-normal">
                {isEN
                  ? "Design isn't just about beauty. Functions, areas, materials, and amenities must simultaneously support customer experience, sales capability, hygiene, maintenance, and long-term operation."
                  : 'Thiết kế không chỉ cần đẹp. Công năng, diện tích, vật liệu và tiện ích phải đồng thời hỗ trợ trải nghiệm khách hàng, khả năng bán hàng, vệ sinh, bảo trì và vận hành lâu dài.'}
              </p>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5">
              {designPrinciples.map((dp, idx) => {
                const cardTheme = getCardStepTheme(idx, designPrinciples.length, { surface: 'white' });
                return (
                  <div
                    key={dp.num}
                    className={`p-6 rounded-2xl border transition-all duration-300 ${cardTheme.card} ${cardTheme.cardHover}`}
                  >
                    <span className={`font-serif text-2xl font-bold ${cardTheme.accent} block mb-2`}>
                      {dp.num}
                    </span>
                    <h3 className={`font-serif text-lg sm:text-xl font-semibold ${cardTheme.title} mb-2`}>
                      {dp.title}
                    </h3>
                    <p className={`text-sm ${cardTheme.body} leading-relaxed`}>
                      {dp.desc}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* ── 5. CityHouse Collection (5 Brand Positionings) ── */}
      <section className="py-20 md:py-24 bg-[#0F1A41] text-white border-t border-white/10">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
            <div className="max-w-2xl">
              <p className="eyebrow eyebrow-accent flex items-center gap-1.5 mb-3 text-[#B9887B]">
                <span className="w-2 h-2 rounded-full bg-[#B9887B]"></span>
                CITYHOUSE COLLECTION
              </p>
              <h2 className="font-serif text-2xl sm:text-3xl md:text-4xl font-normal text-white leading-[1.2] tracking-tight mb-3">
                {isEN ? 'Five positionings for' : 'Năm định vị cho'}<br />
                <em>{isEN ? 'different asset potentials.' : 'những tiềm năng tài sản khác nhau.'}</em>
              </h2>
              <p className="text-sm sm:text-base text-white/75 leading-relaxed">
                {isEN
                  ? 'Choosing a brand is not only based on design style but also depends on location, customer segment, and operational capability.'
                  : 'Việc lựa chọn thương hiệu không chỉ dựa trên phong cách thiết kế mà còn phụ thuộc vào vị trí, phân khúc khách hàng và khả năng vận hành.'}
              </p>
            </div>
            <button
              onClick={() => navigate('/thuong-hieu')}
              className="text-xs font-bold uppercase tracking-wider text-[#B9887B] hover:text-white transition-colors inline-flex items-center gap-1 self-start md:self-auto cursor-pointer"
            >
              <span>{isEN ? 'Explore all brands' : 'Khám phá hệ thương hiệu'}</span>
              <ArrowUpRight size={14} />
            </button>
          </div>

          <div className="divide-y divide-white/10 border-t border-b border-white/10">
            {collectionBrands.map((b) => (
              <button
                key={b.code}
                onClick={() => navigate('/thuong-hieu')}
                className="w-full py-6 px-4 -mx-4 rounded-xl hover:bg-white/[0.04] transition-colors grid grid-cols-1 md:grid-cols-12 gap-4 items-center text-left group cursor-pointer"
              >
                <div className="md:col-span-3 flex items-center gap-4">
                  <span className="font-serif text-sm text-[#B9887B] font-bold">{b.num}</span>
                  <strong className="font-serif text-2xl font-bold tracking-wider text-white group-hover:text-[#B9887B] transition-colors">
                    {b.code}
                  </strong>
                </div>
                <div className="md:col-span-3">
                  <span className="font-sans text-xs sm:text-[13px] font-medium uppercase tracking-[0.16em] text-[#B9887B]">
                    {b.tagline}
                  </span>
                </div>
                <div className="md:col-span-5">
                  <p className="text-xs sm:text-sm text-white/75 leading-relaxed">{b.desc}</p>
                </div>
                <div className="md:col-span-1 flex justify-end">
                  <ArrowUpRight size={18} className="text-white/40 group-hover:text-[#B9887B] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* ── 6. Development Process (7 Steps) ── */}
      <section className="py-20 md:py-28 bg-[#F4EFEA] text-[#0F1A41]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <p className="eyebrow eyebrow-accent flex items-center justify-center gap-1.5 mb-3 text-[#B9887B]">
              <span className="w-2 h-2 rounded-full bg-[#B9887B]"></span>
              {isEN ? 'DEVELOPMENT PROCESS' : 'QUY TRÌNH PHÁT TRIỂN'}
            </p>
            <h2 className="font-serif text-2xl sm:text-3xl md:text-4xl font-normal text-[#0F1A41] leading-[1.2] tracking-tight mb-3">
              {isEN ? 'From investment goals' : 'Từ mục tiêu đầu tư'}<br />
              <em>{isEN ? 'to actual performance.' : 'đến hiệu suất thực tế.'}</em>
            </h2>
            <p className="text-sm sm:text-base text-[#0F1A41]/75 leading-relaxed">
              {isEN
                ? "The scope is adjusted to the project's status, but the entire process always connects market research, product development, and operational capability."
                : 'Phạm vi được điều chỉnh theo hiện trạng dự án, nhưng toàn bộ quá trình luôn kết nối nghiên cứu thị trường, phát triển sản phẩm và khả năng vận hành.'}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {processSteps.map((st, idx) => {
              const cardTheme = getCardStepTheme(idx, processSteps.length, { surface: 'cream' });
              return (
                <div
                  key={st.num}
                  className={`p-6 rounded-2xl border transition-all duration-300 flex flex-col justify-between ${cardTheme.card} ${cardTheme.cardHover}`}
                >
                  <div>
                    <span className={`inline-block font-serif text-2xl font-bold ${cardTheme.accent} mb-3`}>
                      {st.num}
                    </span>
                    <h3 className={`font-serif text-lg sm:text-xl font-semibold ${cardTheme.title} mb-2 leading-snug`}>
                      {st.title}
                    </h3>
                    <p className={`text-sm ${cardTheme.body} leading-relaxed`}>
                      {st.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── 7. Deliverables Dossier ── */}
      <section className="py-20 md:py-24 bg-[#0F1A41] text-white border-t border-white/10">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-5">
              <p className="eyebrow eyebrow-accent flex items-center gap-1.5 mb-3 text-[#B9887B]">
                <span className="w-2 h-2 rounded-full bg-[#B9887B]"></span>
                {isEN ? 'DELIVERABLES' : 'HỒ SƠ BÀN GIAO'}
              </p>
              <h2 className="font-serif text-2xl sm:text-3xl md:text-4xl font-normal text-white leading-[1.2] tracking-tight mb-4">
                {isEN ? 'Basis for investors' : 'Cơ sở để chủ đầu tư'}<br />
                <em>{isEN ? 'to make decisions.' : 'ra quyết định.'}</em>
              </h2>
              <p className="text-sm sm:text-base text-white/75 leading-relaxed mb-6">
                {isEN
                  ? "Depending on the consulting scope, CityHouse builds a tailored profile suited to the project's stage and the decisions to be made."
                  : 'Tùy phạm vi tư vấn, CityHouse xây dựng bộ hồ sơ phù hợp với giai đoạn của dự án và những quyết định cần được đưa ra.'}
              </p>

              <div className="p-4 rounded-xl bg-white/[0.05] border border-[#B9887B]/35 text-xs text-white/85 leading-relaxed">
                {isEN
                  ? 'Financial models and performance targets are built on specific project data; no one-size-fits-all profit ratio applies to all properties.'
                  : 'Mô hình tài chính và chỉ tiêu hiệu quả được xây dựng theo dữ liệu của từng dự án; không áp dụng một tỷ lệ lợi nhuận chung cho mọi bất động sản.'}
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="p-6 sm:p-8 rounded-2xl bg-white/[0.04] border border-white/15">
                <div className="flex flex-wrap items-center justify-between gap-2 pb-4 mb-6 border-b border-white/10">
                  <div className="flex items-center gap-2.5">
                    <FileText size={18} className="text-[#B9887B]" />
                    <strong className="text-xs sm:text-sm font-bold uppercase tracking-wider text-white">
                      {isEN ? 'PROJECT CONSULTING DOSSIER' : 'HỒ SƠ TƯ VẤN DỰ ÁN'}
                    </strong>
                  </div>
                  <span className="text-[10px] font-bold uppercase tracking-widest px-3 py-1 rounded-full bg-[#B9887B]/20 text-[#B9887B] border border-[#B9887B]/30">
                    {isEN ? 'CUSTOM SCOPE' : 'PHẠM VI TÙY CHỈNH'}
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-3">
                  {deliverables.map((item, idx) => (
                    <div key={idx} className="flex items-start gap-2.5 text-xs sm:text-[13px] text-white/85">
                      <LuxuryCheckBadge size="sm" className="mt-0.5" />
                      <span className="leading-relaxed">{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── 8. Case Studies Verified by Operation ── */}
      <section className="py-20 md:py-28 bg-white text-[#0F1A41] border-t border-[#0F1A41]/10">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
            <div>
              <p className="eyebrow eyebrow-accent flex items-center gap-1.5 mb-3 text-[#B9887B]">
                <span className="w-2 h-2 rounded-full bg-[#B9887B]"></span>
                {isEN ? 'VERIFIED BY OPERATION' : 'TƯ VẤN ĐƯỢC KIỂM CHỨNG BẰNG VẬN HÀNH'}
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl text-[#0F1A41] leading-snug mb-2">
                {isEN ? 'Consulting verified' : 'Tư vấn được kiểm chứng'}<br />
                <em>{isEN ? 'by operation.' : 'bằng vận hành.'}</em>
              </h2>
              <p className="text-xs sm:text-sm text-[#0F1A41]/70 max-w-xl">
                {isEN
                  ? 'Decisions on models, products, and brands are tracked as the asset enters the market.'
                  : 'Những quyết định về mô hình, sản phẩm và thương hiệu được theo dõi tiếp trong quá trình tài sản gia nhập thị trường.'}
              </p>
            </div>
            <button
              onClick={() => navigate('/danh-muc-tai-san')}
              className="text-xs font-bold uppercase tracking-wider text-[#0F1A41] hover:text-[#B9887B] transition-colors inline-flex items-center gap-1 self-start md:self-auto cursor-pointer"
            >
              <span>{isEN ? `View all ${SYSTEM_METRICS.properties} properties` : `Xem toàn bộ ${SYSTEM_METRICS.properties} dự án`}</span>
              <ArrowUpRight size={14} />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="rounded-2xl border border-[#0F1A41]/10 overflow-hidden bg-[#F4EFEA]/50 hover:shadow-xl transition-all">
              <div className="aspect-[16/10] overflow-hidden relative">
                <img
                  src="https://cityhousemore.com/uploads/gallery/gallery-1782189975616-358643.webp"
                  alt="CityHouse VIBE City Oasis"
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                />
                <span className="absolute top-4 left-4 bg-[#0F1A41]/90 text-white text-[10px] uppercase font-bold tracking-wider px-3 py-1 rounded-full">
                  {isEN ? 'District 3 · Greenfield Development' : 'Quận 3 · Đầu tư mới từ đất trống'}
                </span>
              </div>
              <div className="p-6 sm:p-8">
                <h3 className="font-serif text-xl sm:text-2xl font-semibold text-[#0F1A41] mb-2">CityHouse VIBE City Oasis</h3>
                <p className="text-sm text-[#0F1A41]/75 leading-relaxed mb-4">
                  {isEN
                    ? 'Accompanied by CityHouse from an empty plot in District 3. Optimized room mix in a tropical oasis concept, achieving high occupancy from launch.'
                    : 'Được CityHouse đồng hành tư vấn từ mảnh đất trống trong hẻm Quận 3. Tối ưu cơ cấu buồng phòng theo phong cách ốc đảo nhiệt đới, đạt hiệu suất khai thác ấn tượng ngay từ khi ra mắt.'}
                </p>
                <div className="flex items-center gap-4 text-xs font-bold text-[#B9887B]">
                  <span>VIBE Collection</span>
                  <span>·</span>
                  <span>{isEN ? '72 Studio & 1BR Units' : '72 Căn hộ Studio & 1PN'}</span>
                </div>
              </div>
            </div>

            <div className="rounded-2xl border border-[#0F1A41]/10 overflow-hidden bg-[#F4EFEA]/50 hover:shadow-xl transition-all">
              <div className="aspect-[16/10] overflow-hidden relative">
                <img
                  src="https://cityhousemore.com/uploads/gallery/gallery-1782195854527-583048.webp"
                  alt="CityHouse TERA Kim Nguyen"
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                />
                <span className="absolute top-4 left-4 bg-[#0F1A41]/90 text-white text-[10px] uppercase font-bold tracking-wider px-3 py-1 rounded-full">
                  {isEN ? 'Binh Thanh · Planning Advisory' : 'Bình Thạnh · Tư vấn quy hoạch'}
                </span>
              </div>
              <div className="p-6 sm:p-8">
                <h3 className="font-serif text-xl sm:text-2xl font-semibold text-[#0F1A41] mb-2">CityHouse TERA Kim Nguyen</h3>
                <p className="text-sm text-[#0F1A41]/75 leading-relaxed mb-4">
                  {isEN
                    ? 'Advised on net leasable area allocation and product positioning for Japanese & Korean corporate expats in HCMC, maintaining stable year-round long-stay contracts.'
                    : 'Tư vấn phân bổ diện tích thương phẩm và định vị phục vụ chuyên gia Nhật Bản & Hàn Quốc làm việc tại trung tâm TP.HCM, duy trì hợp đồng lưu trú dài hạn ổn định quanh năm.'}
                </p>
                <div className="flex items-center gap-4 text-xs font-bold text-[#B9887B]">
                  <span>TERA Collection</span>
                  <span>·</span>
                  <span>{isEN ? 'Stable FDI Contracts' : 'Hợp đồng FDI ổn định'}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── 9. Dedicated Booking Form ── */}
      <section id="tu-van-form" className="py-20 md:py-28 bg-[#F4EFEA] text-[#0F1A41]">
        <div className="max-w-5xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-5">
              <p className="eyebrow eyebrow-accent flex items-center gap-1.5 mb-3 text-[#B9887B]">
                <span className="w-2 h-2 rounded-full bg-[#B9887B]"></span>
                {isEN ? 'START FROM ASSET POTENTIAL' : 'BẮT ĐẦU TỪ TIỀM NĂNG TÀI SẢN'}
              </p>
              <h2 className="font-serif text-2xl sm:text-3xl md:text-4xl font-normal text-[#0F1A41] leading-[1.2] tracking-tight mb-4">
                {isEN ? 'Assess the project before' : 'Đánh giá dự án trước khi'}<br />
                <em>{isEN ? 'making long-term decisions.' : 'đưa ra những quyết định dài hạn.'}</em>
              </h2>
              <p className="text-sm text-[#0F1A41]/75 leading-relaxed mb-6 font-normal">
                {isEN
                  ? 'Share your location, current status, and investment goals. The CityHouse team will contact you to discuss the appropriate research scope.'
                  : 'Chia sẻ vị trí, hiện trạng và mục tiêu đầu tư. Đội ngũ CityHouse sẽ liên hệ để trao đổi về phạm vi nghiên cứu phù hợp.'}
              </p>

              <div className="p-5 rounded-2xl bg-white border border-[#0F1A41]/10 space-y-3 mb-6 text-xs text-[#0F1A41]/85">
                <div className="flex items-center gap-2.5 font-bold text-[#0F1A41]">
                  <Phone size={15} className="text-[#B9887B]" />
                  <span>{isEN ? 'Direct Advisory Hotline: 0878 253 545' : 'Hotline: 0878 253 545'}</span>
                </div>
                <div className="flex items-center gap-2.5 font-medium text-[#0F1A41]">
                  <Mail size={15} className="text-[#B9887B]" />
                  <span>info@cityhousemore.com</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <ShieldCheck size={15} className="text-[#B9887B]" />
                  <span>
                    {isEN
                      ? 'CityHouse commits to keeping project information and shared investment needs strictly confidential.'
                      : 'CityHouse cam kết bảo mật thông tin dự án và nhu cầu đầu tư được chia sẻ.'}
                  </span>
                </div>
              </div>

              {/* Cross-Link to other services */}
              <div className="p-5 rounded-2xl bg-[#0F1A41] text-white">
                <span className="text-[10px] uppercase font-bold tracking-wider text-[#B9887B] block mb-1">
                  {isEN ? 'OTHER ADVISORY SERVICES' : 'DỊCH VỤ TƯ VẤN KHÁC'}
                </span>
                <div className="space-y-2 mt-3">
                  <button
                    onClick={() => navigate('/tu-van/cai-tao')}
                    className="w-full text-left p-2.5 rounded-lg bg-white/5 hover:bg-white/10 transition-colors flex items-center justify-between text-xs cursor-pointer"
                  >
                    <span>{isEN ? 'Renovation & Building Repositioning' : 'Tư vấn Cải tạo & Tái định vị Tòa nhà Cũ'}</span>
                    <ChevronRight size={14} className="text-[#B9887B]" />
                  </button>
                  <button
                    onClick={() => navigate('/tu-van/mo-hinh')}
                    className="w-full text-left p-2.5 rounded-lg bg-white/5 hover:bg-white/10 transition-colors flex items-center justify-between text-xs cursor-pointer"
                  >
                    <span>{isEN ? 'Operational Model & Management' : 'Tư vấn Mô hình & Quản lý Vận hành'}</span>
                    <ChevronRight size={14} className="text-[#B9887B]" />
                  </button>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7">
              <ContactForm
                title={isEN ? 'BOOK INVESTMENT ADVISORY' : 'ĐẶT LỊCH TRAO ĐỔI'}
                subtitle={
                  isEN
                    ? 'Share your property location, current status, and investment goals to discuss a tailored research scope.'
                    : 'Chia sẻ vị trí, hiện trạng và mục tiêu đầu tư để trao đổi về phạm vi nghiên cứu phù hợp.'
                }
                submitLabel={isEN ? 'BOOK PROJECT EVALUATION' : 'ĐĂNG KÝ ĐÁNH GIÁ DỰ ÁN'}
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
