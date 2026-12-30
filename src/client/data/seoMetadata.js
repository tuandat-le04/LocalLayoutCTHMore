export const STATIC_ROUTES = [
  '/',
  '/giai-phap',
  '/tu-van',
  '/tu-van/dau-tu',
  '/giai-phap/dau-tu-phat-trien-du-an',
  '/tu-van/cai-tao',
  '/giai-phap/cai-tao-tai-dinh-vi',
  '/tu-van/mo-hinh',
  '/giai-phap/khai-thac-van-hanh',
  '/danh-muc-tai-san',
  '/dang-hoat-dong',
  '/thuong-hieu',
  '/ve-he-thong',
  '/about',
  '/goc-nhin',
  '/careers',
  '/tuyen-dung',
  '/contact',
  '/lien-he',
  '/ho-tro',
  '/support',
  '/faq',
  '/tro-giup',
  '/dieu-khoan-dieu-kien',
  '/dieu-khoan-su-dung',
  '/terms',
  '/chinh-sach-bao-mat',
  '/quyen-rieng-tu',
  '/privacy',
  '/khieu-nai',
  '/gui-khieu-nai',
  '/complaints',
];

export const DYNAMIC_ROUTE_PREFIXES = [
  '/dang-hoat-dong/',
  '/danh-muc-tai-san/',
];

export function isKnownRoute(path) {
  const normalized = (path || '/').replace(/\/$/, '') || '/';
  if (STATIC_ROUTES.includes(normalized)) return true;
  return DYNAMIC_ROUTE_PREFIXES.some((prefix) => normalized.startsWith(prefix) && normalized.length > prefix.length);
}

const ROUTE_SEO = {
  '/': {
    vi: {
      title: 'CityHouse More — Quản lý gia sản vững bền gia tộc',
      description: 'CityHouse More đồng hành cùng Chủ đầu tư từ định hướng đầu tư, phát triển sản phẩm đến khai thác và vận hành, tối ưu dòng tiền và giá trị bất động sản bền vững.',
    },
    en: {
      title: 'CityHouse More — Sustainable Wealth & Hospitality Asset Management',
      description: 'CityHouse More partners with property owners from investment strategy and architectural development to hospitality operations—generating recurring cash flow and enduring legacy value.',
    },
  },
  '/giai-phap': {
    vi: {
      title: 'Giải pháp Tài sản — CityHouse More',
      description: 'Hệ sinh thái giải pháp đầu tư, cải tạo tái định vị và khai thác vận hành bất động sản lưu trú toàn diện tại TP.HCM.',
    },
    en: {
      title: 'Asset Solutions — CityHouse More',
      description: 'Comprehensive investment, architectural repositioning, and hospitality operations solutions for real estate assets in Ho Chi Minh City.',
    },
  },
  '/tu-van': {
    vi: {
      title: 'Dịch vụ Tư vấn Chuyên sâu — CityHouse More',
      description: 'Tư vấn đầu tư, cải tạo và mô hình vận hành bất động sản dựa trên dữ liệu thực chiến từ hơn 40 tòa nhà.',
    },
    en: {
      title: 'Expert Advisory Services — CityHouse More',
      description: 'Bespoke investment, renovation, and operational model advisory backed by real performance data across 40+ properties.',
    },
  },
  '/dang-hoat-dong': {
    vi: {
      title: 'Danh mục Tài sản Đang hoạt động — CityHouse More',
      description: 'Khám phá hơn 40 tòa nhà căn hộ dịch vụ, khách sạn boutique và văn phòng đang được CityHouse More vận hành hiệu quả.',
    },
    en: {
      title: 'Active Asset Portfolio — CityHouse More',
      description: 'Explore 40+ serviced apartments, boutique hotels, and office buildings actively managed by CityHouse More.',
    },
  },
  '/ve-he-thong': {
    vi: {
      title: 'Về Hệ thống — CityHouse More',
      description: 'Hành trình 15 năm từ Saigon Pavillon 2009 đến hệ sinh thái quản lý gia sản bất động sản hàng đầu TP.HCM.',
    },
    en: {
      title: 'About Us — CityHouse More',
      description: '15 years of heritage from Saigon Pavillon in 2009 to a leading hospitality real estate wealth management ecosystem.',
    },
  },
  '/goc-nhin': {
    vi: {
      title: 'Tin Tức CityHouse - Cập Nhật Thị Trường Bất Động Sản',
      description: 'Cập nhật tin tức, xu hướng thị trường, kinh nghiệm đầu tư và quản lý bất động sản dòng tiền cùng CityHouse nhanh chóng, chính xác.',
    },
    en: {
      title: 'CityHouse Insights — Real Estate Market & Operational Perspectives',
      description: 'Market analysis, investment strategy, and lessons shaped by real estate development, management, and actual operations at CityHouse.',
    },
  },
  '/careers': {
    vi: {
      title: 'Tuyển dụng & Cơ hội Nghề nghiệp — CityHouse More',
      description: 'Gia nhập đội ngũ vận hành và quản lý tài sản chuyên nghiệp tại CityHouse More.',
    },
    en: {
      title: 'Careers & Opportunities — CityHouse More',
      description: 'Join CityHouse More’s professional hospitality operations and real estate asset management team.',
    },
  },
  '/contact': {
    vi: {
      title: 'Liên hệ & Đặt lịch Tư vấn — CityHouse More',
      description: 'Kết nối với chuyên gia CityHouse More để nhận đánh giá sơ bộ tài sản và giải pháp tối ưu dòng tiền trong 24 giờ.',
    },
    en: {
      title: 'Contact & Schedule Advisory — CityHouse More',
      description: 'Connect with CityHouse More specialists to receive a preliminary asset assessment and cash-flow optimization plan within 24 hours.',
    },
  },
  '/ho-tro': {
    vi: {
      title: 'Trung tâm Hỗ trợ (FAQ) — CityHouse More',
      description: 'Giải đáp các câu hỏi thường gặp về ủy thác quản lý, cải tạo và hợp tác vận hành tài sản cùng CityHouse More.',
    },
    en: {
      title: 'Support Center (FAQ) — CityHouse More',
      description: 'Frequently asked questions on asset management delegation, renovation, and hospitality partnership with CityHouse More.',
    },
  },
  '/dieu-khoan-dieu-kien': {
    vi: {
      title: 'Điều khoản và Điều kiện — CityHouse More',
      description: 'Quy định và điều khoản sử dụng dịch vụ trên hệ thống CityHouse More.',
    },
    en: {
      title: 'Terms & Conditions — CityHouse More',
      description: 'Terms and conditions governing the use of CityHouse More services.',
    },
  },
  '/chinh-sach-bao-mat': {
    vi: {
      title: 'Chính sách Bảo mật — CityHouse More',
      description: 'Cam kết bảo mật thông tin khách hàng và hồ sơ tài sản theo tiêu chuẩn quản lý gia sản.',
    },
    en: {
      title: 'Privacy Policy — CityHouse More',
      description: 'Our commitment to safeguarding client and property portfolio confidentiality.',
    },
  },
  '/khieu-nai': {
    vi: {
      title: 'Tiếp nhận Khiếu nại & Phản hồi — CityHouse More',
      description: 'Kênh tiếp nhận ý kiến đóng góp và giải quyết khiếu nại chính thức của CityHouse More.',
    },
    en: {
      title: 'Complaints & Feedback — CityHouse More',
      description: 'Official channel for client feedback and complaint resolution at CityHouse More.',
    },
  },
};

const ROUTE_ALIASES = {
  '/danh-muc-tai-san': '/dang-hoat-dong',
  '/about': '/ve-he-thong',
  '/tuyen-dung': '/careers',
  '/lien-he': '/contact',
  '/support': '/ho-tro',
  '/faq': '/ho-tro',
  '/tro-giup': '/ho-tro',
  '/dieu-khoan-su-dung': '/dieu-khoan-dieu-kien',
  '/terms': '/dieu-khoan-dieu-kien',
  '/quyen-rieng-tu': '/chinh-sach-bao-mat',
  '/privacy': '/chinh-sach-bao-mat',
  '/gui-khieu-nai': '/khieu-nai',
  '/complaints': '/khieu-nai',
  '/tu-van/dau-tu': '/tu-van',
  '/giai-phap/dau-tu-phat-trien-du-an': '/tu-van',
  '/tu-van/cai-tao': '/tu-van',
  '/giai-phap/cai-tao-tai-dinh-vi': '/tu-van',
  '/tu-van/mo-hinh': '/tu-van',
  '/giai-phap/khai-thac-van-hanh': '/tu-van',
};

export function getSeoForRoute(path, lang = 'vi') {
  const normalized = (path || '/').replace(/\/$/, '') || '/';
  const locale = lang === 'en' ? 'en' : 'vi';

  if (normalized.startsWith('/dang-hoat-dong/') || normalized.startsWith('/danh-muc-tai-san/')) {
    return ROUTE_SEO['/dang-hoat-dong'][locale];
  }

  if (!isKnownRoute(normalized)) {
    return locale === 'en'
      ? {
          title: 'Page Not Found (404) — CityHouse More',
          description: 'The requested page could not be found. Return to CityHouse More homepage or explore our asset portfolio.',
        }
      : {
          title: 'Không tìm thấy trang (404) — CityHouse More',
          description: 'Trang Quý khách tìm kiếm không tồn tại hoặc đã được di chuyển. Vui lòng quay về trang chủ CityHouse More.',
        };
  }

  const canonical = ROUTE_ALIASES[normalized] || normalized;
  const entry = ROUTE_SEO[canonical] || ROUTE_SEO['/'];
  return entry[locale];
}
