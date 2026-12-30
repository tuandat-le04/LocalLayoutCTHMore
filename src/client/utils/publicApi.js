const API_BASE_URL =
  (typeof import.meta !== 'undefined' && import.meta.env?.VITE_API_URL) ||
  'http://localhost:5000/api/v1';

const MEDIA_BASE_URL =
  (typeof import.meta !== 'undefined' && import.meta.env?.VITE_MEDIA_BASE_URL) ||
  'https://cityhousemore.com';

function resolveMediaUrl(url) {
  if (!url || typeof url !== 'string') return '';
  if (/^(https?:)?\/\//i.test(url) || url.startsWith('blob:') || url.startsWith('data:')) {
    return url;
  }
  if (url.startsWith('/')) {
    return `${MEDIA_BASE_URL}${url}`;
  }
  return url;
}

export function pickLang(val, isEN) {
  if (val === null || val === undefined) return '';
  if (typeof val === 'string') return val;
  if (typeof val === 'number' || typeof val === 'boolean') return String(val);
  if (Array.isArray(val)) return val.map((item) => pickLang(item, isEN)).filter(Boolean).join(', ');
  if (typeof val === 'object') {
    const candidate = isEN ? val.en || val.vi : val.vi || val.en;
    if (candidate !== undefined && candidate !== null && candidate !== val) {
      return pickLang(candidate, isEN);
    }
    return '';
  }
  return String(val);
}

function stripHtml(text) {
  if (!text || typeof text !== 'string') return '';
  return text
    .replace(/<[^>]*>/g, ' ')
    .replace(/&nbsp;/gi, ' ')
    .replace(/&amp;/gi, '&')
    .replace(/&lt;/gi, '<')
    .replace(/&gt;/gi, '>')
    .replace(/\s+/g, ' ')
    .trim();
}

function normalizeCollectionItems(items, isEN) {
  if (!Array.isArray(items)) return [];
  return items.map((item) => {
    if (!item || typeof item !== 'object') return pickLang(item, isEN);
    const normalized = {};
    for (const [k, v] of Object.entries(item)) {
      if (v && typeof v === 'object' && !Array.isArray(v) && ('en' in v || 'vi' in v)) {
        normalized[k] = pickLang(v, isEN);
      } else {
        normalized[k] = v;
      }
    }
    return normalized;
  });
}

function mapCategoryToClientType(category) {
  switch (String(category || '').toUpperCase()) {
    case 'OFFICE':
      return 'office';
    case 'HOTEL':
      return 'hotel';
    case 'APARTMENT':
    default:
      return 'apartment';
  }
}

export function mapApiPropertyToClientProject(prop, isEN = false) {
  if (!prop || typeof prop !== 'object') {
    throw new Error('Invalid property payload');
  }

  const images = Array.isArray(prop.images) ? prop.images.filter(Boolean).map(resolveMediaUrl) : [];
  const galleryFromRecords = Array.isArray(prop.galleryImages)
    ? prop.galleryImages.map((g) => resolveMediaUrl(g?.url || g?.imageUrl)).filter(Boolean)
    : [];
  const gallery = galleryFromRecords.length > 0 ? galleryFromRecords : images;

  const brandName = pickLang(prop.brand?.name ?? prop.brand, isEN) || 'CITYHOUSE';
  const brandCode = brandName.toUpperCase().replace(/[^A-Z0-9]/g, '') || 'CITYHOUSE';

  const slug = pickLang(prop.slug, isEN) || String(prop.id || '');
  const name = pickLang(prop.name, isEN) || slug;
  const shortDesc = stripHtml(pickLang(prop.shortDescription, isEN));
  const fullDesc = stripHtml(pickLang(prop.description, isEN));
  const roleDesc = stripHtml(pickLang(prop.roleDescription, isEN));
  const propTypeText = pickLang(prop.propertyType, isEN);
  const scaleText = pickLang(prop.scale, isEN);

  const problems = Array.isArray(prop.problems)
    ? prop.problems.map((p) => stripHtml(pickLang(p?.description || p?.title || p, isEN))).filter(Boolean)
    : [];
  const solutions = Array.isArray(prop.solutions)
    ? prop.solutions.map((s) => stripHtml(pickLang(s?.description || s?.title || s, isEN))).filter(Boolean)
    : [];

  const firstTagName =
    Array.isArray(prop.tags) && prop.tags.length > 0
      ? pickLang(prop.tags[0]?.name ?? prop.tags[0], isEN).toUpperCase()
      : '';

  const occupancyVal = pickLang(prop.occupancyPct, isEN);
  const otaRatingVal = pickLang(prop.otaRating, isEN);
  const collabYearsVal = pickLang(prop.collaborationYears, isEN);
  const satisfactionVal = pickLang(prop.satisfactionPct, isEN);

  return {
    id: pickLang(prop.id, isEN) || slug,
    slug,
    name,
    brand: brandCode,
    brandLabel: brandName,
    category: pickLang(prop.category, isEN),
    status: pickLang(prop.status, isEN),
    district:
      pickLang(prop.district, isEN) ||
      pickLang(prop.location?.name, isEN) ||
      pickLang(prop.city, isEN) ||
      '',
    fullAddress: [
      pickLang(prop.addressLine, isEN),
      pickLang(prop.district, isEN),
      pickLang(prop.city, isEN),
    ]
      .filter(Boolean)
      .join(', '),
    propertyType: propTypeText || (isEN ? 'Serviced Residence & Hotel' : 'Căn hộ dịch vụ & Khách sạn'),
    propertyTypeCategory: mapCategoryToClientType(prop.category),
    scaleCategory: '30-50',
    solutionType: 'invest',
    solutionLabel: isEN ? 'Investment & Asset Management' : 'Quản lý & Vận hành tài sản',
    image: images[0] || gallery[0] || '',
    interiorImage: images[1] || gallery[1] || images[0] || '',
    gallery,
    tag: firstTagName || pickLang(prop.category, isEN) || 'CITYHOUSE',
    accompanied: collabYearsVal
      ? isEN
        ? `${collabYearsVal}+ YEARS`
        : `ĐỒNG HÀNH ${collabYearsVal}+ NĂM`
      : isEN
      ? 'CITYHOUSE MORE'
      : 'CITYHOUSE MORE',
    description: shortDesc || fullDesc || '',
    fullDescription: fullDesc,
    rooms:
      Array.isArray(prop.roomTypes) && prop.roomTypes.length > 0
        ? `${prop.roomTypes.length} ${isEN ? 'room types' : 'hạng phòng'}`
        : scaleText || (isEN ? 'Boutique portfolio' : 'Tổ hợp lưu trú'),
    scale: scaleText || '—',
    occupancy: occupancyVal ? `${occupancyVal}%` : '90%+',
    agodaScore: otaRatingVal ? `${otaRatingVal}/10` : '9.0/10',
    reviewCount: isEN ? 'Verified OTA reviews' : 'Đánh giá xác thực OTA',
    agodaUrl: pickLang(prop.bookingUrl, isEN),
    model:
      Array.isArray(prop.consultingServices) && prop.consultingServices.length > 0
        ? pickLang(prop.consultingServices, isEN)
        : isEN
        ? 'Comprehensive Management & Operation'
        : 'Ủy thác Quản lý và Vận hành toàn diện',
    role: roleDesc || (isEN ? 'Advisory, Setup & Full Operation' : 'Tư vấn, Setup & Vận hành khai thác'),
    result: shortDesc || fullDesc || '',
    latitude: prop.latitude,
    longitude: prop.longitude,
    googleMapUrl: pickLang(prop.googleMapUrl, isEN),
    googleMapIframeUrl: pickLang(prop.googleMapIframeUrl, isEN),
    roomTypes: normalizeCollectionItems(prop.roomTypes, isEN),
    nearbyPlaces: normalizeCollectionItems(prop.nearbyPlaces, isEN),
    amenities: normalizeCollectionItems(prop.amenities, isEN),
    caseStudy: {
      context: fullDesc || shortDesc || '',
      problem: problems.join(' ') || '',
      solution: solutions.join(' ') || '',
      scope: roleDesc || '',
      resultMetrics: [
        { label: isEN ? 'Occupancy Rate' : 'Công suất phòng', val: occupancyVal ? `${occupancyVal}%` : '90%+' },
        { label: isEN ? 'OTA Rating' : 'Điểm đánh giá OTA', val: otaRatingVal ? `${otaRatingVal}/10` : '9.0/10' },
        { label: isEN ? 'Guest Satisfaction' : 'Mức độ hài lòng', val: satisfactionVal ? `${satisfactionVal}%` : '95%' },
      ],
      ownerFeedback: '',
    },
  };
}

const STATUS_PRIORITY = {
  ACTIVE: 0,
  COMING_SOON: 1,
  CLOSED: 2,
};

const CATEGORY_PRIORITY = {
  HOTEL: 0,
  APARTMENT: 1,
  COMPLEX: 1,
  OFFICE: 2,
};

function getCategoryPriority(item) {
  const raw = String(
    item?.category || item?.propertyTypeCategory || (item?.brand === 'OFFICE' ? 'OFFICE' : 'HOTEL')
  ).toUpperCase();
  return raw in CATEGORY_PRIORITY ? CATEGORY_PRIORITY[raw] : 3;
}

export function sortProjectsByOperationalStatus(list) {
  if (!Array.isArray(list)) return [];
  return [...list].sort((a, b) => {
    const statusA = String(a?.status || 'ACTIVE').toUpperCase();
    const statusB = String(b?.status || 'ACTIVE').toUpperCase();
    const statusRankA = statusA in STATUS_PRIORITY ? STATUS_PRIORITY[statusA] : 3;
    const statusRankB = statusB in STATUS_PRIORITY ? STATUS_PRIORITY[statusB] : 3;
    if (statusRankA !== statusRankB) return statusRankA - statusRankB;

    return getCategoryPriority(a) - getCategoryPriority(b);
  });
}

export async function fetchPublicProjects(params = {}) {
  const qs = new URLSearchParams();
  for (const [k, v] of Object.entries(params)) {
    if (v !== undefined && v !== null && v !== '') qs.set(k, String(v));
  }
  const res = await fetch(`${API_BASE_URL}/projects${qs.toString() ? `?${qs.toString()}` : ''}`);
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  const json = await res.json();
  const rows = Array.isArray(json?.data)
    ? json.data
    : Array.isArray(json?.data?.items)
    ? json.data.items
    : [];
  return rows.filter((r) => r && typeof r === 'object');
}

export async function fetchPublicProjectBySlug(slug) {
  const res = await fetch(`${API_BASE_URL}/projects/${encodeURIComponent(slug)}`);
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  const json = await res.json();
  return json?.data || null;
}
