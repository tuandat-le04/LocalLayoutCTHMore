import React, { useState, useRef } from 'react';
import LuxuryIcon, { LuxurySuccessMedallion } from '../components/common/LuxuryIcon.jsx';
import FormPrivilegeBanner from '../components/common/FormPrivilegeBanner.jsx';
import { validateContactFields, submitContactLead } from '../utils/contactApi.js';
import {
  ArrowRight,
  ChevronRight,
  ChevronLeft,
  ChevronDown,
  Building,
  Sparkles,
  Star,
  ShieldCheck,
  Compass,
  TrendingUp,
  MapPin,
  CheckCircle2,
  Phone,
  Flag,
  Users,
  Clock,
  ArrowUpRight,
  Award
} from 'lucide-react';
import { useNavigation } from '../context/NavigationContext.jsx';
import { useLanguage } from '../context/LanguageContext.jsx';
import { insightsArticles, insightsArticlesEN } from '../data/insights.js';
import { timelineData, timelineDataEN } from '../data/timeline.js';
import { getCardStepTheme } from '../utils/cardProgression.js';

// ── 1. Milestones: 15 Năm Phát Triển và Đồng Hành (cityhousemore.com) ──
const TIMELINE_MILESTONES = [
  {
    year: "2009",
    tag: "Khởi đầu",
    desc: "Nhà sáng lập bắt đầu hoạt động trong lĩnh vực lưu trú cao cấp tại dự án Saigon Pavillon thuộc Coteccons Group, đặt nền móng cho kinh nghiệm phát triển và vận hành bất động sản lưu trú.",
    image: "https://cityhousemore.com/uploads/gallery/gallery-1787394527042-279548.png",
    alt: "Khởi đầu 2009"
  },
  {
    year: "2013",
    tag: "Ra đời thương hiệu",
    desc: "CityHouse chính thức ra đời, từng bước phát triển hệ sinh thái Căn hộ – Khách sạn – Văn phòng tại TP.HCM và xây dựng nền tảng quản lý, vận hành chuyên nghiệp.",
    image: "https://cityhousemore.com/uploads/b810c46ef2e5a1410010b30aac5981d6a1.jpeg",
    alt: "Ra đời thương hiệu CityHouse 2013"
  },
  {
    year: "2017",
    tag: "Mở rộng mạng lưới",
    desc: "Với danh mục phát triển đạt 60 tòa nhà, CityHouse khẳng định vị thế tiên phong trong phân khúc căn hộ dịch vụ trung cấp tại TP.HCM.",
    image: "https://cityhousemore.com/uploads/gallery/gallery-1784272224094-150091.webp",
    alt: "Mở rộng mạng lưới 2017"
  },
  {
    year: "2021",
    tag: "Tái định vị thương hiệu",
    desc: "CityHouse tái định vị thương hiệu và mô hình kinh doanh, chuyển từ căn hộ dịch vụ dài hạn sang hệ sinh thái lưu trú linh hoạt, kết hợp ngắn hạn và dài hạn nhằm thích ứng với thị trường và tối ưu hiệu quả khai thác.",
    image: "https://cityhousemore.com/uploads/gallery/gallery-1784272586309-243597.jpg",
    alt: "Tái định vị thương hiệu 2021"
  },
  {
    year: "2024",
    tag: "CHUẨN HÓA NỀN TẢNG",
    desc: "CityHouse tiếp tục hoàn thiện hệ sinh thái quản lý và vận hành, chuẩn hóa các mô hình bất động sản lưu trú linh hoạt, hướng đến hiệu quả khai thác và giá trị dòng tiền bền vững cho chủ đầu tư.",
    image: "https://cityhousemore.com/uploads/gallery/gallery-1787394691228-716125.JPG",
    alt: "Chuẩn hóa nền tảng 2024"
  }
];

// ── 2. Giải Pháp Tài Sản (Solutions Data) ──
const ASSET_SOLUTIONS = [
  {
    id: "01",
    code: "GIẢI PHÁP 01",
    title: "TƯ VẤN ĐẦU TƯ VÀ PHÁT TRIỂN DỰ ÁN",
    items: [
      "Đánh giá tiềm năng đầu tư và thị trường",
      "Xác lập mô hình và định vị sản phẩm",
      "Định hướng phát triển và hiệu quả tài sản"
    ],
    path: "/giai-phap/dau-tu-phat-trien-du-an"
  },
  {
    id: "02",
    code: "GIẢI PHÁP 02",
    title: "TƯ VẤN CẢI TẠO VÀ TÁI ĐỊNH VỊ",
    items: [
      "Đánh giá hiện trạng và tiềm năng tài sản",
      "Định hướng cải tạo và nâng cấp sản phẩm",
      "Tái định vị và nâng cao năng lực khai thác"
    ],
    path: "/giai-phap/cai-tao-tai-dinh-vi"
  },
  {
    id: "03",
    code: "GIẢI PHÁP 03",
    title: "TƯ VẤN MÔ HÌNH VÀ QUẢN LÝ VẬN HÀNH",
    items: [
      "Thiết lập bộ máy vận hành",
      "Thiết lập kế hoạch MKT - Kinh doanh",
      "Quản lý & kiểm soát toàn diện"
    ],
    path: "/giai-phap/khai-thac-van-hanh"
  }
];

// ── 3. 7 Dự Án Tiêu Biểu (Typical Projects - cityhousemore.com) ──
const TYPICAL_PROJECTS = [
  {
    id: 1,
    name: "CityHouse VIBE City Oasis",
    tag: "KHÁCH QUỐC TẾ & KHÁCH ĐÔ THỊ",
    service: "Tư vấn Đầu tư & Phát triển",
    companionYear: "2019",
    image: "https://cityhousemore.com/uploads/gallery/gallery-1782189975616-358643.webp",
    slug: "city-oasis"
  },
  {
    id: 2,
    name: "CityHouse TERA Kim Nguyen",
    tag: "KHÁCH CÔNG TÁC & LƯU TRÚ DÀI HẠN",
    service: "Tư vấn Đầu tư & Phát triển",
    companionYear: "2017",
    image: "https://cityhousemore.com/uploads/gallery/gallery-1782195854527-583048.webp",
    slug: "kim-nguyen"
  },
  {
    id: 3,
    name: "CityHouse VIBE Abora",
    tag: "KHÁCH QUỐC TẾ & KHÁCH ĐÔ THỊ",
    service: "Tư vấn Đầu tư & Phát triển",
    companionYear: "2020",
    image: "https://cityhousemore.com/uploads/gallery/gallery-1782195171956-882833.webp",
    slug: "abora"
  },
  {
    id: 4,
    name: "CityHouse TERA Villea",
    tag: "KHÁCH CÔNG TÁC & LƯU TRÚ DÀI HẠN",
    service: "Tư vấn Đầu tư & Phát triển",
    companionYear: "2020",
    image: "https://cityhousemore.com/uploads/gallery/gallery-1782196352717-398720.webp",
    slug: "villea"
  },
  {
    id: 5,
    name: "CityHouse NEST DC Urban Lumen",
    tag: "KHÁCH QUỐC TẾ & CHUYÊN GIA",
    service: "Tư vấn Phát triển & Quản lý Vòng đời Tài sản",
    companionYear: "2015",
    image: "https://cityhousemore.com/uploads/gallery/gallery-1782197864346-660114.webp",
    slug: "nest-dc"
  },
  {
    id: 6,
    name: "CityHouse NEST LightHouse Saigon",
    tag: "DU LỊCH · CÔNG TÁC",
    service: "Tư vấn Đầu tư & Phát triển",
    companionYear: "2018",
    image: "https://cityhousemore.com/uploads/gallery/gallery-1782202629485-507494.webp",
    slug: "lighthouse-sg"
  },
  {
    id: 7,
    name: "CityHouse NEST Metro Thao Dien",
    tag: "KHÁCH QUỐC TẾ & CHUYÊN GIA",
    service: "Tư vấn Mô hình & Quản lý Vận hành",
    companionYear: "2025",
    image: "https://cityhousemore.com/uploads/gallery/gallery-1782203499079-253480.webp",
    slug: "nest-metro"
  }
];

// ── 4. Dấu Ấn Được Ghi Nhận (Agoda Awards & Reviews) ──
const AWARDS_DATA = [
  {
    brand: "MARK",
    name: "Atelier",
    year: "2024",
    score: "9.0",
    awardName: "Customer Review Award",
    goldCircle: "Gold Circle Award · 2022",
    history: "2023: 8.8/10"
  },
  {
    brand: "VIBE",
    name: "Abora (Ariosa)",
    year: "2024",
    score: "9.0",
    awardName: "Customer Review Award",
    goldCircle: "Gold Circle Award · 2024",
    history: "2023: 8.9/10 · 2022: 9.2/10"
  },
  {
    brand: "NEST",
    name: "LightHouse SG",
    year: "2025",
    score: "9.0",
    awardName: "Customer Review Award",
    goldCircle: "Gold Circle Award · 2025",
    history: "2024: 9.0/10"
  },
  {
    brand: "TERA",
    name: "Kim Nguyen",
    year: "2024",
    score: "9.2",
    awardName: "Customer Review Award",
    goldCircle: "Vận hành ổn định chuyên gia",
    history: "2023: 9.1/10"
  },
  {
    brand: "VIBE",
    name: "City Oasis",
    year: "2022",
    score: "8.9",
    awardName: "Customer Review Award",
    goldCircle: "Kiến trúc xanh đoạt giải",
    history: "94% Tỷ lệ lấp đầy năm"
  },
  {
    brand: "TERA",
    name: "Villea",
    year: "2023",
    score: "9.6",
    awardName: "Customer Review Award",
    goldCircle: "Top Rating Agoda TP.HCM",
    history: "Hợp đồng năm > 80%"
  }
];

// ── 5. Góc Nhìn & Phân Tích (Insights) ──
const INSIGHTS_DATA = insightsArticles.slice(0, 3).map((a) => ({
  id: a.id,
  tag: a.categoryLabel,
  title: a.title,
  desc: a.excerpt,
  date: 'CityHouse Insights',
  readTime: a.readTime,
  image: a.image,
}));

const TIMELINE_MILESTONES_EN = [
  {
    year: "2009",
    tag: "Genesis",
    desc: "Founder commenced high-end hospitality operations at Saigon Pavillon under Coteccons Group, establishing foundational expertise in hospitality asset development and operations.",
    image: "https://cityhousemore.com/uploads/gallery/gallery-1787394527042-279548.png",
    alt: "Genesis 2009"
  },
  {
    year: "2013",
    tag: "Brand Inception",
    desc: "CityHouse was officially established, systematically developing an ecosystem of Serviced Apartments, Hotels, and Offices across HCMC with professional operating platforms.",
    image: "https://cityhousemore.com/uploads/b810c46ef2e5a1410010b30aac5981d6a1.jpeg",
    alt: "Brand Inception 2013"
  },
  {
    year: "2017",
    tag: "Network Expansion",
    desc: "Expanding to 60 operational buildings, CityHouse cemented its pioneering leadership in mid-to-high tier serviced residences across prime central districts.",
    image: "https://cityhousemore.com/uploads/gallery/gallery-1784272224094-150091.webp",
    alt: "Network Expansion 2017"
  },
  {
    year: "2021",
    tag: "Brand Repositioning",
    desc: "Repositioning brand and business architecture, transitioning from traditional long-term rentals into a flexible hybrid hospitality ecosystem maximizing RevPAR and net yield.",
    image: "https://cityhousemore.com/uploads/gallery/gallery-1784272586309-243597.jpg",
    alt: "Brand Repositioning 2021"
  },
  {
    year: "2024",
    tag: "PLATFORM STANDARDIZATION",
    desc: "CityHouse refined its governance platform, standardizing flexible asset models to guarantee sustained cash-flow performance and intergenerational wealth preservation.",
    image: "https://cityhousemore.com/uploads/gallery/gallery-1787394691228-716125.JPG",
    alt: "Platform Standardization 2024"
  }
];

const ASSET_SOLUTIONS_EN = [
  {
    id: "01",
    code: "SOLUTION 01",
    title: "INVESTMENT & PROJECT DEVELOPMENT ADVISORY",
    items: [
      "Market feasibility & investment upside appraisal",
      "Product positioning & target concept formulation",
      "Asset development roadmap & yield optimization"
    ],
    path: "/giai-phap/dau-tu-phat-trien-du-an"
  },
  {
    id: "02",
    code: "SOLUTION 02",
    title: "RENOVATION & ASSET REPOSITIONING ADVISORY",
    items: [
      "Physical asset audit & latent value assessment",
      "Turnkey architectural upgrade & interior styling",
      "Brand repositioning & occupancy monetization"
    ],
    path: "/giai-phap/cai-tao-tai-dinh-vi"
  },
  {
    id: "03",
    code: "SOLUTION 03",
    title: "OPERATIONS & HOSPITALITY ASSET MANAGEMENT",
    items: [
      "Turnkey operational machinery & SOP deployment",
      "Multi-channel distribution & revenue management",
      "End-to-end governance, audit & reporting"
    ],
    path: "/giai-phap/khai-thac-van-hanh"
  }
];

const TYPICAL_PROJECTS_EN = [
  {
    id: 1,
    name: "CityHouse VIBE City Oasis",
    tag: "INTERNATIONAL & URBAN GUESTS",
    service: "Investment & Development Advisory",
    companionYear: "2019",
    image: "https://cityhousemore.com/uploads/gallery/gallery-1782189975616-358643.webp",
    slug: "city-oasis"
  },
  {
    id: 2,
    name: "CityHouse TERA Kim Nguyen",
    tag: "BUSINESS EXPAT & LONG-STAY",
    service: "Investment & Development Advisory",
    companionYear: "2017",
    image: "https://cityhousemore.com/uploads/gallery/gallery-1782195854527-583048.webp",
    slug: "kim-nguyen"
  },
  {
    id: 3,
    name: "CityHouse VIBE Abora",
    tag: "INTERNATIONAL & URBAN GUESTS",
    service: "Investment & Development Advisory",
    companionYear: "2020",
    image: "https://cityhousemore.com/uploads/gallery/gallery-1782195171956-882833.webp",
    slug: "abora"
  },
  {
    id: 4,
    name: "CityHouse TERA Villea",
    tag: "BUSINESS EXPAT & LONG-STAY",
    service: "Investment & Development Advisory",
    companionYear: "2020",
    image: "https://cityhousemore.com/uploads/gallery/gallery-1782196352717-398720.webp",
    slug: "villea"
  },
  {
    id: 5,
    name: "CityHouse NEST DC Urban Lumen",
    tag: "INTERNATIONAL & PROFESSIONALS",
    service: "Development & Asset Lifecycle Advisory",
    companionYear: "2015",
    image: "https://cityhousemore.com/uploads/gallery/gallery-1782197864346-660114.webp",
    slug: "nest-dc"
  },
  {
    id: 6,
    name: "CityHouse NEST LightHouse Saigon",
    tag: "LEISURE & BUSINESS",
    service: "Investment & Development Advisory",
    companionYear: "2018",
    image: "https://cityhousemore.com/uploads/gallery/gallery-1782202629485-507494.webp",
    slug: "lighthouse-sg"
  },
  {
    id: 7,
    name: "CityHouse NEST Metro Thao Dien",
    tag: "INTERNATIONAL & PROFESSIONALS",
    service: "Operations & Asset Management Advisory",
    companionYear: "2025",
    image: "https://cityhousemore.com/uploads/gallery/gallery-1782203499079-253480.webp",
    slug: "nest-metro"
  }
];

const AWARDS_DATA_EN = [
  {
    brand: "MARK",
    name: "Atelier",
    year: "2024",
    score: "9.0",
    awardName: "Customer Review Award",
    goldCircle: "Gold Circle Award · 2022",
    history: "2023: 8.8/10"
  },
  {
    brand: "VIBE",
    name: "Abora (Ariosa)",
    year: "2024",
    score: "9.0",
    awardName: "Customer Review Award",
    goldCircle: "Gold Circle Award · 2024",
    history: "2023: 8.9/10 · 2022: 9.2/10"
  },
  {
    brand: "NEST",
    name: "LightHouse SG",
    year: "2025",
    score: "9.0",
    awardName: "Customer Review Award",
    goldCircle: "Gold Circle Award · 2025",
    history: "2024: 9.0/10"
  },
  {
    brand: "TERA",
    name: "Kim Nguyen",
    year: "2024",
    score: "9.2",
    awardName: "Customer Review Award",
    goldCircle: "Stable Expat Operations",
    history: "2023: 9.1/10"
  },
  {
    brand: "VIBE",
    name: "City Oasis",
    year: "2022",
    score: "8.9",
    awardName: "Customer Review Award",
    goldCircle: "Award-Winning Green Architecture",
    history: "94% Annual Occupancy"
  },
  {
    brand: "TERA",
    name: "Villea",
    year: "2023",
    score: "9.6",
    awardName: "Customer Review Award",
    goldCircle: "Top Rating Agoda HCMC",
    history: "Annual Lease Ratio > 80%"
  }
];

const INSIGHTS_DATA_EN = insightsArticlesEN.slice(0, 3).map((a) => ({
  id: a.id,
  tag: a.categoryLabel,
  title: a.title,
  desc: a.excerpt,
  date: 'CityHouse Insights',
  readTime: a.readTime,
  image: a.image,
}));

// ── 6. 5 Dòng Thương Hiệu Đặc Trưng (CityHouse Signature Brand Collection) ──
const SIGNATURE_BRANDS = [
  {
    code: "MARK",
    name: "CityHouse MARK",
    segment: "Siêu sang · Concierge 24/7",
    tagline: "Tinh tế · Chuẩn mực · Riêng tư tuyệt đối",
    desc: "Đỉnh cao lưu trú đương đại với quản gia riêng cho lãnh đạo C-Level, nhà ngoại giao và chuyên gia cấp cao.",
    priceRange: "2.000 – 5.000 USD/tháng",
    scaleFit: "10 – 25 căn · Biệt thự / Tòa cao cấp",
    stat: "9.2 Agoda · 96%+",
    flagship: "MARK Atelier Thảo Điền",
    flagshipSlug: "cityhouse-mark-atelier-thao-dien",
    accent: "#C79A3B",
    image: "https://cityhousemore.com/uploads/gallery/gallery-1782188869260-747061.webp"
  },
  {
    code: "SOUL",
    name: "CityHouse SOUL",
    segment: "Boutique · Di sản bản địa",
    tagline: "Tĩnh tại · Bản sắc · Cân bằng thân tâm trí",
    desc: "Khách sạn boutique mang chiều sâu văn hóa, kiến trúc bền vững và mảng xanh sân vườn giữa lòng đô thị.",
    priceRange: "1.200 – 2.500 USD/tháng",
    scaleFit: "15 – 35 phòng · Biệt thự sân vườn",
    stat: "Boutique 5★ · Độc bản",
    flagship: "SOUL Kabana (Quận 1)",
    flagshipSlug: "cityhouse-soul-kabana",
    accent: "#7B9B88",
    image: "https://cityhousemore.com/uploads/gallery/gallery-1786613499840-680885.png"
  },
  {
    code: "VIBE",
    name: "CityHouse VIBE",
    segment: "Đô thị · Sáng tạo & Hybrid",
    tagline: "Cảm hứng · Nghệ thuật · Đậm bản sắc thị giác",
    desc: "Phong cách nhiệt đới đương đại kết hợp lưu trú ngắn và dài hạn, tối ưu hóa giá phòng trên từng đêm.",
    priceRange: "1.000 – 2.200 USD/tháng",
    scaleFit: "20 – 50 căn · Trung tâm Q1, Q3",
    stat: "9.1 Agoda · Gold Circle",
    flagship: "VIBE City Oasis (Quận 1)",
    flagshipSlug: "cityhouse-vibe-city-oasis",
    accent: "#B9887B",
    image: "https://cityhousemore.com/uploads/gallery/gallery-1782189975616-358643.webp"
  },
  {
    code: "TERA",
    name: "CityHouse TERA",
    segment: "Dài hạn · Doanh nghiệp & Gia đình",
    tagline: "Tiện nghi · Thực tế · Bền vững cùng thời gian",
    desc: "Căn hộ dịch vụ chuẩn gia đình cho chuyên gia expat, duy trì tỷ lệ gia hạn hợp đồng năm trên 78%.",
    priceRange: "700 – 1.600 USD/tháng",
    scaleFit: "25 – 80 căn · Tòa nhà độc lập",
    stat: "96%+ kín phòng · Gia hạn 78%",
    flagship: "TERA Kim Nguyen & Villea",
    flagshipSlug: "cityhouse-tera-kim-nguyen",
    accent: "#8A5A3D",
    image: "https://cityhousemore.com/uploads/gallery/gallery-1782195854527-583048.webp"
  },
  {
    code: "NEST",
    name: "CityHouse NEST",
    segment: "Studio thông minh · Tối ưu m²",
    tagline: "Ấm cúng · Linh hoạt · Tối ưu từng mét vuông",
    desc: "Mô hình studio tinh gọn, tích hợp vận hành số tự động giúp rút ngắn thời gian hoàn vốn cho chủ tài sản.",
    priceRange: "450 – 900 USD/tháng",
    scaleFit: "20 – 60 căn · Nhà phố cải tạo",
    stat: "97% kín phòng · 350+ căn",
    flagship: "NEST LightHouse & Metro",
    flagshipSlug: "cityhouse-nest-lighthouse-saigon",
    accent: "#A37367",
    image: "https://cityhousemore.com/uploads/gallery/gallery-1782202629485-507494.webp"
  }
];

const SIGNATURE_BRANDS_EN = [
  {
    code: "MARK",
    name: "CityHouse MARK",
    segment: "Ultra-Luxury · 24/7 Concierge",
    tagline: "Exquisite · Benchmark · Absolute Privacy",
    desc: "Contemporary ultra-luxury residences with dedicated private butler service for C-level executives and diplomats.",
    priceRange: "$2,000 – $5,000 / mo",
    scaleFit: "10 – 25 units · Prime Villa / Tower",
    stat: "9.2 Agoda · 96%+",
    flagship: "MARK Atelier Thao Dien",
    flagshipSlug: "cityhouse-mark-atelier-thao-dien",
    accent: "#C79A3B",
    image: "https://cityhousemore.com/uploads/gallery/gallery-1782188869260-747061.webp"
  },
  {
    code: "SOUL",
    name: "CityHouse SOUL",
    segment: "Boutique · Heritage Soul",
    tagline: "Serene · Authentic · Holistic Balance",
    desc: "Cultural boutique hotels blending sustainable architecture, lush tropical courtyards, and serene urban sanctuary.",
    priceRange: "$1,200 – $2,500 / mo",
    scaleFit: "15 – 35 rooms · Garden Villa",
    stat: "Boutique 5★ · Bespoke",
    flagship: "SOUL Kabana (District 1)",
    flagshipSlug: "cityhouse-soul-kabana",
    accent: "#7B9B88",
    image: "https://cityhousemore.com/uploads/gallery/gallery-1786613499840-680885.png"
  },
  {
    code: "VIBE",
    name: "CityHouse VIBE",
    segment: "Urban Lifestyle · Creative Hybrid",
    tagline: "Inspired · Artistic · Bold Visual Identity",
    desc: "Contemporary tropical lifestyle combining short and long stays to maximize ADR and RevPAR performance.",
    priceRange: "$1,000 – $2,200 / mo",
    scaleFit: "20 – 50 units · Prime D1, D3",
    stat: "9.1 Agoda · Gold Circle",
    flagship: "VIBE City Oasis (District 1)",
    flagshipSlug: "cityhouse-vibe-city-oasis",
    accent: "#B9887B",
    image: "https://cityhousemore.com/uploads/gallery/gallery-1782189975616-358643.webp"
  },
  {
    code: "TERA",
    name: "CityHouse TERA",
    segment: "Long-Stay · Corporate & Family",
    tagline: "Functional · Reliable · Enduring Value",
    desc: "Benchmark full-kitchen serviced residences for corporate expats, sustaining annual lease renewals above 78%.",
    priceRange: "$700 – $1,600 / mo",
    scaleFit: "25 – 80 units · Standalone Bldg",
    stat: "96%+ Occ · 78% Renewal",
    flagship: "TERA Kim Nguyen & Villea",
    flagshipSlug: "cityhouse-tera-kim-nguyen",
    accent: "#8A5A3D",
    image: "https://cityhousemore.com/uploads/gallery/gallery-1782195854527-583048.webp"
  },
  {
    code: "NEST",
    name: "CityHouse NEST",
    segment: "Smart Studio · Space-Optimized",
    tagline: "Cozy · Flexible · Optimized per Sqm",
    desc: "Compact smart studio model with automated digital operations engineered for rapid investor capital payback.",
    priceRange: "$450 – $900 / mo",
    scaleFit: "20 – 60 units · Urban Townhouse",
    stat: "97% Occ · 350+ units",
    flagship: "NEST LightHouse & Metro",
    flagshipSlug: "cityhouse-nest-lighthouse-saigon",
    accent: "#A37367",
    image: "https://cityhousemore.com/uploads/gallery/gallery-1782202629485-507494.webp"
  }
];

export default function HomePage({ onOpenModal }) {
  const { navigate } = useNavigation();
  const { t, isEN } = useLanguage();

  const timelineMilestones = isEN ? timelineDataEN : timelineData;
  const assetSolutions = isEN ? ASSET_SOLUTIONS_EN : ASSET_SOLUTIONS;
  const typicalProjects = isEN ? TYPICAL_PROJECTS_EN : TYPICAL_PROJECTS;
  const awardsData = isEN ? AWARDS_DATA_EN : AWARDS_DATA;
  const insightsData = isEN ? INSIGHTS_DATA_EN : INSIGHTS_DATA;
  const signatureBrands = isEN ? SIGNATURE_BRANDS_EN : SIGNATURE_BRANDS;

  // State for Project Carousel
  const [currentProjectIndex, setCurrentProjectIndex] = useState(0);
  const carouselTouchStartX = useRef(null);

  // State for Core Advantages FAQ-style expansion
  const [openAdvantageIdx, setOpenAdvantageIdx] = useState(null);

  // State for Mobile Interactive Stepper & Solution Tabs
  const [activeProcessStep, setActiveProcessStep] = useState(0);
  const [activeSolutionIdx, setActiveSolutionIdx] = useState(0);

  // State for 15-Year Horizontal Timeline (first milestone open by default; click active node to collapse)
  const [activeMilestoneIdx, setActiveMilestoneIdx] = useState(0);
  const activeMilestone = activeMilestoneIdx !== null ? timelineMilestones[activeMilestoneIdx] : null;

  // State for Form Submission
  const [formData, setFormData] = useState({
    fullName: '',
    phone: '',
    email: '',
    propertyType: '',
    interests: [],
    message: ''
  });
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [formSubmitting, setFormSubmitting] = useState(false);
  const [formErrors, setFormErrors] = useState({});
  const [formSubmitError, setFormSubmitError] = useState('');

  const handleSpaLink = (path, e) => {
    if (!e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey) {
      e.preventDefault();
      navigate(path);
    }
  };

  const handleBrandLink = (brandCode, e) => {
    if (!e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey) {
      e.preventDefault();
      try {
        window.sessionStorage.setItem('cityhouse_selected_brand', brandCode);
      } catch {
        // Ignore storage errors in restricted browsing contexts
      }
      navigate('/thuong-hieu');
    }
  };

  const renderHeroStatValue = (rawValue) => {
    const str = String(rawValue || '').trim();
    if (str.endsWith('+')) {
      const base = str.slice(0, -1);
      return (
        <>
          <span>{base}</span>
          <sup className="font-sans text-[15px] sm:text-[17px] font-medium text-[#8A5A3D] ml-0.5 align-super">+</sup>
        </>
      );
    }
    const unitMatch = str.match(/^([0-9.,]+)\s*(.+)$/);
    if (unitMatch) {
      return (
        <>
          <span>{unitMatch[1]}</span>
          <span className="font-serif text-[17px] sm:text-[19px] font-normal italic text-[#8A5A3D] ml-1.5">
            {unitMatch[2]}
          </span>
        </>
      );
    }
    return str;
  };

  const heroSystemStats = [
    {
      id: 'properties',
      href: '/dang-hoat-dong',
      icon: Building,
      value: t('home.heroStat1Val', '40+'),
      label: t('home.heroStat1Label', 'BẤT ĐỘNG SẢN'),
      sub: t('home.heroStat1Sub', 'Hơn 1.000 Đơn vị lưu trú'),
    },
    {
      id: 'guests',
      href: '/ve-he-thong',
      icon: Users,
      value: t('home.heroStat2Val', '200.000+'),
      label: t('home.heroStat2Label', 'LƯỢT KHÁCH NĂM 2025'),
      sub: t('home.heroStat2Sub', 'Khách lưu trú toàn hệ thống'),
    },
    {
      id: 'aum',
      href: '/giai-phap',
      icon: TrendingUp,
      value: t('home.heroStat3Val', '5.000 Tỷ'),
      label: t('home.heroStat3Label', 'TỔNG GIÁ TRỊ TÀI SẢN QUẢN LÝ'),
      sub: t('home.heroStat3Sub', 'Giá trị danh mục CityHouse đang quản lý'),
    },
  ];

  const nextProject = () => {
    setCurrentProjectIndex((prev) => (prev + 1) % typicalProjects.length);
  };

  const prevProject = () => {
    setCurrentProjectIndex((prev) => (prev - 1 + typicalProjects.length) % typicalProjects.length);
  };

  const handleCarouselKeyDown = (e) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      nextProject();
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      prevProject();
    }
  };

  const handleCarouselTouchStart = (e) => {
    carouselTouchStartX.current = e.touches?.[0]?.clientX ?? null;
  };

  const handleCarouselTouchEnd = (e) => {
    if (carouselTouchStartX.current === null) return;
    const endX = e.changedTouches?.[0]?.clientX;
    if (typeof endX !== 'number') return;
    const diff = carouselTouchStartX.current - endX;
    if (Math.abs(diff) > 40) {
      if (diff > 0) nextProject();
      else prevProject();
    }
    carouselTouchStartX.current = null;
  };

  const handleCheckboxChange = (value) => {
    setFormData(prev => {
      const exists = prev.interests.includes(value);
      return {
        ...prev,
        interests: exists ? prev.interests.filter(i => i !== value) : [...prev.interests, value]
      };
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setFormSubmitError('');
    const validationErrors = validateContactFields(formData, isEN, {
      requireEmail: false,
      requireMessage: false,
    });
    if (Object.keys(validationErrors).length > 0) {
      setFormErrors(validationErrors);
      return;
    }

    setFormErrors({});
    setFormSubmitting(true);
    const result = await submitContactLead({
      fullName: formData.fullName.trim(),
      phone: formData.phone.trim(),
      email: formData.email.trim() || undefined,
      propertyType: formData.propertyType || 'other',
      interest: formData.interests[0] || 'evaluate',
      note: formData.message.trim() || undefined,
    });
    setFormSubmitting(false);

    if (!result.ok) {
      setFormSubmitError(
        result.error ||
        (isEN
          ? 'Unable to send your request right now. Please try again or call 0878 253 545.'
          : 'Không thể gửi yêu cầu lúc này. Vui lòng thử lại hoặc gọi 0878 253 545.')
      );
      return;
    }

    setFormSubmitted(true);
  };

  return (
    <div className="homepage-cityhouse text-[#0F1A41] bg-[#F4EFEA] overflow-hidden selection:bg-[#B9887B] selection:text-white font-sans">

      {/* ══════════════════════════════════════════════════════════
          SECTION 0: HERO (TƯƠNG THÍCH CHUẨN XÁC VỚI CITYHOUSEMORE.COM)
          Split Screen: Left Linen Cream Text + Integrated System Panel | Right Video
      ══════════════════════════════════════════════════════════ */}
      <section className="relative w-full min-h-0 sm:min-h-[540px] lg:min-h-[min(calc(100dvh-68px),720px)] flex flex-col justify-center overflow-hidden bg-[#0F1A41]">

        {/* Desktop Split Layout (xl screens) */}
        <div className="absolute inset-0 z-0 hidden xl:flex">
          {/* Left Warm Linen Background */}
          <div className="relative min-w-0 flex-1 bg-[#F4EFEA] shadow-[20px_0_40px_rgba(0,0,0,0.18)] z-10"></div>

          {/* Right Video Container */}
          <div className="relative h-full w-[42vw] max-w-[640px] shrink-0 overflow-hidden bg-[#0F1A41] z-0">
            <video
              className="absolute inset-0 block w-full h-full object-cover object-center"
              autoPlay
              muted
              loop
              playsInline
              preload="metadata"
            >
              <source src="https://cityhousemore.com/videos/VIDMOREUPDATE.mp4" type="video/mp4" />
              Trình duyệt của bạn không hỗ trợ thẻ video.
            </video>
          </div>

          {/* Right Edge Architectural Vertical Tag */}
          <div className="relative w-12 shrink-0 bg-[#0F1A41] flex items-center justify-center border-l border-white/10 shadow-2xl z-20">
            <span className="font-sans text-white/60 text-[10px] font-semibold tracking-[0.4em] uppercase -rotate-90 whitespace-nowrap">
              HO CHI MINH CITY
            </span>
          </div>
        </div>

        {/* Mobile/Tablet Fallback Background with Contrast Scrim */}
        <div className="absolute inset-0 bg-[#F4EFEA] z-0 xl:hidden">
          <div className="absolute inset-0 opacity-12 pointer-events-none">
            <img
              src="https://cityhousemore.com/uploads/gallery/gallery-1782189975616-358643.webp"
              alt="CityHouse Architectural"
              className="w-full h-full object-cover object-center"
            />
          </div>
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background:
                'linear-gradient(180deg, rgba(244,239,234,0.92) 0%, rgba(244,239,234,0.85) 50%, rgba(244,239,234,0.96) 100%)',
            }}
            aria-hidden="true"
          />
        </div>

        {/* Hero Central Content */}
        <div className="relative z-20 w-full max-w-[1300px] mx-auto px-4 sm:px-6 md:px-8 py-6 sm:py-10 lg:py-10">
          <div className="max-w-[620px] text-[#0F1A41]">
            {/* Tagline */}
            <p className="font-sans text-[11px] font-bold tracking-[0.25em] text-[#8A5A3D] uppercase mb-2.5 sm:mb-3">
              {t('home.heroTag', 'CITYHOUSE')}
            </p>

            {/* Headline (Playfair Display) */}
            <h1 className="font-serif text-3xl sm:text-4xl md:text-[44px] lg:text-[48px] font-normal leading-[1.12] mb-3 md:mb-3.5 text-[#0F1A41] tracking-tight">
              <span className="block">{t('home.heroTitle1', 'QUẢN LÝ GIA SẢN')}</span>{' '}
              <span className="block text-[#8A5A3D] font-serif italic">{t('home.heroTitle2', 'VỮNG BỀN GIA TỘC')}</span>
            </h1>

            {/* Direct Service Description */}
            <p className="font-sans text-sm sm:text-[15px] font-normal leading-relaxed text-[#0F1A41]/90 mb-2.5 text-left">
              {isEN
                ? 'CityHouse helps property owners develop, renovate, and operate hospitality real estate—generating stable cash flow and compounding long-term asset value.'
                : 'CityHouse giúp chủ đầu tư phát triển, cải tạo và vận hành bất động sản lưu trú để tạo dòng tiền ổn định và gia tăng giá trị tài sản.'}
            </p>

            {/* Target Audience */}
            <p className="font-sans text-xs sm:text-sm font-medium text-[#8A5A3D] mb-5 md:mb-6 leading-relaxed">
              {isEN
                ? 'For owners of apartment buildings, boutique hotels, serviced residences, resorts, and hospitality assets seeking repositioning.'
                : 'Dành cho chủ tòa nhà, khách sạn, căn hộ dịch vụ, resort, tài sản lưu trú cần tái định vị.'}
            </p>

            {/* Action Links: Clear Primary & Secondary Hierarchy */}
            <div className="flex flex-col sm:flex-row gap-3 sm:gap-6 items-stretch sm:items-center">
              <a
                href="#contact"
                onClick={(e) => {
                  e.preventDefault();
                  const el = document.getElementById('contact');
                  if (el) {
                    el.scrollIntoView({ behavior: 'smooth', block: 'start' });
                  } else {
                    navigate('/contact');
                  }
                }}
                className="font-sans inline-flex items-center justify-center px-6 sm:px-8 py-3 text-[11px] font-bold uppercase tracking-[0.14em] bg-[#B9887B] text-white rounded-full transition-all duration-300 hover:bg-[#A37367] shadow-md active:scale-[0.98] cursor-pointer text-center"
              >
                {isEN ? 'GET ADVISORY FOR MY PROPERTY' : 'ĐẶT LỊCH TƯ VẤN'}
              </a>

              <a
                href="#stage-selector"
                onClick={(e) => {
                  e.preventDefault();
                  const el = document.getElementById('stage-selector') || document.getElementById('giai-phap');
                  if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
                  else navigate('/giai-phap');
                }}
                className="font-sans inline-flex items-center justify-center sm:justify-start py-2 sm:py-0 text-[11px] font-bold uppercase tracking-[0.14em] text-[#0F1A41] transition-colors duration-300 hover:text-[#8A5A3D] active:text-[#A37367] cursor-pointer"
              >
                {isEN ? 'SEE HOW CITYHOUSE HELPS' : 'GIẢI PHÁP TÀI SẢN CITYHOUSE'}
                <span className="ml-2 font-light text-lg leading-none">→</span>
              </a>
            </div>

            {/* Sub-badge */}
            <div className="mt-4 md:mt-5 flex items-center gap-3 sm:gap-3.5">
              <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-full border border-[#0F1A41]/30 flex items-center justify-center shrink-0">
                <Flag className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#0F1A41]" />
              </div>
              <span className="font-sans text-xs sm:text-[13px] font-medium text-[#0F1A41]/80">
                {t('home.heroCompanion', 'Đồng hành từ chiến lược đến vận hành')}
              </span>
            </div>

            {/* Harmonious System Metrics Cards (40+ | 200.000+ | 5.000 Tỷ) */}
            <div className="mt-5 sm:mt-6 grid grid-cols-3 gap-2 sm:gap-3">
              {heroSystemStats.map((stat) => {
                const Icon = stat.icon;
                return (
                  <a
                    key={stat.id}
                    href={stat.href}
                    onClick={(e) => handleSpaLink(stat.href, e)}
                    className="group relative overflow-hidden rounded-xl bg-gradient-to-br from-[#FFFEFB] via-[#FAF6F0] to-[#F4EFEA] border border-[#0F1A41]/10 hover:border-[#B9887B]/70 p-2.5 sm:p-4 shadow-[0_10px_26px_-14px_rgba(15,26,65,0.16)] hover:shadow-[0_16px_32px_-14px_rgba(15,26,65,0.22)] hover:-translate-y-0.5 transition-all duration-300 flex flex-col items-start cursor-pointer"
                  >
                    {/* Subtle terracotta top hairline */}
                    <span
                      className="pointer-events-none absolute top-0 inset-x-0 h-[2px] bg-gradient-to-r from-[#B9887B]/75 via-[#B9887B]/25 to-transparent"
                      aria-hidden="true"
                    />

                    {/* Icon & subtle arrow */}
                    <div className="flex items-center justify-between w-full mb-1.5 sm:mb-2.5 shrink-0">
                      <div className="w-6 h-6 sm:w-7 sm:h-7 rounded-full border border-[#B9887B]/40 bg-[#B9887B]/10 group-hover:border-[#8A5A3D] group-hover:bg-[#B9887B]/20 flex items-center justify-center text-[#8A5A3D] transition-colors">
                        <Icon className="w-3 h-3 sm:w-3.5 sm:h-3.5" strokeWidth={1.5} />
                      </div>
                      <ArrowUpRight
                        size={13}
                        className="hidden sm:block text-[#0F1A41]/25 group-hover:text-[#8A5A3D] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all shrink-0"
                      />
                    </div>

                    <div className="min-w-0 flex-1 w-full">
                      <div className="font-serif text-[17px] sm:text-[24px] lg:text-[27px] font-normal text-[#0F1A41] group-hover:text-[#8A5A3D] tracking-tight leading-none mb-1 sm:mb-1.5 transition-colors duration-300">
                        {renderHeroStatValue(stat.value)}
                      </div>
                      <div className="font-sans text-[8.5px] sm:text-[9.5px] font-bold uppercase tracking-[0.08em] sm:tracking-[0.12em] text-[#8A5A3D] leading-tight sm:leading-snug mb-0 sm:mb-0.5">
                        {stat.label}
                      </div>
                      <p className="hidden sm:block font-sans text-[11px] text-[#0F1A41]/70 leading-snug mb-0">
                        {stat.sub}
                      </p>
                    </div>
                  </a>
                );
              })}
            </div>
          </div>
        </div>

      </section>

      {/* ══════════════════════════════════════════════════════════
          SECTION 1: BẠN ĐANG Ở GIAI ĐOẠN NÀO? (ĐỊNH HƯỚNG NHANH)
      ══════════════════════════════════════════════════════════ */}
      <section id="stage-selector" className="w-full bg-[#0F1A41] text-white py-10 md:py-20 border-t border-[#B9887B]/25 font-sans">
        <div className="max-w-[1300px] mx-auto px-6 md:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 mb-6 md:mb-10">
            <div className="max-w-2xl">
              <p className="font-sans text-[11px] font-bold uppercase tracking-[0.2em] text-[#B9887B] mb-2">
                {isEN ? 'WHAT SUPPORT DO YOU NEED?' : 'BẠN ĐANG CẦN HỖ TRỢ ĐIỀU GÌ?'}
              </p>
              <h2 className="font-serif text-2xl sm:text-3xl md:text-4xl font-normal text-white leading-[1.2] tracking-tight">
                {isEN ? 'Which stage is your property at?' : 'Bạn đang ở giai đoạn nào?'}
              </h2>
            </div>
            <span className="md:hidden font-sans text-[10px] font-semibold uppercase tracking-[0.18em] text-white/45 flex items-center gap-1.5">
              <span>{isEN ? 'Swipe to explore' : 'Vuốt để xem'}</span>
              <ArrowRight size={11} />
            </span>
          </div>

          <div className="flex md:grid md:grid-cols-3 gap-3.5 md:gap-6 overflow-x-auto md:overflow-visible snap-x snap-mandatory no-scrollbar -mx-6 px-6 md:mx-0 md:px-0 pb-1 md:pb-0">
            {[
              {
                num: '01',
                title: isEN ? 'Develop a New Project' : 'Phát triển dự án mới',
                desc: isEN
                  ? 'Define the right hospitality model, assess market demand, and build a viable investment plan.'
                  : 'Định vị mô hình, đánh giá thị trường và xây dựng phương án đầu tư khả thi.',
                href: '/giai-phap/dau-tu-phat-trien-du-an',
              },
              {
                num: '02',
                title: isEN ? 'Renovate Existing Property' : 'Cải tạo tài sản hiện có',
                desc: isEN
                  ? 'Upgrade spaces, reposition your product segment, and improve underperforming occupancy yields.'
                  : 'Nâng cấp không gian, tái định vị phân khúc và cải thiện hiệu quả khai thác.',
                href: '/giai-phap/cai-tao-tai-dinh-vi',
              },
              {
                num: '03',
                title: isEN ? 'Find an Operations Partner' : 'Tìm đơn vị vận hành',
                desc: isEN
                  ? 'Establish hospitality SOPs, multi-channel sales, and transparent revenue governance.'
                  : 'Thiết lập hệ thống vận hành, kinh doanh đa kênh và kiểm soát doanh thu minh bạch.',
                href: '/giai-phap/khai-thac-van-hanh',
              },
            ].map((stage, idx, arr) => {
              const cardTheme = getCardStepTheme(idx, arr.length, { surface: 'dark' });
              return (
                <div
                  key={stage.num}
                  className={`w-[80vw] sm:w-[58vw] md:w-auto shrink-0 snap-start ${cardTheme.card} ${cardTheme.cardHover} border rounded-2xl p-5 sm:p-7 flex flex-col justify-between transition-all group`}
                >
                  <div>
                    <span className={`font-sans text-[11px] font-bold tracking-[0.2em] ${cardTheme.accent} block mb-2.5 sm:mb-3`}>
                      {stage.num}
                    </span>
                    <h3 className={`font-serif text-lg sm:text-xl font-semibold ${cardTheme.title} mb-2 sm:mb-3 leading-snug`}>
                      {stage.title}
                    </h3>
                    <p className={`font-sans text-[13px] sm:text-sm ${cardTheme.body} leading-relaxed mb-5 sm:mb-6`}>
                      {stage.desc}
                    </p>
                  </div>
                  <a
                    href={stage.href}
                    onClick={(e) => handleSpaLink(stage.href, e)}
                    className={`inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.14em] ${cardTheme.cta} transition-colors mt-auto`}
                  >
                    <span>{isEN ? 'View matching solution' : 'Xem giải pháp phù hợp'}</span>
                    <ArrowRight size={14} className="transition-transform group-hover:translate-x-1" />
                  </a>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════════
          SECTION 1.5: HỆ SINH THÁI 5 DÒNG THƯƠNG HIỆU ĐẶC TRƯNG CITYHOUSE
      ══════════════════════════════════════════════════════════ */}
      <section id="brands-collection" className="relative w-full bg-[#F4EFEA] text-[#0F1A41] py-10 md:py-20 border-t border-[#E9E1D2] overflow-hidden font-sans">
        {/* Subtle Architectural Glow */}
        <div
          className="pointer-events-none absolute -top-32 right-0 w-[480px] h-[480px] rounded-full opacity-20 blur-3xl"
          style={{ background: 'radial-gradient(circle, #B9887B 0%, transparent 70%)' }}
          aria-hidden="true"
        />

        <div className="relative z-10 max-w-[1300px] mx-auto px-6 md:px-8">
          {/* Header Row */}
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 pb-5 mb-6 md:pb-7 md:mb-9 border-b border-[#0F1A41]/10">
            <div className="max-w-xl">
              <p className="font-sans text-[11px] font-bold uppercase tracking-[0.22em] text-[#8A5A3D] mb-2 flex items-center gap-2">
                <span className="w-1.5 h-1.5 rotate-45 bg-[#8A5A3D] inline-block" aria-hidden="true"></span>
                <span>
                  {isEN ? '5 SIGNATURE BRAND LINES' : '5 DÒNG THƯƠNG HIỆU ĐẶC TRƯNG'}
                </span>
              </p>
              <h2 className="font-serif text-2xl sm:text-3xl md:text-4xl font-normal text-[#0F1A41] leading-[1.2] tracking-tight">
                {isEN ? (
                  <>
                    Every Asset,{' '}
                    <span className="text-[#8A5A3D] italic">a Distinct Identity</span>
                  </>
                ) : (
                  <>
                    Mỗi tài sản,{' '}
                    <span className="text-[#8A5A3D] italic">một bản sắc riêng</span>
                  </>
                )}
              </h2>
              <p className="font-sans text-sm sm:text-base text-[#0F1A41]/75 mt-2 leading-relaxed font-normal">
                {isEN
                  ? 'From private ultra-luxury villas to smart urban studios — explore 5 hospitality standards by CityHouse.'
                  : 'Từ biệt thự hạng sang đến studio đô thị tinh gọn - khám phá 5 chuẩn mực lưu trú của CityHouse.'}
              </p>
            </div>

            <div className="flex items-center justify-between sm:justify-start gap-4">
              <a
                href="/thuong-hieu"
                onClick={(e) => handleSpaLink('/thuong-hieu', e)}
                className="font-sans inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full border border-[#0F1A41]/25 hover:border-[#8A5A3D] text-[#0F1A41] hover:text-[#8A5A3D] bg-white hover:bg-[#FFFEFB] text-[11px] font-bold uppercase tracking-[0.15em] transition-all duration-300 shrink-0 cursor-pointer shadow-2xs"
              >
                <span>{isEN ? 'Explore 5 brands' : 'Khám phá 5 thương hiệu'}</span>
                <ArrowUpRight size={14} />
              </a>
              <span className="sm:hidden font-sans text-[10px] font-semibold uppercase tracking-[0.16em] text-[#0F1A41]/45 flex items-center gap-1">
                <span>{isEN ? 'Swipe' : 'Vuốt'}</span>
                <ArrowRight size={11} />
              </span>
            </div>
          </div>

          {/* 5 Concise Brand Teaser Cards (Horizontal Snap on Mobile, Grid on Desktop) */}
          <div className="flex sm:grid sm:grid-cols-2 lg:grid-cols-5 gap-3.5 sm:gap-4 overflow-x-auto sm:overflow-visible snap-x snap-mandatory no-scrollbar -mx-6 px-6 sm:mx-0 sm:px-0 pb-2 sm:pb-0">
            {signatureBrands.map((brand) => (
              <a
                key={brand.code}
                href="/thuong-hieu"
                onClick={(e) => handleBrandLink(brand.code, e)}
                className="w-[68vw] sm:w-auto shrink-0 snap-start group bg-white hover:bg-[#FFFEFB] border border-[#0F1A41]/10 hover:border-[#B9887B] rounded-2xl overflow-hidden flex flex-col justify-between transition-all duration-300 hover:-translate-y-1 hover:shadow-xl cursor-pointer shadow-sm"
                style={{ borderTop: `3px solid ${brand.accent}` }}
              >
                <div>
                  <div className="relative aspect-[16/10] overflow-hidden bg-[#0F1A41]">
                    <img
                      src={brand.image}
                      alt={brand.name}
                      loading="lazy"
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0F1A41]/85 via-transparent to-black/15" />
                    <div className="absolute bottom-3 left-3.5 flex items-center gap-2">
                      <span
                        className="w-2 h-2 rounded-full shrink-0"
                        style={{ backgroundColor: brand.accent }}
                      />
                      <span className="font-serif text-xl tracking-wide text-white">
                        {brand.code}
                      </span>
                    </div>
                  </div>

                  <div className="p-4">
                    <div className="font-sans text-[10px] font-bold uppercase tracking-[0.15em] text-[#8A5A3D] mb-1 truncate">
                      {brand.segment}
                    </div>
                    <p className="font-serif text-[13px] italic text-[#0F1A41]/75 leading-snug line-clamp-2">
                      “{brand.tagline}”
                    </p>
                  </div>
                </div>

                <div className="mx-4 pb-3.5 pt-2.5 flex items-center justify-between text-[10px] font-bold uppercase tracking-[0.14em] text-[#0F1A41]/60 group-hover:text-[#8A5A3D] transition-colors border-t border-[#0F1A41]/10">
                  <span>{isEN ? 'Discover' : 'Tìm hiểu thêm'}</span>
                  <ArrowRight size={13} className="transition-transform group-hover:translate-x-1" />
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════════
          SECTION 2: QUY TRÌNH 5 BƯỚC ĐỒNG HÀNH CÙNG CHỦ ĐẦU TƯ
      ══════════════════════════════════════════════════════════ */}
      <section className="w-full bg-white py-10 md:py-20 border-t border-[#0F1A41]/10 font-sans">
        <div className="max-w-[1300px] mx-auto px-6 md:px-8">
          {/* 5-Step Process */}
          {(() => {
            const processSteps = [
              {
                step: '01',
                title: isEN ? 'Receive Property Brief' : 'Tiếp nhận thông tin tài sản',
                desc: isEN
                  ? 'Discuss location, scale, current condition, and investment objectives.'
                  : 'Trao đổi về vị trí, quy mô, hiện trạng và mục tiêu đầu tư.',
              },
              {
                step: '02',
                title: isEN ? 'Survey & Preliminary Review' : 'Khảo sát và đánh giá sơ bộ',
                desc: isEN
                  ? 'Analyze market potential, operational gaps, and yield upside.'
                  : 'Phân tích tiềm năng, vấn đề hiện tại và cơ hội cải thiện.',
              },
              {
                step: '03',
                title: isEN ? 'Tailored Solution Proposal' : 'Đề xuất giải pháp',
                desc: isEN
                  ? 'Recommend the optimal model, renovation scope, or operations plan.'
                  : 'Đưa ra mô hình, định hướng cải tạo hoặc phương án vận hành phù hợp.',
              },
              {
                step: '04',
                title: isEN ? 'Implementation Roadmap' : 'Lập kế hoạch triển khai',
                desc: isEN
                  ? 'Define scope of work, budget, timeline, and key delivery milestones.'
                  : 'Xác định phạm vi công việc, thời gian và các mốc thực hiện.',
              },
              {
                step: '05',
                title: isEN ? 'Operate & Optimize Yield' : 'Đồng hành vận hành và tối ưu',
                desc: isEN
                  ? 'Monitor KPIs, uphold service quality, and compound recurring cash flow.'
                  : 'Theo dõi hiệu quả, kiểm soát chất lượng và cải thiện dòng tiền.',
              },
            ];
            const activeStep = processSteps[activeProcessStep] || processSteps[0];
            const activeTheme = getCardStepTheme(activeProcessStep, processSteps.length, { surface: 'white' });

            return (
              <div>
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-3 md:gap-4 mb-6 md:mb-10">
                  <div className="max-w-2xl">
                    <p className="font-sans text-[11px] font-bold uppercase tracking-[0.2em] text-[#8A5A3D] mb-2">
                      {isEN ? 'HOW WE WORK' : 'QUY TRÌNH LÀM VIỆC'}
                    </p>
                    <h2 className="font-serif text-2xl sm:text-3xl md:text-4xl font-normal text-[#0F1A41] tracking-tight">
                      {isEN ? 'Partnering Process with Property Owners' : 'Quy trình đồng hành cùng chủ đầu tư'}
                    </h2>
                  </div>
                  <p className="font-sans text-xs sm:text-base text-[#0F1A41]/75 max-w-sm leading-relaxed">
                    {isEN
                      ? 'Clear milestones from initial inquiry to live operations—with no obligation after preliminary assessment.'
                      : 'Lộ trình minh bạch từ lúc tiếp nhận thông tin đến khi vận hành - không ràng buộc sau tư vấn sơ bộ.'}
                  </p>
                </div>

                {/* Mobile Interactive Stepper (< sm) */}
                <div className="sm:hidden">
                  <div className="grid grid-cols-5 border-b border-[#0F1A41]/12 mb-4">
                    {processSteps.map((p, idx) => {
                      const isCurrent = idx === activeProcessStep;
                      return (
                        <button
                          key={p.step}
                          type="button"
                          onClick={() => setActiveProcessStep(idx)}
                          aria-pressed={isCurrent}
                          className={`relative py-2.5 text-center transition-colors cursor-pointer ${isCurrent ? 'text-[#0F1A41]' : 'text-[#0F1A41]/35'}`}
                        >
                          <span className="font-serif text-lg font-semibold block leading-none">{p.step}</span>
                          <span
                            className={`absolute left-2 right-2 -bottom-[1px] h-[2px] transition-opacity ${isCurrent ? 'bg-[#8A5A3D] opacity-100' : 'opacity-0'}`}
                            aria-hidden="true"
                          />
                        </button>
                      );
                    })}
                  </div>

                  <div className={`border ${activeTheme.card} rounded-2xl p-5 flex flex-col gap-3 transition-all`}>
                    <div className="flex items-center justify-between">
                      <span className={`font-sans text-[10px] font-bold uppercase tracking-[0.2em] ${activeTheme.accent}`}>
                        {isEN ? `STEP ${activeStep.step} / 05` : `BƯỚC ${activeStep.step} / 05`}
                      </span>
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => setActiveProcessStep((prev) => (prev - 1 + processSteps.length) % processSteps.length)}
                          aria-label={isEN ? 'Previous step' : 'Bước trước'}
                          className="w-7 h-7 rounded-full border border-[#0F1A41]/15 flex items-center justify-center text-[#0F1A41]/70 active:scale-95"
                        >
                          <ChevronLeft size={14} />
                        </button>
                        <button
                          type="button"
                          onClick={() => setActiveProcessStep((prev) => (prev + 1) % processSteps.length)}
                          aria-label={isEN ? 'Next step' : 'Bước tiếp theo'}
                          className="w-7 h-7 rounded-full border border-[#0F1A41]/15 flex items-center justify-center text-[#0F1A41]/70 active:scale-95"
                        >
                          <ChevronRight size={14} />
                        </button>
                      </div>
                    </div>
                    <h3 className={`font-serif text-lg font-semibold ${activeTheme.title} leading-snug`}>
                      {activeStep.title}
                    </h3>
                    <p className={`font-sans text-sm ${activeTheme.body} leading-relaxed`}>
                      {activeStep.desc}
                    </p>
                  </div>
                </div>

                {/* Tablet & Desktop 5-Column Grid (>= sm) */}
                <div className="hidden sm:grid sm:grid-cols-2 lg:grid-cols-5 gap-4">
                  {processSteps.map((p, idx, arr) => {
                    const cardTheme = getCardStepTheme(idx, arr.length, { surface: 'white' });
                    return (
                      <div key={p.step} className={`border ${cardTheme.card} ${cardTheme.cardHover} rounded-2xl p-5 flex flex-col gap-2 transition-all`}>
                        <span className={`font-serif text-2xl font-bold ${cardTheme.accent}`}>{p.step}</span>
                        <h3 className={`font-serif text-base sm:text-lg font-semibold ${cardTheme.title} leading-snug`}>{p.title}</h3>
                        <p className={`font-sans text-[13px] sm:text-sm ${cardTheme.body} leading-relaxed`}>{p.desc}</p>
                      </div>
                    );
                  })}
                </div>
              </div>
            );
          })()}
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════════
          SECTION 3: DẤU ẤN CITYHOUSE - 15 NĂM PHÁT TRIỂN VÀ ĐỒNG HÀNH
      ══════════════════════════════════════════════════════════ */}
      <section id="milestone" className="relative overflow-hidden bg-[#F4EFEA] py-10 md:py-20 font-sans border-t border-[#E9E1D2]">

        {/* Background Decorative Vector Geometry */}
        <div className="pointer-events-none absolute inset-0 opacity-25">
          <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <pattern id="gridPattern" width="100" height="100" patternUnits="userSpaceOnUse">
                <path d="M 100 0 L 0 0 0 100" fill="none" stroke="#B9887B" strokeWidth="0.5" strokeOpacity="0.25" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#gridPattern)" />
            <circle cx="0" cy="0" r="300" fill="none" stroke="#B9887B" strokeWidth="0.5" strokeOpacity="0.2" />
            <circle cx="100%" cy="100%" r="400" fill="none" stroke="#B9887B" strokeWidth="0.5" strokeOpacity="0.2" />
          </svg>
        </div>

        <div className="relative z-10 mx-auto max-w-[1300px] px-6 md:px-8">

          {/* Section Heading */}
          <div className="mx-auto max-w-2xl text-center mb-6 md:mb-12">
            <p className="font-sans mb-2 text-[11px] font-bold uppercase tracking-[0.22em] text-[#B9887B]">
              {t('home.timelineBadge', 'DẤU ẤN CITYHOUSE')}
            </p>
            <h2 className="font-serif text-2xl sm:text-3xl md:text-4xl font-normal uppercase leading-tight text-[#0F1A41] tracking-tight">
              {t('home.timelineTitle', '15 năm phát triển và đồng hành')}
            </h2>
            <div className="mx-auto mt-4 h-[1px] w-10 bg-[#B9887B]/70"></div>
          </div>

          {/* Minimalist Luxury Horizontal Timeline */}
          <div className="mx-auto max-w-5xl">
            {/* Hairline Tab Strip */}
            <div className="grid grid-cols-5 border-b border-[#0F1A41]/12">
              {timelineMilestones.map((item, idx) => {
                const isActive = activeMilestoneIdx === idx;
                return (
                  <button
                    key={item.year}
                    type="button"
                    aria-expanded={isActive}
                    onClick={() => setActiveMilestoneIdx(isActive ? null : idx)}
                    className="group relative pb-3.5 sm:pb-5 pt-1 px-0.5 sm:px-3 text-center transition-colors cursor-pointer focus:outline-none"
                  >
                    <span
                      className={`block font-serif text-lg sm:text-3xl md:text-[34px] font-light leading-none tracking-tight transition-colors duration-300 ${isActive
                        ? 'text-[#0F1A41]'
                        : 'text-[#0F1A41]/35 group-hover:text-[#0F1A41]/75'
                        }`}
                    >
                      {item.year}
                    </span>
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
            {activeMilestone && (
              <div className="mt-5 md:mt-7 rounded-2xl bg-white border border-[#0F1A41]/10 shadow-sm overflow-hidden">
                <div className="grid grid-cols-1 md:grid-cols-12 items-stretch">
                  {/* Text & Controls */}
                  <div className="md:col-span-7 p-4 sm:p-9 lg:p-10 flex flex-col justify-between gap-4 sm:gap-6">
                    <div>
                      <div className="flex items-center justify-between gap-4 mb-3">
                        <span className="font-sans text-[10px] font-bold uppercase tracking-[0.22em] text-[#B9887B]">
                          0{activeMilestoneIdx + 1} / 0{timelineMilestones.length} &nbsp;·&nbsp; {activeMilestone.year}
                        </span>
                        <button
                          type="button"
                          onClick={() => setActiveMilestoneIdx(null)}
                          className="font-sans inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-[0.18em] text-[#0F1A41]/45 hover:text-[#8A5A3D] transition-colors cursor-pointer"
                        >
                          <span>{isEN ? 'Close' : 'Thu gọn'}</span>
                          <ChevronDown size={13} className="rotate-180" />
                        </button>
                      </div>

                      <h3 className="font-serif text-2xl sm:text-[26px] font-normal text-[#0F1A41] leading-snug">
                        {activeMilestone.tag}
                      </h3>
                      <div className="mt-3 mb-4 h-[1px] w-10 bg-[#B9887B]/60" />

                      <p className="font-sans text-sm sm:text-[15px] font-light leading-relaxed text-[#0F1A41]/75">
                        {activeMilestone.desc}
                      </p>
                    </div>

                    {/* Minimalist Prev / Next (hidden at start/end boundaries) */}
                    <div className="pt-4 border-t border-[#0F1A41]/8 flex items-center justify-between">
                      {activeMilestoneIdx > 0 ? (
                        <button
                          type="button"
                          onClick={() => setActiveMilestoneIdx(activeMilestoneIdx - 1)}
                          className="font-sans inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.16em] text-[#0F1A41]/60 hover:text-[#8A5A3D] transition-colors cursor-pointer"
                        >
                          <ChevronLeft size={14} />
                          <span>{isEN ? 'Previous' : 'Mốc trước'}</span>
                        </button>
                      ) : (
                        <span aria-hidden="true" />
                      )}

                      {activeMilestoneIdx < timelineMilestones.length - 1 ? (
                        <button
                          type="button"
                          onClick={() => setActiveMilestoneIdx(activeMilestoneIdx + 1)}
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

                  {/* Architectural Photo (Fixed synchronized frame across all milestones) */}
                  <div className="md:col-span-5 relative aspect-[16/9] md:aspect-auto md:min-h-[300px] w-full overflow-hidden bg-[#E9E1D2]">
                    <img
                      key={activeMilestone.year}
                      src={activeMilestone.image}
                      alt={activeMilestone.alt || activeMilestone.year}
                      loading="lazy"
                      className="absolute inset-0 w-full h-full object-cover object-center"
                    />
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Timeline Bottom CTA */}
          <div className="mt-7 md:mt-12 text-center">
            <a
              href="/dang-hoat-dong"
              onClick={(e) => handleSpaLink('/dang-hoat-dong', e)}
              className="font-sans inline-flex items-center gap-3 bg-[#B9887B] px-8 py-3 text-sm font-semibold uppercase tracking-widest text-white rounded-full transition-colors hover:bg-[#A37367] active:scale-[0.98] cursor-pointer shadow-md"
            >
              {t('home.viewProject', 'Xem dự án')}
              <ArrowRight size={18} />
            </a>
            <p className="font-sans mt-4 text-[13px] font-medium text-[#0F1A41]">
              {isEN ? 'Properties defining CityHouse legacy' : 'Những công trình tạo nên dấu ấn CityHouse'}
            </p>
          </div>

        </div>
      </section>

      {/* ══════════════════════════════════════════════════════════
          SECTION 2: GIẢI PHÁP TÀI SẢN CITYHOUSE & DỰ ÁN TIÊU BIỂU
      ══════════════════════════════════════════════════════════ */}
      <section id="giai-phap" className="w-full bg-[#F4EFEA] py-10 md:py-24 border-t border-[#0F1A41]/10 font-sans">
        <div className="max-w-[1300px] mx-auto px-6 md:px-8">

          {/* Section Header */}
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-7 md:mb-12 pb-5 md:pb-6 border-b border-[#0F1A41]/10 gap-4 md:gap-6">
            <div>
              <p className="font-sans text-[11px] font-bold uppercase tracking-[0.22em] text-[#8A5A3D] mb-2">
                {t('home.solutionsBadge', 'GIẢI PHÁP TOÀN DIỆN')}
              </p>
              <h2 className="font-serif text-2xl sm:text-3xl md:text-4xl font-normal text-[#0F1A41] leading-[1.2] tracking-tight uppercase">
                {t('home.solutionsTitle', 'GIẢI PHÁP TÀI SẢN CITYHOUSE')}
              </h2>
              <p className="font-sans text-[#0F1A41]/75 mt-2 text-sm sm:text-base max-w-xl font-normal leading-relaxed">
                {t('home.solutionsDesc', 'Mô hình tư vấn và vận hành trọn vòng đời, tối đa hóa dòng tiền và giá trị thặng dư của bất động sản.')}
              </p>
            </div>
            <a
              href="/dang-hoat-dong"
              onClick={(e) => handleSpaLink('/dang-hoat-dong', e)}
              className="font-sans inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.15em] text-[#0F1A41] hover:text-[#8A5A3D] transition-colors whitespace-nowrap cursor-pointer"
            >
              {t('home.viewAll', 'XEM TẤT CẢ DỰ ÁN')}
              <ArrowRight size={14} />
            </a>
          </div>

          {/* 3 Core Asset Solutions: Mobile Interactive Tabs (< md) */}
          {(() => {
            const activeSol = assetSolutions[activeSolutionIdx] || assetSolutions[0];
            const activeSolTheme = getCardStepTheme(activeSolutionIdx, assetSolutions.length, { surface: 'cream' });
            const mobileTabLabels = isEN
              ? ['01 · Invest', '02 · Renovate', '03 · Operate']
              : ['01 · Đầu tư', '02 · Cải tạo', '03 · Vận hành'];

            return (
              <div className="md:hidden mb-10">
                <div className="grid grid-cols-3 gap-1.5 p-1 rounded-full bg-white/80 border border-[#0F1A41]/10 mb-4">
                  {assetSolutions.map((sol, idx) => {
                    const isCurrent = idx === activeSolutionIdx;
                    return (
                      <button
                        key={sol.id}
                        type="button"
                        onClick={() => setActiveSolutionIdx(idx)}
                        aria-pressed={isCurrent}
                        className={`py-2 px-2 rounded-full text-[10px] font-bold uppercase tracking-[0.08em] transition-all cursor-pointer truncate ${isCurrent
                          ? 'bg-[#0F1A41] text-white shadow-sm'
                          : 'text-[#0F1A41]/60 hover:text-[#0F1A41]'
                          }`}
                      >
                        {mobileTabLabels[idx] || sol.id}
                      </button>
                    );
                  })}
                </div>

                <div
                  className={`${activeSolTheme.card} border rounded-2xl p-5 flex flex-col justify-between transition-all duration-300`}
                >
                  <div>
                    <div className={`flex items-center justify-between mb-4 pb-3 border-b ${activeSolTheme.divider}`}>
                      <span className={`font-sans text-[10px] font-bold tracking-[0.2em] ${activeSolTheme.accent} uppercase`}>
                        {activeSol.code}
                      </span>
                      <span className={`font-serif text-2xl ${activeSolTheme.numGhost} font-light`}>
                        {activeSol.id}
                      </span>
                    </div>
                    <h3 className={`font-serif text-lg font-semibold ${activeSolTheme.title} mb-4 leading-snug`}>
                      {activeSol.title}
                    </h3>
                    <ul className="space-y-2.5 mb-5">
                      {activeSol.items.map((item, itemIdx) => (
                        <li key={itemIdx} className={`font-sans flex items-start gap-2.5 text-[13px] ${activeSolTheme.body} leading-relaxed font-normal`}>
                          <span className={`w-1.5 h-1.5 rounded-full ${activeSolTheme.dot} mt-2 shrink-0`}></span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <a
                    href={activeSol.path}
                    onClick={(e) => handleSpaLink(activeSol.path, e)}
                    className={`font-sans inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.14em] ${activeSolTheme.cta} transition-colors cursor-pointer`}
                  >
                    {t('home.exploreSolution', 'KHÁM PHÁ GIẢI PHÁP')}
                    <ArrowRight size={13} />
                  </a>
                </div>
              </div>
            );
          })()}

          {/* 3 Core Asset Solutions: Desktop Grid (>= md) */}
          <div className="hidden md:grid md:grid-cols-3 gap-6 md:gap-8 mb-20">
            {assetSolutions.map((sol, idx) => {
              const cardTheme = getCardStepTheme(idx, assetSolutions.length, { surface: 'cream' });
              return (
                <div
                  key={sol.id}
                  className={`${cardTheme.card} ${cardTheme.cardHover} border rounded-2xl p-6 sm:p-8 flex flex-col justify-between transition-all duration-300 group`}
                >
                  <div>
                    <div className={`flex items-center justify-between mb-6 pb-4 border-b ${cardTheme.divider}`}>
                      <span className={`font-sans text-[10px] font-bold tracking-[0.2em] ${cardTheme.accent} uppercase`}>
                        {sol.code}
                      </span>
                      <span className={`font-serif text-3xl ${cardTheme.numGhost} font-light transition-colors`}>
                        {sol.id}
                      </span>
                    </div>
                    <h3 className={`font-serif text-lg sm:text-xl font-semibold ${cardTheme.title} mb-6 leading-snug ${cardTheme.titleHover} transition-colors`}>
                      {sol.title}
                    </h3>
                    <ul className="space-y-3 mb-8">
                      {sol.items.map((item, itemIdx) => (
                        <li key={itemIdx} className={`font-sans flex items-start gap-2.5 text-sm ${cardTheme.body} leading-relaxed font-normal`}>
                          <span className={`w-1.5 h-1.5 rounded-full ${cardTheme.dot} mt-2 shrink-0`}></span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <a
                    href={sol.path}
                    onClick={(e) => handleSpaLink(sol.path, e)}
                    className={`font-sans inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.14em] ${cardTheme.cta} transition-colors cursor-pointer mt-auto`}
                  >
                    {t('home.exploreSolution', 'KHÁM PHÁ GIẢI PHÁP')}
                    <ArrowRight size={13} className="transition-transform group-hover:translate-x-1" />
                  </a>
                </div>
              );
            })}
          </div>

          {/* ── Sub-component: DỰ ÁN TIÊU BIỂU ── */}
          <div
            className="pt-8 md:pt-12 border-t border-[#0F1A41]/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0F1A41]/40 rounded-lg"
            role="region"
            aria-roledescription="carousel"
            aria-label={t('home.typicalProjectsTitle', 'DỰ ÁN TIÊU BIỂU')}
            tabIndex={0}
            onKeyDown={handleCarouselKeyDown}
            onTouchStart={handleCarouselTouchStart}
            onTouchEnd={handleCarouselTouchEnd}
          >
            {/* Screen reader live announcement for active slide */}
            <div className="sr-only" aria-live="polite" aria-atomic="true">
              {isEN
                ? `Slide ${currentProjectIndex + 1} of ${typicalProjects.length}: ${typicalProjects[currentProjectIndex]?.name || ''}`
                : `Dự án ${currentProjectIndex + 1} trên ${typicalProjects.length}: ${typicalProjects[currentProjectIndex]?.name || ''}`}
            </div>

            {/* Header with Slider Controls */}
            <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 gap-4">
              <div>
                <h3 className="font-serif text-xl md:text-2xl font-normal text-[#0F1A41] uppercase tracking-wide">
                  {t('home.typicalProjectsTitle', 'DỰ ÁN TIÊU BIỂU')}
                </h3>
                <p className="font-sans text-[#0F1A41]/60 mt-1 text-xs max-w-lg font-light">
                  {t('home.typicalProjectsDesc', 'Những tài sản CityHouse đã trực tiếp tư vấn và đồng hành.')}
                </p>
              </div>

              {/* Slider Arrows, Active Dots & Counter */}
              <div className="flex items-center gap-4 sm:gap-6">
                <button
                  type="button"
                  onClick={prevProject}
                  className="text-[#0F1A41] hover:text-[#8A5A3D] hover:-translate-x-1 transition-all duration-300 p-2 cursor-pointer"
                  aria-label={isEN ? 'Previous project' : 'Dự án trước'}
                >
                  <ChevronLeft size={28} />
                </button>
                <div className="font-serif text-2xl md:text-3xl text-[#0F1A41] font-normal flex items-baseline gap-2" aria-hidden="true">
                  {String(currentProjectIndex + 1).padStart(2, '0')}
                  <span className="font-sans text-[#0F1A41]/30 text-lg md:text-xl font-light">
                    / {String(typicalProjects.length).padStart(2, '0')}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={nextProject}
                  className="text-[#0F1A41] hover:text-[#8A5A3D] hover:translate-x-1 transition-all duration-300 p-2 cursor-pointer"
                  aria-label={isEN ? 'Next project' : 'Dự án tiếp theo'}
                >
                  <ChevronRight size={28} />
                </button>
              </div>
            </div>

            {/* Carousel Display (1 visible on mobile, 2 on tablet, 3 on desktop) */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {[0, 1, 2].map((offset) => {
                const item = typicalProjects[(currentProjectIndex + offset) % typicalProjects.length];
                const isLead = offset === 0;
                const visibilityClass =
                  offset === 1 ? 'hidden sm:block' : offset === 2 ? 'hidden lg:block' : 'block';
                return (
                  <a
                    key={item.id}
                    href={`/dang-hoat-dong/${item.slug}`}
                    onClick={(e) => handleSpaLink(`/dang-hoat-dong/${item.slug}`, e)}
                    aria-current={isLead ? 'true' : undefined}
                    className={`${visibilityClass} group h-full rounded-2xl overflow-hidden border border-[#0F1A41]/10 bg-white cursor-pointer transition-all hover:shadow-md ${isLead ? 'ring-1 ring-[#B9887B]/40 shadow-sm' : ''
                      }`}
                  >
                    <div className="relative aspect-[16/10] overflow-hidden mb-0 bg-[#0F1A41]/5">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                      <div className="absolute top-2 left-2 right-2 flex justify-between items-start z-10">
                        <span className="font-sans bg-[#B9887B] text-white text-[8px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full shadow-sm">
                          {item.tag}
                        </span>
                      </div>
                    </div>
                    <div className="border-t border-[#0F1A41]/10 p-4 bg-white">
                      <h4 className="font-serif text-base font-normal text-[#0F1A41] uppercase tracking-wide group-hover:text-[#8A5A3D] transition-colors mb-1.5 line-clamp-1">
                        {item.name}
                      </h4>
                      <div className="flex items-center justify-between gap-1 text-[#0F1A41]/70 text-[11px] border-b border-[#0F1A41]/10 pb-2 mb-2 font-sans">
                        <span className="font-medium truncate">{item.service}</span>
                        {item.companionYear && (
                          <span className="text-[9.5px] font-bold text-[#8A5A3D] uppercase tracking-wider shrink-0 bg-[#B9887B]/15 px-1.5 py-0.5 rounded">
                            {t('home.accompaniedFrom', 'ĐỒNG HÀNH TỪ')} {item.companionYear}
                          </span>
                        )}
                      </div>
                      <div className="font-sans flex justify-between items-center text-[10px] font-bold uppercase tracking-wider text-[#8A5A3D]">
                        <span>{t('home.viewProject', 'Xem dự án')}</span>
                        <ArrowRight size={12} className="transition-transform group-hover:translate-x-1" />
                      </div>
                    </div>
                  </a>
                );
              })}
            </div>

            {/* Active Pagination Dots & View All CTA */}
            <div className="mt-5 sm:mt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="flex items-center justify-center gap-1.5 sm:gap-2" role="tablist" aria-label={isEN ? 'Project slides' : 'Chọn dự án'}>
                {typicalProjects.map((proj, idx) => {
                  const active = idx === currentProjectIndex;
                  return (
                    <button
                      key={proj.id}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      aria-label={`${isEN ? 'Show project' : 'Xem dự án'} ${idx + 1}: ${proj.name}`}
                      onClick={() => setCurrentProjectIndex(idx)}
                      className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${active ? 'w-7 bg-[#B9887B]' : 'w-2 bg-[#0F1A41]/25 hover:bg-[#0F1A41]/45'
                        }`}
                    />
                  );
                })}
              </div>

              <a
                href="/dang-hoat-dong"
                onClick={(e) => handleSpaLink('/dang-hoat-dong', e)}
                className="font-sans inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-[#0F1A41]/20 hover:border-[#B9887B] text-[11px] font-bold uppercase tracking-[0.14em] text-[#0F1A41] hover:text-[#8A5A3D] transition-colors"
              >
                <span>{isEN ? 'VIEW ALL PROPERTIES' : 'XEM TẤT CẢ DỰ ÁN'}</span>
                <ArrowRight size={13} />
              </a>
            </div>

          </div>

        </div>
      </section>

      {/* ══════════════════════════════════════════════════════════
          SECTION 3: DẤU ẤN ĐƯỢC GHI NHẬN (AGODA AWARDS & REVIEWS)
      ══════════════════════════════════════════════════════════ */}
      <section className="overflow-hidden bg-[#F4EFEA] py-10 sm:py-16 lg:py-24 border-t border-[#0F1A41]/10 font-sans">
        <div className="max-w-[1300px] mx-auto px-6 md:px-8">

          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-6 md:mb-12">
            <div className="max-w-2xl">
              <p className="font-sans text-[11px] font-bold tracking-[0.22em] text-[#8A5A3D] uppercase mb-2">
                {t('home.awardsBadge', 'CityHouse Awards')}
              </p>
              <h2 className="font-serif text-2xl sm:text-3xl md:text-4xl font-normal text-[#0F1A41] mb-2 md:mb-3 leading-[1.2] tracking-tight">
                {t('home.awardsTitle', 'Dấu ấn được ghi nhận')}
              </h2>
              <p className="font-sans text-sm sm:text-base text-[#0F1A41]/70 font-normal leading-relaxed">
                {t('home.awardsDesc', 'Sự ghi nhận từ Agoda và khách lưu trú tại các cơ sở trong hệ thống CityHouse.')}
              </p>
            </div>
            <span className="sm:hidden font-sans text-[10px] font-semibold uppercase tracking-[0.16em] text-[#0F1A41]/45 flex items-center gap-1">
              <span>{isEN ? 'Swipe' : 'Vuốt'}</span>
              <ArrowRight size={11} />
            </span>
          </div>

          {/* Awards Cards (Horizontal Snap on Mobile, Grid on Desktop) */}
          <div className="flex sm:grid sm:grid-cols-2 lg:grid-cols-3 gap-3.5 sm:gap-6 overflow-x-auto sm:overflow-visible snap-x snap-mandatory no-scrollbar -mx-6 px-6 sm:mx-0 sm:px-0 pb-1 sm:pb-0">
            {awardsData.map((award, idx) => (
              <div
                key={idx}
                className="w-[76vw] sm:w-auto shrink-0 snap-start bg-white border border-[#E9E1D2] rounded-2xl p-5 sm:p-6 hover:shadow-md transition-shadow relative overflow-hidden"
              >
                <div className="flex items-center justify-between mb-4">
                  <span className="font-sans text-[9px] font-bold tracking-[0.16em] uppercase px-2.5 py-1 rounded-full bg-[#0F1A41] text-white">
                    {award.brand}
                  </span>
                  <span className="font-sans text-xs text-[#0F1A41]/50 font-medium">
                    {award.year}
                  </span>
                </div>

                <h3 className="font-serif text-xl font-normal text-[#0F1A41] mb-4">
                  {award.name}
                </h3>

                <div className="flex items-baseline gap-2 mb-3">
                  <span className="font-serif text-3xl font-bold text-[#B9887B]">
                    {award.score}
                  </span>
                  <span className="font-sans text-xs text-[#0F1A41]/50 font-medium">
                    /10
                  </span>
                  <span className="font-sans ml-auto text-[11px] font-bold text-[#C79A3B] uppercase tracking-wider flex items-center gap-1">
                    <Star size={12} className="fill-[#C79A3B] text-[#C79A3B]" />
                    {award.awardName}
                  </span>
                </div>

                <div className="font-sans pt-3 border-t border-[#E9E1D2] flex justify-between items-center text-xs text-[#0F1A41]/70">
                  <span className="font-medium text-[#C79A3B]">{award.goldCircle}</span>
                  <span className="text-[11px] text-[#0F1A41]/40">{award.history}</span>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* ══════════════════════════════════════════════════════════
          SECTION 4: GÓC NHÌN VÀ PHÂN TÍCH (INSIGHTS)
      ══════════════════════════════════════════════════════════ */}
      <section id="news" className="w-full bg-[#F4EFEA] py-10 md:py-20 border-t border-[#e5dfd5]/60 font-sans">
        <div className="max-w-[1300px] mx-auto px-6 md:px-8">

          <div className="mb-6 md:mb-10 flex flex-col lg:flex-row lg:items-end lg:justify-between gap-4 md:gap-6">
            <div className="max-w-2xl">
              <p className="font-sans text-[11px] font-bold tracking-[0.22em] text-[#8A5A3D] uppercase mb-2">
                {t('home.insightsBadge', 'CityHouse Insights')}
              </p>
              <h2 className="font-serif text-2xl sm:text-3xl md:text-4xl font-normal text-[#0F1A41] mb-2 md:mb-3 leading-[1.2] tracking-tight">
                {t('home.insightsTitle', 'GÓC NHÌN VÀ PHÂN TÍCH')}
              </h2>
              <p className="font-sans text-sm sm:text-base text-[#0F1A41]/70 font-normal leading-relaxed">
                {t('home.insightsDesc', 'Cập nhật những chuyển động mới nhất của thị trường bất động sản lưu trú, đồng thời chia sẻ kiến thức, kinh nghiệm và các nghiên cứu thực tiễn.')}
              </p>
            </div>
            <div className="flex items-center justify-between lg:justify-end gap-4">
              <a
                href="/goc-nhin"
                onClick={(e) => handleSpaLink('/goc-nhin', e)}
                className="font-sans inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.15em] text-[#0F1A41] hover:text-[#8A5A3D] transition-colors cursor-pointer group whitespace-nowrap"
              >
                {t('home.viewAll', 'XEM TẤT CẢ')}
                <ArrowRight size={13} className="transition-transform group-hover:translate-x-1" />
              </a>
              <span className="md:hidden font-sans text-[10px] font-semibold uppercase tracking-[0.16em] text-[#0F1A41]/45 flex items-center gap-1">
                <span>{isEN ? 'Swipe' : 'Vuốt'}</span>
                <ArrowRight size={11} />
              </span>
            </div>
          </div>

          {/* Insights Cards (Horizontal Snap on Mobile, Grid on Desktop) */}
          <div className="flex md:grid md:grid-cols-3 gap-4 md:gap-6 overflow-x-auto md:overflow-visible snap-x snap-mandatory no-scrollbar -mx-6 px-6 md:mx-0 md:px-0 pb-1 md:pb-0">
            {insightsData.map((article) => (
              <a
                key={article.id}
                href="/goc-nhin"
                onClick={(e) => handleSpaLink('/goc-nhin', e)}
                className="w-[80vw] sm:w-[58vw] md:w-auto shrink-0 snap-start bg-white border border-[#E9E1D2] rounded-2xl overflow-hidden hover:shadow-md transition-all cursor-pointer group flex flex-col justify-between"
              >
                <div className="relative aspect-[16/10] overflow-hidden bg-gray-100">
                  <img
                    src={article.image}
                    alt={article.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <span className="font-sans absolute top-3 left-3 bg-[#0F1A41] text-white text-[9px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full">
                    {article.tag}
                  </span>
                </div>

                <div className="p-4 sm:p-6 flex flex-col flex-1 justify-between">
                  <div>
                    <div className="font-sans flex items-center gap-3 text-[11px] text-[#0F1A41]/50 mb-2 sm:mb-3">
                      <span>{article.date}</span>
                      <span>•</span>
                      <span>{article.readTime}</span>
                    </div>
                    <h3 className="font-serif text-base sm:text-xl font-semibold text-[#0F1A41] group-hover:text-[#8A5A3D] transition-colors mb-2 sm:mb-3 leading-snug line-clamp-2">
                      {article.title}
                    </h3>
                    <p className="font-sans text-[13px] sm:text-sm text-[#0F1A41]/75 leading-relaxed font-normal mb-4 sm:mb-6 line-clamp-2">
                      {article.desc}
                    </p>
                  </div>

                  <div className="font-sans flex items-center gap-1.5 text-[11px] font-bold text-[#8A5A3D] uppercase tracking-wider pt-3 border-t border-[#0F1A41]/10">
                    <span>{t('home.readMore', 'Đọc tiếp')}</span>
                    <ArrowRight size={12} className="transition-transform group-hover:translate-x-1" />
                  </div>
                </div>
              </a>
            ))}
          </div>

        </div>
      </section>

      {/* ══════════════════════════════════════════════════════════
          SECTION 4.5: LỢI THẾ KHÁC BIỆT (FAQ-STYLE EXPANDABLE CARDS)
      ══════════════════════════════════════════════════════════ */}
      <section id="core-advantages" className="w-full bg-white py-10 md:py-20 border-t border-[#0F1A41]/10 font-sans">
        <div className="max-w-[1300px] mx-auto px-6 md:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6 md:mb-10">
            <div className="max-w-2xl">
              <p className="font-sans text-[11px] font-bold uppercase tracking-[0.2em] text-[#8A5A3D] mb-2">
                {isEN ? 'CORE ADVANTAGES · FAQ' : 'LỢI THẾ KHÁC BIỆT · GIẢI ĐÁP'}
              </p>
              <h2 className="font-serif text-2xl sm:text-3xl md:text-4xl font-normal text-[#0F1A41] tracking-tight">
                {isEN ? 'Why Choose CityHouse?' : 'Vì sao chọn CityHouse?'}
              </h2>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-2.5 sm:gap-5 items-start">
            {[
              {
                title: isEN ? 'Hands-on Operational Track Record' : 'Kinh nghiệm vận hành thực tế',
                desc: isEN
                  ? '15+ years operating serviced apartments & boutique hotels.'
                  : 'Hơn 15 năm vận hành căn hộ dịch vụ & khách sạn.',
                faqQuestion: isEN
                  ? 'How does this reduce operational risk for owners?'
                  : 'Kinh nghiệm này giúp giảm rủi ro gì cho chủ tài sản?',
                faqAnswer: isEN
                  ? 'We have navigated multiple market cycles since 2009—optimizing cost structures, staffing ratios, and guest retention so new properties avoid costly trial-and-error.'
                  : 'Từ năm 2009 đến nay, CityHouse đã đi qua nhiều chu kỳ thị trường, giúp chuẩn hóa định biên nhân sự, kiểm soát chi phí và giữ tỷ lệ lấp đầy ổn định ngay từ giai đoạn đầu.',
              },
              {
                title: isEN ? 'Deep HCMC Market Mastery' : 'Hiểu thị trường lưu trú TP.HCM',
                desc: isEN
                  ? 'Deep insight into tenant mix, rates, and district occupancy.'
                  : 'Nắm rõ tệp khách, biên giá và công suất từng quận.',
                faqQuestion: isEN
                  ? 'How is pricing & tenant mix tailored by district?'
                  : 'Cách định giá và chọn tệp khách theo từng khu vực?',
                faqAnswer: isEN
                  ? 'Each district commands a different mix of expats, corporate travelers, and short-stay guests. We calibrate room layout, brand tier, and dynamic rates to match local demand.'
                  : 'Mỗi quận có đặc thù khác nhau về khách chuyên gia, công tác hay lưu trú ngắn ngày. Chúng tôi thiết kế cơ cấu phòng, thương hiệu và mức giá sát với nhu cầu thực tế từng tuyến đường.',
              },
              {
                title: isEN ? 'End-to-End Execution' : 'Đồng hành từ chiến lược đến vận hành',
                desc: isEN
                  ? 'One partner from positioning and fit-out to daily operations.'
                  : 'Một đầu mối từ định vị, cải tạo đến khai thác.',
                faqQuestion: isEN
                  ? 'Do owners need to hire separate consultants & operators?'
                  : 'Chủ đầu tư có cần thuê nhiều đơn vị tách rời không?',
                faqAnswer: isEN
                  ? 'No. CityHouse bridges concept positioning, CapEx optimization, interior fit-out, pre-opening, and ongoing operations—preventing design choices that hurt daily operations.'
                  : 'Không. CityHouse kết nối liền mạch từ tư vấn mô hình, tối ưu suất đầu tư cải tạo đến vận hành hàng ngày, tránh tình trạng thiết kế đẹp nhưng khó khai thác hoặc tốn phí bảo trì.',
              },
              {
                title: isEN ? 'Transparent Governance Systems' : 'Có hệ thống quản lý và kiểm soát',
                desc: isEN
                  ? 'Standardized SOPs, transparent P&L, and upkeep.'
                  : 'Quy trình chuẩn hóa, báo cáo & bảo trì minh bạch.',
                faqQuestion: isEN
                  ? 'How do property owners track revenue & asset condition?'
                  : 'Chủ đầu tư theo dõi doanh thu và tài sản như thế nào?',
                faqAnswer: isEN
                  ? 'Owners receive periodic P&L statements, occupancy & ADR dashboards, and preventive maintenance logs—ensuring both cash flow visibility and long-term building value.'
                  : 'Chủ tài sản được cập nhật báo cáo tài chính định kỳ, chỉ số công suất – giá phòng và nhật ký bảo trì kỹ thuật, đảm bảo minh bạch dòng tiền lẫn độ bền công trình.',
              },
              {
                title: isEN ? 'Data-Backed Advisory' : 'Tư vấn dựa trên dữ liệu thực tế',
                desc: isEN
                  ? 'Grounded in live data from 40+ active properties.'
                  : 'Kiểm chứng từ dữ liệu hơn 40 tòa nhà đang chạy.',
                faqQuestion: isEN
                  ? 'How reliable are financial & payback projections?'
                  : 'Các dự phóng doanh thu và hoàn vốn dựa trên cơ sở nào?',
                faqAnswer: isEN
                  ? 'Instead of theoretical estimates, projections are benchmarked against actual ADR, operating expenses, and renewal rates from comparable buildings in our active portfolio.'
                  : 'Thay vì ước tính lý thuyết, mọi phương án tài chính đều đối chiếu trực tiếp từ hiệu suất thực tế (ADR, chi phí vận hành, tỷ lệ gia hạn) của các tòa nhà tương đồng trong hệ thống.',
              },
            ].map((item, idx, arr) => {
              const isOpen = openAdvantageIdx === idx;
              const cardTheme = getCardStepTheme(idx, arr.length, { surface: 'white' });
              return (
                <button
                  key={idx}
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenAdvantageIdx(isOpen ? null : idx)}
                  className={`text-left w-full ${cardTheme.card} border rounded-2xl p-3.5 sm:p-5 flex flex-col gap-1.5 sm:gap-2 transition-all cursor-pointer ${isOpen
                    ? 'border-[#B9887B] shadow-sm ring-1 ring-[#B9887B]/30'
                    : 'hover:border-[#B9887B]/60'
                    }`}
                >
                  <div className="flex items-center justify-between w-full">
                    <span className={`font-sans text-[10px] font-bold ${cardTheme.accent} tracking-widest`}>
                      0{idx + 1}
                    </span>
                    <ChevronDown
                      size={14}
                      className={`${cardTheme.accent} transition-transform duration-200 ${isOpen ? 'rotate-180' : ''
                        }`}
                    />
                  </div>
                  <h3 className={`font-serif text-[15px] sm:text-base font-bold ${cardTheme.title} leading-snug`}>
                    {item.title}
                  </h3>

                  {isOpen && (
                    <div className={`pt-2.5 sm:pt-3 mt-1 border-t ${cardTheme.divider} space-y-2`}>
                      <p className={`font-sans text-xs ${cardTheme.body} leading-relaxed`}>
                        {item.desc}
                      </p>
                      <div className="space-y-1">
                        <p className={`font-sans text-[11px] font-semibold ${cardTheme.title} leading-snug`}>
                          {item.faqQuestion}
                        </p>
                        <p className={`font-sans text-xs ${cardTheme.body} leading-relaxed`}>
                          {item.faqAnswer}
                        </p>
                      </div>
                    </div>
                  )}

                  <span className={`hidden sm:inline font-sans text-[10px] font-bold uppercase tracking-wider ${cardTheme.accent} pt-1`}>
                    {isOpen
                      ? (isEN ? 'Show less' : 'Thu gọn')
                      : (isEN ? 'Learn more' : 'Xem thêm')}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════════
          SECTION 5: TRỞ THÀNH ĐỐI TÁC — XÂY DỰNG GIÁ TRỊ BỀN VỮNG
      ══════════════════════════════════════════════════════════ */}
      <section id="contact" className="relative w-full overflow-hidden bg-[#0F1A41] text-white font-sans">

        {/* Desktop Angled Geometry Background */}
        <div
          className="absolute inset-y-0 right-0 w-full lg:w-[55%] 2xl:w-[58%] bg-[#F4EFEA] z-0 hidden lg:block"
          style={{ clipPath: 'polygon(15% 0, 100% 0, 100% 100%, 0% 100%)' }}
        ></div>
        <div className="absolute inset-y-0 right-0 w-full bg-[#F4EFEA] z-0 block lg:hidden top-1/2"></div>

        <div className="max-w-[1280px] mx-auto relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12">

            {/* Left Column: Brand Keynote */}
            <div className="lg:col-span-5 py-8 px-6 md:p-8 lg:py-16 lg:pl-6 lg:pr-8 xl:pr-12 flex flex-col justify-center h-full bg-[#0F1A41] lg:bg-transparent relative z-10">
              <div>
                <span className="font-sans mb-2 sm:mb-3 block text-[11px] font-bold uppercase tracking-[0.25em] text-[#B9887B]">
                  {t('home.partnerBadge', 'TRỞ THÀNH ĐỐI TÁC')}
                </span>
                <h2 className="font-serif mb-3 sm:mb-4 text-2xl sm:text-4xl lg:text-[42px] font-normal uppercase leading-[1.18] tracking-tight text-white max-w-full">
                  {t('home.partnerTitle1', 'XÂY DỰNG')} <br className="hidden sm:inline" />
                  {t('home.partnerTitle2', 'GIÁ TRỊ')}{' '}
                  <span className="text-[#B9887B] font-serif italic">{t('home.partnerTitle3', 'BỀN VỮNG')}</span>
                </h2>
                <div className="w-12 h-[1px] bg-[#B9887B]/40 mb-4 sm:mb-6"></div>
                <p className="font-sans text-[13px] sm:text-sm leading-relaxed text-white/75 font-normal mb-5 sm:mb-8 max-w-sm">
                  {t('home.partnerDesc', 'Để lại thông tin, CityHouse sẽ liên hệ để đề xuất giải pháp giúp tối ưu hiệu quả khai thác và giá trị dài hạn của bất động sản.')}
                </p>
                <div className="flex items-center gap-2.5 text-[#B9887B] mb-5 sm:mb-8">
                  <LuxuryIcon name="shieldCheck" size={18} className="shrink-0" strokeWidth={1.4} />
                  <span className="font-sans text-xs font-light text-white/80">
                    {t('home.partnerSecure', 'Thông tin của quý khách được bảo mật tuyệt đối')}
                  </span>
                </div>

                {/* Direct Contact Links */}
                <div className="border-t border-white/10 pt-4 sm:pt-6 space-y-2.5 sm:space-y-3 font-sans">
                  <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#B9887B]">
                    {t('home.partnerConnect', 'KẾT NỐI CÙNG CITYHOUSE')}
                  </p>
                  <div className="flex flex-col gap-2 text-xs text-white/80">
                    <div className="flex items-center gap-2">
                      <Phone size={14} className="text-[#B9887B] shrink-0" />
                      <span>{t('home.directAdvisory', 'Tư vấn trực tiếp:')} <a href="tel:0878253545" className="font-bold text-white hover:text-[#B9887B]">0878 253 545</a></span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="w-3.5 h-3.5 flex items-center justify-center text-[#B9887B] font-bold text-xs">@</span>
                      <span>Email: <a href="mailto:info@cityhousemore.com" className="text-white hover:text-[#B9887B]">info@cityhousemore.com</a></span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column: Consultation Form Panel */}
            <div className="lg:col-span-7 bg-[#F4EFEA] py-8 px-6 md:p-8 lg:pl-16 xl:pl-24 lg:py-16 relative z-10 flex flex-col justify-center text-[#0F1A41]">
              <div className="w-full max-w-[560px] mx-auto lg:mx-0">
                <h3 className="font-serif text-xl md:text-2xl font-normal uppercase tracking-wide text-[#0F1A41] mb-1.5">
                  {t('home.registerTitle', 'ĐĂNG KÝ TƯ VẤN')}
                </h3>
                <p className="font-sans text-xs md:text-sm text-[#0F1A41]/60 mb-6 max-w-md font-light">
                  {t('home.registerDesc', 'Vui lòng điền thông tin bên dưới để chúng tôi có thể hỗ trợ Anh/Chị tốt nhất.')}
                </p>

                {formSubmitted ? (
                  <div role="status" aria-live="polite" className="bg-white border border-[#B9887B]/40 p-8 text-center rounded-2xl shadow-sm animate-fade-in">
                    <LuxurySuccessMedallion />
                    <h4 className="font-serif text-xl font-normal text-[#0F1A41] mb-2">
                      {t('home.successSentTitle', 'Gửi yêu cầu thành công!')}
                    </h4>
                    <p className="font-sans text-xs text-[#0F1A41]/70 leading-relaxed mb-6 font-light">
                      {t('home.successSentDesc', 'Chuyên gia tư vấn của CityHouse sẽ liên hệ trực tiếp với Anh/Chị trong vòng 24 giờ làm việc.')}
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setFormSubmitted(false);
                        setFormData({
                          fullName: '',
                          phone: '',
                          email: '',
                          propertyType: '',
                          interests: [],
                          message: ''
                        });
                      }}
                      className="font-sans px-7 py-3 bg-[#0F1A41] hover:bg-[#1C2D6B] text-white text-xs font-bold uppercase tracking-wider rounded-full transition-all cursor-pointer shadow-md"
                    >
                      {t('home.sendAnother', 'Gửi yêu cầu khác')}
                    </button>
                  </div>
                ) : (
                  <div>
                    {/* Modern Luxury Benefit Badge */}
                    <FormPrivilegeBanner variant="compact" className="mb-4" />
                    {formSubmitError && (
                      <div role="alert" className="mb-4 p-3.5 rounded-xl bg-red-50 border border-red-200 text-xs text-red-800 font-medium">
                        {formSubmitError}
                      </div>
                    )}
                    <form method="POST" action="/api/v1/contact" noValidate onSubmit={handleSubmit} className="space-y-4">

                      {/* Full Name */}
                      <div className="space-y-1.5">
                        <label htmlFor="homeFullName" className="font-sans text-[10px] font-bold uppercase tracking-widest text-[#0F1A41]/80">
                          {t('home.honorific', 'Quý danh *')}
                        </label>
                        <input
                          id="homeFullName"
                          name="fullName"
                          type="text"
                          required
                          autoComplete="name"
                          aria-invalid={Boolean(formErrors.fullName)}
                          aria-describedby={formErrors.fullName ? 'homeFullName-error' : undefined}
                          placeholder={isEN ? "Full Name" : "Họ và tên"}
                          value={formData.fullName}
                          onChange={(e) => {
                            setFormData({ ...formData, fullName: e.target.value });
                            if (formErrors.fullName) setFormErrors({ ...formErrors, fullName: '' });
                          }}
                          className={`font-sans w-full bg-white border px-4 py-3 text-sm text-[#0F1A41] rounded-xl outline-none transition-all placeholder:text-[#0F1A41]/45 focus:ring-1 min-h-[44px] ${formErrors.fullName
                            ? 'border-red-500 focus:border-red-600 focus:ring-red-600'
                            : 'border-[#0F1A41]/20 focus:border-[#B9887B] focus:ring-[#B9887B]'
                            }`}
                        />
                        {formErrors.fullName && (
                          <p id="homeFullName-error" role="alert" className="text-[11px] text-red-700 font-medium">
                            {formErrors.fullName}
                          </p>
                        )}
                      </div>

                      {/* Phone & Email */}
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="space-y-1.5">
                          <label htmlFor="homePhone" className="font-sans text-[10px] font-bold uppercase tracking-widest text-[#0F1A41]/80">
                            {t('home.phoneLabel', 'Số điện thoại *')}
                          </label>
                          <input
                            id="homePhone"
                            name="phone"
                            type="tel"
                            required
                            autoComplete="tel"
                            aria-invalid={Boolean(formErrors.phone)}
                            aria-describedby={formErrors.phone ? 'homePhone-error' : undefined}
                            placeholder={isEN ? "e.g. +84 901 234 567" : "Ví dụ: 0901 234 567"}
                            value={formData.phone}
                            onChange={(e) => {
                              setFormData({ ...formData, phone: e.target.value });
                              if (formErrors.phone) setFormErrors({ ...formErrors, phone: '' });
                            }}
                            className={`font-sans w-full bg-white border px-4 py-3 text-sm text-[#0F1A41] rounded-xl outline-none transition-all placeholder:text-[#0F1A41]/45 focus:ring-1 min-h-[44px] ${formErrors.phone
                              ? 'border-red-500 focus:border-red-600 focus:ring-red-600'
                              : 'border-[#0F1A41]/20 focus:border-[#B9887B] focus:ring-[#B9887B]'
                              }`}
                          />
                          {formErrors.phone && (
                            <p id="homePhone-error" role="alert" className="text-[11px] text-red-700 font-medium">
                              {formErrors.phone}
                            </p>
                          )}
                        </div>
                        <div className="space-y-1.5">
                          <label htmlFor="homeEmail" className="font-sans text-[10px] font-bold uppercase tracking-widest text-[#0F1A41]/80">
                            {isEN ? 'Email (Optional)' : 'Email (Tùy chọn)'}
                          </label>
                          <input
                            id="homeEmail"
                            name="email"
                            type="email"
                            autoComplete="email"
                            aria-invalid={Boolean(formErrors.email)}
                            aria-describedby={formErrors.email ? 'homeEmail-error' : undefined}
                            placeholder="name@example.com"
                            value={formData.email}
                            onChange={(e) => {
                              setFormData({ ...formData, email: e.target.value });
                              if (formErrors.email) setFormErrors({ ...formErrors, email: '' });
                            }}
                            className={`font-sans w-full bg-white border px-4 py-3 text-sm text-[#0F1A41] rounded-xl outline-none transition-all placeholder:text-[#0F1A41]/45 focus:ring-1 min-h-[44px] ${formErrors.email
                              ? 'border-red-500 focus:border-red-600 focus:ring-red-600'
                              : 'border-[#0F1A41]/20 focus:border-[#B9887B] focus:ring-[#B9887B]'
                              }`}
                          />
                          {formErrors.email && (
                            <p id="homeEmail-error" role="alert" className="text-[11px] text-red-700 font-medium">
                              {formErrors.email}
                            </p>
                          )}
                        </div>
                      </div>

                      {/* Property Type */}
                      <div className="space-y-1.5">
                        <label htmlFor="homePropertyType" className="font-sans text-[10px] font-bold uppercase tracking-widest text-[#0F1A41]/80">
                          {t('home.assetTypeLabel', 'Loại tài sản')}
                        </label>
                        <select
                          id="homePropertyType"
                          name="propertyType"
                          value={formData.propertyType}
                          onChange={(e) => setFormData({ ...formData, propertyType: e.target.value })}
                          className="font-sans w-full bg-white border border-[#0F1A41]/20 px-4 py-3 text-sm text-[#0F1A41] rounded-xl outline-none transition-all focus:border-[#B9887B] focus:ring-1 focus:ring-[#B9887B] min-h-[44px] cursor-pointer"
                        >
                          <option value="" disabled>{t('home.selectAssetType', 'Chọn loại tài sản')}</option>
                          <option value="building">{t('home.assetTypes.building', 'Tòa nhà / Chung cư mini')}</option>
                          <option value="land">{t('home.assetTypes.land', 'Đất nền / Đất dự án')}</option>
                          <option value="hotel">{t('home.assetTypes.hotel', 'Khách sạn / Resort')}</option>
                          <option value="apartment">{t('home.assetTypes.apartment', 'Căn hộ dịch vụ')}</option>
                        </select>
                      </div>

                      {/* Interests Checkboxes */}
                      <fieldset className="space-y-2">
                        <legend className="font-sans text-[10px] font-bold uppercase tracking-widest text-[#0F1A41]/80">
                          {t('home.interestsLabel', 'Nhu cầu quan tâm')}
                        </legend>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                          {[
                            { val: 'invest', label: t('home.interestsMap.invest', 'Tư vấn đầu tư và Phát triển') },
                            { val: 'renovate', label: t('home.interestsMap.renovate', 'Tư vấn cải tạo và Tái định vị') },
                            { val: 'operate', label: t('home.interestsMap.operate', 'Quản lý khai thác và Vận hành') },
                            { val: 'other', label: t('home.interestsMap.other', 'Nhu cầu khác') }
                          ].map((item) => {
                            const checked = formData.interests.includes(item.val);
                            return (
                              <label
                                key={item.val}
                                htmlFor={`homeInterest-${item.val}`}
                                className="flex items-center gap-2.5 cursor-pointer min-h-[42px] select-none px-3 py-2 rounded-xl bg-white/80 hover:bg-white border border-[#0F1A41]/10 hover:border-[#B9887B]/40 transition-all shadow-2xs"
                              >
                                <input
                                  id={`homeInterest-${item.val}`}
                                  name="interests"
                                  type="checkbox"
                                  value={item.val}
                                  checked={checked}
                                  onChange={() => handleCheckboxChange(item.val)}
                                  className="sr-only"
                                />
                                <div className={`w-4.5 h-4.5 rounded-[5px] flex items-center justify-center border transition-colors shrink-0 ${checked ? 'bg-[#B9887B] border-[#B9887B] text-white' : 'bg-white border-[#0F1A41]/25'}`}>
                                  {checked && <LuxuryIcon name="check" size={11} strokeWidth={2.4} />}
                                </div>
                                <span className="font-sans text-xs text-[#0F1A41]/85">{item.label}</span>
                              </label>
                            );
                          })}
                        </div>
                      </fieldset>

                      {/* Message Note */}
                      <div className="space-y-1.5">
                        <label htmlFor="homeMessage" className="font-sans text-[10px] font-bold uppercase tracking-widest text-[#0F1A41]/80">
                          {isEN ? 'Advisory Notes (Optional)' : 'Nội dung cần tư vấn (Tùy chọn)'}
                        </label>
                        <textarea
                          id="homeMessage"
                          name="message"
                          rows={3}
                          aria-invalid={Boolean(formErrors.message)}
                          aria-describedby={formErrors.message ? 'homeMessage-error' : undefined}
                          placeholder={isEN ? 'What would you like to improve about your property?' : 'Bạn đang cần cải thiện điều gì ở tài sản?'}
                          value={formData.message}
                          onChange={(e) => {
                            setFormData({ ...formData, message: e.target.value });
                            if (formErrors.message) setFormErrors({ ...formErrors, message: '' });
                          }}
                          className={`font-sans w-full resize-none bg-white border px-4 py-3 text-sm text-[#0F1A41] rounded-xl outline-none transition-all placeholder:text-[#0F1A41]/45 focus:ring-1 ${formErrors.message
                            ? 'border-red-500 focus:border-red-600 focus:ring-red-600'
                            : 'border-[#0F1A41]/20 focus:border-[#B9887B] focus:ring-[#B9887B]'
                            }`}
                        ></textarea>
                        {formErrors.message && (
                          <p id="homeMessage-error" role="alert" className="text-[11px] text-red-700 font-medium">
                            {formErrors.message}
                          </p>
                        )}
                      </div>

                      {/* Submit Button */}
                      <button
                        type="submit"
                        disabled={formSubmitting}
                        className="font-sans group flex items-center justify-between gap-4 w-full sm:w-auto bg-[#B9887B] text-white px-8 py-3.5 text-xs font-bold uppercase tracking-widest rounded-full transition-all hover:bg-[#A37367] disabled:opacity-60 disabled:cursor-not-allowed min-h-[48px] active:scale-[0.98] cursor-pointer shadow-md hover:shadow-lg"
                      >
                        <span>{formSubmitting ? (isEN ? 'SENDING...' : 'ĐANG GỬI...') : t('home.submitRequest', 'GỬI YÊU CẦU TƯ VẤN')}</span>
                        <ArrowRight size={15} className="transition-transform group-hover:translate-x-1 shrink-0" />
                      </button>

                      {/* Trust Badges */}
                      <div className="pt-4 space-y-2 border-t border-[#0F1A41]/10">
                        <div className="flex items-start gap-2 text-[11px] text-[#0F1A41]/70">
                          <LuxuryIcon name="shieldCheck" size={14} className="shrink-0 mt-0.5" strokeWidth={1.4} />
                          <span className="font-sans">
                            {isEN
                              ? 'Your information is used strictly for advisory purposes and never shared with third parties.'
                              : 'Thông tin chỉ được sử dụng để tư vấn và không chia sẻ cho bên thứ ba.'}
                          </span>
                        </div>
                        <div className="flex items-start gap-2 text-[11px] text-[#0F1A41]/70">
                          <Clock size={14} className="shrink-0 mt-0.5" />
                          <span className="font-sans">{t('home.responseTime', 'Chúng tôi sẽ phản hồi trong vòng 24 giờ làm việc.')}</span>
                        </div>
                      </div>

                    </form>
                  </div>
                )}

              </div>
            </div>

          </div>
        </div>

      </section>

    </div>
  );
}
