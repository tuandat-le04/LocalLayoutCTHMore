import React, { useEffect, useState } from 'react';
import PageHero from '../components/PageHero.jsx';
import HeroStatsStrip from '../components/common/HeroStatsStrip.jsx';
import LuxuryIcon, { LuxuryCheckBadge } from '../components/common/LuxuryIcon.jsx';
import {
  ArrowUpRight,
  ChevronRight,
  Phone,
  Mail,
  MapPin,
} from 'lucide-react';
import { useNavigation } from '../context/NavigationContext.jsx';
import { useLanguage } from '../context/LanguageContext.jsx';
import ContactForm from '../components/ContactForm.jsx';
import { COMPANY_INFO, SYSTEM_METRICS } from '../data/siteConfig.js';

const CONSULTING_PILLARS = [
  {
    code: "01",
    id: "tu-van-dau-tu",
    path: "/tu-van/dau-tu",
    pillarName: "TRỤ CỘT 01",
    serviceTitle: "Tư vấn Đầu tư",
    subtitle: "Xác lập nền móng vững chắc ngay từ quyết định đầu tư ban đầu",
    image: "https://cityhousemore.com/uploads/gallery/gallery-1782203499266-983125.webp",
    badge: "GIAI ĐOẠN KHỞI TẠO",
    metricValue: "12 – 15%",
    metricLabel: "ROI Dự phóng / Năm",
    metricHighlight: "Tiết kiệm 20 – 30% tổng suất đầu tư (CAPEX)",
    targetAsset: "Quỹ đất trống, nhà phố chuyển đổi, tòa nhà xây mới hoặc chuẩn bị xin phép",
    desc: "Đồng hành cùng Chủ đầu tư từ ý tưởng sơ khởi: khảo sát thực địa kỹ lưỡng, tối ưu hóa cơ cấu buồng phòng và thiết lập bài toán tài chính hoàn vốn nhanh nhất ngay từ bản vẽ thiết kế đầu tiên.",
    deliverable: "Báo cáo Thẩm định Khả thi (FS) · Bản vẽ Cơ cấu Phòng · Dự phóng Dòng tiền 10 Năm · Kế hoạch Vốn & Điểm Hòa Vốn (BEP)",
    items: [
      {
        stepNum: "01",
        title: "Khảo sát Địa bàn & Cung - Cầu",
        desc: "Đo lường dung lượng thị trường, phân tích nhân khẩu học và đối thủ cạnh tranh trực tiếp trong bán kính 3km."
      },
      {
        stepNum: "02",
        title: "Cơ cấu Diện tích & Tiện ích",
        desc: "Hoạch định tỷ lệ phòng thông minh, tăng thêm 15 – 20% diện tích thương phẩm khai thác cho Chủ sở hữu."
      },
      {
        stepNum: "03",
        title: "Mô hình Tài chính & Điểm hòa vốn",
        desc: "Tính toán chi tiết CAPEX, OPEX, dự phóng dòng tiền thu chi 10 năm và điểm hòa vốn theo từng kịch bản thị trường."
      },
      {
        stepNum: "04",
        title: "Pháp lý Lưu trú & Chuẩn PCCC",
        desc: "Thẩm định quy chuẩn nghiệm thu PCCC hiện hành, hỗ trợ hoàn thiện hồ sơ cấp phép kinh doanh khách sạn & căn hộ dịch vụ."
      }
    ]
  },
  {
    code: "02",
    id: "tu-van-cai-tao",
    path: "/tu-van/cai-tao",
    pillarName: "TRỤ CỘT 02",
    serviceTitle: "Tư vấn Nâng cấp",
    subtitle: "Hồi sinh tài sản xuống cấp, nhân đôi giá trị khai thác thương mại",
    image: "https://cityhousemore.com/uploads/gallery/gallery-1782202629642-67015.webp",
    badge: "GIAI ĐOẠN NÂNG CẤP",
    metricValue: "45%",
    metricLabel: "Tăng Trưởng Doanh Thu",
    metricHighlight: "Hiệu quả ghi nhận sau 6 tháng triển khai vận hành",
    targetAsset: "Tòa nhà cũ, khách sạn kinh doanh sa sút, tỷ lệ trống cao, xuống cấp trang thiết bị",
    desc: "Hồi sinh tòa nhà xuống cấp qua thiết kế nội thất đương đại và tái định vị thương hiệu, tận dụng tối đa kết cấu có sẵn để tiếp cận tệp khách quốc tế và chuyên gia sẵn sàng chi trả cao.",
    deliverable: "Thiết kế Concept 3D Boutique · Dự toán Thi công Bóc tách (BOQ) · Kế hoạch Ra mắt & Chiến dịch Đẩy bán 85% Tháng Đầu",
    items: [
      {
        stepNum: "01",
        title: "Thẩm định Hiện trạng & Hệ MEP",
        desc: "Rà soát toàn diện kết cấu chịu lực, hạ tầng điện nước, thoát nước, PCCC và đánh giá độ hao mòn vật tư."
      },
      {
        stepNum: "02",
        title: "Thiết kế Concept Tối ưu Chi phí",
        desc: "Tận dụng tối đa khung kết cấu có sẵn, phối vật liệu đương đại sang trọng, giảm thiểu đập phá không cần thiết."
      },
      {
        stepNum: "03",
        title: "Tái định vị Phân khúc Khách mục tiêu",
        desc: "Nâng tầm sản phẩm từ phòng trọ / căn hộ bình dân sang chuỗi boutique sang trọng, mở rộng biên độ giá thuê."
      },
      {
        stepNum: "04",
        title: "Chiến dịch Ra mắt & Phủ kín Buồng phòng",
        desc: "Đẩy bán đồng loạt trên 8+ kênh OTA quốc tế kết hợp mạng lưới khách FDI, cam kết phủ kín 85% phòng ngay tháng đầu tiên."
      }
    ]
  },
  {
    code: "03",
    id: "tu-van-mo-hinh",
    path: "/tu-van/mo-hinh",
    pillarName: "TRỤ CỘT 03",
    serviceTitle: "Tư vấn Vận hành",
    subtitle: "Vận hành chuẩn quốc tế, tối đa công suất và bảo toàn tài sản",
    image: "https://cityhousemore.com/uploads/gallery/gallery-1782195854527-583048.webp",
    badge: "GIAI ĐOẠN KHAI THÁC",
    metricValue: "92%",
    metricLabel: "Tỷ Lệ Lấp Đầy",
    metricHighlight: "Tối ưu hóa doanh thu thực tế toàn hệ thống",
    targetAsset: "Tòa nhà mới bàn giao, chủ nhà bận rộn cần đơn vị chuyên nghiệp quản lý toàn diện",
    desc: "Thiết lập bộ máy quản trị 24/7 ứng dụng công nghệ PMS số hóa và định giá động, đảm bảo dòng tiền ổn định qua mọi mùa vụ và giải phóng thời gian cho Chủ đầu tư.",
    deliverable: "Bộ Quy chuẩn SOP Vận hành 5 Sao · Tài khoản Cấu hình PMS Cloud · Mạng lưới Hợp đồng Doanh nghiệp FDI · Báo cáo Đối soát Định kỳ",
    items: [
      {
        stepNum: "01",
        title: "Xây dựng Quy chuẩn SOP Vận hành",
        desc: "Chuyển giao và chuẩn hóa quy trình Lễ tân 24/7, Buồng phòng tiêu chuẩn 5 sao, Kỹ thuật bảo trì và An ninh bảo mật."
      },
      {
        stepNum: "02",
        title: "Thuật toán Định giá Doanh thu Động",
        desc: "Tích hợp công cụ Dynamic Pricing tự động điều chỉnh giá bán theo thuật toán mùa vụ và diễn biến cung - cầu TP.HCM."
      },
      {
        stepNum: "03",
        title: "Kết nối Mạng lưới Khách thuê FDI",
        desc: "Đưa tài sản vào danh mục lưu trú ưu tiên của hơn 120+ tập đoàn đa quốc gia và đối tác lữ hành toàn cầu."
      },
      {
        stepNum: "04",
        title: "Minh bạch Tài chính & Bảo dưỡng Định kỳ",
        desc: "Hệ thống đối soát doanh thu chi tiết vào ngày 5 hàng tháng; quy trình bảo dưỡng kỹ thuật ngăn ngừa sự cố 24/7."
      }
    ]
  }
];

const CONSULTING_PROCESS = [
  {
    step: "01",
    title: "Tiếp nhận & Phân tích",
    duration: "Trong 12 giờ",
    desc: "Chuyên gia tiếp nhận thông tin về vị trí, hiện trạng, quy mô và mục tiêu kỳ vọng của Quý khách qua form hoặc hotline tư vấn."
  },
  {
    step: "02",
    title: "Khảo sát Thực địa",
    duration: "Ngày 1 – 2",
    desc: "Đội ngũ chuyên gia kiến trúc và vận hành trực tiếp đến khảo sát công trình, đo đạc kết cấu, kiểm tra kỹ thuật MEP và đối thủ xung quanh."
  },
  {
    step: "03",
    title: "Báo cáo & Tài chính",
    duration: "Ngày 3 – 5",
    desc: "Lập báo cáo thẩm định chuyên sâu, bản vẽ layout đề xuất, bảng dự phóng dòng tiền chi tiết và kịch bản phân bổ vốn tối ưu."
  },
  {
    step: "04",
    title: "Đề xuất & Ký kết NDA",
    duration: "Ngày 6 – 7",
    desc: "Họp trực tiếp cùng Chủ sở hữu để phân tích từng chỉ số, cam kết bảo mật 100% dữ liệu tài sản và thống nhất lộ trình triển khai."
  }
];

export default function ConsultationPage({ onOpenModal }) {
  const { currentPath, navigate } = useNavigation();
  const { isEN } = useLanguage();
  const [activePillar, setActivePillar] = useState(0);

  useEffect(() => {
    let targetId = '';
    if (currentPath === '/tu-van/dau-tu') {
      setActivePillar(0);
      targetId = 'goi-tu-van';
    } else if (currentPath === '/tu-van/cai-tao') {
      setActivePillar(1);
      targetId = 'goi-tu-van';
    } else if (currentPath === '/tu-van/mo-hinh') {
      setActivePillar(2);
      targetId = 'goi-tu-van';
    } else if (window.location.hash) {
      targetId = window.location.hash.replace('#', '');
    }

    if (targetId) {
      setTimeout(() => {
        const el = document.getElementById(targetId);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, 150);
    }
  }, [currentPath]);

  const currentPillar = CONSULTING_PILLARS[activePillar];

  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleConsultCta = (serviceCode) => {
    if (onOpenModal) {
      onOpenModal();
    } else {
      scrollToSection('consultation-booking');
    }
  };

  const heroMetrics = [
    {
      id: 'properties',
      value: SYSTEM_METRICS.properties,
      label: isEN ? 'Operational Buildings' : 'Tòa nhà đang vận hành',
    },
    {
      id: 'roi',
      value: '12–15%',
      label: isEN ? 'Projected Annual ROI' : 'Tỷ suất hoàn vốn / năm',
    },
    {
      id: 'survey',
      value: isEN ? '48 Hrs' : '48 Giờ',
      label: isEN ? 'On-Site Feasibility Survey' : 'Thẩm định thực địa tận nơi',
    },
  ];

  return (
    <div className="consultation-page font-sans bg-[#F4EFEA]">
      {/* ── 1. Page Hero Banner ── */}
      <PageHero
        variant="advisory"
        eyebrow={isEN ? 'SPECIALIZED STRATEGIC ADVISORY — CITYHOUSE MORE' : 'DỊCH VỤ TƯ VẤN CHUYÊN SÂU — CITYHOUSE MORE'}
        title={
          isEN ? (
            <>
              Strategic Advisory
              <br />
              for <em>Hospitality &amp; Commercial Asset Owners</em>
            </>
          ) : (
            <>
              Tư vấn chiến lược
              <br />
              cho <em>chủ sở hữu bất động sản lưu{'\u00A0'}trú</em>
            </>
          )
        }
        description={
          isEN
            ? `CityHouse More senior advisors deliver bespoke solutions grounded in real operational data across ${SYSTEM_METRICS.properties} properties throughout Ho Chi Minh City—helping property owners generate cash flow today and compound multi-generational asset value.`
            : `Đội ngũ chuyên gia CityHouse More cung cấp dịch vụ tư vấn dựa trên dữ liệu vận hành thực tế tại ${SYSTEM_METRICS.properties} tòa nhà khắp TP.HCM—giúp Chủ đầu tư tối ưu suất đầu tư, nâng cấp tài sản và thiết lập hệ thống khai thác dòng tiền bền vững.`
        }
        actions={
          <>
            <button
              type="button"
              onClick={() => scrollToSection('consultation-booking')}
              className="font-sans inline-flex items-center justify-center gap-2 px-8 py-3.5 text-xs font-bold uppercase tracking-[0.15em] bg-[#B9887B] text-white hover:bg-[#A37367] rounded-full transition-all shadow-lg cursor-pointer"
            >
              <span>{isEN ? 'REQUEST ADVISORY SESSION' : 'ĐẶT LỊCH TƯ VẤN'}</span>
              <ArrowUpRight size={14} />
            </button>
            <button
              type="button"
              onClick={() => navigate('/tu-van/dau-tu')}
              className="font-sans inline-flex items-center justify-center gap-1.5 px-5 py-3.5 text-xs font-bold uppercase tracking-[0.12em] border border-white/30 text-white hover:border-[#B9887B] hover:text-[#B9887B] rounded-full transition-all cursor-pointer"
            >
              <span>{isEN ? '1. INVESTMENT' : '1. ĐẦU TƯ'}</span>
              <ChevronRight size={13} />
            </button>
            <button
              type="button"
              onClick={() => navigate('/tu-van/cai-tao')}
              className="font-sans inline-flex items-center justify-center gap-1.5 px-5 py-3.5 text-xs font-bold uppercase tracking-[0.12em] border border-white/30 text-white hover:border-[#B9887B] hover:text-[#B9887B] rounded-full transition-all cursor-pointer"
            >
              <span>{isEN ? '2. UPGRADE' : '2. NÂNG CẤP'}</span>
              <ChevronRight size={13} />
            </button>
            <button
              type="button"
              onClick={() => navigate('/tu-van/mo-hinh')}
              className="font-sans inline-flex items-center justify-center gap-1.5 px-5 py-3.5 text-xs font-bold uppercase tracking-[0.12em] border border-white/30 text-white hover:border-[#B9887B] hover:text-[#B9887B] rounded-full transition-all cursor-pointer"
            >
              <span>{isEN ? '3. OPERATIONS' : '3. VẬN HÀNH'}</span>
              <ChevronRight size={13} />
            </button>
          </>
        }
      >
        <HeroStatsStrip
          items={heroMetrics}
          variant="dark"
          className="mt-10 max-w-2xl"
          ariaLabel={isEN ? 'Advisory credibility metrics' : 'Chỉ số năng lực tư vấn'}
        />
      </PageHero>

      {/* ── 3. 3 Core Strategic Consulting Pillars (Interactive Tabs matching other consulting pages) ── */}
      <section id="goi-tu-van" className="scroll-mt-28 py-14 md:py-20 text-[#0F1A41]">
        <div className="max-w-[1300px] mx-auto px-6 md:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 md:gap-6 mb-7 md:mb-10">
            <div>
              <p className="eyebrow eyebrow-accent flex items-center gap-1.5 mb-3 text-[#B9887B]">
                <span className="w-2 h-2 rounded-full bg-[#B9887B]"></span>
                {isEN ? 'SPECIALIZED ADVISORY SYSTEM' : 'HỆ THỐNG GÓI TƯ VẤN CHUYÊN SÂU'}
              </p>
              <h2 className="font-serif text-2xl sm:text-3xl md:text-4xl font-normal text-[#0F1A41] leading-[1.2] tracking-tight">
                {isEN ? 'Comprehensive advisory' : 'Tư vấn toàn diện'}<br />
                <em>{isEN ? 'for every asset lifecycle stage.' : 'theo từng giai đoạn của bất động sản.'}</em>
              </h2>
            </div>

            {/* Interactive Tab Buttons */}
            <div className="flex flex-wrap gap-2">
              {CONSULTING_PILLARS.map((p, idx) => (
                <button
                  key={p.code}
                  type="button"
                  onClick={() => setActivePillar(idx)}
                  className={`px-5 py-2.5 rounded-full text-xs font-bold uppercase tracking-wider transition-all cursor-pointer border ${
                    activePillar === idx
                      ? 'bg-[#0F1A41] text-white border-[#0F1A41] shadow-md'
                      : 'bg-white text-[#0F1A41]/75 border-[#0F1A41]/15 hover:border-[#B9887B] hover:text-[#0F1A41]'
                  }`}
                >
                  {p.code}. {p.serviceTitle}
                </button>
              ))}
            </div>
          </div>

          {/* Active Pillar Card — Roomy min-height so all 3 tabs share uniform scale without clipping CTA */}
          <div className="grid grid-cols-1 lg:grid-cols-12 lg:min-h-[650px] rounded-2xl overflow-hidden bg-white border border-[#0F1A41]/10 shadow-xl">
            <div className="lg:col-span-6 relative overflow-hidden aspect-[16/10] lg:aspect-auto lg:h-full lg:min-h-[650px] bg-[#0F1A41]">
              <img
                src={currentPillar.image}
                alt={currentPillar.serviceTitle}
                className="absolute inset-0 w-full h-full object-cover object-center transition-opacity duration-300"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0F1A41]/60 via-transparent to-transparent"></div>
              <div className="absolute bottom-5 left-5 bg-[#0F1A41]/85 backdrop-blur-md text-white px-4 py-1.5 rounded-full border border-white/15 text-xs font-bold tracking-widest">
                0{activePillar + 1} / 03
              </div>
            </div>

            <div className="lg:col-span-6 p-8 sm:p-10 lg:p-12 flex flex-col justify-between">
              <div>
                <div className="text-xs font-bold uppercase tracking-[0.2em] text-[#B9887B] mb-2">
                  0{activePillar + 1} / 03 · {currentPillar.pillarName}
                </div>
                <h3 className="font-serif text-2xl sm:text-3xl font-bold text-[#0F1A41] mb-2 leading-snug">
                  {currentPillar.serviceTitle}
                </h3>
                <p className="text-sm text-[#8A5A3D] font-semibold mb-3 lg:min-h-[2.75rem]">
                  {currentPillar.subtitle}
                </p>
                <p className="text-sm text-[#0F1A41]/75 leading-relaxed mb-6 font-normal lg:min-h-[4.25rem]">
                  {currentPillar.desc}
                </p>

                <div className="space-y-3 pt-5 border-t border-[#0F1A41]/10 mb-8">
                  {currentPillar.items.map((item, idx) => (
                    <div key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-[#0F1A41]/85">
                      <LuxuryCheckBadge size="sm" className="mt-0.5" />
                      <span className="leading-relaxed">
                        <strong className="font-semibold text-[#0F1A41]">{item.title}:</strong> {item.desc}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => navigate(currentPillar.path)}
                  className="inline-flex items-center gap-2 px-6 py-3 text-xs font-bold uppercase tracking-[0.15em] rounded-full bg-[#0F1A41] text-white hover:bg-[#B9887B] transition-colors cursor-pointer"
                >
                  <span>{isEN ? `EXPLORE ${currentPillar.serviceTitle}` : `XEM CHI TIẾT ${currentPillar.serviceTitle}`}</span>
                  <ArrowUpRight size={15} />
                </button>
                <button
                  type="button"
                  onClick={() => handleConsultCta(currentPillar.code)}
                  className="inline-flex items-center gap-1.5 px-5 py-3 text-xs font-semibold uppercase tracking-wider text-[#0F1A41] hover:text-[#B9887B] transition-colors cursor-pointer border border-[#0F1A41]/15 hover:border-[#B9887B] rounded-full"
                >
                  <span>{isEN ? 'Request this package' : 'Đăng ký tư vấn gói này'}</span>
                  <ChevronRight size={13} />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── 4. Standard 4-Step Consultation Workflow ── */}
      <section className="py-20 md:py-28 bg-[#0F1A41] text-white border-t border-white/10">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <p className="eyebrow eyebrow-accent flex items-center justify-center gap-1.5 mb-3 text-[#B9887B]">
              <span className="w-2 h-2 rounded-full bg-[#B9887B]"></span>
              QUY TRÌNH TIẾP NHẬN TƯ VẤN 4 BƯỚC
            </p>
            <h2 className="font-serif text-2xl sm:text-3xl md:text-4xl font-normal text-white leading-[1.2] tracking-tight">
              Minh bạch, chuẩn xác<br />
              <em>và đồng hành xuyên suốt vòng đời tài sản</em>
            </h2>
            <p className="text-sm sm:text-base text-white/75 mt-3 leading-relaxed">
              Mỗi dự án tư vấn đều tuân thủ nguyên tắc khách quan, dựa trên dữ liệu thật và khảo sát hiện trường chuẩn mực.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {CONSULTING_PROCESS.map((step, idx) => {
              const isDarkStep = idx % 2 === 0; // Đậm - Nhạt - Đậm - Nhạt cùng một tone Navy
              return (
                <div
                  key={step.step}
                  className={`p-6 rounded-2xl border transition-all flex flex-col justify-between group hover:border-[#B9887B] hover:shadow-xl text-white ${
                    isDarkStep
                      ? 'bg-gradient-to-br from-[#162350] via-[#131F47] to-[#101B3F] border-white/15'
                      : 'bg-gradient-to-br from-[#2B4392] via-[#253B82] to-[#1F3270] border-white/25'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <span className="font-serif text-3xl font-bold text-[#B9887B]">
                        {step.step}
                      </span>
                      <span
                        className={`text-[10px] font-sans px-2.5 py-1 rounded-full font-semibold border ${
                          isDarkStep
                            ? 'bg-white/10 text-white/85 border-white/15'
                            : 'bg-white/15 text-white border-white/25'
                        }`}
                      >
                        {step.duration}
                      </span>
                    </div>
                    <h3 className="font-serif text-lg sm:text-xl font-semibold mb-2 leading-snug transition-colors text-white group-hover:text-[#EAB2A2]">
                      {step.title}
                    </h3>
                  </div>
                  <p
                    className={`text-sm leading-relaxed mt-3 ${
                      isDarkStep ? 'text-white/80' : 'text-white/90'
                    }`}
                  >
                    {step.desc}
                  </p>
                </div>
              );
            })}
          </div>

          <div className="mt-12 p-6 rounded-2xl bg-[#1C2D6B] border border-[#B9887B]/30 flex flex-col md:flex-row items-center justify-between gap-6 max-w-4xl mx-auto">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-[#B9887B]/20 border border-[#B9887B]/40 flex items-center justify-center text-[#B9887B] shrink-0">
                <LuxuryIcon name="shieldCheck" size={24} strokeWidth={1.4} />
              </div>
              <div>
                <h4 className="font-serif text-base font-bold text-white">Cam kết Thỏa thuận Bảo mật Thông tin (NDA)</h4>
                <p className="text-xs text-white/75 mt-0.5">Mọi thông tin về mặt bằng, số liệu kinh doanh và định vị tài sản của Quý khách đều được bảo mật tuyệt đối.</p>
              </div>
            </div>
            <a
              href="tel:0878253545"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-bold uppercase tracking-wider text-white border border-[#B9887B] hover:bg-[#B9887B] transition-all whitespace-nowrap"
            >
              <Phone size={14} className="text-[#B9887B]" />
              <span>Hotline: 0878 253 545</span>
            </a>
          </div>
        </div>
      </section>

      {/* ── 5. Dedicated Interactive Consultation Booking Form ── */}
      <section id="consultation-booking" className="scroll-mt-28 py-20 md:py-28 bg-[#F4EFEA] text-[#0F1A41] border-t border-[#0F1A41]/10">
        <div className="max-w-[1300px] mx-auto px-6 md:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            {/* Left Column: Context & Guarantees */}
            <div className="lg:col-span-5">
              <p className="font-sans text-[11px] font-bold uppercase tracking-[0.2em] text-[#8A5A3D] mb-3 flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-[#B9887B]"></span>
                <span>{isEN ? 'SCHEDULE A DIRECT CONSULTATION' : 'ĐẶT LỊCH LÀM VIỆC TRỰC TIẾP'}</span>
              </p>
              <h2 className="font-serif text-2xl sm:text-3xl md:text-4xl font-normal text-[#0F1A41] leading-[1.2] tracking-tight mb-4">
                {isEN ? (
                  <>
                    Start with a<br />
                    <em>strategic advisory session</em>
                  </>
                ) : (
                  <>
                    Khởi đầu từ một buổi<br />
                    <em>thảo luận chiến lược</em>
                  </>
                )}
              </h2>
              <p className="text-sm text-[#0F1A41]/75 leading-relaxed mb-6">
                {isEN
                  ? 'A CityHouse More specialist will reach out within 24 hours to understand your property goals and arrange an on-site feasibility survey.'
                  : 'Chuyên gia của CityHouse More sẽ liên hệ lại trong vòng 24 giờ để lắng nghe nhu cầu cụ thể và sắp xếp lịch thẩm định thực địa trực tiếp tại công trình.'}
              </p>

              <div className="flex flex-col gap-3.5 mb-8 text-xs text-[#0F1A41]/85">
                <div className="flex items-center gap-3">
                  <LuxuryCheckBadge size="sm" />
                  <span>
                    {isEN
                      ? 'Preliminary asset condition & cash-flow potential assessment'
                      : 'Đánh giá sơ bộ hiện trạng & tiềm năng dòng tiền'}
                  </span>
                </div>
                <div className="flex items-center gap-3">
                  <LuxuryCheckBadge size="sm" />
                  <span>
                    {isEN
                      ? 'Tailored partnership models and tax / legal optimization options'
                      : 'Gợi ý mô hình hợp tác và phương án tối ưu thuế / pháp lý'}
                  </span>
                </div>
                <div className="flex items-center gap-3">
                  <LuxuryCheckBadge size="sm" />
                  <span>
                    {isEN
                      ? '100% complimentary initial feasibility appraisal'
                      : 'Hoàn toàn miễn phí bước thẩm định ban đầu'}
                  </span>
                </div>
              </div>

              {/* Direct Support Info (matching SolutionsPage) */}
              <div className="pt-6 border-t border-[#0F1A41]/12 space-y-2.5 mb-6">
                <div className="text-[11px] font-bold uppercase text-[#8A5A3D] tracking-[0.16em]">
                  {isEN ? 'HEAD OFFICE' : 'VĂN PHÒNG CHÍNH'}
                </div>
                <p className="text-xs text-[#0F1A41]/80 leading-relaxed flex items-start gap-2 font-normal">
                  <MapPin size={14} className="text-[#8A5A3D] shrink-0 mt-0.5" />
                  <span>{isEN ? COMPANY_INFO.address.en : COMPANY_INFO.address.viShort}</span>
                </p>
                <div className="flex flex-col gap-1.5 pt-1">
                  <a
                    href={COMPANY_INFO.hotlineHref}
                    className="text-xs font-bold tracking-wider text-[#0F1A41] hover:text-[#8A5A3D] transition-colors inline-flex items-center gap-2"
                  >
                    <Phone size={14} className="text-[#8A5A3D]" />
                    <span>Hotline: {COMPANY_INFO.hotline}</span>
                  </a>
                  <a
                    href={`mailto:${COMPANY_INFO.email}`}
                    className="text-xs font-medium text-[#0F1A41]/80 hover:text-[#8A5A3D] transition-colors inline-flex items-center gap-2"
                  >
                    <Mail size={14} className="text-[#8A5A3D]" />
                    <span>Email: {COMPANY_INFO.email}</span>
                  </a>
                </div>
              </div>

              {/* Direct Link to Solutions */}
              <div className="p-5 rounded-2xl bg-white border border-[#0F1A41]/10">
                <div className="text-[11px] font-bold uppercase text-[#8A5A3D] tracking-wider mb-1">
                  {isEN ? 'EXPLORE OUR SOLUTIONS ECOSYSTEM?' : 'BẠN CẦN TÌM HIỂU HỆ THỐNG GIẢI PHÁP?'}
                </div>
                <p className="text-xs text-[#0F1A41]/70 mb-3 leading-relaxed">
                  {isEN
                    ? 'View our 3 strategic partnership models (Renovation Investment, Master Lease, and Entrusted Asset Management).'
                    : 'Xem chi tiết 3 mô hình hợp tác chiến lược (Đầu tư cải tạo mới, Thuê khoán trọn gói, Quản lý gia sản ủy thác).'}
                </p>
                <button
                  type="button"
                  onClick={() => navigate('/giai-phap')}
                  className="text-xs font-bold uppercase tracking-wider text-[#0F1A41] hover:text-[#B9887B] transition-colors inline-flex items-center gap-1.5 cursor-pointer"
                >
                  <span>{isEN ? 'Explore Solutions Page' : 'Khám phá Trang Giải Pháp'}</span>
                  <ArrowUpRight size={14} />
                </button>
              </div>
            </div>

            {/* Right Column: Contact Form (synchronized card container with SolutionsPage) */}
            <div className="lg:col-span-7 bg-[#FFFEFB] p-6 sm:p-10 border border-[#0F1A41]/12 rounded-2xl shadow-sm">
              <ContactForm
                title={isEN ? 'REGISTER FOR ADVISORY' : 'ĐĂNG KÝ TƯ VẤN TÀI SẢN CHUYÊN SÂU'}
                subtitle={
                  isEN
                    ? 'Please provide preliminary property details. A CityHouse More specialist will reach out confidentially.'
                    : 'Vui lòng cung cấp thông tin sơ bộ. Chuyên gia CityHouse More sẽ liên hệ bảo mật và trao đổi trực tiếp.'
                }
                submitLabel={isEN ? 'SUBMIT ADVISORY REQUEST' : 'GỬI YÊU CẦU TƯ VẤN NGAY'}
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
