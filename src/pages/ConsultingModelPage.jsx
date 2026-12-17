import React, { useState } from 'react';
import LuxuryIcon, { LuxuryCheckBadge } from '../components/common/LuxuryIcon.jsx';
import {
  ArrowUpRight,
  ChevronRight,
  ShieldCheck,
  Calendar,
  Phone,
  Mail,
  Home,
  BarChart3
} from 'lucide-react';
import { useNavigation } from '../context/NavigationContext.jsx';
import { useLanguage } from '../context/LanguageContext.jsx';
import ContactForm from '../components/ContactForm.jsx';
import HeroBackground from '../components/HeroBackground.jsx';
import { SYSTEM_METRICS } from '../data/siteConfig.js';
import { getCardStepTheme } from '../utils/cardProgression.js';

const HERO_PILLARS = {
  vi: [
    {
      badge: 'TRỤ CỘT 01',
      title: 'Thiết lập Hệ thống Vận hành',
      desc: 'Xây dựng cơ cấu tổ chức, quy trình, tiêu chuẩn dịch vụ, công nghệ và cơ chế kiểm soát phù hợp với mô hình tài sản.',
      cta: 'Xem phạm vi',
      target: 'ba-nhom-giai-phap',
    },
    {
      badge: 'TRỤ CỘT 02',
      title: 'Tổ chức Kinh doanh & Phân phối',
      desc: 'Phát triển chiến lược giá, kênh bán, nội dung, đội ngũ và hoạt động thương mại nhằm tối ưu nhu cầu theo từng thời điểm.',
      cta: 'Xem phạm vi',
      target: 'ba-nhom-giai-phap',
    },
    {
      badge: 'TRỤ CỘT 03',
      title: 'Kiểm soát Hiệu quả & Tối ưu Tài sản',
      desc: 'Theo dõi hiệu suất, chi phí, chất lượng và tình trạng tài sản để đưa ra quyết định cải thiện dựa trên dữ liệu.',
      cta: 'Xem chỉ số',
      target: 'kiem-soat-hieu-qua',
    },
  ],
  en: [
    {
      badge: 'PILLAR 01',
      title: 'Set Up Operating System',
      desc: 'Build organizational structure, processes, service standards, technology, and control mechanisms suited to the asset model.',
      cta: 'View scope',
      target: 'ba-nhom-giai-phap',
    },
    {
      badge: 'PILLAR 02',
      title: 'Business & Distribution Organization',
      desc: 'Develop pricing strategy, sales channels, content, team, and commercial activities to optimize demand at every moment.',
      cta: 'View scope',
      target: 'ba-nhom-giai-phap',
    },
    {
      badge: 'PILLAR 03',
      title: 'Performance Control & Asset Optimization',
      desc: 'Monitor performance, costs, quality, and property condition to make data-driven improvement decisions.',
      cta: 'View metrics',
      target: 'kiem-soat-hieu-qua',
    },
  ],
};

const MANAGEMENT_VALUES = {
  vi: [
    {
      num: '01',
      icon: 'shieldCheck',
      title: 'Trải nghiệm nhất quán',
      desc: 'Tiêu chuẩn dịch vụ rõ ràng tại mọi điểm chạm trong hành trình lưu trú.',
    },
    {
      num: '02',
      icon: 'finance',
      title: 'Quyết định bằng dữ liệu',
      desc: 'Đo lường hiệu suất theo ngày, tháng, kênh bán và loại sản phẩm.',
    },
    {
      num: '03',
      icon: 'building',
      title: 'Tài sản được gìn giữ',
      desc: 'Bảo trì chủ động, kiểm soát chất lượng và kế hoạch tái đầu tư phù hợp.',
    },
  ],
  en: [
    {
      num: '01',
      icon: 'shieldCheck',
      title: 'Consistent Experience',
      desc: 'Clear service standards at every touchpoint throughout the stay journey.',
    },
    {
      num: '02',
      icon: 'finance',
      title: 'Data-Driven Decisions',
      desc: 'Measure performance by day, month, sales channel, and product type.',
    },
    {
      num: '03',
      icon: 'building',
      title: 'Preserved Assets',
      desc: 'Proactive maintenance, quality control, and appropriate reinvestment planning.',
    },
  ],
};

const SOLUTION_GROUPS = {
  vi: [
    {
      tabLabel: 'Hệ thống vận hành',
      title: 'Thiết Lập Hệ Thống Vận Hành',
      text: 'Thiết kế nền tảng quản trị phù hợp với quy mô, phân khúc và mô hình khai thác của từng bất động sản.',
      img: 'https://cityhousemore.com/uploads/gallery/gallery-1782188870146-53781.webp',
      alt: 'Không gian Atelier Thảo Điền thuộc hệ thống CityHouse',
      items: [
        'Cơ cấu tổ chức và phân quyền trách nhiệm',
        'Quy trình vận hành tiêu chuẩn theo bộ phận',
        'Tiêu chuẩn sản phẩm và trải nghiệm khách hàng',
        'Hệ thống PMS, đặt phòng và báo cáo',
        'Kiểm soát chất lượng, an toàn và bảo trì',
      ],
    },
    {
      tabLabel: 'Kinh doanh & phân phối',
      title: 'Tổ Chức Kinh Doanh & Phân Phối',
      text: 'Kết nối định vị sản phẩm với dữ liệu thị trường để đưa đúng phòng, đúng mức giá đến đúng nhóm khách hàng trên từng kênh.',
      img: 'https://cityhousemore.com/uploads/gallery/gallery-1782189976085-753167.webp',
      alt: 'Không gian City Oasis thuộc hệ thống CityHouse',
      items: [
        'Chiến lược giá và quản trị doanh thu',
        'Thiết lập OTA, website và kênh bán trực tiếp',
        'Phát triển khách doanh nghiệp và đối tác B2B',
        'Quản lý nội dung, hình ảnh và danh tiếng trực tuyến',
        'Dự báo nhu cầu và kế hoạch bán hàng theo mùa',
      ],
    },
    {
      tabLabel: 'Hiệu quả & tối ưu',
      title: 'Kiểm Soát Hiệu Quả & Tối Ưu Tài Sản',
      text: 'Theo dõi đồng thời kết quả kinh doanh, chất lượng dịch vụ và tình trạng tài sản để bảo vệ hiệu suất trong hiện tại và giá trị dài hạn.',
      img: 'https://cityhousemore.com/uploads/gallery/gallery-1786613447212-358391.png',
      alt: 'Không gian CityHouse vận hành tối ưu',
      items: [
        'Báo cáo doanh thu, chi phí và dòng tiền',
        'Phân tích công suất, ADR, RevPAR và cơ cấu kênh',
        'Đo lường chất lượng cùng phản hồi khách hàng',
        'Kế hoạch bảo trì, CAPEX và vòng đời tài sản',
        'Đề xuất điều chỉnh sản phẩm và chiến lược',
      ],
    },
  ],
  en: [
    {
      tabLabel: 'Operating System',
      title: 'Set Up Operating System',
      text: 'Design a management platform suitable for the scale, segment, and operating model of each property.',
      img: 'https://cityhousemore.com/uploads/gallery/gallery-1782188870146-53781.webp',
      alt: 'Atelier Thao Dien space within CityHouse system',
      items: [
        'Organizational structure and responsibility delegation',
        'Standard operating procedures by department',
        'Product standards and customer experience',
        'PMS, booking, and reporting systems',
        'Quality control, safety, and maintenance',
      ],
    },
    {
      tabLabel: 'Business & Distribution',
      title: 'Business & Distribution Organization',
      text: 'Connect product positioning with market data to deliver the right room, right price to the right customer segment on each channel.',
      img: 'https://cityhousemore.com/uploads/gallery/gallery-1782189976085-753167.webp',
      alt: 'City Oasis space within CityHouse system',
      items: [
        'Pricing strategy and revenue management',
        'Set up OTA, website, and direct booking channels',
        'Develop corporate clients and B2B partners',
        'Manage online content, images, and reputation',
        'Demand forecasting and seasonal sales planning',
      ],
    },
    {
      tabLabel: 'Efficiency & Optimization',
      title: 'Performance Control & Asset Optimization',
      text: 'Simultaneously monitor business results, service quality, and property status to protect current performance and long-term value.',
      img: 'https://cityhousemore.com/uploads/gallery/gallery-1782273211448-193737.webp',
      alt: 'El Pino Realm space within CityHouse system',
      items: [
        'Revenue, cost, and cash flow reports',
        'Occupancy, ADR, RevPAR, and channel mix analysis',
        'Quality measurement and customer feedback',
        'Maintenance plan, CAPEX, and asset lifecycle',
        'Propose product and strategy adjustments',
      ],
    },
  ],
};

const ECOSYSTEM_MODULES = {
  vi: [
    {
      code: '01 / FRONT OFFICE',
      title: 'Dịch vụ khách hàng',
      desc: 'Đặt phòng, lễ tân, chăm sóc khách và xử lý phản hồi xuyên suốt hành trình.',
    },
    {
      code: '02 / HOUSEKEEPING',
      title: 'Buồng phòng & chất lượng',
      desc: 'Tiêu chuẩn vệ sinh, kiểm tra phòng, đồ vải, vật tư và năng suất nhân sự.',
    },
    {
      code: '03 / COMMERCIAL',
      title: 'Doanh thu & phân phối',
      desc: 'Giá bán, OTA, bán trực tiếp, khách doanh nghiệp và tối ưu cơ cấu kênh.',
    },
    {
      code: '04 / ENGINEERING',
      title: 'Kỹ thuật & bảo trì',
      desc: 'Bảo trì phòng ngừa, xử lý sự cố, quản lý năng lượng và vòng đời thiết bị.',
    },
    {
      code: '05 / FINANCE',
      title: 'Tài chính & kiểm soát',
      desc: 'Ngân sách, doanh thu, chi phí, dòng tiền và báo cáo minh bạch cho chủ sở hữu.',
    },
    {
      code: '06 / PEOPLE',
      title: 'Nhân sự & đào tạo',
      desc: 'Tuyển dụng, định biên, đào tạo tiêu chuẩn và xây dựng văn hóa dịch vụ.',
    },
  ],
  en: [
    {
      code: '01 / FRONT OFFICE',
      title: 'Customer Service',
      desc: 'Reservations, reception, guest care, and handling feedback throughout the journey.',
    },
    {
      code: '02 / HOUSEKEEPING',
      title: 'Housekeeping & Quality',
      desc: 'Hygiene standards, room inspections, linens, supplies, and staff productivity.',
    },
    {
      code: '03 / COMMERCIAL',
      title: 'Revenue & Distribution',
      desc: 'Pricing, OTAs, direct sales, corporate clients, and channel mix optimization.',
    },
    {
      code: '04 / ENGINEERING',
      title: 'Engineering & Maintenance',
      desc: 'Preventive maintenance, troubleshooting, energy management, and equipment lifecycle.',
    },
    {
      code: '05 / FINANCE',
      title: 'Finance & Control',
      desc: 'Budget, revenue, expenses, cash flow, and transparent reporting for owners.',
    },
    {
      code: '06 / PEOPLE',
      title: 'HR & Training',
      desc: 'Recruitment, staffing, standard training, and building a service culture.',
    },
  ],
};

const PERFORMANCE_BARS = {
  vi: [
    { label: 'Doanh thu phòng', value: 88 },
    { label: 'Đặt phòng trực tiếp', value: 63 },
    { label: 'Điểm đánh giá', value: 92 },
    { label: 'Kiểm soát chi phí', value: 76 },
  ],
  en: [
    { label: 'Room Revenue', value: 88 },
    { label: 'Direct Bookings', value: 63 },
    { label: 'Guest Review Score', value: 92 },
    { label: 'Cost Control', value: 76 },
  ],
};

const TAKEOVER_STEPS = {
  vi: [
    {
      num: '01',
      title: 'Tiếp nhận mục tiêu',
      desc: 'Làm rõ kỳ vọng dòng tiền, phân khúc, thời hạn và phạm vi hợp tác.',
    },
    {
      num: '02',
      title: 'Thẩm định vận hành',
      desc: 'Rà soát sản phẩm, dữ liệu, đội ngũ, hệ thống, hợp đồng và rủi ro.',
    },
    {
      num: '03',
      title: 'Lập kế hoạch kinh doanh',
      desc: 'Xây dựng ngân sách, giá, kênh bán, định biên và mục tiêu hiệu suất.',
    },
    {
      num: '04',
      title: 'Thiết lập hệ thống',
      desc: 'Cấu hình công nghệ, quy trình, tiêu chuẩn và cơ chế báo cáo.',
    },
    {
      num: '05',
      title: 'Tiếp quản & đào tạo',
      desc: 'Tổ chức nhân sự, đào tạo, kiểm kê và chuyển giao hoạt động.',
    },
    {
      num: '06',
      title: 'Đưa vào khai thác',
      desc: 'Triển khai kinh doanh, dịch vụ, kiểm soát chất lượng và tài chính.',
    },
    {
      num: '07',
      title: 'Đánh giá & tối ưu',
      desc: 'Phân tích định kỳ và thống nhất hành động cải thiện với chủ sở hữu.',
    },
  ],
  en: [
    {
      num: '01',
      title: 'Receive Goals',
      desc: 'Clarify cash flow expectations, segment, duration, and cooperation scope.',
    },
    {
      num: '02',
      title: 'Operational Due Diligence',
      desc: 'Review product, data, team, systems, contracts, and operational risks.',
    },
    {
      num: '03',
      title: 'Business Planning',
      desc: 'Build budget, pricing, sales channels, staffing, and performance goals.',
    },
    {
      num: '04',
      title: 'System Setup',
      desc: 'Configure technology, processes, standards, and reporting mechanisms.',
    },
    {
      num: '05',
      title: 'Takeover & Training',
      desc: 'Organize personnel, train, inventory, and transition operations.',
    },
    {
      num: '06',
      title: 'Commence Operations',
      desc: 'Deploy business, services, quality control, and finance.',
    },
    {
      num: '07',
      title: 'Evaluate & Optimize',
      desc: 'Conduct periodic analysis and agree on improvement actions with the owner.',
    },
  ],
};

const COOPERATION_MODELS = {
  vi: [
    {
      badge: '01 / TƯ VẤN',
      title: 'Thiết lập vận hành',
      desc: 'CityHouse xây dựng hệ thống để đội ngũ của chủ sở hữu trực tiếp triển khai.',
      featured: false,
      items: [
        'Thiết kế quy trình & tiêu chuẩn',
        'Thiết lập công nghệ & báo cáo',
        'Tuyển dụng và đào tạo ban đầu',
        'Đồng hành giai đoạn khai trương',
      ],
    },
    {
      badge: '02 / QUẢN LÝ TOÀN DIỆN',
      title: 'CityHouse trực tiếp vận hành',
      desc: 'Đội ngũ CityHouse quản lý hoạt động kinh doanh và vận hành theo mục tiêu thống nhất.',
      featured: true,
      items: [
        'Quản lý thương mại & phân phối',
        'Tổ chức nhân sự và dịch vụ',
        'Kiểm soát tài chính & chất lượng',
        'Báo cáo định kỳ cho chủ sở hữu',
      ],
    },
    {
      badge: '03 / TỐI ƯU CHUYÊN BIỆT',
      title: 'Đồng quản lý theo chức năng',
      desc: 'CityHouse đảm nhiệm một số chức năng cần chuyên môn hoặc hệ thống chuyên biệt.',
      featured: false,
      items: [
        'Revenue & OTA management',
        'Digital sales & direct booking',
        'Kiểm soát chất lượng vận hành',
        'Phân tích và tối ưu hiệu suất',
      ],
    },
  ],
  en: [
    {
      badge: '01 / CONSULTING',
      title: 'Setup & Launch',
      desc: "CityHouse builds the system for the owner's team to execute.",
      featured: false,
      items: [
        'Process & standard design',
        'Tech & reporting setup',
        'Initial recruitment & training',
        'Launch support',
      ],
    },
    {
      badge: '02 / FULL MANAGEMENT',
      title: 'Full-service Operation',
      desc: 'CityHouse manages business and operations according to shared goals.',
      featured: true,
      items: [
        'Commercial & distribution',
        'HR & service organization',
        'Finance & quality control',
        'Owner reporting',
      ],
    },
    {
      badge: '03 / SPECIALIZED OPTIMIZATION',
      title: 'Functional Co-management',
      desc: 'CityHouse handles functions requiring specific expertise or systems.',
      featured: false,
      items: [
        'Revenue & OTA management',
        'Digital sales & direct booking',
        'Operational quality control',
        'Performance optimization',
      ],
    },
  ],
};

export default function ConsultingModelPage({ onOpenModal }) {
  const { navigate } = useNavigation();
  const { isEN } = useLanguage();
  const langKey = isEN ? 'en' : 'vi';
  const [activeGroup, setActiveGroup] = useState(0);

  const heroPillars = HERO_PILLARS[langKey];
  const managementValues = MANAGEMENT_VALUES[langKey];
  const solutionGroups = SOLUTION_GROUPS[langKey];
  const currentGroup = solutionGroups[activeGroup];
  const ecosystemModules = ECOSYSTEM_MODULES[langKey];
  const performanceBars = PERFORMANCE_BARS[langKey];
  const takeoverSteps = TAKEOVER_STEPS[langKey];
  const cooperationModels = COOPERATION_MODELS[langKey];

  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const handleCta = () => {
    if (onOpenModal) {
      onOpenModal();
    } else {
      scrollToSection('mo-hinh-form');
    }
  };

  return (
    <div className="consulting-model-page font-sans bg-[#F4EFEA]">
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
            {isEN ? 'Operations & Management' : 'Khai thác & Vận hành'}
          </span>
        </div>
      </div>

      {/* ── 1. Hero Banner + 3 Pillars ── */}
      <section className="inner-hero section-pad relative overflow-hidden bg-[#0F1A41] text-white font-sans">
        <HeroBackground variant="operations" />
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 text-[#B9887B] text-xs font-bold uppercase tracking-wider mb-5 border border-white/15">
            <span className="w-1.5 h-1.5 rounded-full bg-[#B9887B]"></span>
            {isEN ? 'EXPLOITATION & OPERATIONS SOLUTIONS' : 'GIẢI PHÁP KHAI THÁC & VẬN HÀNH'}
          </div>

          <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl lg:text-[52px] text-white font-normal leading-[1.15] tracking-tight max-w-4xl mb-4">
            {isEN ? 'Operations drive cash flow.' : 'Vận hành tạo dòng tiền.'}<br />
            <span className="text-[#B9887B] font-serif italic">
              {isEN ? 'Governance builds value.' : 'Quản trị bồi đắp giá trị.'}
            </span>
          </h1>

          <p className="lead text-sm sm:text-base md:text-[17px] text-[#F4EFEA]/80 max-w-3xl leading-[1.7] mt-4 font-normal font-sans">
            {isEN
              ? 'CityHouse connects products, people, technology, and commerce into a unified operating system—helping properties deliver consistent experiences, boost efficiency, and sustain long-term competitiveness.'
              : 'CityHouse kết nối sản phẩm, con người, công nghệ và thương mại trong một hệ thống vận hành thống nhất—giúp bất động sản tạo trải nghiệm ổn định, nâng cao hiệu suất và duy trì sức cạnh tranh dài hạn.'}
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
              <span>{isEN ? 'BOOK OPERATIONS ASSESSMENT' : 'ĐĂNG KÝ ĐÁNH GIÁ VẬN HÀNH'}</span>
              <ArrowUpRight size={16} />
            </button>
            <button
              onClick={() => scrollToSection('ba-nhom-giai-phap')}
              className="inline-flex items-center gap-2 px-6 py-3.5 text-xs font-bold uppercase tracking-[0.15em] border border-white/30 text-white hover:border-[#B9887B] hover:text-[#B9887B] transition-all rounded-full font-sans cursor-pointer"
            >
              <span>{isEN ? 'EXPLORE SOLUTIONS' : 'KHÁM PHÁ GIẢI PHÁP'}</span>
              <ChevronRight size={16} />
            </button>
          </div>

          {/* 3 Hero Pillars Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-10 pt-8 border-t border-white/10">
            {heroPillars.map((hp, idx) => {
              const cardTheme = getCardStepTheme(idx, heroPillars.length, { surface: 'dark' });
              return (
                <button
                  key={idx}
                  onClick={() => scrollToSection(hp.target)}
                  className={`text-left p-5 rounded-2xl border backdrop-blur-sm transition-all duration-300 flex flex-col justify-between group cursor-pointer ${cardTheme.card} ${cardTheme.cardHover}`}
                >
                  <div>
                    <div className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#B9887B] mb-2">
                      {hp.badge}
                    </div>
                    <h2 className="font-serif text-lg sm:text-xl font-bold text-white mb-2 group-hover:text-[#B9887B] transition-colors">
                      {hp.title}
                    </h2>
                    <p className="text-xs text-white/75 leading-relaxed mb-4">
                      {hp.desc}
                    </p>
                  </div>
                  <div className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-[#B9887B]">
                    <span>{hp.cta}</span>
                    <ChevronRight size={14} className="group-hover:translate-x-1 transition-transform" />
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── 2. Asset Management Perspective ── */}
      <section className="py-16 md:py-24 bg-white text-[#0F1A41] border-b border-[#0F1A41]/10">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
            <div className="lg:col-span-6 flex flex-col justify-between">
              <div>
                <div className="inline-flex items-center gap-2 font-sans text-[11px] uppercase tracking-[0.2em] text-[#B9887B] font-bold mb-3">
                  <span className="w-1.5 h-1.5 rotate-45 bg-[#B9887B]"></span>
                  {isEN ? 'ASSET MANAGEMENT PERSPECTIVE' : 'GÓC NHÌN QUẢN LÝ TÀI SẢN'}
                </div>
                <h2 className="font-serif text-3xl sm:text-4xl text-[#0F1A41] leading-tight mb-4 font-normal">
                  {isEN ? 'A great asset needs a system' : 'Một tài sản tốt cần một hệ thống'}<br />
                  <span className="italic text-[#B9887B]">
                    {isEN ? 'strong enough to run well every day.' : 'đủ mạnh để vận hành tốt mỗi ngày.'}
                  </span>
                </h2>
                <p className="text-sm text-[#0F1A41]/75 leading-relaxed font-normal mb-3">
                  {isEN
                    ? 'Operational efficiency does not come from a single department. Revenue, guest experience, costs, maintenance, and staffing constantly interact with one another.'
                    : 'Hiệu quả khai thác không đến từ một bộ phận riêng lẻ. Doanh thu, trải nghiệm khách hàng, chi phí, bảo trì và nhân sự luôn tác động lẫn nhau.'}
                </p>
                <p className="text-sm text-[#0F1A41]/85 leading-relaxed font-medium mb-6">
                  {isEN
                    ? 'CityHouse manages the entire operational value chain with a dual objective: generating stable cash flow today and preserving asset quality for the long term.'
                    : 'CityHouse quản lý toàn bộ chuỗi giá trị vận hành với mục tiêu kép: tạo dòng tiền ổn định trong hiện tại và gìn giữ chất lượng tài sản cho dài hạn.'}
                </p>

                <div className="space-y-3.5">
                  {managementValues.map((mv, idx) => {
                    const cardTheme = getCardStepTheme(idx, managementValues.length, { surface: 'white' });
                    return (
                      <div
                        key={mv.num}
                        className={`group p-4 rounded-xl border transition-all duration-300 ${cardTheme.card} ${cardTheme.cardHover}`}
                      >
                        <div className="flex items-start gap-3.5">
                          <div className={`w-9 h-9 rounded-lg border flex items-center justify-center shrink-0 mt-0.5 transition-colors duration-300 ${cardTheme.iconBox}`}>
                            <LuxuryIcon name={mv.icon} size={17} strokeWidth={1.3} />
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center justify-between gap-2 mb-1">
                              <strong className={`text-xs sm:text-[13px] font-bold ${cardTheme.title}`}>
                                {mv.title}
                              </strong>
                              <span className={`text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full border shrink-0 ${cardTheme.tagChip}`}>
                                {mv.num}
                              </span>
                            </div>
                            <p className={`text-xs ${cardTheme.body} leading-relaxed`}>
                              {mv.desc}
                            </p>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            <div className="lg:col-span-6 flex flex-col justify-between gap-4">
              <div className="relative rounded-2xl overflow-hidden border border-[#0F1A41]/10 shadow-lg bg-[#0F1A41] group aspect-[16/10] min-h-[280px] sm:min-h-[300px]">
                <img
                  src="https://cityhousemore.com/uploads/gallery/gallery-1782188869260-747061.webp"
                  alt={isEN ? 'CityHouse MARK Atelier Thao Dien Operations' : 'Quản lý vận hành CityHouse MARK Atelier Thảo Điền'}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0F1A41]/85 via-[#0F1A41]/20 to-transparent"></div>

                <div className="absolute top-4 left-4 bg-[#0F1A41]/80 backdrop-blur-md px-3.5 py-1.5 rounded-full border border-white/15 text-white flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#B9887B] animate-pulse"></span>
                  <span className="font-sans text-[10.5px] uppercase tracking-wider font-bold">
                    {isEN ? 'Flagship Asset: MARK Atelier Thao Dien' : 'Tài sản tiêu biểu: MARK Atelier Thảo Điền'}
                  </span>
                </div>

                <div className="absolute bottom-2.5 sm:bottom-3 left-2.5 sm:left-3 right-2.5 sm:right-3 grid grid-cols-3 gap-1.5 sm:gap-2">
                  <div className="bg-[#0F1A41]/85 backdrop-blur-md border border-white/10 rounded-lg p-2 text-center text-white">
                    <div className="font-serif text-base sm:text-lg font-bold text-[#B9887B] leading-none mb-0.5">6</div>
                    <div className="text-[10px] text-white/70 uppercase tracking-tight">
                      {isEN ? 'Core Functions' : 'Khối chức năng'}
                    </div>
                  </div>
                  <div className="bg-[#0F1A41]/85 backdrop-blur-md border border-white/10 rounded-lg p-2 text-center text-white">
                    <div className="font-serif text-base sm:text-lg font-bold text-[#B9887B] leading-none mb-0.5">24/7</div>
                    <div className="text-[10px] text-white/70 uppercase tracking-tight">
                      {isEN ? 'Service Standard' : 'Tiêu chuẩn vận hành'}
                    </div>
                  </div>
                  <div className="bg-[#0F1A41]/85 backdrop-blur-md border border-white/10 rounded-lg p-2 text-center text-white">
                    <div className="font-serif text-base sm:text-lg font-bold text-[#B9887B] leading-none mb-0.5">{SYSTEM_METRICS.properties}</div>
                    <div className="text-[10px] text-white/70 uppercase tracking-tight">
                      {isEN ? 'Active Buildings' : 'Tòa nhà vận hành'}
                    </div>
                  </div>
                </div>
              </div>

              <div className="p-5 sm:p-6 rounded-2xl bg-[#0F1A41] text-white border border-[#B9887B]/25 shadow-md flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between gap-2 mb-2.5 pb-2.5 border-b border-white/10">
                    <div className="flex items-center gap-2 text-[#B9887B] text-xs font-bold uppercase tracking-wider">
                      <LuxuryIcon name="shieldCheck" size={15} strokeWidth={1.3} />
                      <span>{isEN ? 'Dual Operational Objective' : 'Mục tiêu kép trong vận hành'}</span>
                    </div>
                    <span className="text-[10.5px] text-[#B9887B] uppercase tracking-wider font-semibold">
                      {isEN ? 'Cash Flow & Asset Care' : 'Dòng tiền & Bảo toàn tài sản'}
                    </span>
                  </div>

                  <p className="font-serif text-xs sm:text-[13px] text-white/90 italic leading-relaxed mb-3.5">
                    {isEN
                      ? '"Every operational metric—from guest feedback and direct bookings to preventive maintenance—is tracked to translate daily execution into sustainable asset value."'
                      : '"Mỗi chỉ số từ trải nghiệm khách hàng, đặt phòng trực tiếp đến bảo trì phòng ngừa đều được theo dõi để biến vận hành hàng ngày thành giá trị tài sản bền vững."'}
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-2 border-t border-white/10 text-[11px] text-white/75">
                  <div className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rotate-45 bg-[#B9887B] shrink-0"></span>
                    <span>{isEN ? 'Transparent owner reporting' : 'Báo cáo minh bạch cho chủ sở hữu'}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rotate-45 bg-[#B9887B] shrink-0"></span>
                    <span>{isEN ? 'Proactive lifecycle maintenance' : 'Bảo trì chủ động theo vòng đời'}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── 3. Three Solution Groups (Interactive Tabs) ── */}
      <section id="ba-nhom-giai-phap" className="py-20 md:py-28 text-[#0F1A41]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
            <div>
              <p className="eyebrow eyebrow-accent flex items-center gap-1.5 mb-3 text-[#B9887B]">
                <span className="w-2 h-2 rounded-full bg-[#B9887B]"></span>
                {isEN ? 'THREE SOLUTION GROUPS' : 'BA NHÓM GIẢI PHÁP'}
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl text-[#0F1A41] leading-snug">
                {isEN ? 'From operational foundation' : 'Từ nền tảng vận hành'}<br />
                <em>{isEN ? 'to asset performance.' : 'đến hiệu quả tài sản.'}</em>
              </h2>
            </div>

            <div className="flex flex-wrap gap-2">
              {solutionGroups.map((sg, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveGroup(idx)}
                  className={`px-4 py-2.5 rounded-full text-xs font-bold uppercase tracking-wider transition-all cursor-pointer border ${
                    activeGroup === idx
                      ? 'bg-[#0F1A41] text-white border-[#0F1A41] shadow-md'
                      : 'bg-white text-[#0F1A41]/75 border-[#0F1A41]/15 hover:border-[#B9887B] hover:text-[#0F1A41]'
                  }`}
                >
                  {sg.tabLabel}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 rounded-2xl overflow-hidden bg-white border border-[#0F1A41]/10 shadow-xl">
            <div className="lg:col-span-6 relative aspect-[16/10] lg:aspect-auto lg:h-full lg:min-h-[460px] bg-[#0F1A41] overflow-hidden">
              <img
                src={currentGroup.img}
                alt={currentGroup.alt}
                className="absolute inset-0 w-full h-full object-cover object-center"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0F1A41]/60 via-transparent to-transparent"></div>
              <div className="absolute bottom-5 left-5 bg-[#0F1A41]/85 backdrop-blur-md text-white px-4 py-1.5 rounded-full border border-white/15 text-xs font-bold tracking-widest">
                0{activeGroup + 1} / 03
              </div>
            </div>

            <div className="lg:col-span-6 p-8 sm:p-10 flex flex-col justify-between">
              <div>
                <div className="text-xs font-bold uppercase tracking-[0.2em] text-[#B9887B] mb-2">
                  0{activeGroup + 1} / 03 · {currentGroup.tabLabel}
                </div>
                <h3 className="font-serif text-2xl sm:text-3xl font-bold text-[#0F1A41] mb-4 leading-snug">
                  {currentGroup.title}
                </h3>
                <p className="text-sm text-[#0F1A41]/75 leading-relaxed mb-6 font-normal">
                  {currentGroup.text}
                </p>

                <div className="space-y-3 pt-5 border-t border-[#0F1A41]/10 mb-8">
                  {currentGroup.items.map((item, idx) => (
                    <div key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-[#0F1A41]/85">
                      <LuxuryCheckBadge size="sm" className="mt-0.5" />
                      <span className="leading-relaxed">{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <button
                  onClick={() => scrollToSection('mo-hinh-form')}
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

      {/* ── 4. Operational Ecosystem (6 Departments) ── */}
      <section className="py-20 md:py-24 bg-white text-[#0F1A41] border-t border-[#0F1A41]/10">
        <div className="max-w-7xl mx-auto px-6">
          <div className="max-w-2xl mb-14">
            <p className="eyebrow eyebrow-accent flex items-center gap-1.5 mb-3 text-[#B9887B]">
              <span className="w-2 h-2 rounded-full bg-[#B9887B]"></span>
              {isEN ? 'OPERATIONAL ECOSYSTEM' : 'HỆ SINH THÁI VẬN HÀNH'}
            </p>
            <h2 className="font-serif text-2xl sm:text-3xl md:text-4xl font-normal text-[#0F1A41] leading-[1.2] tracking-tight mb-3">
              {isEN ? 'Each department serves' : 'Mỗi bộ phận cùng phục vụ'}<br />
              <em>{isEN ? 'a common goal.' : 'một mục tiêu chung.'}</em>
            </h2>
            <p className="text-sm sm:text-base text-[#0F1A41]/75 leading-relaxed">
              {isEN
                ? 'CityHouse organizes operational functions into an interconnected system, ensuring seamless information flow from room sales to guest service and asset management.'
                : 'CityHouse tổ chức các chức năng vận hành thành một hệ thống liên kết, giúp thông tin được xuyên suốt từ bán phòng đến phục vụ khách và quản lý tài sản.'}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {ecosystemModules.map((mod, idx) => {
              const cardTheme = getCardStepTheme(idx, ecosystemModules.length, { surface: 'white' });
              return (
                <div
                  key={idx}
                  className={`p-6 rounded-2xl border transition-all duration-300 ${cardTheme.card} ${cardTheme.cardHover}`}
                >
                  <div className={`text-[10px] font-bold uppercase tracking-[0.18em] ${cardTheme.accent} mb-2`}>
                    {mod.code}
                  </div>
                  <h3 className={`font-serif text-lg sm:text-xl font-semibold ${cardTheme.title} mb-2`}>
                    {mod.title}
                  </h3>
                  <p className={`text-sm ${cardTheme.body} leading-relaxed`}>
                    {mod.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── 5. Performance Control (ASSET PERFORMANCE OVERVIEW) ── */}
      <section id="kiem-soat-hieu-qua" className="py-20 md:py-24 bg-[#0A1128] text-white border-t border-white/10">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-5">
              <p className="eyebrow eyebrow-accent flex items-center gap-1.5 mb-3 text-[#B9887B]">
                <span className="w-2 h-2 rounded-full bg-[#B9887B]"></span>
                {isEN ? 'PERFORMANCE CONTROL' : 'KIỂM SOÁT HIỆU QUẢ'}
              </p>
              <h2 className="font-serif text-2xl sm:text-3xl md:text-4xl font-normal text-white leading-[1.2] tracking-tight mb-4">
                {isEN ? 'Data turned into' : 'Dữ liệu được chuyển'}<br />
                <em>{isEN ? 'action.' : 'thành hành động.'}</em>
              </h2>
              <p className="text-sm sm:text-base text-white/75 leading-relaxed mb-6">
                {isEN
                  ? "Reports don't just record results. Each metric needs to show causes, trends, and next actions to improve revenue, costs, or quality."
                  : 'Báo cáo không chỉ ghi nhận kết quả. Mỗi chỉ số cần cho thấy nguyên nhân, xu hướng và hành động tiếp theo để cải thiện doanh thu, chi phí hoặc chất lượng.'}
              </p>

              <div className="p-4 rounded-xl bg-white/[0.05] border border-[#B9887B]/35 text-xs text-white/80 leading-relaxed">
                {isEN
                  ? 'Illustrative figures do not represent committed results of any specific asset.'
                  : 'Các số liệu minh họa không đại diện cho kết quả cam kết của bất kỳ tài sản cụ thể nào.'}
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="p-6 sm:p-8 rounded-2xl bg-white/[0.04] border border-white/15 shadow-2xl">
                <div className="flex flex-wrap items-center justify-between gap-2 pb-4 mb-6 border-b border-white/10">
                  <div className="flex items-center gap-2.5">
                    <BarChart3 size={18} className="text-[#B9887B]" />
                    <strong className="text-xs sm:text-sm font-bold uppercase tracking-wider text-white">
                      ASSET PERFORMANCE OVERVIEW
                    </strong>
                  </div>
                  <span className="text-[10px] font-bold uppercase tracking-widest px-3 py-1 rounded-full bg-[#B9887B]/20 text-[#B9887B] border border-[#B9887B]/30">
                    {isEN ? 'MONTHLY UPDATE' : 'CẬP NHẬT HÀNG THÁNG'}
                  </span>
                </div>

                {/* Top 3 KPIs */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4 mb-6 pb-6 border-b border-white/10">
                  <div className="p-4 rounded-xl bg-white/[0.04] border border-white/10">
                    <div className="text-[11px] text-white/65 mb-1">
                      {isEN ? 'Occupancy' : 'Công suất phòng'}
                    </div>
                    <div className="font-serif text-2xl sm:text-3xl font-bold text-[#B9887B]">82%</div>
                  </div>
                  <div className="p-4 rounded-xl bg-white/[0.04] border border-white/10">
                    <div className="text-[11px] text-white/65 mb-1">
                      {isEN ? 'Avg. Daily Rate' : 'Giá bán bình quân'}
                    </div>
                    <div className="font-serif text-2xl sm:text-3xl font-bold text-[#B9887B]">1.48M</div>
                  </div>
                  <div className="p-4 rounded-xl bg-white/[0.04] border border-white/10">
                    <div className="text-[11px] text-white/65 mb-1">RevPAR</div>
                    <div className="font-serif text-2xl sm:text-3xl font-bold text-[#B9887B]">1.21M</div>
                  </div>
                </div>

                {/* Progress Bars */}
                <div className="space-y-4">
                  {performanceBars.map((bar, idx) => (
                    <div key={idx}>
                      <div className="flex items-center justify-between text-xs mb-1.5">
                        <span className="text-white/85 font-medium">{bar.label}</span>
                        <span className="font-bold text-[#B9887B]">{bar.value}</span>
                      </div>
                      <div className="h-2 w-full rounded-full bg-white/10 overflow-hidden">
                        <div
                          className="h-full rounded-full bg-[#B9887B]"
                          style={{ width: `${bar.value}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── 6. Takeover Roadmap (7 Steps) ── */}
      <section className="py-20 md:py-28 bg-[#F4EFEA] text-[#0F1A41]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <p className="eyebrow eyebrow-accent flex items-center justify-center gap-1.5 mb-3 text-[#B9887B]">
              <span className="w-2 h-2 rounded-full bg-[#B9887B]"></span>
              {isEN ? 'TAKEOVER ROADMAP' : 'LỘ TRÌNH TIẾP QUẢN'}
            </p>
            <h2 className="font-serif text-2xl sm:text-3xl md:text-4xl font-normal text-[#0F1A41] leading-[1.2] tracking-tight mb-3">
              {isEN ? 'Controlled handover,' : 'Chuyển giao có kiểm soát,'}<br />
              <em>{isEN ? 'goal-driven operations.' : 'vận hành có mục tiêu.'}</em>
            </h2>
            <p className="text-sm sm:text-base text-[#0F1A41]/75 leading-relaxed">
              {isEN
                ? 'The process is tailored to the property status—pre-opening, self-operating, or transitioning from another operator.'
                : 'Quy trình được điều chỉnh theo trạng thái tài sản—chuẩn bị khai trương, đang tự vận hành hoặc chuyển giao từ đơn vị quản lý khác.'}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {takeoverSteps.map((st, idx) => {
              const cardTheme = getCardStepTheme(idx, takeoverSteps.length, { surface: 'cream' });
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

      {/* ── 7. Cooperation Models (3 Models) ── */}
      <section className="py-20 md:py-24 bg-[#0F1A41] text-white border-t border-white/10">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <p className="eyebrow eyebrow-accent flex items-center justify-center gap-1.5 mb-3 text-[#B9887B]">
              <span className="w-2 h-2 rounded-full bg-[#B9887B]"></span>
              {isEN ? 'COOPERATION MODELS' : 'MÔ HÌNH HỢP TÁC'}
            </p>
            <h2 className="font-serif text-2xl sm:text-3xl md:text-4xl font-normal text-white leading-[1.2] tracking-tight mb-3">
              {isEN ? 'Flexible based on owner' : 'Linh hoạt theo mục tiêu'}<br />
              <em>{isEN ? 'goals and capabilities.' : 'và năng lực của chủ sở hữu.'}</em>
            </h2>
            <p className="text-sm sm:text-base text-white/75 leading-relaxed">
              {isEN
                ? 'The scope is defined after assessing the property status, scale, and desired involvement level of the owner.'
                : 'Phạm vi cụ thể được xác định sau khi đánh giá hiện trạng, quy mô và mức độ tham gia mong muốn của chủ đầu tư.'}
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {cooperationModels.map((m, idx) => {
              const cardTheme = getCardStepTheme(idx, cooperationModels.length, { surface: 'dark' });
              return (
                <div
                  key={idx}
                  className={`p-8 rounded-2xl border transition-all flex flex-col justify-between ${cardTheme.card} ${
                    m.featured ? 'border-[#B9887B] shadow-2xl' : cardTheme.cardHover
                  }`}
                >
                <div>
                  <div className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#B9887B] mb-2">
                    {m.badge}
                  </div>
                  <h3 className="font-serif text-2xl font-bold text-white mb-3">
                    {m.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-white/75 leading-relaxed mb-6">
                    {m.desc}
                  </p>

                  <div className="space-y-2.5 pt-5 border-t border-white/10 mb-8">
                    {m.items.map((item, iIdx) => (
                      <div key={iIdx} className="flex items-start gap-2.5 text-xs text-white/85">
                        <LuxuryCheckBadge size="sm" className="mt-0.5" />
                        <span className="leading-relaxed">{item}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <button
                  onClick={() => scrollToSection('mo-hinh-form')}
                  className={`w-full py-3 px-4 rounded-full text-xs font-bold uppercase tracking-wider transition-all cursor-pointer flex items-center justify-center gap-1.5 ${
                    m.featured
                      ? 'bg-[#B9887B] text-white hover:bg-white hover:text-[#0F1A41]'
                      : 'border border-white/25 text-white hover:border-[#B9887B] hover:bg-[#B9887B]'
                  }`}
                >
                  <span>{isEN ? 'Discuss this model' : 'Trao đổi mô hình này'}</span>
                  <ArrowUpRight size={14} />
                </button>
              </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── 8. Operating Properties (Real Operational Proof) ── */}
      <section className="py-20 md:py-28 bg-white text-[#0F1A41] border-t border-[#0F1A41]/10">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
            <div>
              <p className="eyebrow eyebrow-accent flex items-center gap-1.5 mb-3 text-[#B9887B]">
                <span className="w-2 h-2 rounded-full bg-[#B9887B]"></span>
                {isEN ? 'OPERATING PROPERTIES' : 'BẤT ĐỘNG SẢN ĐANG VẬN HÀNH'}
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl text-[#0F1A41] leading-snug mb-2">
                {isEN ? 'Experience accumulated' : 'Kinh nghiệm được tích lũy'}<br />
                <em>{isEN ? 'from actual operations.' : 'từ hoạt động thực tế.'}</em>
              </h2>
              <p className="text-xs sm:text-sm text-[#0F1A41]/70 max-w-xl">
                {isEN
                  ? 'From long-term serviced apartments to short-stay aparthotels, each property is operated according to its own positioning and market demand.'
                  : 'Từ căn hộ dịch vụ dài hạn đến aparthotel lưu trú ngắn hạn, mỗi tài sản được vận hành theo định vị và nhu cầu thị trường riêng.'}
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
                  alt="VIBE City Oasis"
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                />
                <span className="absolute top-4 left-4 bg-[#0F1A41]/90 text-white text-[10px] uppercase font-bold tracking-wider px-3 py-1 rounded-full">
                  {isEN ? 'Aparthotel · Operational Repositioning' : 'Aparthotel · Tái định vị vận hành'}
                </span>
              </div>
              <div className="p-6 sm:p-8 flex flex-col justify-between">
                <div>
                  <h3 className="font-serif text-xl sm:text-2xl font-semibold text-[#0F1A41] mb-2">VIBE City Oasis</h3>
                  <p className="text-sm text-[#0F1A41]/75 leading-relaxed mb-4">
                    {isEN
                      ? 'Transitioned into short-term stay exploitation while showcasing an identity-rich architectural experience.'
                      : 'Chuyển đổi sang khai thác lưu trú ngắn hạn và phát huy trải nghiệm kiến trúc giàu bản sắc.'}
                  </p>
                </div>
                <button
                  onClick={() => navigate('/danh-muc-tai-san')}
                  className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#B9887B] hover:text-[#0F1A41] transition-colors cursor-pointer self-start"
                >
                  <span>{isEN ? 'View property profile' : 'Xem hồ sơ tài sản'}</span>
                  <ArrowUpRight size={14} />
                </button>
              </div>
            </div>

            <div className="rounded-2xl border border-[#0F1A41]/10 overflow-hidden bg-[#F4EFEA]/50 hover:shadow-xl transition-all">
              <div className="aspect-[16/10] overflow-hidden relative">
                <img
                  src="https://cityhousemore.com/uploads/gallery/gallery-1782188869260-747061.webp"
                  alt="MARK Atelier Thảo Điền"
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                />
                <span className="absolute top-4 left-4 bg-[#0F1A41]/90 text-white text-[10px] uppercase font-bold tracking-wider px-3 py-1 rounded-full">
                  {isEN ? 'Serviced Apartment · Long-Term Management' : 'Căn hộ dịch vụ · Quản lý dài hạn'}
                </span>
              </div>
              <div className="p-6 sm:p-8 flex flex-col justify-between">
                <div>
                  <h3 className="font-serif text-xl sm:text-2xl font-semibold text-[#0F1A41] mb-2">MARK Atelier Thảo Điền</h3>
                  <p className="text-sm text-[#0F1A41]/75 leading-relaxed mb-4">
                    {isEN
                      ? 'Operated sustainably over multiple years before repositioning into the flagship MARK by CityHouse segment.'
                      : 'Vận hành bền vững qua nhiều năm trước khi tái định vị vào phân khúc MARK by CityHouse.'}
                  </p>
                </div>
                <button
                  onClick={() => navigate('/danh-muc-tai-san')}
                  className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#B9887B] hover:text-[#0F1A41] transition-colors cursor-pointer self-start"
                >
                  <span>{isEN ? 'View property profile' : 'Xem hồ sơ tài sản'}</span>
                  <ArrowUpRight size={14} />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── 9. Dedicated Booking Form ── */}
      <section id="mo-hinh-form" className="py-20 md:py-28 bg-[#F4EFEA] text-[#0F1A41]">
        <div className="max-w-5xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-5">
              <p className="eyebrow eyebrow-accent flex items-center gap-1.5 mb-3 text-[#B9887B]">
                <span className="w-2 h-2 rounded-full bg-[#B9887B]"></span>
                {isEN ? 'OPERATIONS ASSESSMENT REQUEST' : 'YÊU CẦU ĐÁNH GIÁ VẬN HÀNH'}
              </p>
              <h2 className="font-serif text-2xl sm:text-3xl md:text-4xl font-normal text-[#0F1A41] leading-[1.2] tracking-tight mb-4">
                {isEN ? 'Determine the optimal operating' : 'Xác định cấu trúc vận hành tối ưu'}<br />
                <em>{isEN ? 'structure for your property.' : 'cho bất động sản của bạn.'}</em>
              </h2>
              <p className="text-sm text-[#0F1A41]/75 leading-relaxed mb-6 font-normal">
                {isEN
                  ? 'Receive a preliminary assessment of current status, operating structure, and improvement potential. Please share your details so CityHouse can prepare appropriately.'
                  : 'Nhận đánh giá sơ bộ về hiện trạng, cấu trúc vận hành và tiềm năng cải thiện của tài sản. Vui lòng cung cấp thông tin để CityHouse có sự chuẩn bị phù hợp.'}
              </p>

              <div className="p-5 rounded-2xl bg-white border border-[#0F1A41]/10 space-y-3 mb-6 text-xs text-[#0F1A41]/85">
                <div className="flex items-center gap-2.5 font-bold text-[#0F1A41]">
                  <Phone size={15} className="text-[#B9887B]" />
                  <span>{isEN ? 'Hotline: 0878 253 545' : 'Hotline: 0878 253 545'}</span>
                </div>
                <div className="flex items-center gap-2.5 font-medium text-[#0F1A41]">
                  <Mail size={15} className="text-[#B9887B]" />
                  <span>info@cityhousemore.com</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <ShieldCheck size={15} className="text-[#B9887B]" />
                  <span>
                    {isEN
                      ? 'Information is kept strictly confidential and used solely for operational assessment purposes.'
                      : 'Thông tin được bảo mật và chỉ sử dụng cho mục đích đánh giá vận hành.'}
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
                    onClick={() => navigate('/tu-van/dau-tu')}
                    className="w-full text-left p-2.5 rounded-lg bg-white/5 hover:bg-white/10 transition-colors flex items-center justify-between text-xs cursor-pointer"
                  >
                    <span>{isEN ? 'Investment & New Project Development' : 'Tư vấn Đầu tư & Phát triển Dự án Mới'}</span>
                    <ChevronRight size={14} className="text-[#B9887B]" />
                  </button>
                  <button
                    onClick={() => navigate('/tu-van/cai-tao')}
                    className="w-full text-left p-2.5 rounded-lg bg-white/5 hover:bg-white/10 transition-colors flex items-center justify-between text-xs cursor-pointer"
                  >
                    <span>{isEN ? 'Renovation & Building Repositioning' : 'Tư vấn Cải tạo & Tái định vị Tòa nhà Cũ'}</span>
                    <ChevronRight size={14} className="text-[#B9887B]" />
                  </button>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7">
              <ContactForm
                title={isEN ? 'REQUEST OPERATIONS ASSESSMENT' : 'GỬI YÊU CẦU ĐÁNH GIÁ'}
                subtitle={
                  isEN
                    ? 'Share your operating status and goals to receive a preliminary assessment of your property.'
                    : 'Cung cấp thông tin hiện trạng và nhu cầu hợp tác để nhận đánh giá sơ bộ về cấu trúc vận hành.'
                }
                submitLabel={isEN ? 'SUBMIT ASSESSMENT REQUEST' : 'GỬI YÊU CẦU ĐÁNH GIÁ'}
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
