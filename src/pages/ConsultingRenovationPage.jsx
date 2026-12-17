import React, { useState } from 'react';
import LuxuryIcon, { LuxuryCheckBadge } from '../components/common/LuxuryIcon.jsx';
import {
  ArrowUpRight,
  ChevronRight,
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

const SIGNS = {
  vi: [
    {
      badge: 'DẤU HIỆU 01',
      title: 'Hiệu suất suy giảm',
      desc: 'Công suất phòng, giá bán hoặc doanh thu không còn tương xứng với vị trí và tiềm năng vốn có của tài sản.',
    },
    {
      badge: 'DẤU HIỆU 02',
      title: 'Sản phẩm mất sức cạnh tranh',
      desc: 'Không gian, tiện ích và trải nghiệm chưa đáp ứng kỳ vọng mới của khách hàng hoặc thua kém nguồn cung lân cận.',
    },
    {
      badge: 'DẤU HIỆU 03',
      title: 'Định vị thiếu khác biệt',
      desc: 'Thương hiệu và thông điệp chưa phản ánh giá trị thật, khiến tài sản khó tạo lý do lựa chọn và duy trì mức giá.',
    },
  ],
  en: [
    {
      badge: 'SIGNAL 01',
      title: 'Declining Performance',
      desc: 'Occupancy, room rates, or revenue no longer match the location and inherent potential of the asset.',
    },
    {
      badge: 'SIGNAL 02',
      title: 'Loss of Product Competitiveness',
      desc: 'Space, amenities, and experience fail to meet evolving guest expectations or lag behind nearby supply.',
    },
    {
      badge: 'SIGNAL 03',
      title: 'Undifferentiated Positioning',
      desc: 'Brand and messaging fail to reflect true value, making it hard to create a reason to choose and maintain pricing.',
    },
  ],
};

const MINDSET_PILLARS = {
  vi: [
    { icon: 'compass', title: 'Thị trường', desc: 'Nguồn cầu, cạnh tranh và mức giá' },
    { icon: 'building', title: 'Sản phẩm', desc: 'Không gian, tiện ích và dịch vụ' },
    { icon: 'palette', title: 'Thương hiệu', desc: 'Định vị, câu chuyện và hình ảnh' },
    { icon: 'finance', title: 'Vận hành', desc: 'Quy trình, chi phí và hiệu suất' },
  ],
  en: [
    { icon: 'compass', title: 'Market', desc: 'Demand, competition, and pricing' },
    { icon: 'building', title: 'Product', desc: 'Space, amenities, and services' },
    { icon: 'palette', title: 'Brand', desc: 'Positioning, story, and imagery' },
    { icon: 'finance', title: 'Operations', desc: 'Processes, costs, and performance' },
  ],
};

const DIAGNOSIS_ITEMS = {
  vi: [
    {
      num: '01',
      title: 'Hiện trạng vật lý',
      desc: 'Công năng, thiết bị, vật liệu, kỹ thuật và bảo trì.',
      tag: 'Khảo sát',
    },
    {
      num: '02',
      title: 'Hiệu quả thương mại',
      desc: 'Công suất, giá bán, kênh phân phối và cơ cấu doanh thu.',
      tag: 'Dữ liệu',
    },
    {
      num: '03',
      title: 'Trải nghiệm khách hàng',
      desc: 'Hành trình lưu trú, phản hồi và các điểm ma sát dịch vụ.',
      tag: 'Trải nghiệm',
    },
    {
      num: '04',
      title: 'Vị thế cạnh tranh',
      desc: 'Đối thủ, phân khúc, giá trị khác biệt và khả năng định giá.',
      tag: 'Thị trường',
    },
  ],
  en: [
    {
      num: '01',
      title: 'Physical condition',
      desc: 'Functionality, equipment, materials, tech, and maintenance.',
      tag: 'Survey',
    },
    {
      num: '02',
      title: 'Commercial efficiency',
      desc: 'Occupancy, pricing, distribution channels, and revenue structure.',
      tag: 'Data',
    },
    {
      num: '03',
      title: 'Customer experience',
      desc: 'Stay journey, guest feedback, and service friction points.',
      tag: 'Experience',
    },
    {
      num: '04',
      title: 'Competitive position',
      desc: 'Competitors, segment, differentiation, and pricing power.',
      tag: 'Market',
    },
  ],
};

const INTERVENTION_LEVELS = {
  vi: [
    {
      tabLabel: 'Tối ưu nhanh',
      title: 'Tối Ưu Nhanh Trên Nền Tài Sản Hiện Hữu',
      text: 'Phù hợp khi cấu trúc sản phẩm còn tốt nhưng trải nghiệm, hình ảnh và cách thương mại hóa chưa phát huy hết tiềm năng.',
      img: 'https://cityhousemore.com/images/kimnguyen-sau.webp',
      alt: 'Không gian CityHouse sau khi được nâng cấp',
      items: [
        'Rà soát hành trình và điểm chạm khách hàng',
        'Điều chỉnh setup, ánh sáng và trang trí',
        'Chuẩn hóa nội dung, hình ảnh và thông điệp',
        'Tái cấu trúc giá và kênh phân phối',
        'Nâng cấp tiêu chuẩn dịch vụ trọng yếu',
      ],
    },
    {
      tabLabel: 'Cải tạo trọng điểm',
      title: 'Cải Tạo Trọng Điểm Theo Mức Độ Ưu Tiên',
      text: 'Tập trung nguồn lực vào những khu vực và hạng mục có ảnh hưởng trực tiếp đến cảm nhận, khả năng định giá và hiệu quả vận hành.',
      img: 'https://cityhousemore.com/uploads/gallery/gallery-1784272224094-150091.webp',
      alt: 'Không gian dự án CityHouse phục vụ cải tạo trọng điểm',
      items: [
        'Xác định danh mục cải tạo theo mức ưu tiên',
        'Phát triển concept nội thất và trải nghiệm',
        'Rà soát công năng cùng luồng vận hành',
        'Đề xuất vật liệu bền vững và dễ bảo trì',
        'Lập lộ trình thi công giảm gián đoạn kinh doanh',
      ],
    },
    {
      tabLabel: 'Tái định vị toàn diện',
      title: 'Tái Định Vị Toàn Diện & Tái Ra Mắt',
      text: 'Dành cho tài sản cần một hướng đi mới về phân khúc, sản phẩm, thương hiệu hoặc mô hình khai thác để mở ra chu kỳ tăng trưởng tiếp theo.',
      img: 'https://cityhousemore.com/uploads/gallery/gallery-1786613447212-358391.png',
      alt: 'Không gian CityHouse sau khi tái định vị toàn diện',
      items: [
        'Nghiên cứu lại thị trường và khách hàng mục tiêu',
        'Định hình mô hình, sản phẩm và trải nghiệm mới',
        'Xây dựng định vị và nhận diện thương hiệu',
        'Thiết lập chiến lược giá, bán hàng và phân phối',
        'Chuẩn bị vận hành cùng chiến dịch tái ra mắt',
      ],
    },
  ],
  en: [
    {
      tabLabel: 'Quick Optimization',
      title: 'Quick Optimization on Existing Assets',
      text: 'Suitable when the product structure is good but experience, imagery, and commercialization have not reached full potential.',
      img: 'https://cityhousemore.com/images/kimnguyen-sau.webp',
      alt: 'CityHouse space after upgrading',
      items: [
        'Review customer journey and touchpoints',
        'Adjust setup, lighting, and decoration',
        'Standardize content, imagery, and messaging',
        'Restructure pricing and distribution channels',
        'Upgrade key service standards',
      ],
    },
    {
      tabLabel: 'Key Renovation',
      title: 'Priority-based Key Renovation',
      text: 'Focus resources on areas and categories that directly impact perception, pricing capability, and operational efficiency.',
      img: 'https://cityhousemore.com/uploads/gallery/gallery-1784272224094-150091.webp',
      alt: 'CityHouse project space for key renovation',
      items: [
        'Determine renovation portfolio by priority',
        'Develop interior concept and experience',
        'Review functions and operational flow',
        'Propose sustainable and easy-to-maintain materials',
        'Create a construction roadmap to minimize disruption',
      ],
    },
    {
      tabLabel: 'Full Repositioning',
      title: 'Comprehensive Repositioning & Relaunch',
      text: 'For assets needing a new direction in segment, product, brand, or operational model to unlock the next growth cycle.',
      img: 'https://cityhousemore.com/uploads/gallery/gallery-1782188135493-691986.webp',
      alt: 'CityHouse comprehensive repositioning space',
      items: [
        'Re-research market and target customers',
        'Shape new model, product, and experience',
        'Build brand positioning and identity',
        'Establish pricing, sales, and distribution strategy',
        'Prepare operations and relaunch campaign',
      ],
    },
  ],
};

const PRIORITY_MATRIX = {
  vi: [
    { item: 'Trải nghiệm phòng', impact: 92, urgency: 'Cao', priority: 'Phải làm' },
    { item: 'Sảnh & điểm chạm', impact: 78, urgency: 'Trung bình', priority: 'Nên làm' },
    { item: 'Nhận diện thương hiệu', impact: 84, urgency: 'Cao', priority: 'Phải làm' },
    { item: 'Nội dung & hình ảnh bán', impact: 88, urgency: 'Cao', priority: 'Làm nhanh' },
    { item: 'Tiện ích bổ sung', impact: 58, urgency: 'Thấp', priority: 'Giai đoạn 2' },
    { item: 'Hệ thống vận hành', impact: 80, urgency: 'Cao', priority: 'Phải làm' },
  ],
  en: [
    { item: 'Room Experience', impact: 92, urgency: 'High', priority: 'Must do' },
    { item: 'Lobby & Touchpoints', impact: 78, urgency: 'Medium', priority: 'Should do' },
    { item: 'Brand Identity', impact: 84, urgency: 'High', priority: 'Must do' },
    { item: 'Content & Visuals', impact: 88, urgency: 'High', priority: 'Quick Win' },
    { item: 'Additional Amenities', impact: 58, urgency: 'Low', priority: 'Phase 2' },
    { item: 'Operating System', impact: 80, urgency: 'High', priority: 'Must do' },
  ],
};

const ROADMAP_STEPS = {
  vi: [
    {
      num: '01',
      title: 'Tiếp nhận mục tiêu',
      desc: 'Làm rõ kỳ vọng hiệu suất, giới hạn vốn, thời gian và chiến lược sở hữu.',
    },
    {
      num: '02',
      title: 'Khảo sát & chẩn đoán',
      desc: 'Đánh giá tài sản, dữ liệu kinh doanh, khách hàng và cạnh tranh.',
    },
    {
      num: '03',
      title: 'Xây dựng kịch bản',
      desc: 'So sánh cấp độ can thiệp, chi phí, thời gian và tác động kỳ vọng.',
    },
    {
      num: '04',
      title: 'Phát triển concept',
      desc: 'Định vị, sản phẩm, trải nghiệm, công năng và ngôn ngữ thiết kế.',
    },
    {
      num: '05',
      title: 'Triển khai cải tạo',
      desc: 'Phối hợp thiết kế, kỹ thuật, mua sắm, thi công và kiểm soát chất lượng.',
    },
    {
      num: '06',
      title: 'Chuẩn bị tái ra mắt',
      desc: 'Hoàn thiện thương hiệu, nội dung, giá, phân phối, quy trình và đào tạo.',
    },
    {
      num: '07',
      title: 'Đo lường & tối ưu',
      desc: 'Theo dõi phản hồi, hiệu suất và điều chỉnh sau khi tài sản trở lại thị trường.',
    },
  ],
  en: [
    {
      num: '01',
      title: 'Receive Goals',
      desc: 'Clarify performance expectations, capital limits, time, and ownership strategy.',
    },
    {
      num: '02',
      title: 'Survey & Diagnosis',
      desc: 'Evaluate asset, business data, customers, and competition.',
    },
    {
      num: '03',
      title: 'Build Scenarios',
      desc: 'Compare intervention levels, costs, time, and expected impact.',
    },
    {
      num: '04',
      title: 'Concept Development',
      desc: 'Positioning, product, experience, functions, and design language.',
    },
    {
      num: '05',
      title: 'Renovation Execution',
      desc: 'Coordinate design, technical, procurement, construction, and quality control.',
    },
    {
      num: '06',
      title: 'Relaunch Preparation',
      desc: 'Finalize brand, content, pricing, distribution, processes, and training.',
    },
    {
      num: '07',
      title: 'Measure & Optimize',
      desc: 'Track feedback, performance, and adjust after the asset returns to market.',
    },
  ],
};

export default function ConsultingRenovationPage({ onOpenModal }) {
  const { navigate } = useNavigation();
  const { isEN } = useLanguage();
  const langKey = isEN ? 'en' : 'vi';
  const [activeLevel, setActiveLevel] = useState(0);

  const signs = SIGNS[langKey];
  const mindsetPillars = MINDSET_PILLARS[langKey];
  const diagnosisItems = DIAGNOSIS_ITEMS[langKey];
  const levels = INTERVENTION_LEVELS[langKey];
  const currentLevel = levels[activeLevel];
  const matrixRows = PRIORITY_MATRIX[langKey];
  const roadmapSteps = ROADMAP_STEPS[langKey];

  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const handleCta = () => {
    if (onOpenModal) {
      onOpenModal();
    } else {
      scrollToSection('cai-tao-form');
    }
  };

  return (
    <div className="consulting-renovation-page font-sans bg-[#F4EFEA]">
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
            {isEN ? 'Renovation & Repositioning' : 'Cải tạo & Tái định vị'}
          </span>
        </div>
      </div>

      {/* ── 1. Hero Banner + 3 Signs ── */}
      <section className="inner-hero section-pad relative overflow-hidden bg-[#0F1A41] text-white font-sans">
        <HeroBackground variant="renovation" />
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 text-[#B9887B] text-xs font-bold uppercase tracking-wider mb-5 border border-white/15">
            <span className="w-1.5 h-1.5 rounded-full bg-[#B9887B]"></span>
            {isEN ? 'RENOVATION & PROPERTY REPOSITIONING' : 'CẢI TẠO & TÁI ĐỊNH VỊ BẤT ĐỘNG SẢN'}
          </div>

          <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl lg:text-[52px] text-white font-normal leading-[1.15] tracking-tight max-w-4xl mb-4">
            {isEN ? 'Awaken value.' : 'Đánh thức giá trị.'}<br />
            <span className="text-[#B9887B] font-serif italic">
              {isEN ? 'Open a new growth cycle.' : 'Mở ra một chu kỳ tăng trưởng mới.'}
            </span>
          </h1>

          <p className="lead text-sm sm:text-base md:text-[17px] text-[#F4EFEA]/80 max-w-3xl leading-[1.7] mt-4 font-normal font-sans">
            {isEN
              ? 'CityHouse helps owners re-evaluate their assets across market, product, brand, and operations; thereby determining the right level of intervention to upgrade experience, restore competitiveness, and improve exploitation performance.'
              : 'CityHouse giúp chủ sở hữu nhìn lại tài sản từ thị trường, sản phẩm, thương hiệu và vận hành; từ đó xác định đúng mức độ can thiệp để nâng cấp trải nghiệm, khôi phục sức cạnh tranh và cải thiện hiệu suất khai thác.'}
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
              <span>{isEN ? 'BOOK ASSET EVALUATION' : 'ĐĂNG KÝ ĐÁNH GIÁ TÀI SẢN'}</span>
              <ArrowUpRight size={16} />
            </button>
            <button
              onClick={() => scrollToSection('ba-cap-do')}
              className="inline-flex items-center gap-2 px-6 py-3.5 text-xs font-bold uppercase tracking-[0.15em] border border-white/30 text-white hover:border-[#B9887B] hover:text-[#B9887B] transition-all rounded-full font-sans cursor-pointer"
            >
              <span>{isEN ? 'EXPLORE SOLUTIONS' : 'KHÁM PHÁ GIẢI PHÁP'}</span>
              <ChevronRight size={16} />
            </button>
          </div>

          {/* 3 Signs Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-10 pt-8 border-t border-white/10">
            {signs.map((s, idx) => {
              const cardTheme = getCardStepTheme(idx, signs.length, { surface: 'dark' });
              return (
                <div
                  key={idx}
                  className={`p-5 rounded-2xl border backdrop-blur-sm transition-all ${cardTheme.card} ${cardTheme.cardHover}`}
                >
                  <div className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#B9887B] mb-2">
                    {s.badge}
                  </div>
                  <h2 className="font-serif text-lg sm:text-xl font-bold text-white mb-2">
                    {s.title}
                  </h2>
                  <p className="text-xs text-white/75 leading-relaxed">
                    {s.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── 2. Asset Regeneration Mindset ── */}
      <section className="py-16 md:py-24 bg-white text-[#0F1A41] border-b border-[#0F1A41]/10">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
            {/* Left Column: Mindset & 4 Core Lenses */}
            <div className="lg:col-span-6 flex flex-col justify-between">
              <div>
                <div className="inline-flex items-center gap-2 font-sans text-[11px] uppercase tracking-[0.2em] text-[#B9887B] font-bold mb-3">
                  <span className="w-1.5 h-1.5 rotate-45 bg-[#B9887B]"></span>
                  {isEN ? 'ASSET REGENERATION MINDSET' : 'TƯ DUY TÁI TẠO TÀI SẢN'}
                </div>
                <h2 className="font-serif text-3xl sm:text-4xl text-[#0F1A41] leading-tight mb-4 font-normal">
                  {isEN ? 'Not every asset needs' : 'Không phải mọi tài sản đều cần'}<br />
                  <span className="italic text-[#B9887B]">
                    {isEN ? 'to be redone from scratch.' : 'làm lại từ đầu.'}
                  </span>
                </h2>
                <p className="text-sm text-[#0F1A41]/75 leading-relaxed font-normal mb-3">
                  {isEN
                    ? 'An effective renovation program begins with accurately identifying the gap between current status and potential. Some assets only need adjustments to products and sales; others need space upgrades, brand changes, or operational model shifts.'
                    : 'Một chương trình cải tạo hiệu quả bắt đầu bằng việc nhận diện chính xác khoảng cách giữa hiện trạng và tiềm năng. Có những tài sản chỉ cần điều chỉnh sản phẩm và cách bán; có những tài sản cần nâng cấp không gian, thay đổi thương hiệu hoặc chuyển đổi mô hình khai thác.'}
                </p>
                <p className="text-sm text-[#0F1A41]/85 leading-relaxed font-medium mb-6">
                  {isEN
                    ? 'CityHouse prioritizes interventions that make the clearest impact on customer experience and commercial efficiency, while controlling investment capital and operational disruption.'
                    : 'CityHouse ưu tiên những can thiệp tạo tác động rõ nhất đến trải nghiệm khách hàng và hiệu quả thương mại, đồng thời kiểm soát vốn đầu tư và thời gian gián đoạn vận hành.'}
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  {mindsetPillars.map((mp, idx) => {
                    const cardTheme = getCardStepTheme(idx, mindsetPillars.length, { surface: 'white' });
                    return (
                      <div
                        key={idx}
                        className={`group p-4 rounded-xl border transition-all duration-300 ${cardTheme.card} ${cardTheme.cardHover}`}
                      >
                        <div className="flex items-start gap-3">
                          <div className={`w-9 h-9 rounded-lg border flex items-center justify-center shrink-0 transition-colors duration-300 ${cardTheme.iconBox}`}>
                            <LuxuryIcon name={mp.icon} size={17} strokeWidth={1.3} />
                          </div>
                          <div>
                            <strong className={`text-xs sm:text-[13px] font-bold ${cardTheme.title} block mb-0.5`}>
                              {mp.title}
                            </strong>
                            <p className={`text-xs ${cardTheme.body} leading-relaxed`}>
                              {mp.desc}
                            </p>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Right Column: Asset Health Check Visual & Philosophy */}
            <div className="lg:col-span-6 flex flex-col justify-between gap-4">
              <div className="relative rounded-2xl overflow-hidden border border-[#0F1A41]/10 shadow-lg bg-[#0F1A41] group aspect-[16/10] min-h-[260px]">
                <img
                  src="https://cityhousemore.com/images/kimnguyen-sau.webp"
                  alt={isEN ? 'CityHouse space after upgrading' : 'Không gian CityHouse sau khi được nâng cấp'}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0F1A41]/85 via-[#0F1A41]/25 to-transparent"></div>

                <div className="absolute top-4 left-4 bg-[#0F1A41]/85 backdrop-blur-md px-3.5 py-1.5 rounded-full border border-white/15 text-white flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#B9887B] animate-pulse"></span>
                  <span className="font-sans text-[10.5px] uppercase tracking-wider font-bold">
                    ASSET HEALTH CHECK
                  </span>
                </div>

                <div className="absolute bottom-4 left-4 right-4 bg-[#0F1A41]/85 backdrop-blur-md border border-white/15 rounded-xl p-4 text-white">
                  <div className="text-[10px] font-bold uppercase tracking-widest text-[#B9887B] mb-1">
                    ASSET HEALTH CHECK
                  </div>
                  <p className="text-xs sm:text-sm text-white/90 font-medium">
                    {isEN
                      ? 'Multi-dimensional diagnosis before determining renovation scope.'
                      : 'Chẩn đoán đa chiều trước khi xác định phạm vi cải tạo.'}
                  </p>
                </div>
              </div>

              <div className="p-5 sm:p-6 rounded-2xl bg-[#0F1A41] text-white border border-[#B9887B]/25 shadow-md flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between gap-2 mb-2.5 pb-2.5 border-b border-white/10">
                    <div className="flex items-center gap-2 text-[#B9887B] text-xs font-bold uppercase tracking-wider">
                      <LuxuryIcon name="palette" size={15} strokeWidth={1.3} />
                      <span>{isEN ? 'CityHouse Renovation Philosophy' : 'Phương châm cải tạo CityHouse'}</span>
                    </div>
                    <span className="text-[10.5px] text-[#B9887B] uppercase tracking-wider font-semibold">
                      {isEN ? 'Architecture & Operations' : 'Kiến trúc & Vận hành'}
                    </span>
                  </div>

                  <p className="font-serif text-xs sm:text-[13px] text-white/90 italic leading-relaxed mb-3.5">
                    {isEN
                      ? '"Prioritizing interventions that deliver the clearest impact on guest experience and commercial yield, while strictly controlling capital expenditure and operational downtime."'
                      : '"Ưu tiên những can thiệp tạo tác động rõ nhất đến trải nghiệm khách hàng và hiệu quả thương mại, đồng thời kiểm soát vốn đầu tư và thời gian gián đoạn vận hành."'}
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-2 border-t border-white/10 text-[11px] text-white/75">
                  <div className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rotate-45 bg-[#B9887B] shrink-0"></span>
                    <span>{isEN ? 'Distinguish symptoms from root causes' : 'Phân biệt triệu chứng với nguyên nhân cốt lõi'}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rotate-45 bg-[#B9887B] shrink-0"></span>
                    <span>{isEN ? 'Control CAPEX & business disruption' : 'Kiểm soát vốn đầu tư & gián đoạn vận hành'}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── 3. Asset Diagnosis ── */}
      <section id="chan-doan" className="py-20 md:py-24 bg-[#F4EFEA] text-[#0F1A41]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <p className="eyebrow eyebrow-accent flex items-center justify-center gap-1.5 mb-3 text-[#B9887B]">
              <span className="w-2 h-2 rounded-full bg-[#B9887B]"></span>
              {isEN ? 'ASSET DIAGNOSIS' : 'CHẨN ĐOÁN TÀI SẢN'}
            </p>
            <h2 className="font-serif text-2xl sm:text-3xl md:text-4xl font-normal text-[#0F1A41] leading-[1.2] tracking-tight mb-3">
              {isEN ? 'Find the right problem' : 'Tìm đúng vấn đề'}<br />
              <em>{isEN ? 'before investing budget.' : 'trước khi đầu tư ngân sách.'}</em>
            </h2>
            <p className="text-sm sm:text-base text-[#0F1A41]/75 leading-relaxed">
              {isEN
                ? 'Evaluate combined business data, actual experience, and product suitability to distinguish symptoms from core causes.'
                : 'Đánh giá kết hợp dữ liệu kinh doanh, trải nghiệm thực tế và mức độ phù hợp của sản phẩm để phân biệt triệu chứng với nguyên nhân cốt lõi.'}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {diagnosisItems.map((item, idx) => {
              const cardTheme = getCardStepTheme(idx, diagnosisItems.length, { surface: 'cream' });
              return (
                <div
                  key={item.num}
                  className={`p-6 sm:p-7 rounded-2xl border transition-all duration-300 flex items-start justify-between gap-4 ${cardTheme.card} ${cardTheme.cardHover}`}
                >
                  <div className="flex items-start gap-4">
                    <span className={`font-serif text-2xl font-bold ${cardTheme.accent} shrink-0`}>
                      {item.num}
                    </span>
                    <div>
                      <h3 className={`font-serif text-lg sm:text-xl font-semibold ${cardTheme.title} mb-1.5`}>
                        {item.title}
                      </h3>
                      <p className={`text-sm ${cardTheme.body} leading-relaxed`}>
                        {item.desc}
                      </p>
                    </div>
                  </div>
                  <span className={`text-[10px] font-bold uppercase tracking-wider px-3 py-1 rounded-full border shrink-0 ${cardTheme.pill}`}>
                    {item.tag}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── 4. Three Levels of Intervention (Interactive Tabs) ── */}
      <section id="ba-cap-do" className="py-20 md:py-28 bg-white text-[#0F1A41] border-t border-[#0F1A41]/10">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
            <div>
              <p className="eyebrow eyebrow-accent flex items-center gap-1.5 mb-3 text-[#B9887B]">
                <span className="w-2 h-2 rounded-full bg-[#B9887B]"></span>
                {isEN ? 'THREE INTERVENTION LEVELS' : 'BA CẤP ĐỘ CAN THIỆP'}
              </p>
              <h2 className="font-serif text-2xl sm:text-3xl md:text-4xl font-normal text-[#0F1A41] leading-[1.2] tracking-tight">
                {isEN ? 'Solutions tailored to how much' : 'Giải pháp theo đúng mức độ'}<br />
                <em>{isEN ? 'the asset needs to change.' : 'tài sản cần thay đổi.'}</em>
              </h2>
            </div>

            <div className="flex flex-wrap gap-2">
              {levels.map((lv, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveLevel(idx)}
                  className={`px-4 py-2.5 rounded-full text-xs font-bold uppercase tracking-wider transition-all cursor-pointer border ${
                    activeLevel === idx
                      ? 'bg-[#0F1A41] text-white border-[#0F1A41] shadow-md'
                      : 'bg-[#FFFEFB] text-[#0F1A41]/75 border-[#0F1A41]/15 hover:border-[#B9887B] hover:text-[#0F1A41]'
                  }`}
                >
                  {lv.tabLabel}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 rounded-2xl overflow-hidden bg-[#FFFEFB] border border-[#0F1A41]/10 shadow-xl">
            <div className="lg:col-span-6 relative aspect-[16/10] lg:aspect-auto lg:h-full lg:min-h-[460px] bg-[#0F1A41] overflow-hidden">
              <img
                src={currentLevel.img}
                alt={currentLevel.alt}
                className="absolute inset-0 w-full h-full object-cover object-center"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0F1A41]/60 via-transparent to-transparent"></div>
              <div className="absolute bottom-5 left-5 bg-[#0F1A41]/85 backdrop-blur-md text-white px-4 py-1.5 rounded-full border border-white/15 text-xs font-bold tracking-widest">
                0{activeLevel + 1} / 03
              </div>
            </div>

            <div className="lg:col-span-6 p-8 sm:p-10 bg-white flex flex-col justify-between">
              <div>
                <div className="text-xs font-bold uppercase tracking-[0.2em] text-[#B9887B] mb-2">
                  0{activeLevel + 1} / 03 · {currentLevel.tabLabel}
                </div>
                <h3 className="font-serif text-2xl sm:text-3xl font-bold text-[#0F1A41] mb-4 leading-snug">
                  {currentLevel.title}
                </h3>
                <p className="text-sm text-[#0F1A41]/75 leading-relaxed mb-6 font-normal">
                  {currentLevel.text}
                </p>

                <div className="space-y-3 pt-5 border-t border-[#0F1A41]/10 mb-8">
                  {currentLevel.items.map((pt, pIdx) => (
                    <div key={pIdx} className="flex items-start gap-2.5 text-xs sm:text-sm text-[#0F1A41]/85">
                      <LuxuryCheckBadge size="sm" className="mt-0.5" />
                      <span className="leading-relaxed">{pt}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <button
                  onClick={() => scrollToSection('cai-tao-form')}
                  className="inline-flex items-center gap-2 px-6 py-3 text-xs font-bold uppercase tracking-[0.15em] rounded-full bg-[#0F1A41] text-white hover:bg-[#B9887B] transition-colors cursor-pointer"
                >
                  <span>{isEN ? 'Get preliminary proposal' : 'Nhận đề xuất sơ bộ'}</span>
                  <ArrowUpRight size={15} />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── 5. Investment Priority Matrix ── */}
      <section className="py-20 md:py-24 bg-[#0A1128] text-white border-t border-white/10">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-5">
              <p className="eyebrow eyebrow-accent flex items-center gap-1.5 mb-3 text-[#B9887B]">
                <span className="w-2 h-2 rounded-full bg-[#B9887B]"></span>
                {isEN ? 'INVESTMENT PRIORITY MATRIX' : 'MA TRẬN ƯU TIÊN ĐẦU TƯ'}
              </p>
              <h2 className="font-serif text-2xl sm:text-3xl md:text-4xl font-normal text-white leading-[1.2] tracking-tight mb-4">
                {isEN ? 'Budget aligned with' : 'Ngân sách đi cùng'}<br />
                <em>{isEN ? 'expected impact.' : 'tác động kỳ vọng.'}</em>
              </h2>
              <p className="text-sm sm:text-base text-white/75 leading-relaxed mb-6">
                {isEN
                  ? "Renovation categories are ranked by impact on revenue, experience, operational risk, and feasibility. Investors have a basis to choose 'must-do', 'should-do', and 'can-do-later' items."
                  : 'Danh mục cải tạo được xếp hạng theo tác động đến doanh thu, trải nghiệm, rủi ro vận hành và khả năng triển khai. Chủ đầu tư có cơ sở lựa chọn hạng mục “phải làm”, “nên làm” và “có thể làm sau”.'}
              </p>

              <div className="p-4 rounded-xl bg-white/[0.05] border border-[#B9887B]/35 text-xs text-white/80 leading-relaxed">
                {isEN
                  ? 'The priority levels shown are illustrative. Actual conclusions must be based on technical surveys and data for each specific asset.'
                  : 'Các mức ưu tiên bên cạnh chỉ minh họa phương pháp. Kết luận thực tế cần dựa trên khảo sát kỹ thuật và dữ liệu của từng tài sản.'}
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="rounded-2xl bg-white/[0.04] border border-white/15 overflow-x-auto no-scrollbar">
                <div className="min-w-[540px]">
                  <div className="grid grid-cols-12 gap-3 px-5 py-3.5 bg-white/[0.06] border-b border-white/10 text-[10px] font-bold uppercase tracking-wider text-[#B9887B]">
                    <span className="col-span-4">{isEN ? 'Item' : 'Hạng mục'}</span>
                    <span className="col-span-3">{isEN ? 'Impact' : 'Tác động'}</span>
                    <span className="col-span-2">{isEN ? 'Urgency' : 'Độ gấp'}</span>
                    <span className="col-span-3 text-right">{isEN ? 'Priority' : 'Ưu tiên'}</span>
                  </div>

                  <div className="divide-y divide-white/10">
                    {matrixRows.map((row, idx) => (
                      <div key={idx} className="grid grid-cols-12 gap-3 px-5 py-4 items-center text-xs">
                        <strong className="col-span-4 font-semibold text-white">{row.item}</strong>
                        <div className="col-span-3">
                          <div className="h-2 w-full rounded-full bg-white/10 overflow-hidden">
                            <div
                              className="h-full rounded-full bg-[#B9887B]"
                              style={{ width: `${row.impact}%` }}
                            />
                          </div>
                        </div>
                        <span className="col-span-2 text-white/75">{row.urgency}</span>
                        <div className="col-span-3 text-right">
                          <span className="inline-block text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-white/10 text-[#B9887B] border border-white/10">
                            {row.priority}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── 6. Transformation Roadmap (7 Steps) ── */}
      <section className="py-20 md:py-28 bg-[#F4EFEA] text-[#0F1A41]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <p className="eyebrow eyebrow-accent flex items-center justify-center gap-1.5 mb-3 text-[#B9887B]">
              <span className="w-2 h-2 rounded-full bg-[#B9887B]"></span>
              {isEN ? 'TRANSFORMATION ROADMAP' : 'LỘ TRÌNH CHUYỂN ĐỔI'}
            </p>
            <h2 className="font-serif text-2xl sm:text-3xl md:text-4xl font-normal text-[#0F1A41] leading-[1.2] tracking-tight mb-3">
              {isEN ? 'A clear plan from' : 'Một kế hoạch rõ ràng'}<br />
              <em>{isEN ? 'diagnosis to relaunch.' : 'từ chẩn đoán đến tái ra mắt.'}</em>
            </h2>
            <p className="text-sm sm:text-base text-[#0F1A41]/75 leading-relaxed">
              {isEN
                ? 'Each phase has decision criteria, handover documents, and coordination points, helping to limit late changes and control business disruption.'
                : 'Từng giai đoạn đều có tiêu chí ra quyết định, hồ sơ bàn giao và đầu mối phối hợp, giúp hạn chế thay đổi muộn và kiểm soát gián đoạn kinh doanh.'}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {roadmapSteps.map((st, idx) => {
              const cardTheme = getCardStepTheme(idx, roadmapSteps.length, { surface: 'cream' });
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

      {/* ── 7. Case Study: VIBE Abora ── */}
      <section className="py-20 md:py-28 bg-white text-[#0F1A41] border-t border-[#0F1A41]/10">
        <div className="max-w-7xl mx-auto px-6">
          <div className="max-w-3xl mx-auto text-center mb-16">
            <p className="eyebrow eyebrow-accent flex items-center justify-center gap-1.5 mb-3 text-[#B9887B]">
              <span className="w-2 h-2 rounded-full bg-[#B9887B]"></span>
              {isEN ? 'FEATURED CASE STUDY' : 'CASE STUDY ĐIỂN HÌNH'}
            </p>
            <h2 className="font-serif text-2xl sm:text-3xl md:text-4xl font-normal text-[#0F1A41] leading-[1.2] tracking-tight">
              {isEN ? 'Reviving VIBE Abora District 3' : 'Hồi sinh VIBE Abora Quận 3'}<br />
              <em>{isEN ? '+60% room rate in 50 days' : 'tăng 60% giá phòng sau 50 ngày'}</em>
            </h2>
            <p className="text-sm sm:text-base text-[#0F1A41]/75 mt-3 leading-relaxed">
              {isEN
                ? 'A legacy 6-story building previously operating as low-cost rentals with over 40% vacancy. CityHouse advised on comprehensive restructuring into a contemporary Wabi-sabi boutique residence.'
                : 'Tòa nhà cũ 6 tầng trước đây hoạt động theo mô hình phòng trọ giá rẻ, tỷ lệ trống buồng phòng trên 40%. CityHouse đã tư vấn tái cấu trúc toàn diện thành chuỗi boutique phong cách Wabi-sabi đương đại.'}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
            <div className="p-6 rounded-2xl bg-[#F4EFEA] border border-[#0F1A41]/5">
              <div className="font-serif text-4xl font-bold text-[#B9887B] mb-2">
                {isEN ? '50 Days' : '50 Ngày'}
              </div>
              <div className="text-xs font-bold text-[#0F1A41] uppercase">
                {isEN ? 'Completion Timeline' : 'Thời Gian Hoàn Thiện'}
              </div>
              <p className="text-[11px] text-[#0F1A41]/60 mt-1">
                {isEN ? 'Turnkey itemized BOQ fit-out with zero overruns' : 'Thi công trọn gói bóc tách BOQ không phát sinh chi phí'}
              </p>
            </div>
            <div className="p-6 rounded-2xl bg-[#F4EFEA] border border-[#0F1A41]/5">
              <div className="font-serif text-4xl font-bold text-[#B9887B] mb-2">+62%</div>
              <div className="text-xs font-bold text-[#0F1A41] uppercase">
                {isEN ? 'Room Rate Growth' : 'Tăng Trưởng Giá Thuê'}
              </div>
              <p className="text-[11px] text-[#0F1A41]/60 mt-1">
                {isEN ? 'Repositioned to capture international & corporate guests' : 'Từ 8 triệu/tháng lên 13 triệu/tháng cho tệp khách FDI'}
              </p>
            </div>
            <div className="p-6 rounded-2xl bg-[#F4EFEA] border border-[#0F1A41]/5">
              <div className="font-serif text-4xl font-bold text-[#B9887B] mb-2">97%</div>
              <div className="text-xs font-bold text-[#0F1A41] uppercase">
                {isEN ? 'Year-Round Occupancy' : 'Công Suất Phòng Quanh Năm'}
              </div>
              <p className="text-[11px] text-[#0F1A41]/60 mt-1">
                {isEN ? 'Consistent demand across OTA channels and expats' : 'Lấp đầy liên tục qua 8 kênh OTA và khách chuyên gia'}
              </p>
            </div>
          </div>

          <div className="text-center mt-10">
            <button
              onClick={() => navigate('/danh-muc-tai-san')}
              className="text-xs font-bold uppercase tracking-wider text-[#0F1A41] hover:text-[#B9887B] transition-colors inline-flex items-center gap-1 cursor-pointer"
            >
              <span>{isEN ? `View all ${SYSTEM_METRICS.properties} properties` : `Xem toàn bộ ${SYSTEM_METRICS.properties} dự án`}</span>
              <ArrowUpRight size={14} />
            </button>
          </div>
        </div>
      </section>

      {/* ── 8. Dedicated Booking Form ── */}
      <section id="cai-tao-form" className="py-20 md:py-28 bg-[#F4EFEA] text-[#0F1A41]">
        <div className="max-w-5xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-5">
              <p className="eyebrow eyebrow-accent flex items-center gap-1.5 mb-3 text-[#B9887B]">
                <span className="w-2 h-2 rounded-full bg-[#B9887B]"></span>
                {isEN ? 'START WITH A DIAGNOSIS' : 'BẮT ĐẦU BẰNG MỘT CUỘC CHẨN ĐOÁN'}
              </p>
              <h2 className="font-serif text-2xl sm:text-3xl md:text-4xl font-normal text-[#0F1A41] leading-[1.2] tracking-tight mb-4">
                {isEN ? 'Does your asset need' : 'Tài sản của bạn đang cần'}<br />
                <em>{isEN ? 'optimization, renovation, or repositioning?' : 'tối ưu, cải tạo hay tái định vị?'}</em>
              </h2>
              <p className="text-sm text-[#0F1A41]/75 leading-relaxed mb-6 font-normal">
                {isEN
                  ? 'Share current status, operating data, and goals. CityHouse will contact you to determine the appropriate evaluation scope.'
                  : 'Chia sẻ hiện trạng, dữ liệu vận hành và mục tiêu. CityHouse sẽ liên hệ để xác định phạm vi đánh giá phù hợp.'}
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
                      ? 'CityHouse commits to keeping shared asset information and operating data strictly confidential.'
                      : 'CityHouse cam kết bảo mật thông tin tài sản và dữ liệu vận hành được chia sẻ.'}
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
                title={isEN ? 'BOOK ASSET EVALUATION' : 'ĐẶT LỊCH ĐÁNH GIÁ'}
                subtitle={
                  isEN
                    ? 'Share your property status, operating data, and goals to determine the appropriate evaluation scope.'
                    : 'Chia sẻ hiện trạng, dữ liệu vận hành và mục tiêu để xác định phạm vi đánh giá phù hợp.'
                }
                submitLabel={isEN ? 'BOOK EVALUATION' : 'ĐĂNG KÝ ĐÁNH GIÁ TÀI SẢN'}
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
