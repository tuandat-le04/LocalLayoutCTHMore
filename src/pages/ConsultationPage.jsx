import React, { useEffect, useState } from 'react';
import PageHero from '../components/PageHero.jsx';
import LuxuryIcon, { LuxuryCheckBadge } from '../components/common/LuxuryIcon.jsx';
import {
  ArrowUpRight,
  ChevronRight,
  Shield,
  TrendingUp,
  Clock,
  Check,
  Percent,
  Calendar,
  Phone,
  FileText,
  Building2,
  Sparkles,
  ShieldCheck,
  CheckCircle2,
  Users,
  Compass,
  Briefcase
} from 'lucide-react';
import { useNavigation } from '../context/NavigationContext.jsx';
import { useLanguage } from '../context/LanguageContext.jsx';
import ContactForm from '../components/ContactForm.jsx';
import { SYSTEM_METRICS } from '../data/siteConfig.js';
import { getCardStepTheme } from '../utils/cardProgression.js';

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
    subtitle: "Vận hành chuẩn mực quốc tế, tối đa hóa công suất và bảo toàn tài sản",
    image: "https://cityhousemore.com/uploads/gallery/gallery-1782195854527-583048.webp",
    badge: "GIAI ĐOẠN KHAI THÁC",
    metricValue: "92%",
    metricLabel: "Tỷ Lệ Lấp Đầy",
    metricHighlight: "Tối ưu hóa doanh thu thực tế toàn hệ thống",
    targetAsset: "Tòa nhà mới bàn giao, chủ nhà bận rộn cần đơn vị chuyên nghiệp quản lý toàn diện",
    desc: "Thiết lập bộ máy quản trị 24/7 ứng dụng công nghệ PMS số hóa và định giá buồng phòng động, đảm bảo dòng tiền đỉnh cao qua mọi mùa vụ và giải phóng hoàn toàn thời gian cho Chủ đầu tư.",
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

  useEffect(() => {
    let targetId = '';
    if (currentPath === '/tu-van/dau-tu') targetId = 'tu-van-dau-tu';
    else if (currentPath === '/tu-van/cai-tao') targetId = 'tu-van-cai-tao';
    else if (currentPath === '/tu-van/mo-hinh') targetId = 'tu-van-mo-hinh';
    else if (window.location.hash) targetId = window.location.hash.replace('#', '');

    if (targetId) {
      setTimeout(() => {
        const el = document.getElementById(targetId);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, 150);
    }
  }, [currentPath]);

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
      >
        {/* Quick Pillar Direct Links */}
        <div className="flex flex-wrap gap-3 mt-8 pt-6 border-t border-white/10 font-sans">
          <button
            onClick={() => navigate('/tu-van/dau-tu')}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full text-xs font-semibold uppercase tracking-wider bg-white/10 hover:bg-[#B9887B] text-white hover:text-white transition-all cursor-pointer border border-white/15"
          >
            <span>{isEN ? '1. INVESTMENT ADVISORY' : '1. TƯ VẤN ĐẦU TƯ'}</span>
            <ChevronRight size={13} />
          </button>
          <button
            onClick={() => navigate('/tu-van/cai-tao')}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full text-xs font-semibold uppercase tracking-wider bg-white/10 hover:bg-[#B9887B] text-white hover:text-white transition-all cursor-pointer border border-white/15"
          >
            <span>{isEN ? '2. UPGRADE ADVISORY' : '2. TƯ VẤN NÂNG CẤP'}</span>
            <ChevronRight size={13} />
          </button>
          <button
            onClick={() => navigate('/tu-van/mo-hinh')}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full text-xs font-semibold uppercase tracking-wider bg-white/10 hover:bg-[#B9887B] text-white hover:text-white transition-all cursor-pointer border border-white/15"
          >
            <span>{isEN ? '3. OPERATIONS ADVISORY' : '3. TƯ VẤN VẬN HÀNH'}</span>
            <ChevronRight size={13} />
          </button>
          <button
            onClick={() => scrollToSection('consultation-booking')}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-bold uppercase tracking-wider transition-all cursor-pointer shadow-lg hover:shadow-xl text-white ml-auto bg-[#B9887B] border border-[#B9887B] hover:bg-[#A37367]"
          >
            <span>{isEN ? 'REQUEST ADVISORY SESSION' : 'ĐẶT LỊCH TƯ VẤN'}</span>
            <ArrowUpRight size={14} />
          </button>
        </div>
      </PageHero>

      {/* ── 2. Why Choose CityHouse Advisory (Prestige Credibility Strip) ── */}
      <section className="relative w-full bg-[var(--navy-deep)] text-white border-b border-[#B9887B]/30 font-sans shadow-2xl z-20">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 md:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-white/10">
            
            {/* Metric 1: Quy mô */}
            <div className="py-6 md:py-8 sm:px-5 lg:px-4 xl:px-6 lg:first:pl-0 flex items-start gap-3 xl:gap-3.5 group hover:bg-white/[0.02] transition-colors">
              <div className="w-10 h-10 xl:w-11 xl:h-11 rounded-full border border-[#B9887B]/40 bg-[#B9887B]/10 flex items-center justify-center text-[#B9887B] shrink-0 group-hover:border-[#B9887B] group-hover:scale-105 transition-all shadow-[0_0_20px_rgba(185,136,123,0.15)] mt-0.5">
                <Building2 size={20} strokeWidth={1.5} />
              </div>
              <div className="min-w-0 flex-1">
                <div className="font-serif text-2xl xl:text-3xl font-normal text-white tracking-tight leading-none mb-2">
                  35<sup className="font-sans text-sm xl:text-base text-[#B9887B] ml-0.5">+</sup>
                  <span className="font-serif text-base xl:text-lg text-white/90 ml-1.5 font-light">Tòa nhà</span>
                </div>
                <div className="text-[9.5px] xl:text-[10px] font-bold uppercase tracking-[0.1em] xl:tracking-[0.13em] text-[#B9887B] mb-1.5 leading-snug">
                  QUY MÔ VẬN HÀNH THỰC CHIẾN
                </div>
                <p className="text-xs text-white/65 font-light leading-relaxed">
                  Hiện diện tại các trục lõi trung tâm và cộng đồng chuyên gia quốc tế TP.HCM.
                </p>
              </div>
            </div>

            {/* Metric 2: ROI */}
            <div className="py-6 md:py-8 sm:px-5 lg:px-4 xl:px-6 flex items-start gap-3 xl:gap-3.5 group hover:bg-white/[0.02] transition-colors">
              <div className="w-10 h-10 xl:w-11 xl:h-11 rounded-full border border-[#B9887B]/40 bg-[#B9887B]/10 flex items-center justify-center text-[#B9887B] shrink-0 group-hover:border-[#B9887B] group-hover:scale-105 transition-all shadow-[0_0_20px_rgba(185,136,123,0.15)] mt-0.5">
                <TrendingUp size={20} strokeWidth={1.5} />
              </div>
              <div className="min-w-0 flex-1">
                <div className="font-serif text-2xl xl:text-3xl font-normal text-white tracking-tight leading-none mb-2">
                  12 – 15<span className="font-sans text-lg xl:text-xl text-[#B9887B] ml-0.5">%</span>
                </div>
                <div className="text-[9.5px] xl:text-[10px] font-bold uppercase tracking-[0.1em] xl:tracking-[0.13em] text-[#B9887B] mb-1.5 leading-snug">
                  TỶ SUẤT HOÀN VỐN (ROI / NĂM)
                </div>
                <p className="text-xs text-white/65 font-light leading-relaxed">
                  Tối ưu hóa dòng tiền thực thu và rút ngắn chu kỳ thu hồi vốn đầu tư.
                </p>
              </div>
            </div>

            {/* Metric 3: Thời gian khảo sát */}
            <div className="py-6 md:py-8 sm:px-5 lg:px-4 xl:px-6 flex items-start gap-3 xl:gap-3.5 group hover:bg-white/[0.02] transition-colors">
              <div className="w-10 h-10 xl:w-11 xl:h-11 rounded-full border border-[#B9887B]/40 bg-[#B9887B]/10 flex items-center justify-center text-[#B9887B] shrink-0 group-hover:border-[#B9887B] group-hover:scale-105 transition-all shadow-[0_0_20px_rgba(185,136,123,0.15)] mt-0.5">
                <Clock size={20} strokeWidth={1.5} />
              </div>
              <div className="min-w-0 flex-1">
                <div className="font-serif text-2xl xl:text-3xl font-normal text-white tracking-tight leading-none mb-2">
                  48 <span className="font-serif text-lg xl:text-xl text-white/90 font-light">Giờ</span>
                </div>
                <div className="text-[9.5px] xl:text-[10px] font-bold uppercase tracking-[0.1em] xl:tracking-[0.13em] text-[#B9887B] mb-1.5 leading-snug">
                  THẨM ĐỊNH THỰC ĐỊA TẬN NƠI
                </div>
                <p className="text-xs text-white/65 font-light leading-relaxed">
                  Khảo sát kết cấu hạ tầng kỹ thuật và cung - cầu trong bán kính 3km.
                </p>
              </div>
            </div>

            {/* Metric 4: Bảo mật */}
            <div className="py-6 md:py-8 sm:px-5 lg:px-4 xl:px-6 lg:last:pr-0 flex items-start gap-3 xl:gap-3.5 group hover:bg-white/[0.02] transition-colors">
              <div className="w-10 h-10 xl:w-11 xl:h-11 rounded-full border border-[#B9887B]/40 bg-[#B9887B]/10 flex items-center justify-center text-[#B9887B] shrink-0 group-hover:border-[#B9887B] group-hover:scale-105 transition-all shadow-[0_0_20px_rgba(185,136,123,0.15)] mt-0.5">
                <LuxuryIcon name="shieldCheck" size={20} strokeWidth={1.4} />
              </div>
              <div className="min-w-0 flex-1">
                <div className="font-serif text-2xl xl:text-3xl font-normal text-white tracking-tight leading-none mb-2">
                  100<span className="font-sans text-lg xl:text-xl text-[#B9887B] ml-0.5">%</span>
                  <span className="font-serif text-lg xl:text-xl text-white/90 ml-1.5 font-light">NDA</span>
                </div>
                <div className="text-[9.5px] xl:text-[10px] font-bold uppercase tracking-[0.1em] xl:tracking-[0.13em] text-[#B9887B] mb-1.5 leading-snug">
                  CAM KẾT BẢO MẬT GIA SẢN
                </div>
                <p className="text-xs text-white/65 font-light leading-relaxed">
                  Bảo mật tuyệt đối hồ sơ pháp lý, thiết kế và số liệu tài chính tài sản.
                </p>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ── 3. 3 Core Strategic Consulting Pillars ── */}
      <section className="py-20 md:py-28 text-[#0F1A41]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-3xl mx-auto mb-16 md:mb-20">
            <p className="eyebrow eyebrow-accent flex items-center justify-center gap-1.5 mb-3">
              <span className="w-2 h-2 rounded-full bg-[#B9887B]"></span>
              HỆ THỐNG GÓI TƯ VẤN CHUYÊN SÂU
            </p>
            <h2 className="font-serif text-2xl sm:text-3xl md:text-4xl font-normal text-[#0F1A41] leading-[1.2] tracking-tight mb-3">
              Tư vấn toàn diện<br />
              theo <em>từng giai đoạn của bất động sản</em>
            </h2>
            <p className="text-sm sm:text-base text-[#0F1A41]/75 leading-relaxed">
              Dù Quý khách đang ở giai đoạn lập dự án, chuẩn bị cải tạo tòa nhà hay cần chuyển giao bộ máy vận hành chuẩn quốc tế, CityHouse đều có gói giải pháp tư vấn tương ứng.
            </p>
          </div>

          {/* Pillars List */}
          <div className="flex flex-col gap-16 md:gap-24">
            {CONSULTING_PILLARS.map((sol, index) => {
              const isEven = index % 2 === 1;

              return (
                <article
                  key={sol.code}
                  id={sol.id}
                  className="bg-white rounded-2xl border border-[#0F1A41]/10 overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-500 group scroll-mt-28"
                >
                  <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
                    {/* Visual Column */}
                    <div
                      className={`lg:col-span-5 relative aspect-[16/10] lg:aspect-auto lg:min-h-[520px] overflow-hidden bg-[#0F1A41] ${
                        isEven ? 'lg:order-2' : 'lg:order-1'
                      }`}
                    >
                      <img
                        src={sol.image}
                        alt={sol.serviceTitle}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                        loading="lazy"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#0F1A41]/90 via-[#0F1A41]/25 to-transparent"></div>

                      {/* Top Pillar Badge */}
                      <div className="absolute top-5 left-5 bg-[#0F1A41]/90 backdrop-blur-md border border-[#B9887B]/40 px-3.5 py-1.5 rounded-full text-white flex items-center gap-2 shadow-lg">
                        <span className="w-2 h-2 rounded-full bg-[#B9887B]"></span>
                        <span className="font-sans text-xs font-bold uppercase tracking-wider text-[#B9887B]">
                          {sol.pillarName}
                        </span>
                        <span className="text-white/40">·</span>
                        <span className="text-[10px] text-white/80 font-medium">
                          {sol.badge}
                        </span>
                      </div>

                      {/* Overlaid Frosted Glass Metric Card */}
                      <div className="absolute bottom-5 left-5 right-5 bg-white/95 backdrop-blur-md p-4 sm:p-5 rounded-xl border border-white/60 shadow-2xl text-[#0F1A41]">
                        <div className="flex items-baseline justify-between mb-1.5">
                          <span className="font-serif text-3xl sm:text-4xl font-bold text-[#0F1A41] tracking-tight">
                            {sol.metricValue}
                          </span>
                          <span className="font-sans text-[11px] font-bold uppercase tracking-widest text-[#B9887B]">
                            {sol.metricLabel}
                          </span>
                        </div>
                        <p className="font-sans text-xs text-[#0F1A41]/80 font-medium border-t border-[#0F1A41]/10 pt-2 leading-relaxed">
                          {sol.metricHighlight}
                        </p>
                      </div>
                    </div>

                    {/* Content & Scope Column */}
                    <div
                      className={`lg:col-span-7 p-6 sm:p-10 lg:p-12 flex flex-col justify-between bg-white ${
                        isEven ? 'lg:order-1' : 'lg:order-2'
                      }`}
                    >
                      <div>
                        {/* Target Asset Tag */}
                        <div className="mb-3">
                          <span className="text-[11px] font-sans font-bold tracking-widest text-[#B9887B] uppercase block mb-1">
                            {sol.pillarName} — DỊCH VỤ TƯ VẤN
                          </span>
                          <div className="text-xs text-[#0F1A41]/60 italic font-medium">
                            Áp dụng cho: {sol.targetAsset}
                          </div>
                        </div>

                        {/* Title */}
                        <h3 className="font-serif text-xl sm:text-2xl font-semibold text-[#0F1A41] mb-2 leading-snug tracking-tight">
                          {sol.serviceTitle}
                        </h3>
                        <p className="text-sm text-[#8A5A3D] font-semibold mb-4">
                          {sol.subtitle}
                        </p>

                        {/* Narrative Description */}
                        <p className="font-sans text-sm text-[#0F1A41]/75 leading-relaxed mb-6 max-w-2xl">
                          {sol.desc}
                        </p>

                        {/* Scope of Work Grid (4 Cards) */}
                        <div className="mb-6">
                          <div className="text-[10px] font-bold tracking-[0.2em] text-[#0F1A41]/60 uppercase mb-3 flex items-center gap-1.5">
                            <span className="w-1.5 h-1.5 rounded-full bg-[#B9887B]"></span>
                            NỘI DUNG TƯ VẤN CHI TIẾT
                          </div>
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                            {sol.items.map((item, idx) => {
                              const subTheme = getCardStepTheme(idx, sol.items.length, { surface: 'white' });
                              return (
                                <div
                                  key={idx}
                                  className={`p-4 rounded-xl border transition-all duration-300 ${subTheme.card} ${subTheme.cardHover}`}
                                >
                                  <div className="flex items-center gap-2 mb-1.5">
                                    <span className={`text-[11px] font-sans font-bold ${subTheme.accent}`}>
                                      {item.stepNum}
                                    </span>
                                    <h4 className={`font-serif text-[13.5px] ${subTheme.title} font-bold leading-tight`}>
                                      {item.title}
                                    </h4>
                                  </div>
                                  <p className={`font-sans text-[13px] sm:text-sm ${subTheme.body} leading-relaxed font-normal`}>
                                    {item.desc}
                                  </p>
                                </div>
                              );
                            })}
                          </div>
                        </div>

                        {/* Key Deliverables */}
                        <div className="p-3.5 rounded-xl bg-[#0F1A41]/[0.03] border border-[#0F1A41]/10 mb-6 text-xs text-[#0F1A41]/80 font-sans">
                          <div className="flex items-start gap-2">
                            <FileText size={15} className="text-[#B9887B] shrink-0 mt-0.5" />
                            <div className="leading-relaxed">
                              <span className="text-[#0F1A41] font-bold">Hồ sơ bàn giao thực tế: </span>
                              <span className="text-[#0F1A41]/80">{sol.deliverable}</span>
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* Action Button */}
                      <div className="flex flex-wrap items-center gap-3 pt-4 border-t border-[#0F1A41]/10">
                        <button
                          onClick={() => navigate(sol.path)}
                          className="solid-btn inline-flex items-center gap-2 px-6 py-3 text-xs font-bold uppercase tracking-wider rounded-full transition-all duration-300 shadow-md hover:shadow-xl cursor-pointer text-white"
                          style={{
                            backgroundColor: '#B9887B',
                            color: '#FFFFFF',
                            border: '1px solid #B9887B',
                            boxShadow: '0 4px 18px rgba(185, 136, 123, 0.45)',
                          }}
                        >
                          <span>XEM CHI TIẾT TRANG {sol.pillarName}</span>
                          <ArrowUpRight size={15} className="text-white" />
                        </button>

                        <button
                          onClick={() => handleConsultCta(sol.code)}
                          className="inline-flex items-center gap-1.5 px-5 py-3 text-xs font-semibold uppercase tracking-wider text-[#0F1A41] hover:text-[#B9887B] transition-colors cursor-pointer border border-[#0F1A41]/15 rounded-full"
                        >
                          <span>Đăng ký tư vấn gói này</span>
                          <ChevronRight size={13} />
                        </button>
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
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
      <section id="consultation-booking" className="py-20 md:py-28 bg-[#F4EFEA] text-[#0F1A41]">
        <div className="max-w-5xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            {/* Left Column: Context & Guarantees */}
            <div className="lg:col-span-5">
              <p className="eyebrow eyebrow-accent flex items-center gap-1.5 mb-3 text-[#B9887B]">
                <span className="w-2 h-2 rounded-full bg-[#B9887B]"></span>
                ĐẶT LỊCH LÀM VIỆC TRỰC TIẾP
              </p>
              <h2 className="font-serif text-2xl sm:text-3xl md:text-4xl font-normal text-[#0F1A41] leading-[1.2] tracking-tight mb-4">
                Khởi đầu từ một buổi<br />
                <em>thảo luận chiến lược</em>
              </h2>
              <p className="text-sm text-[#0F1A41]/75 leading-relaxed mb-6">
                Chuyên gia của CityHouse More sẽ liên hệ lại trong vòng 24 giờ để lắng nghe nhu cầu cụ thể và sắp xếp lịch thẩm định thực địa trực tiếp tại công trình.
              </p>

              <div className="flex flex-col gap-3.5 mb-8 text-xs text-[#0F1A41]/85">
                <div className="flex items-center gap-3">
                  <LuxuryCheckBadge size="sm" />
                  <span>Đánh giá sơ bộ hiện trạng & tiềm năng dòng tiền</span>
                </div>
                <div className="flex items-center gap-3">
                  <LuxuryCheckBadge size="sm" />
                  <span>Gợi ý mô hình hợp tác và phương án tối ưu thuế / pháp lý</span>
                </div>
                <div className="flex items-center gap-3">
                  <LuxuryCheckBadge size="sm" />
                  <span>Hoàn toàn miễn phí bước thẩm định ban đầu</span>
                </div>
              </div>

              {/* Direct Link to Solutions */}
              <div className="p-4 rounded-xl bg-white border border-[#0F1A41]/10">
                <div className="text-[11px] font-bold uppercase text-[#B9887B] tracking-wider mb-1">
                  BẠN CẦN TÌM HIỂU HỆ THỐNG GIẢI PHÁP?
                </div>
                <p className="text-xs text-[#0F1A41]/70 mb-3 leading-relaxed">
                  Xem chi tiết 3 mô hình hợp tác chiến lược (Đầu tư cải tạo mới, Thuê khoán trọn gói, Quản lý gia sản ủy thác).
                </p>
                <button
                  onClick={() => navigate('/giai-phap')}
                  className="text-xs font-bold uppercase tracking-wider text-[#0F1A41] hover:text-[#B9887B] transition-colors inline-flex items-center gap-1.5 cursor-pointer"
                >
                  <span>Khám phá Trang Giải Pháp</span>
                  <ArrowUpRight size={14} />
                </button>
              </div>
            </div>

            {/* Right Column: Contact Form */}
            <div className="lg:col-span-7">
              <ContactForm
                title="ĐĂNG KÝ TƯ VẤN TÀI SẢN CHUYÊN SÂU"
                subtitle="Vui lòng cung cấp thông tin sơ bộ. Chuyên gia CityHouse More sẽ liên hệ bảo mật và trao đổi trực tiếp."
                submitLabel="GỬI YÊU CẦU TƯ VẤN NGAY"
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
