import React, { useState } from 'react';
import PageHero from '../components/PageHero.jsx';
import LuxuryIcon, { LuxuryCheckBadge } from '../components/common/LuxuryIcon.jsx';
import {
  ArrowUpRight,
  ChevronRight,
  CheckCircle2,
  TrendingUp,
  Building,
  Briefcase,
  Users,
  Compass,
  ArrowRight,
  ShieldCheck,
  Check,
  Phone,
  Mail,
  MapPin,
  Layers,
  Sparkles,
  Clock,
  Award
} from 'lucide-react';
import { useNavigation } from '../context/NavigationContext.jsx';
import { useLanguage } from '../context/LanguageContext.jsx';
import ContactForm from '../components/ContactForm.jsx';
import { COMPANY_INFO, SYSTEM_METRICS } from '../data/siteConfig.js';
import { getCardStepTheme } from '../utils/cardProgression.js';

// ── 1. Thách thức & Giải pháp tương ứng (Khó khăn của Chủ tòa nhà) ──
const CHALLENGES_AND_SOLUTIONS = [
  {
    num: "01",
    challengeTitle: "Đầu tư Tòa nhà mới không hiệu quả",
    challengePoints: [
      "Thiết kế không đúng phân khúc khách hàng",
      "Phát sinh tăng vốn đầu tư xây dựng"
    ],
    solutionTitle: "Tư vấn mô hình tối ưu giá trị kép",
    solutionPoints: [
      "Dòng tiền lợi nhuận khai thác",
      "Giá trị gia tăng của chính bất động sản"
    ],
    link: "/giai-phap/dau-tu-phat-trien-du-an"
  },
  {
    num: "02",
    challengeTitle: "Tòa nhà cũ lợi nhuận thấp",
    challengePoints: [
      "Nội thất không đẹp / cũ đã xuống cấp",
      "Vận hành theo tiêu chuẩn thấp"
    ],
    solutionTitle: "Đầu tư cải tạo mới để tăng hiệu quả",
    solutionPoints: [
      "Sửa chữa Nội thất theo xu hướng mới",
      "Nâng cấp tiêu chuẩn vận hành"
    ],
    link: "/giai-phap/cai-tao-tai-dinh-vi"
  }
];

const CHALLENGES_AND_SOLUTIONS_EN = [
  {
    num: "01",
    challengeTitle: "Ineffective New Building Investments",
    challengePoints: [
      "Design misaligned with target guest segments",
      "Construction capital expenditure escalation"
    ],
    solutionTitle: "Dual-Value Optimization Advisory",
    solutionPoints: [
      "Operating cash flow returns",
      "Capital appreciation of the property itself"
    ],
    link: "/giai-phap/dau-tu-phat-trien-du-an"
  },
  {
    num: "02",
    challengeTitle: "Low Yields on Aging Buildings",
    challengePoints: [
      "Outdated or degraded interior aesthetics",
      "Substandard operational execution"
    ],
    solutionTitle: "Renovation Investment for Higher Returns",
    solutionPoints: [
      "Interior refurbishment aligned with current demand",
      "Upgraded hospitality operating standards"
    ],
    link: "/giai-phap/cai-tao-tai-dinh-vi"
  }
];

// ── 2. Năng Lực Thực Thi (Operational Metrics) ──
const PERFORMANCE_METRICS = [
  {
    value: "92%",
    desc: "Tỷ lệ lấp đầy · Tối ưu doanh thu"
  },
  {
    value: "200k+",
    desc: "Hệ sinh thái Khách đa dạng & trung thành"
  },
  {
    value: "15+",
    unit: "Năm",
    desc: "Kinh nghiệm thực chiến từ 2009"
  },
  {
    value: "45%",
    desc: "Tăng doanh thu sau 6 tháng tiếp quản"
  }
];

const PERFORMANCE_METRICS_EN = [
  {
    value: "92%",
    desc: "Occupancy · Optimized actual revenue"
  },
  {
    value: "200k+",
    desc: "Diverse & loyal guest ecosystem"
  },
  {
    value: "15+",
    unit: "Years",
    desc: "Proven track record since 2009"
  },
  {
    value: "45%",
    desc: "Revenue growth 6 months post-takeover"
  }
];

// ── 3. 3 Trụ Cột Giải Pháp Tài Sản Chuyên Biệt ──
const THREE_CORE_SOLUTIONS = [
  {
    code: "GIẢI PHÁP 01",
    title: "TƯ VẤN ĐẦU TƯ & PHÁT TRIỂN",
    subtitle: "Xây dựng đúng mô hình ngay từ điểm khởi đầu",
    image: "/images/solutions/investment-advisory.jpg",
    desc: "Đồng hành từ quyết định đầu tư: đánh giá vị trí, khảo sát cung - cầu thị trường, xác lập định vị sản phẩm và lập bài toán tài chính hoàn vốn tối ưu nhất trước khi xây dựng.",
    items: [
      "Đánh giá tiềm năng đầu tư và thị trường",
      "Xác lập mô hình và định vị sản phẩm",
      "Định hướng phát triển và hiệu quả tài sản"
    ],
    path: "/giai-phap/dau-tu-phat-trien-du-an"
  },
  {
    code: "GIẢI PHÁP 02",
    title: "TƯ VẤN CẢI TẠO TÁI ĐỊNH VỊ",
    subtitle: "Đánh thức giá trị, mở ra chu kỳ tăng trưởng mới",
    image: "https://cityhousemore.com/uploads/gallery/gallery-1782189975616-358643.webp",
    desc: "Hồi sinh các tòa nhà cũ hoặc khai thác sa sút thông qua thiết kế nội thất boutique đương đại, tái định vị thương hiệu và tiếp cận tệp khách lưu trú chi trả cao.",
    items: [
      "Đánh giá hiện trạng và tiềm năng tài sản",
      "Định hướng cải tạo và nâng cấp sản phẩm",
      "Tái định vị và nâng cao năng lực khai thác"
    ],
    path: "/giai-phap/cai-tao-tai-dinh-vi"
  },
  {
    code: "GIẢI PHÁP 03",
    title: "TƯ VẤN PHÂN KHÚC & VẬN HÀNH",
    subtitle: "Vận hành tạo dòng tiền, quản trị bồi đắp giá trị",
    image: "https://cityhousemore.com/uploads/gallery/gallery-1782188869260-747061.webp",
    desc: "Thiết lập hệ thống vận hành 24/7 ứng dụng công nghệ Cloud PMS, chiến lược kinh doanh đa kênh quốc tế và kiểm soát tài chính minh bạch cho Chủ đầu tư.",
    items: [
      "Thiết lập bộ máy vận hành",
      "Thiết lập kế hoạch MKT - Kinh doanh",
      "Quản lý & kiểm soát toàn diện"
    ],
    path: "/giai-phap/khai-thac-van-hanh"
  }
];

const THREE_CORE_SOLUTIONS_EN = [
  {
    code: "SOLUTION 01",
    title: "INVESTMENT & DEVELOPMENT",
    subtitle: "Establishing precision from the inception point",
    image: "/images/solutions/investment-advisory.jpg",
    desc: "Strategic advisory from investment conception: location assessment, supply-demand research, product positioning, and 10-year financial modeling before groundbreaking.",
    items: [
      "Market feasibility & investment potential appraisal",
      "Operating model formulation & bespoke product positioning",
      "Development roadmap & long-term asset yield optimization"
    ],
    path: "/giai-phap/dau-tu-phat-trien-du-an"
  },
  {
    code: "SOLUTION 02",
    title: "RENOVATION & REPOSITIONING",
    subtitle: "Awakening latent value, unlocking new growth cycles",
    image: "https://cityhousemore.com/uploads/gallery/gallery-1782189975616-358643.webp",
    desc: "Revitalizing underperforming properties via contemporary boutique architectural redesign, brand repositioning, and capturing premium corporate tenants.",
    items: [
      "Comprehensive structural and MEP condition appraisal",
      "Value-engineering renovation & boutique aesthetic upgrades",
      "Brand repositioning & high-yield market reintroduction"
    ],
    path: "/giai-phap/cai-tao-tai-dinh-vi"
  },
  {
    code: "SOLUTION 03",
    title: "SEGMENTATION & OPERATIONS",
    subtitle: "Operational cash flow generation & multi-generational value creation",
    image: "https://cityhousemore.com/uploads/gallery/gallery-1782188869260-747061.webp",
    desc: "24/7 cloud PMS operations, multi-channel international distribution, and full financial transparency for property owners and family offices.",
    items: [
      "Full turnkey operational apparatus & staffing setup",
      "Multi-channel global marketing & OTA distribution",
      "Comprehensive asset governance & transparent reporting"
    ],
    path: "/giai-phap/khai-thac-van-hanh"
  }
];

// ── 4. Sự Chuyển Hóa Giá Trị (Transformation Case Studies - cityhousemore.com/tu-van) ──
const TRANSFORMATION_PROJECTS = [
  {
    id: "01",
    tabLabel: "[01] KIM NGUYÊN",
    name: "Cityhouse - Kim Nguyên",
    location: "Phú Nhuận, TP. HCM",
    quote: "Dự án xây mới hướng đến nhóm khách hàng business cấp trung",
    area: "2.500 m²",
    rooms: "54 phòng",
    beforeImg: "https://cityhousemore.com/images/kimnguyen-truoc.jpg",
    afterImg: "https://cityhousemore.com/images/kimnguyen-sau.webp",
    slug: "cityhouse-tera-kim-nguyen"
  },
  {
    id: "02",
    tabLabel: "[02] CITYOASIS",
    name: "CityHouse - CityOasis",
    location: "Quận 1, TP. HCM",
    quote: "Cải tạo toàn diện tòa nhà cũ thành không gian sống xanh",
    area: "1.200 m²",
    rooms: "32 phòng",
    beforeImg: "https://cityhousemore.com/images/oasis-truoc.jpg",
    afterImg: "https://cityhousemore.com/images/oasis-sau.webp",
    slug: "cityhouse-vibe-city-oasis"
  },
  {
    id: "03",
    tabLabel: "[03] ATELIER",
    name: "CityHouse - Atelier",
    location: "Quận 2, TP. HCM",
    quote: "Dự án nâng cấp tiêu chuẩn dịch vụ và nội thất",
    area: "3.000 m²",
    rooms: "45 phòng",
    beforeImg: "https://cityhousemore.com/images/atelier-truoc.jpg",
    afterImg: "https://cityhousemore.com/images/atelier-sau.jpg",
    slug: "cityhouse-mark-atelier-thao-dien"
  }
];

const TRANSFORMATION_PROJECTS_EN = [
  {
    id: "01",
    tabLabel: "[01] KIM NGUYEN",
    name: "Cityhouse - Kim Nguyen",
    location: "Phu Nhuan, HCMC",
    quote: "New-build serviced residence tailored for mid-tier business travelers",
    area: "2,500 m²",
    rooms: "54 rooms",
    beforeImg: "https://cityhousemore.com/images/kimnguyen-truoc.jpg",
    afterImg: "https://cityhousemore.com/images/kimnguyen-sau.webp",
    slug: "cityhouse-tera-kim-nguyen"
  },
  {
    id: "02",
    tabLabel: "[02] CITYOASIS",
    name: "CityHouse - CityOasis",
    location: "District 1, HCMC",
    quote: "Comprehensive renovation of an older building into a green urban living space",
    area: "1,200 m²",
    rooms: "32 rooms",
    beforeImg: "https://cityhousemore.com/images/oasis-truoc.jpg",
    afterImg: "https://cityhousemore.com/images/oasis-sau.webp",
    slug: "cityhouse-vibe-city-oasis"
  },
  {
    id: "03",
    tabLabel: "[03] ATELIER",
    name: "CityHouse - Atelier",
    location: "District 2, HCMC",
    quote: "Service and interior standard upgrade project",
    area: "3,000 m²",
    rooms: "45 rooms",
    beforeImg: "https://cityhousemore.com/images/atelier-truoc.jpg",
    afterImg: "https://cityhousemore.com/images/atelier-sau.jpg",
    slug: "cityhouse-mark-atelier-thao-dien"
  }
];

// ── 5. Hệ Sinh Thái Thương Hiệu (Brand Ecosystem) ──
const BRAND_ECOSYSTEM = [
  {
    code: "01",
    brand: "MARK",
    badge: "Elite Standards",
    tagline: "Quest for Elite",
    desc: "Sự tinh tuyển, riêng tư và chuẩn mực trải nghiệm dành cho phân khúc cao cấp."
  },
  {
    code: "02",
    brand: "SOUL",
    badge: "Wellness & Balance",
    tagline: "Quest for Balance",
    desc: "Cân bằng thể chất và cảm xúc thông qua không gian cùng trải nghiệm phục hồi."
  },
  {
    code: "03",
    brand: "VIBE",
    badge: "Creative & Savor",
    tagline: "Quest for Savor",
    desc: "Kiến trúc giàu bản sắc, khuyến khích tận hưởng từng khoảnh khắc lưu trú."
  },
  {
    code: "04",
    brand: "TERA",
    badge: "Reliability",
    tagline: "Quest for Reliability",
    desc: "Sản phẩm lưu trú thiết yếu, ổn định, thuận tiện và đáng tin cậy."
  },
  {
    code: "05",
    brand: "NEST",
    badge: "Calmness & Cozy",
    tagline: "Quest for Calmness",
    desc: "Không gian ấm cúng, linh hoạt cho nhu cầu lưu trú trung và dài hạn."
  }
];

const BRAND_ECOSYSTEM_EN = [
  {
    code: "01",
    brand: "MARK",
    badge: "Elite Standards",
    tagline: "Quest for Elite",
    desc: "Refinement, privacy, and experience standards for the premium segment."
  },
  {
    code: "02",
    brand: "SOUL",
    badge: "Wellness & Balance",
    tagline: "Quest for Balance",
    desc: "Physical and emotional balance through restorative spaces and experiences."
  },
  {
    code: "03",
    brand: "VIBE",
    badge: "Creative & Savor",
    tagline: "Quest for Savor",
    desc: "Identity-rich architecture, encouraging the enjoyment of every stay moment."
  },
  {
    code: "04",
    brand: "TERA",
    badge: "Reliability",
    tagline: "Quest for Reliability",
    desc: "Essential, stable, convenient, and reliable accommodation products."
  },
  {
    code: "05",
    brand: "NEST",
    badge: "Calmness & Cozy",
    tagline: "Quest for Calmness",
    desc: "Cozy, flexible spaces for medium and long-term stay needs."
  }
];

// ── 6. Qui Trình Kiến Tạo Giá Trị (3 Bước Thực Hiện) ──
const CREATION_PROCESS = [
  {
    step: "01",
    title: "Khảo sát & chọn mô hình",
    points: [
      "Đánh giá vị trí, qui mô",
      "Phân tích tiềm năng khai thác",
      "Đề xuất phân khúc sản phẩm tối ưu"
    ]
  },
  {
    step: "02",
    title: "Triển khai vận hành",
    points: [
      "Giám sát quá trình nghiệm thu, bàn giao",
      "Thiết lập bộ máy nhân sự và quy trình",
      "Quảng cáo, tiếp thị"
    ]
  },
  {
    step: "03",
    title: "Tối ưu dòng tiền",
    points: [
      "Liên tục tinh chỉnh qui trình & dịch vụ",
      "Tiết giảm chi phí thực tế",
      "Cập nhật các xu hướng mới"
    ]
  }
];

const CREATION_PROCESS_EN = [
  {
    step: "01",
    title: "Survey & Model Selection",
    points: [
      "Assess location and building scale",
      "Analyze commercial exploitation potential",
      "Propose optimal product positioning"
    ]
  },
  {
    step: "02",
    title: "Operations Deployment",
    points: [
      "Supervise handover and acceptance quality",
      "Establish staffing structure and operating SOPs",
      "Marketing, advertising, and channel distribution"
    ]
  },
  {
    step: "03",
    title: "Cash Flow Optimization",
    points: [
      "Continuously refine processes and guest service",
      "Reduce actual operating expenses",
      "Adapt to emerging hospitality market trends"
    ]
  }
];

// ── 7. Phương Thức Hợp Tác (3 Mô Hình) ──
const PARTNERSHIP_MODELS = [
  {
    num: "01",
    name: "Đầu tư cải tạo mới",
    badge: "Mô hình 01",
    desc: "CityHouse chịu 100% chi phí đầu tư nội thất tòa nhà theo concept mới.",
    highlight: "Không áp lực vốn đầu tư ban đầu cho Chủ đầu tư"
  },
  {
    num: "02",
    name: "Thuê khoán toàn bộ",
    badge: "Mô hình 02",
    desc: "Cam kết lợi nhuận cố định hàng tháng cho chủ đầu tư.",
    highlight: "Dòng tiền cố định, loại bỏ hoàn toàn rủi ro thị trường"
  },
  {
    num: "03",
    name: "Quản lý gia sản",
    badge: "Mô hình 03",
    desc: "CityHouse vận hành tòa nhà, chia sẻ lợi nhuận theo tỷ lệ thỏa thuận.",
    highlight: "Minh bạch tuyệt đối, bồi đắp giá trị tài sản qua nhiều thế hệ"
  }
];

const PARTNERSHIP_MODELS_EN = [
  {
    num: "01",
    name: "Capital-Funded Renovation",
    badge: "Model 01",
    desc: "CityHouse covers 100% of bespoke FF&E investment costs under the new hospitality concept.",
    highlight: "Zero upfront CAPEX capital burden on the property owner"
  },
  {
    num: "02",
    name: "Master Lease Agreement",
    badge: "Model 02",
    desc: "Guaranteed fixed monthly rental yields paid directly to the property investor.",
    highlight: "Guaranteed stable cash flow, eliminating market volatility risk"
  },
  {
    num: "03",
    name: "Asset Stewardship & Management",
    badge: "Model 03",
    desc: "CityHouse operates the property with agreed-upon transparent revenue sharing.",
    highlight: "Complete fiduciary transparency, compounding multi-generational asset value"
  }
];

export default function SolutionsPage({ onOpenModal }) {
  const { navigate } = useNavigation();
  const { isEN } = useLanguage();
  const [activeProjectTab, setActiveProjectTab] = useState('after'); // 'before' or 'after'
  const [selectedCaseIndex, setSelectedCaseIndex] = useState(0);
  const [activeChallengeIndex, setActiveChallengeIndex] = useState(0);

  const challengesList = isEN ? CHALLENGES_AND_SOLUTIONS_EN : CHALLENGES_AND_SOLUTIONS;
  const metricsList = isEN ? PERFORMANCE_METRICS_EN : PERFORMANCE_METRICS;
  const solutionsList = isEN ? THREE_CORE_SOLUTIONS_EN : THREE_CORE_SOLUTIONS;
  const projectsList = isEN ? TRANSFORMATION_PROJECTS_EN : TRANSFORMATION_PROJECTS;
  const brandList = isEN ? BRAND_ECOSYSTEM_EN : BRAND_ECOSYSTEM;
  const processList = isEN ? CREATION_PROCESS_EN : CREATION_PROCESS;
  const partnershipList = isEN ? PARTNERSHIP_MODELS_EN : PARTNERSHIP_MODELS;

  const handleCtaClick = () => {
    if (onOpenModal) {
      onOpenModal();
    } else {
      const el = document.getElementById('contact-form');
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const currentCase = projectsList[selectedCaseIndex] || projectsList[0];
  const currentChallenge = challengesList[activeChallengeIndex] || challengesList[0];

  const quickNavItems = [
    { id: 'challenges', label: isEN ? 'Challenges' : 'Thách thức' },
    { id: 'solutions-pillars', label: isEN ? '3 Pillars' : '3 Trụ cột' },
    { id: 'case-studies', label: isEN ? 'Case Studies' : 'Chuyển hóa' },
    { id: 'brand-ecosystem', label: isEN ? '5 Brands' : '5 Dòng sản phẩm' },
    { id: 'partnership', label: isEN ? 'Partnership' : 'Hợp tác' },
    { id: 'contact-form', label: isEN ? 'Consult' : 'Tư vấn' },
  ];

  return (
    <div className="solutions-page font-sans bg-[#F4EFEA] text-[#0F1A41]">
      
      {/* ══════════════════════════════════════════════════════════
          1. HERO BANNER — QUẢN LÝ GIA SẢN VỮNG BỀN GIA TỘC
      ══════════════════════════════════════════════════════════ */}
      <PageHero
        variant="solutions"
        eyebrow="CITYHOUSE"
        title={
          <>
            {isEN ? 'Generational Wealth' : 'Quản lý gia sản'}
            <br />
            <em>{isEN ? 'Sustainable Asset Stewardship' : 'Vững bền gia tộc'}</em>
          </>
        }
        description={
          isEN
            ? 'Cash-flow real estate management platform for Serviced Apartments – Hotels – Offices – Resorts.'
            : 'Nền tảng quản lý bất động sản dòng tiền Căn hộ - Khách sạn - Văn phòng - Resort.'
        }
        actions={
          <>
            <button
              onClick={handleCtaClick}
              className="font-sans inline-flex items-center justify-center px-8 py-3.5 text-xs font-bold uppercase tracking-[0.15em] bg-[#B9887B] text-white hover:bg-[#A37367] rounded-full transition-all shadow-lg cursor-pointer"
            >
              {isEN ? 'EXPLORE SOLUTIONS' : 'KHÁM PHÁ GIẢI PHÁP'}
            </button>
            <button
              onClick={() => {
                const el = document.getElementById('partnership');
                if (el) el.scrollIntoView({ behavior: 'smooth' });
              }}
              className="font-sans inline-flex items-center justify-center px-8 py-3.5 text-xs font-bold uppercase tracking-[0.15em] border border-white/40 text-white hover:border-[#B9887B] hover:text-[#B9887B] rounded-full transition-all cursor-pointer"
            >
              {isEN ? 'PARTNERSHIP MODELS' : 'PHƯƠNG THỨC HỢP TÁC'}
            </button>
          </>
        }
      />

      {/* 3 Large Hero Numbers — Navy Deep Strip (Synced with Home) */}
      <section className="relative w-full bg-[var(--navy-deep)] text-white border-b border-[#B9887B]/30 py-6 md:py-8">
        <div className="max-w-7xl mx-auto px-6 md:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-white/10">
            <div className="py-3 md:py-0 md:pr-8 flex items-center gap-4">
              <Building className="w-8 h-8 md:w-9 md:h-9 text-[#B9887B] shrink-0" strokeWidth={1.5} />
              <div>
                <div className="font-serif text-3xl sm:text-4xl font-normal text-white tracking-wide leading-none mb-1.5">
                  {SYSTEM_METRICS.properties}
                </div>
                <div className="font-sans text-[11px] uppercase tracking-[0.14em] font-bold text-[#B9887B] mb-0.5">
                  {isEN ? 'PROPERTIES' : 'BẤT ĐỘNG SẢN'}
                </div>
                <div className="font-sans text-xs text-white/65">
                  {isEN ? 'Over 1,000 living units' : 'Hơn 1.000 Đơn vị lưu trú'}
                </div>
              </div>
            </div>

            <div className="py-3 md:py-0 md:px-8 flex items-center gap-4">
              <Briefcase className="w-8 h-8 md:w-9 md:h-9 text-[#B9887B] shrink-0" strokeWidth={1.5} />
              <div>
                <div className="font-serif text-3xl sm:text-4xl font-normal text-white tracking-wide leading-none mb-1.5">
                  {isEN ? SYSTEM_METRICS.guests2025.en : SYSTEM_METRICS.guests2025.vi}
                </div>
                <div className="font-sans text-[11px] uppercase tracking-[0.14em] font-bold text-[#B9887B] mb-0.5">
                  {isEN ? '2025 GUEST ARRIVALS' : 'LƯỢT KHÁCH NĂM 2025'}
                </div>
                <div className="font-sans text-xs text-white/65">
                  {isEN ? 'Portfolio-wide guest stays' : 'Khách lưu trú toàn hệ thống'}
                </div>
              </div>
            </div>

            <div className="py-3 md:py-0 md:pl-8 flex items-center gap-4">
              <TrendingUp className="w-8 h-8 md:w-9 md:h-9 text-[#B9887B] shrink-0" strokeWidth={1.5} />
              <div>
                <div className="font-serif text-3xl sm:text-4xl font-normal text-white tracking-wide leading-none mb-1.5">
                  {isEN ? SYSTEM_METRICS.aum.en : SYSTEM_METRICS.aum.vi}
                </div>
                <div className="font-sans text-[11px] uppercase tracking-[0.14em] font-bold text-[#B9887B] mb-0.5">
                  {isEN ? 'ASSETS UNDER MANAGEMENT' : 'TỔNG TÀI SẢN QUẢN LÝ'}
                </div>
                <div className="font-sans text-xs text-white/65">
                  {isEN ? 'Current portfolio valuation under management' : 'Giá trị danh mục đang quản lý'}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Sticky Quick-Jump Bar for Fast Section Selection */}
      <nav aria-label={isEN ? 'Section navigation' : 'Điều hướng nhanh'} className="sticky top-[64px] md:top-[72px] z-30 bg-[#FFFEFB]/95 backdrop-blur-md border-b border-[#0F1A41]/10 shadow-2xs">
        <div className="max-w-[1300px] mx-auto px-4 md:px-8 py-2.5 flex items-center gap-2 overflow-x-auto no-scrollbar">
          {quickNavItems.map((nav) => (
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

      {/* ══════════════════════════════════════════════════════════
          2. KHÓ KHĂN CỦA CHỦ TÒA NHÀ (Interactive Selector: Thực trạng vs Giải pháp)
      ══════════════════════════════════════════════════════════ */}
      <section id="challenges" className="scroll-mt-28 py-12 md:py-20 bg-[#F4EFEA] border-b border-[#0F1A41]/10">
        <div className="max-w-[1300px] mx-auto px-6 md:px-8">
          
          <div className="text-center max-w-2xl mx-auto mb-8 md:mb-10">
            <p className="font-sans text-[11px] font-bold uppercase tracking-[0.2em] text-[#B9887B] mb-2">
              {isEN ? 'DIAGNOSTICS & CHALLENGES' : 'THỰC TRẠNG & THÁCH THỨC'}
            </p>
            <h2 className="font-serif text-2xl sm:text-3xl md:text-4xl font-normal text-[#0F1A41] uppercase tracking-wide">
              {isEN ? 'COMMON PAIN POINTS OF PROPERTY OWNERS' : 'KHÓ KHĂN CỦA CHỦ TÒA NHÀ'}
            </h2>
            <p className="font-sans text-xs sm:text-sm text-[#0F1A41]/65 mt-2">
              {isEN ? 'Select a challenge below to view the corresponding CityHouse solution' : 'Chọn một thách thức bên dưới để xem ngay giải pháp tương ứng từ CityHouse'}
            </p>
          </div>

          {/* Interactive Challenge Selector Pills */}
          <div className="flex items-center md:justify-center gap-2 overflow-x-auto no-scrollbar pb-2 mb-6 md:mb-8 -mx-6 px-6 md:mx-0 md:px-0 md:flex-wrap">
            {challengesList.map((item, idx) => {
              const isActive = activeChallengeIndex === idx;
              return (
                <button
                  key={item.num}
                  type="button"
                  onClick={() => setActiveChallengeIndex(idx)}
                  className={`px-4 py-2.5 rounded-full text-xs font-semibold transition-all duration-200 flex items-center gap-2 whitespace-nowrap shrink-0 cursor-pointer ${
                    isActive
                      ? 'bg-[#0F1A41] text-white shadow-md'
                      : 'bg-white text-[#0F1A41]/80 hover:text-[#0F1A41] border border-[#0F1A41]/12 hover:border-[#B9887B]/50'
                  }`}
                >
                  <span className={`font-serif font-bold ${isActive ? 'text-[#B9887B]' : 'text-[#8A5A3D]'}`}>
                    {item.num}
                  </span>
                  <span>{item.challengeTitle}</span>
                </button>
              );
            })}
          </div>

          {/* Focused Active Challenge vs Solution Comparison Card */}
          <div className="bg-[#FFFEFB] border border-[#0F1A41]/10 p-5 sm:p-8 shadow-sm rounded-2xl">
            <div className="flex items-center justify-between mb-5 pb-4 border-b border-[#0F1A41]/10">
              <div className="flex items-center gap-3">
                <span className="font-serif text-3xl font-light text-[#8A5A3D]">
                  {currentChallenge.num}
                </span>
                <span className="font-sans text-[10px] font-bold uppercase tracking-widest text-[#0F1A41]/55">
                  {isEN ? 'CHALLENGE & SOLUTION' : 'THÁCH THỨC & LỐI THOÁT'}
                </span>
              </div>
              <button
                onClick={() => navigate(currentChallenge.link)}
                className="font-sans inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#8A5A3D] hover:text-[#0F1A41] transition-colors cursor-pointer"
              >
                <span>{isEN ? 'Detailed solution' : 'Chi tiết'}</span>
                <ArrowRight size={13} />
              </button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6">
              {/* Challenge Block */}
              <div className="p-5 sm:p-6 rounded-xl bg-[#F7F3EE] border border-[#8A5A3D]/12">
                <span className="text-[10px] font-bold uppercase tracking-wider border border-[#8A5A3D]/25 bg-white text-[#8A5A3D] px-3 py-1 mb-3 inline-block rounded-full">
                  {isEN ? 'REALITY & CHALLENGES' : 'THỰC TRẠNG & THÁCH THỨC'}
                </span>
                <h3 className="font-serif text-lg sm:text-xl font-bold text-[#0F1A41] mb-3">
                  {currentChallenge.challengeTitle}
                </h3>
                <ul className="space-y-2 text-xs sm:text-sm text-[#0F1A41]/80 font-sans">
                  {currentChallenge.challengePoints.map((pt, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <span className="text-[#8A5A3D] font-bold shrink-0">•</span>
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Solution Block */}
              <div className="p-5 sm:p-6 rounded-xl bg-gradient-to-br from-[#EFE6D8] to-[#E6D9C6] border border-[#8A5A3D]/22 flex flex-col justify-between">
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-wider border border-[#8A5A3D]/30 bg-[#8A5A3D]/12 text-[#6E432A] px-3 py-1 mb-3 inline-block rounded-full">
                    {isEN ? 'CITYHOUSE SOLUTION' : 'GIẢI PHÁP CITYHOUSE'}
                  </span>
                  <h4 className="font-serif text-lg sm:text-xl font-bold text-[#0F1A41] mb-3">
                    {currentChallenge.solutionTitle}
                  </h4>
                  <ul className="space-y-2 text-xs sm:text-sm text-[#0F1A41]/85 font-sans">
                    {currentChallenge.solutionPoints.map((sPt, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <LuxuryCheckBadge size="xs" variant="copper" className="mt-0.5" />
                        <span className="font-medium">{sPt}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="pt-4 mt-4 border-t border-[#8A5A3D]/15">
                  <button
                    onClick={() => navigate(currentChallenge.link)}
                    className="font-sans inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#6E432A] hover:text-[#0F1A41] transition-colors cursor-pointer"
                  >
                    <span>{isEN ? 'Explore detailed solution' : 'Xem giải pháp chi tiết'}</span>
                    <ArrowRight size={13} />
                  </button>
                </div>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* ══════════════════════════════════════════════════════════
          3. NĂNG LỰC THỰC THI (Mỗi con số là một minh chứng)
      ══════════════════════════════════════════════════════════ */}
      <section className="py-16 md:py-24 bg-[#0F1A41] text-white">
        <div className="max-w-[1300px] mx-auto px-6 md:px-8">
          
          <div className="max-w-2xl mb-14">
            <p className="font-sans text-[11px] font-bold uppercase tracking-[0.2em] text-[#B9887B] mb-2">
              {isEN ? 'PROVEN TRACK RECORD' : 'CAM KẾT HIỆU QUẢ'}
            </p>
            <h2 className="font-serif text-2xl sm:text-3xl md:text-4xl font-normal text-white leading-[1.2] tracking-tight uppercase">
              {isEN ? 'Operational Execution.' : 'Năng lực Thực thi.'}
            </h2>
            <p className="font-sans text-sm sm:text-base text-white/75 mt-3 font-normal leading-relaxed">
              {isEN
                ? 'Every metric represents a tangible commitment to operational efficacy, fiduciary transparency, and sustained asset performance.'
                : 'Mỗi con số là một minh chứng cho sự cam kết về hiệu quả và tính minh bạch trong quản trị tài sản của chúng tôi.'}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 xl:gap-5">
            {metricsList.map((metric, i) => (
              <div 
                key={i}
                className="bg-white/5 border border-white/10 p-4 xl:p-5 flex flex-col justify-between hover:border-[#B9887B] transition-colors rounded-2xl overflow-hidden"
              >
                <div>
                  <div className="font-serif text-4xl sm:text-5xl font-bold text-[#B9887B] mb-3 flex items-baseline whitespace-nowrap">
                    <span>{metric.value}</span>
                    {metric.unit && (
                      <span className="text-base sm:text-lg font-normal ml-1.5 text-[#B9887B] tracking-normal">
                        {metric.unit}
                      </span>
                    )}
                  </div>
                  <p className="font-sans text-[11.5px] lg:text-[10.5px] xl:text-[11.5px] tracking-tight text-white/85 font-medium leading-relaxed whitespace-nowrap">
                    {metric.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* ══════════════════════════════════════════════════════════
          4. 3 TRỤ CỘT GIẢI PHÁP TÀI SẢN CHI TIẾT
      ══════════════════════════════════════════════════════════ */}
      <section id="solutions-pillars" className="scroll-mt-28 py-12 md:py-20 bg-[#F4EFEA] border-b border-[#0F1A41]/10">
        <div className="max-w-[1300px] mx-auto px-6 md:px-8">
          
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 pb-6 border-b border-[#0F1A41]/10 gap-6">
            <div>
              <p className="font-sans text-[11px] font-bold uppercase tracking-[0.2em] text-[#B9887B] mb-2">
                {isEN ? 'COMPREHENSIVE SERVICE ECOSYSTEM' : 'HỆ THỐNG DỊCH VỤ TOÀN DIỆN'}
              </p>
              <h2 className="font-serif text-2xl sm:text-3xl md:text-4xl font-normal text-[#0F1A41] leading-[1.2] tracking-tight uppercase">
                {isEN ? 'CITYHOUSE ASSET SOLUTIONS' : 'GIẢI PHÁP TÀI SẢN CITYHOUSE'}
              </h2>
              <p className="font-sans text-[#0F1A41]/75 mt-2 text-sm sm:text-base max-w-xl font-normal leading-relaxed">
                {isEN
                  ? 'Accompanying property owners from strategic investment decisions to bespoke product development and long-term asset optimization.'
                  : 'Đồng hành cùng Chủ đầu tư từ quyết định đầu tư, phát triển sản phẩm đến khai thác và tối ưu tài sản.'}
              </p>
            </div>
            <button
              onClick={() => navigate('/dang-hoat-dong')}
              className="font-sans inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.15em] text-[#0F1A41] hover:text-[#B9887B] transition-colors cursor-pointer px-4 py-2 rounded-full border border-[#0F1A41]/15 hover:border-[#B9887B] bg-white shadow-2xs"
            >
              <span>{isEN ? 'VIEW ALL PROPERTIES' : 'XEM TẤT CẢ DỰ ÁN'}</span>
              <ArrowRight size={14} />
            </button>
          </div>

          <div className="flex items-center justify-end lg:hidden mb-3">
            <span className="font-sans text-[10px] font-semibold uppercase tracking-[0.16em] text-[#0F1A41]/45 flex items-center gap-1">
              <span>{isEN ? 'Swipe to explore 3 pillars' : 'Vuốt ngang xem 3 trụ cột'}</span>
              <ArrowRight size={11} />
            </span>
          </div>

          <div className="flex lg:grid lg:grid-cols-3 gap-5 lg:gap-8 overflow-x-auto lg:overflow-visible snap-x snap-mandatory no-scrollbar -mx-6 px-6 lg:mx-0 lg:px-0 pb-3 lg:pb-0">
            {solutionsList.map((sol, index) => {
              const cardTheme = getCardStepTheme(index, solutionsList.length, { surface: 'cream' });
              return (
                <div
                  key={index}
                  className={`${cardTheme.card} ${cardTheme.cardHover} w-[82vw] sm:w-[58vw] lg:w-auto shrink-0 snap-start border overflow-hidden flex flex-col justify-between transition-all duration-300 group rounded-2xl`}
                >
                  <div>
                    <div className="relative aspect-[16/10] overflow-hidden bg-gray-100">
                      <img
                        src={sol.image}
                        alt={sol.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                      />
                      <div className="absolute top-3 left-3 bg-[#0F1A41] text-white text-[9px] font-bold uppercase tracking-wider px-3 py-1 rounded-full">
                        {sol.code}
                      </div>
                    </div>

                    <div className="p-6">
                      <h3 className={`font-serif text-lg sm:text-xl font-semibold ${cardTheme.title} mb-2 ${cardTheme.titleHover} transition-colors leading-snug`}>
                        {sol.title}
                      </h3>
                      <p className={`font-sans text-xs ${cardTheme.accent} font-semibold mb-3`}>
                        {sol.subtitle}
                      </p>
                      <p className={`font-sans text-sm ${cardTheme.body} leading-relaxed mb-6 font-normal`}>
                        {sol.desc}
                      </p>

                      <div className={`space-y-2 border-t ${cardTheme.divider} pt-4`}>
                        {sol.items.map((item, idx) => (
                          <div key={idx} className={`flex items-center gap-2 text-xs ${cardTheme.body} font-medium`}>
                            <span className={`w-1.5 h-1.5 rounded-full ${cardTheme.dot} shrink-0`}></span>
                            <span>{item}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="p-6 pt-0 mt-auto">
                    <button
                      onClick={() => navigate(sol.path)}
                      className={`w-full py-3.5 px-4 text-center font-sans text-xs font-bold uppercase tracking-wider border rounded-full transition-all cursor-pointer flex items-center justify-center gap-2 ${cardTheme.outlineBtn}`}
                    >
                      <span>{isEN ? 'EXPLORE SOLUTION' : 'KHÁM PHÁ GIẢI PHÁP'}</span>
                      <ArrowRight size={13} />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>

        </div>
      </section>

      {/* ══════════════════════════════════════════════════════════
          5. SỰ CHUYỂN HÓA GIÁ TRỊ (Chuẩn theo cityhousemore.com)
      ══════════════════════════════════════════════════════════ */}
      <section id="case-studies" className="scroll-mt-28 relative w-full bg-[#F4EFEA] text-[#0F1A41] py-12 md:py-20 px-6 md:px-12 font-sans border-t border-[#0F1A41]/10">
        <div className="max-w-[1300px] mx-auto">

          {/* Section Header with Left Title and Right Tabs */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8 md:mb-10">
            <div>
              <p className="font-sans text-[11px] font-bold uppercase tracking-[0.2em] text-[#B9887B] mb-2">
                {isEN ? 'FEATURED CASE STUDIES (3)' : 'DỰ ÁN TIÊU BIỂU (3)'}
              </p>
              <h2 className="font-serif text-2xl sm:text-3xl md:text-4xl font-normal text-[#0F1A41] leading-[1.2] tracking-tight uppercase">
                {isEN ? 'VALUE TRANSFORMATION.' : 'SỰ CHUYỂN HÓA GIÁ TRỊ.'}
              </h2>
            </div>

            {/* Horizontal Tabs Matching Live Website */}
            <div className="flex items-center gap-2 flex-wrap">
              {projectsList.map((proj, idx) => {
                const isActive = selectedCaseIndex === idx;
                return (
                  <button
                    key={proj.id}
                    onClick={() => {
                      setSelectedCaseIndex(idx);
                      setActiveProjectTab('after');
                    }}
                    className={`px-5 py-2.5 text-xs font-bold uppercase tracking-wider rounded-full transition-all duration-200 cursor-pointer ${
                      isActive
                        ? 'bg-[#0F1A41] text-white shadow-md'
                        : 'bg-white text-[#0F1A41] hover:bg-white/80 border border-[#0F1A41]/10'
                    }`}
                  >
                    {proj.tabLabel}
                  </button>
                );
              })}
            </div>
          </div>

          {/* 2-Column Showcase Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-12 shadow-md border border-[#0F1A41]/10 bg-white items-stretch overflow-hidden rounded-2xl">

            {/* Left Column: Visual Area with Before/After Switcher and Ribbon (lg:col-span-7) */}
            <div className="lg:col-span-7 relative aspect-[16/10] lg:aspect-auto lg:min-h-[480px] bg-[#0F1A41] overflow-hidden flex flex-col justify-end">
              <img
                src={activeProjectTab === 'before' ? currentCase.beforeImg : currentCase.afterImg}
                alt={`${currentCase.name} - ${activeProjectTab === 'before' ? (isEN ? 'Before' : 'Hiện trạng') : (isEN ? 'After' : 'Sau cải tạo')}`}
                className="absolute inset-0 w-full h-full object-cover object-center transition-all duration-500"
              />

              {/* Floating Top-Left Switcher Pills */}
              <div className="absolute top-4 left-4 z-20 flex items-center p-1 rounded-full bg-black/60 backdrop-blur-md">
                <button
                  type="button"
                  onClick={() => setActiveProjectTab('before')}
                  className={`px-3.5 py-1.5 rounded-full text-[10px] font-bold uppercase tracking-wider transition-all duration-200 cursor-pointer ${
                    activeProjectTab === 'before'
                      ? 'bg-[#8A5A3D] text-white shadow-sm'
                      : 'text-white/70 hover:text-white'
                  }`}
                >
                  {isEN ? 'BEFORE' : 'HIỆN TRẠNG'}
                </button>
                <button
                  type="button"
                  onClick={() => setActiveProjectTab('after')}
                  className={`px-3.5 py-1.5 rounded-full text-[10px] font-bold uppercase tracking-wider transition-all duration-200 cursor-pointer ${
                    activeProjectTab === 'after'
                      ? 'bg-[#8A5A3D] text-white shadow-sm'
                      : 'text-white/70 hover:text-white'
                  }`}
                >
                  {isEN ? 'AFTER' : 'SAU CẢI TẠO'}
                </button>
              </div>

              {/* Bottom Solid Dark Navy Ribbon */}
              <div className="relative z-20 bg-[#0F1A41]/95 text-white px-5 py-3 flex items-center justify-between text-xs font-sans tracking-wide border-t border-white/10">
                <span className="font-bold uppercase tracking-wider text-[#B9887B]">
                  {activeProjectTab === 'before'
                    ? (isEN ? 'BEFORE RENOVATION' : 'HIỆN TRẠNG')
                    : (isEN ? 'AFTER RENOVATION' : 'SAU CẢI TẠO')}
                  <span className="text-white ml-2">· {currentCase.name}</span>
                </span>
                <span className="text-white/70 hidden sm:inline text-xs">
                  {currentCase.location}
                </span>
              </div>
            </div>

            {/* Right Column: Clean Luxury Detail Card (lg:col-span-5) */}
            <div className="lg:col-span-5 p-8 md:p-10 flex flex-col justify-between bg-white">
              <div>
                <p className="font-sans text-[11px] font-bold uppercase tracking-[0.2em] text-[#B9887B] mb-2">
                  {isEN ? `PROPERTY [${currentCase.id}]` : `DỰ ÁN [${currentCase.id}]`}
                </p>
                <h3 className="font-serif text-xl sm:text-2xl font-semibold text-[#0F1A41] mb-2 leading-tight">
                  {currentCase.name}
                </h3>
                <p className="font-sans text-xs text-[#0F1A41]/60 flex items-center gap-1.5 mb-6">
                  <MapPin size={13} className="text-[#B9887B]" />
                  <span>{currentCase.location}</span>
                </p>

                <p className="font-sans text-sm text-[#0F1A41]/75 leading-relaxed font-normal mb-8">
                  {currentCase.quote}
                </p>

                {/* Technical Specifications */}
                <div className="pt-6 border-t border-[#0F1A41]/10 grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
                  <div>
                    <p className="font-sans text-[10px] font-bold uppercase tracking-wider text-[#0F1A41]/50 mb-1">
                      {isEN ? 'GROSS FLOOR AREA' : 'DIỆN TÍCH SÀN'}
                    </p>
                    <p className="font-serif text-2xl font-bold text-[#0F1A41]">
                      {currentCase.area}
                    </p>
                  </div>
                  <div>
                    <p className="font-sans text-[10px] font-bold uppercase tracking-wider text-[#0F1A41]/50 mb-1">
                      {isEN ? 'TOTAL UNITS' : 'SỐ PHÒNG'}
                    </p>
                    <p className="font-serif text-2xl font-bold text-[#0F1A41]">
                      {currentCase.rooms}
                    </p>
                  </div>
                </div>
              </div>

              {/* Action Button */}
              <div className="pt-8 mt-6 border-t border-[#0F1A41]/10">
                <button
                  onClick={() => navigate(`/dang-hoat-dong/${currentCase.slug}`)}
                  className="w-full bg-[#0F1A41] hover:bg-[#B9887B] text-white py-4 px-6 text-xs font-bold uppercase tracking-[0.15em] rounded-full transition-all duration-300 text-center flex items-center justify-center gap-2 cursor-pointer shadow-md group"
                >
                  <span>{isEN ? 'VIEW PROPERTY DOSSIER' : 'XEM CHI TIẾT DỰ ÁN'}</span>
                  <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                </button>
              </div>
            </div>

          </div>

        </div>
      </section>

      {/* ══════════════════════════════════════════════════════════
          6. HỆ SINH THÁI THƯƠNG HIỆU (5 Định vị thương hiệu)
      ══════════════════════════════════════════════════════════ */}
      <section id="brand-ecosystem" className="scroll-mt-28 py-12 md:py-20 bg-[#0F1A41] text-white">
        <div className="max-w-[1300px] mx-auto px-6 md:px-8">
          
          <div className="text-center max-w-2xl mx-auto mb-14">
            <p className="font-sans text-[11px] font-bold uppercase tracking-[0.2em] text-[#B9887B] mb-2">
              {isEN ? '5 PRODUCT LINES' : '5 DÒNG SẢN PHẨM'}
            </p>
            <h2 className="font-serif text-2xl sm:text-3xl md:text-4xl font-normal text-white leading-[1.2] tracking-tight uppercase">
              {isEN ? 'CITYHOUSE BRAND ECOSYSTEM' : 'HỆ SINH THÁI THƯƠNG HIỆU CITYHOUSE'}
            </h2>
            <p className="font-sans text-sm sm:text-base text-white/75 mt-3 font-normal leading-relaxed">
              {isEN
                ? 'Each product line is distinctly positioned to serve its target guest segment.'
                : 'Mỗi dòng sản phẩm được định vị rõ ràng để phục vụ từng phân khúc khách hàng.'}
            </p>
            <div className="w-12 h-[1px] bg-[#B9887B] mx-auto mt-4"></div>
          </div>

          <div className="flex items-center justify-end lg:hidden mb-3">
            <span className="font-sans text-[10px] font-semibold uppercase tracking-[0.16em] text-white/50 flex items-center gap-1">
              <span>{isEN ? 'Swipe 5 product lines' : 'Vuốt xem 5 dòng sản phẩm'}</span>
              <ArrowRight size={11} />
            </span>
          </div>

          <div className="flex lg:grid lg:grid-cols-5 gap-4 lg:gap-6 overflow-x-auto lg:overflow-visible snap-x snap-mandatory no-scrollbar -mx-6 px-6 lg:mx-0 lg:px-0 pb-3 lg:pb-0">
            {brandList.map((brand) => (
              <div
                key={brand.code}
                onClick={() => navigate('/thuong-hieu')}
                className="w-[70vw] sm:w-[44vw] lg:w-auto shrink-0 snap-start bg-white/5 border border-white/10 p-5 sm:p-6 flex flex-col justify-between hover:border-[#B9887B] transition-colors group rounded-2xl cursor-pointer"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="font-serif text-xl font-light text-[#B9887B]/60 group-hover:text-[#B9887B] transition-colors">
                      {brand.code}
                    </span>
                    <span className="text-[9px] font-sans font-bold uppercase tracking-wider text-white/60 border border-white/15 px-2 py-0.5 rounded-full">
                      {brand.badge}
                    </span>
                  </div>
                  <h3 className="font-serif text-2xl font-bold text-white mb-1">
                    {brand.brand}
                  </h3>
                  <div className="font-sans text-xs text-[#B9887B] font-semibold mb-3">
                    {brand.tagline}
                  </div>
                  <p className="font-sans text-xs text-white/70 leading-relaxed font-light">
                    {brand.desc}
                  </p>
                </div>
                <div className="mt-5 pt-3 border-t border-white/10 flex items-center justify-between text-[10px] font-bold uppercase tracking-wider text-white/60 group-hover:text-[#B9887B] transition-colors">
                  <span>{isEN ? 'Explore Brand' : 'Khám phá'}</span>
                  <ArrowRight size={12} />
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* ══════════════════════════════════════════════════════════
          7. QUI TRÌNH KIẾN TẠO GIÁ TRỊ (3 Bước Thực Hiện)
      ══════════════════════════════════════════════════════════ */}
      <section className="py-12 md:py-20 bg-[#F4EFEA] border-b border-[#0F1A41]/10">
        <div className="max-w-[1300px] mx-auto px-6 md:px-8">
          
          <div className="text-center max-w-2xl mx-auto mb-14">
            <p className="font-sans text-[11px] font-bold uppercase tracking-[0.2em] text-[#B9887B] mb-2">
              {isEN ? 'COLLABORATION ROADMAP' : 'LỘ TRÌNH ĐỒNG HÀNH'}
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-normal text-[#0F1A41] uppercase tracking-wide">
              {isEN ? 'Value Creation Process.' : 'Qui trình Kiến tạo giá trị.'}
            </h2>
            <p className="font-sans text-xs sm:text-sm text-[#0F1A41]/60 mt-3 font-light">
              {isEN ? 'Fiduciary transparency guaranteed at every single milestone' : 'Cam kết minh bạch trong từng giai đoạn'}
            </p>
          </div>

          <div className="flex md:grid md:grid-cols-3 gap-5 md:gap-8 overflow-x-auto md:overflow-visible snap-x snap-mandatory no-scrollbar -mx-6 px-6 md:mx-0 md:px-0 pb-3 md:pb-0">
            {processList.map((proc, idx) => {
              const cardTheme = getCardStepTheme(idx, processList.length, { surface: 'cream' });
              return (
                <div
                  key={proc.step}
                  className={`${cardTheme.card} ${cardTheme.cardHover} w-[80vw] sm:w-[56vw] md:w-auto shrink-0 snap-start border p-6 sm:p-8 flex flex-col justify-between transition-all rounded-2xl`}
                >
                  <div>
                    <div className={`font-serif text-4xl font-light ${cardTheme.accent} mb-4`}>
                      {proc.step}
                    </div>
                    <h3 className={`font-serif text-lg sm:text-xl font-semibold ${cardTheme.title} mb-4 leading-snug`}>
                      {proc.title}
                    </h3>
                    <ul className={`space-y-2.5 text-sm ${cardTheme.body} font-sans`}>
                      {proc.points.map((pt, i) => (
                        <li key={i} className="flex items-start gap-2">
                          <span className={`w-1.5 h-1.5 rounded-full ${cardTheme.dot} mt-1.5 shrink-0`}></span>
                          <span className="leading-relaxed">{pt}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              );
            })}
          </div>

        </div>
      </section>

      {/* ══════════════════════════════════════════════════════════
          8. PHƯƠNG THỨC HỢP TÁC (3 Mô hình)
      ══════════════════════════════════════════════════════════ */}
      <section id="partnership" className="scroll-mt-28 py-12 md:py-20 bg-[#F4EFEA] border-b border-[#0F1A41]/10">
        <div className="max-w-[1300px] mx-auto px-6 md:px-8">
          
          <div className="text-center max-w-2xl mx-auto mb-14">
            <p className="font-sans text-[11px] font-bold uppercase tracking-[0.2em] text-[#B9887B] mb-2">
              {isEN ? 'SUSTAINABLE PARTNERSHIPS' : 'HỢP TÁC BỀN VỮNG'}
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-normal text-[#0F1A41] uppercase tracking-wide">
              {isEN ? 'COOPERATION MODELS' : 'PHƯƠNG THỨC HỢP TÁC'}
            </h2>
            <div className="w-12 h-[1px] bg-[#B9887B] mx-auto mt-4"></div>
          </div>

          <div className="flex md:grid md:grid-cols-3 gap-5 md:gap-8 overflow-x-auto md:overflow-visible snap-x snap-mandatory no-scrollbar -mx-6 px-6 md:mx-0 md:px-0 pb-3 md:pb-0">
            {partnershipList.map((model, idx) => {
              const cardTheme = getCardStepTheme(idx, partnershipList.length, { surface: 'cream' });
              return (
                <div
                  key={model.num}
                  className={`${cardTheme.card} ${cardTheme.cardHover} w-[80vw] sm:w-[56vw] md:w-auto shrink-0 snap-start border p-6 sm:p-8 flex flex-col justify-between transition-all duration-300 group rounded-2xl`}
                >
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <span className={`font-serif text-2xl font-light ${cardTheme.accent}`}>
                        {model.num}
                      </span>
                      <span className={`text-[10px] font-sans font-bold uppercase tracking-wider border px-3 py-1 rounded-full ${cardTheme.tagChip}`}>
                        {model.badge}
                      </span>
                    </div>

                    <h3 className={`font-serif text-lg sm:text-xl font-semibold ${cardTheme.title} mb-3 ${cardTheme.titleHover} transition-colors`}>
                      {model.name}
                    </h3>

                    <p className={`font-sans text-sm ${cardTheme.body} leading-relaxed mb-6 font-normal`}>
                      {model.desc}
                    </p>
                  </div>

                  <div className={`pt-4 border-t ${cardTheme.divider}`}>
                    <div className={`text-[11px] ${cardTheme.accent} font-semibold mb-4`}>
                      ★ {model.highlight}
                    </div>
                    <button
                      onClick={handleCtaClick}
                      className={`w-full py-3 px-4 text-center font-sans text-xs font-bold uppercase tracking-wider border rounded-full transition-all cursor-pointer shadow-xs ${cardTheme.outlineBtn}`}
                    >
                      {isEN ? 'REGISTER PARTNERSHIP' : 'ĐĂNG KÝ HỢP TÁC'}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>

        </div>
      </section>

      {/* ══════════════════════════════════════════════════════════
          9. ĐĂNG KÝ TƯ VẤN GIẢI PHÁP TÀI SẢN (Dedicated Contact Section)
      ══════════════════════════════════════════════════════════ */}
      <section id="contact-form" className="py-20 md:py-28 bg-[#F4EFEA] text-[#0F1A41] border-t border-[#0F1A41]/10">
        <div className="max-w-5xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            {/* Left Column: Context & Guarantees */}
            <div className="lg:col-span-5">
              <p className="font-sans text-[11px] font-bold uppercase tracking-[0.2em] text-[#B9887B] flex items-center gap-1.5 mb-3">
                <span className="w-2 h-2 rounded-full bg-[#B9887B]"></span>
                {isEN ? 'BECOME A PARTNER' : 'TRỞ THÀNH ĐỐI TÁC'}
              </p>
              <h2 className="font-serif text-2xl sm:text-3xl md:text-4xl font-normal text-[#0F1A41] leading-[1.2] tracking-tight mb-4 uppercase">
                {isEN ? 'BUILDING' : 'XÂY DỰNG GIÁ TRỊ'}<br />
                <span className="text-[#B9887B] italic">
                  {isEN ? 'SUSTAINABLE VALUE' : 'BỀN VỮNG'}
                </span>
              </h2>
              <p className="font-sans text-sm text-[#0F1A41]/75 leading-relaxed mb-6 font-normal">
                {isEN
                  ? 'Leave your details and CityHouse will reach out with tailored solutions to optimize operating yield and long-term property value.'
                  : 'Để lại thông tin, CityHouse sẽ liên hệ để đề xuất giải pháp giúp tối ưu hiệu quả khai thác và giá trị dài hạn của bất động sản.'}
              </p>

              <div className="flex flex-col gap-3.5 mb-8 text-xs text-[#0F1A41]/85 font-sans">
                <div className="flex items-center gap-3">
                  <LuxuryCheckBadge size="sm" />
                  <span>
                    {isEN
                      ? 'Complimentary on-site inspection and feasibility potential report'
                      : 'Khảo sát thực địa và báo cáo đánh giá tiềm năng miễn phí'}
                  </span>
                </div>
                <div className="flex items-center gap-3">
                  <LuxuryCheckBadge size="sm" />
                  <span>
                    {isEN
                      ? 'Revenue projections and tailored cash-flow optimization plan'
                      : 'Dự phóng doanh thu và phương án tối ưu dòng tiền'}
                  </span>
                </div>
                <div className="flex items-center gap-3">
                  <LuxuryCheckBadge size="sm" />
                  <span>
                    {isEN
                      ? '100% strict fiduciary confidentiality for all property and client records'
                      : 'Bảo mật 100% hồ sơ tài sản và thông tin khách hàng'}
                  </span>
                </div>
              </div>

              {/* Direct Support Card */}
              <div className="p-5 rounded-2xl bg-white border border-[#0F1A41]/10 shadow-sm space-y-2.5">
                <div className="text-[11px] font-bold uppercase text-[#B9887B] tracking-wider">
                  {isEN ? 'HEAD OFFICE' : 'VĂN PHÒNG CHÍNH'}
                </div>
                <p className="text-xs text-[#0F1A41]/80 leading-relaxed flex items-start gap-2">
                  <MapPin size={14} className="text-[#B9887B] shrink-0 mt-0.5" />
                  <span>{isEN ? COMPANY_INFO.address.en : COMPANY_INFO.address.viShort}</span>
                </p>
                <div className="flex flex-col gap-1.5 pt-1">
                  <a
                    href={COMPANY_INFO.hotlineHref}
                    className="text-xs font-bold tracking-wider text-[#0F1A41] hover:text-[#B9887B] transition-colors inline-flex items-center gap-2"
                  >
                    <Phone size={14} className="text-[#B9887B]" />
                    <span>Hotline: {COMPANY_INFO.hotline}</span>
                  </a>
                  <a
                    href={`mailto:${COMPANY_INFO.email}`}
                    className="text-xs font-medium text-[#0F1A41]/80 hover:text-[#B9887B] transition-colors inline-flex items-center gap-2"
                  >
                    <Mail size={14} className="text-[#B9887B]" />
                    <span>Email: {COMPANY_INFO.email}</span>
                  </a>
                </div>
              </div>
            </div>

            {/* Right Column: Contact Form */}
            <div className="lg:col-span-7 bg-white p-6 sm:p-8 rounded-2xl shadow-xl border border-[#0F1A41]/10">
              <ContactForm
                title={isEN ? 'REGISTER FOR ADVISORY' : 'ĐĂNG KÝ TƯ VẤN'}
                submitLabel={isEN ? 'SUBMIT ADVISORY REQUEST' : 'GỬI YÊU CẦU TƯ VẤN'}
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
