export const DASHBOARD_MONTHLY_STATS = [
  { month: 'T1', properties: 22, consultations: 18, articles: 4, visitors: 4200 },
  { month: 'T2', properties: 23, consultations: 21, articles: 5, visitors: 4650 },
  { month: 'T3', properties: 24, consultations: 26, articles: 6, visitors: 5100 },
  { month: 'T4', properties: 25, consultations: 24, articles: 4, visitors: 5400 },
  { month: 'T5', properties: 26, consultations: 31, articles: 7, visitors: 6150 },
  { month: 'T6', properties: 27, consultations: 29, articles: 5, visitors: 6400 },
  { month: 'T7', properties: 28, consultations: 34, articles: 8, visitors: 6900 },
  { month: 'T8', properties: 29, consultations: 38, articles: 6, visitors: 7200 },
  { month: 'T9', properties: 30, consultations: 35, articles: 7, visitors: 7550 },
  { month: 'T10', properties: 31, consultations: 42, articles: 9, visitors: 8100 },
  { month: 'T11', properties: 32, consultations: 45, articles: 8, visitors: 8650 },
  { month: 'T12', properties: 34, consultations: 51, articles: 10, visitors: 9300 },
];

export const INITIAL_PROPERTIES = [
  {
    id: 'prop-1',
    slug: 'cityhouse-soul-kabana',
    category: 'HOTEL',
    status: 'ACTIVE',
    name: { vi: 'CityHouse - Soul Kabana', en: 'CityHouse - Soul Kabana' },
    address: '89 Trương Định, Phường Bến Thành, Quận 1, TP.HCM',
    locationId: 'loc-q1',
    brandId: 'brand-cityhouse',
    scale: '42 căn hộ dịch vụ',
    area: '2,400 m²',
    priceRange: '18 – 35 triệu/tháng',
    latitude: '10.7745',
    longitude: '106.6932',
    googleMapUrl: 'https://maps.google.com/?q=10.7745,106.6932',
    googleMapIframeUrl: '',
    thumbnail: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=800&q=80',
    description: {
      vi: 'Tổ hợp căn hộ dịch vụ boutique ngay trung tâm Quận 1, thiết kế tối giản sang trọng, tối ưu công suất khai thác.',
      en: 'Boutique serviced apartment complex in the heart of District 1 with refined minimalist design and optimized yield.',
    },
    seoTitle: { vi: 'CityHouse - Soul Kabana | Căn hộ dịch vụ Quận 1', en: 'CityHouse - Soul Kabana | Serviced Apartment District 1' },
    seoDescription: { vi: 'Không gian lưu trú tinh tế tại Quận 1', en: 'Refined living space in District 1' },
    seoKeywords: 'cityhouse, soul kabana, quan 1',
    amenityIds: ['am-1', 'am-2', 'am-3'],
    tagIds: ['tag-1', 'tag-2'],
    roomCount: 4,
    updatedAt: '28/12/2026',
  },
  {
    id: 'prop-2',
    slug: 'ariosa-by-cityhouse',
    category: 'HOTEL',
    status: 'ACTIVE',
    name: { vi: 'Ariosa by CityHouse', en: 'Ariosa by CityHouse' },
    address: '26 Lý Tự Trọng, Quận 1, TP.HCM',
    locationId: 'loc-q1',
    brandId: 'brand-ariosa',
    scale: '36 phòng & suite',
    area: '1,950 m²',
    priceRange: '22 – 45 triệu/tháng',
    latitude: '10.7782',
    longitude: '106.7019',
    googleMapUrl: 'https://maps.google.com/?q=10.7782,106.7019',
    googleMapIframeUrl: '',
    thumbnail: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=800&q=80',
    description: {
      vi: 'Khách sạn căn hộ cao cấp dành cho chuyên gia quốc tế và doanh nhân lưu trú dài ngày.',
      en: 'Upscale boutique hotel & serviced residences tailored for international executives.',
    },
    seoTitle: { vi: 'Ariosa by CityHouse', en: 'Ariosa by CityHouse' },
    seoDescription: { vi: 'Khách sạn cao cấp Quận 1', en: 'Luxury hotel in District 1' },
    seoKeywords: 'ariosa, cityhouse, boutique hotel',
    amenityIds: ['am-1', 'am-2', 'am-4'],
    tagIds: ['tag-1'],
    roomCount: 3,
    updatedAt: '25/12/2026',
  },
  {
    id: 'prop-3',
    slug: 'cityhouse-atelier-thao-dien',
    category: 'HOTEL',
    status: 'COMING_SOON',
    name: { vi: 'CityHouse - Atelier Thảo Điền', en: 'CityHouse - Atelier Thao Dien' },
    address: '44 Xuân Thủy, Thảo Điền, TP. Thủ Đức',
    locationId: 'loc-td',
    brandId: 'brand-cityhouse',
    scale: '50 căn hộ & rooftop',
    area: '3,100 m²',
    priceRange: 'Dự kiến Q2/2027',
    latitude: '10.8035',
    longitude: '106.7336',
    googleMapUrl: 'https://maps.google.com/?q=10.8035,106.7336',
    googleMapIframeUrl: '',
    thumbnail: 'https://images.unsplash.com/photo-1618773928121-c32242e63f39?auto=format&fit=crop&w=800&q=80',
    description: {
      vi: 'Dự án tái định vị tòa nhà thương mại thành boutique hotel nghỉ dưỡng giữa lòng Thảo Điền.',
      en: 'Adaptive reuse project transforming a commercial building into an urban resort boutique hotel.',
    },
    seoTitle: { vi: 'Atelier Thảo Điền | Sắp ra mắt', en: 'Atelier Thao Dien | Coming Soon' },
    seoDescription: { vi: 'Dự án sắp khai trương tại Thảo Điền', en: 'Upcoming project in Thao Dien' },
    seoKeywords: 'thao dien, boutique hotel',
    amenityIds: ['am-1', 'am-3'],
    tagIds: ['tag-2'],
    roomCount: 2,
    updatedAt: '29/12/2026',
  },
  {
    id: 'prop-4',
    slug: 'more-office-nguyen-dinh-chieu',
    category: 'OFFICE',
    status: 'ACTIVE',
    name: { vi: 'MORE Office - Nguyễn Đình Chiểu', en: 'MORE Office - Nguyen Dinh Chieu' },
    address: '142 Nguyễn Đình Chiểu, Quận 3, TP.HCM',
    locationId: 'loc-q3',
    brandId: 'brand-more-office',
    scale: '8 tầng văn phòng',
    area: '2,800 m²',
    priceRange: '28 USD/m²/tháng',
    latitude: '10.7798',
    longitude: '106.6902',
    googleMapUrl: 'https://maps.google.com/?q=10.7798,106.6902',
    googleMapIframeUrl: '',
    thumbnail: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=800&q=80',
    description: {
      vi: 'Tòa nhà văn phòng hạng B+ vận hành chuyên nghiệp, tỷ lệ lấp đầy ổn định trên 94%.',
      en: 'Professionally managed Grade B+ office building with over 94% occupancy rate.',
    },
    seoTitle: { vi: 'MORE Office Nguyễn Đình Chiểu', en: 'MORE Office Nguyen Dinh Chieu' },
    seoDescription: { vi: 'Văn phòng cho thuê Quận 3', en: 'Office for lease in District 3' },
    seoKeywords: 'more office, quan 3',
    amenityIds: ['am-1', 'am-4'],
    tagIds: ['tag-3'],
    roomCount: 0,
    updatedAt: '22/12/2026',
  },
  {
    id: 'prop-5',
    slug: 'more-residence-phu-nhuan',
    category: 'APARTMENT',
    status: 'ACTIVE',
    name: { vi: 'MORE Residence - Phan Xích Long', en: 'MORE Residence - Phan Xich Long' },
    address: '18 Hoa Phượng, Quận Phú Nhuận, TP.HCM',
    locationId: 'loc-pn',
    brandId: 'brand-more-res',
    scale: '28 căn hộ cao cấp',
    area: '1,600 m²',
    priceRange: '14 – 24 triệu/tháng',
    latitude: '10.7995',
    longitude: '106.6881',
    googleMapUrl: 'https://maps.google.com/?q=10.7995,106.6881',
    googleMapIframeUrl: '',
    thumbnail: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=800&q=80',
    description: {
      vi: 'Bất động sản dòng tiền ổn định khu vực Phú Nhuận, kết hợp mô hình vận hành hybrid.',
      en: 'Stable cash-flow residential asset in Phu Nhuan operated under a hybrid hospitality model.',
    },
    seoTitle: { vi: 'MORE Residence Phan Xích Long', en: 'MORE Residence Phan Xich Long' },
    seoDescription: { vi: 'Căn hộ vận hành Phú Nhuận', en: 'Serviced residence in Phu Nhuan' },
    seoKeywords: 'phu nhuan, residence',
    amenityIds: ['am-1', 'am-2'],
    tagIds: ['tag-2'],
    roomCount: 3,
    updatedAt: '20/12/2026',
  },
];

export const INITIAL_LOCATIONS = [
  { id: 'loc-hcm', name: { vi: 'TP. Hồ Chí Minh', en: 'Ho Chi Minh City' }, slug: 'tp-ho-chi-minh', parentId: null, orderIndex: 1, propertyCount: 28 },
  { id: 'loc-q1', name: { vi: 'Quận 1', en: 'District 1' }, slug: 'quan-1', parentId: 'loc-hcm', orderIndex: 1, propertyCount: 14 },
  { id: 'loc-q3', name: { vi: 'Quận 3', en: 'District 3' }, slug: 'quan-3', parentId: 'loc-hcm', orderIndex: 2, propertyCount: 6 },
  { id: 'loc-pn', name: { vi: 'Quận Phú Nhuận', en: 'Phu Nhuan District' }, slug: 'phu-nhuan', parentId: 'loc-hcm', orderIndex: 3, propertyCount: 4 },
  { id: 'loc-td', name: { vi: 'TP. Thủ Đức (Thảo Điền)', en: 'Thu Duc City (Thao Dien)' }, slug: 'thao-dien', parentId: 'loc-hcm', orderIndex: 4, propertyCount: 4 },
  { id: 'loc-hn', name: { vi: 'Hà Nội', en: 'Hanoi' }, slug: 'ha-noi', parentId: null, orderIndex: 2, propertyCount: 6 },
];

export const INITIAL_NEARBY_PLACES = [
  { id: 'np-1', propertyId: 'prop-1', propertyName: 'CityHouse - Soul Kabana', name: { vi: 'Chợ Bến Thành', en: 'Ben Thanh Market' }, distance: '450 m (5 phút đi bộ)', category: 'Thương mại' },
  { id: 'np-2', propertyId: 'prop-1', propertyName: 'CityHouse - Soul Kabana', name: { vi: 'Công viên Tao Đàn', en: 'Tao Dan Park' }, distance: '300 m (3 phút đi bộ)', category: 'Công viên' },
  { id: 'np-3', propertyId: 'prop-2', propertyName: 'Ariosa by CityHouse', name: { vi: 'Nhà hát Thành phố', en: 'Saigon Opera House' }, distance: '550 m (6 phút đi bộ)', category: 'Văn hóa' },
  { id: 'np-4', propertyId: 'prop-4', propertyName: 'MORE Office - Nguyễn Đình Chiểu', name: { vi: 'Hồ Con Rùa', en: 'Turtle Lake' }, distance: '400 m (4 phút đi bộ)', category: 'Địa danh' },
];

export const INITIAL_SURROUNDING_AMENITIES = [
  { id: 'sa-1', name: { vi: 'Trung tâm thương mại', en: 'Shopping Mall' }, icon: 'ShoppingBag', description: { vi: 'Takashimaya, Vincom Center, Diamond Plaza', en: 'Takashimaya, Vincom Center, Diamond Plaza' } },
  { id: 'sa-2', name: { vi: 'Trạm Metro', en: 'Metro Station' }, icon: 'Train', description: { vi: 'Kết nối tuyến Metro số 1 Bến Thành - Suối Tiên', en: 'Direct access to Metro Line 1' } },
  { id: 'sa-3', name: { vi: 'Bệnh viện quốc tế', en: 'International Hospital' }, icon: 'HeartPulse', description: { vi: 'Vinmec, FV Hospital, Columbia Asia', en: 'Vinmec, FV Hospital, Columbia Asia' } },
];

export const INITIAL_BRANDS = [
  { id: 'brand-cityhouse', name: 'CityHouse', slug: 'cityhouse', tagline: { vi: 'Không gian lưu trú bản sắc đô thị', en: 'Urban Heritage Serviced Residences' }, description: { vi: 'Thương hiệu căn hộ dịch vụ boutique hàng đầu tại TP.HCM.', en: 'Leading boutique serviced residence brand in HCMC.' }, logo: 'CH', propertyCount: 16 },
  { id: 'brand-ariosa', name: 'Ariosa', slug: 'ariosa', tagline: { vi: 'Chuẩn mực khách sạn tinh hoa', en: 'Refined Boutique Hospitality' }, description: { vi: 'Dòng khách sạn cao cấp dành cho doanh nhân và khách quốc tế.', en: 'Upscale boutique hotel line for global travelers.' }, logo: 'AR', propertyCount: 6 },
  { id: 'brand-more-office', name: 'MORE Office', slug: 'more-office', tagline: { vi: 'Văn phòng vận hành hiệu suất cao', en: 'High-Yield Managed Offices' }, description: { vi: 'Giải pháp khai thác và vận hành tòa nhà văn phòng.', en: 'Turnkey office building asset management.' }, logo: 'MO', propertyCount: 7 },
  { id: 'brand-more-res', name: 'MORE Residence', slug: 'more-residence', tagline: { vi: 'Gia sản bền vững theo thời gian', en: 'Sustainable Family Wealth Assets' }, description: { vi: 'Quản lý tài sản căn hộ và bất động sản gia đình.', en: 'Family residential asset stewardship.' }, logo: 'MR', propertyCount: 5 },
];

export const INITIAL_TAGS = [
  { id: 'tag-1', name: { vi: 'Trung tâm Quận 1', en: 'District 1 Core' }, slug: 'trung-tam-quan-1', type: 'GENERAL' },
  { id: 'tag-2', name: { vi: 'Thiết kế Boutique', en: 'Boutique Design' }, slug: 'thiet-ke-boutique', type: 'GENERAL' },
  { id: 'tag-3', name: { vi: 'Dòng tiền ổn định', en: 'Stable Cash Flow' }, slug: 'dong-tien-on-dinh', type: 'GENERAL' },
  { id: 'tag-4', name: { vi: 'Tái định vị tài sản', en: 'Asset Repositioning' }, slug: 'tai-dinh-vi-tai-san', type: 'ARTICLE' },
  { id: 'tag-5', name: { vi: 'Quản lý gia sản', en: 'Wealth Management' }, slug: 'quan-ly-gia-san', type: 'ARTICLE' },
  { id: 'tag-6', name: { vi: 'Thị trường 2027', en: 'Market Outlook 2027' }, slug: 'thi-truong-2027', type: 'ARTICLE' },
];

export const INITIAL_AMENITIES = [
  { id: 'am-1', name: { vi: 'Wi-Fi tốc độ cao', en: 'High-speed Wi-Fi' }, type: 'Property', icon: 'Wifi' },
  { id: 'am-2', name: { vi: 'Hồ bơi sân thượng', en: 'Rooftop Pool' }, type: 'Property', icon: 'Waves' },
  { id: 'am-3', name: { vi: 'Phòng Gym & Yoga', en: 'Gym & Yoga Studio' }, type: 'Property', icon: 'Dumbbell' },
  { id: 'am-4', name: { vi: 'Lễ tân & An ninh 24/7', en: '24/7 Reception & Security' }, type: 'Property', icon: 'Shield' },
  { id: 'am-5', name: { vi: 'Bếp riêng đầy đủ thiết bị', en: 'Fully Equipped Kitchenette' }, type: 'Room', icon: 'Utensils' },
  { id: 'am-6', name: { vi: 'Ban công riêng thoáng mát', en: 'Private Balcony' }, type: 'Room', icon: 'Sun' },
];

export const INITIAL_ROOM_TYPES = [
  { id: 'rt-1', propertyName: 'CityHouse - Soul Kabana', name: { vi: 'Studio Deluxe', en: 'Studio Deluxe' }, area: '32 m²', capacity: '2 khách', price: '18.000.000 đ/tháng', count: 16 },
  { id: 'rt-2', propertyName: 'CityHouse - Soul Kabana', name: { vi: '1 Phòng ngủ Executive', en: '1-Bedroom Executive' }, area: '48 m²', capacity: '2 khách', price: '26.000.000 đ/tháng', count: 18 },
  { id: 'rt-3', propertyName: 'Ariosa by CityHouse', name: { vi: 'Signature Suite', en: 'Signature Suite' }, area: '62 m²', capacity: '3 khách', price: '38.000.000 đ/tháng', count: 10 },
];

export const INITIAL_GALLERY = [
  { id: 'gal-1', title: 'Sảnh đón Soul Kabana', category: 'HOTEL', url: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=800&q=80', isFeatured: true, orderIndex: 1 },
  { id: 'gal-2', title: 'Phòng ngủ Ariosa Suite', category: 'HOTEL', url: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=800&q=80', isFeatured: true, orderIndex: 2 },
  { id: 'gal-3', title: 'Không gian làm việc MORE Office', category: 'OFFICE', url: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=800&q=80', isFeatured: false, orderIndex: 3 },
  { id: 'gal-4', title: 'Phòng khách Atelier Thảo Điền', category: 'HOTEL', url: 'https://images.unsplash.com/photo-1618773928121-c32242e63f39?auto=format&fit=crop&w=800&q=80', isFeatured: false, orderIndex: 4 },
  { id: 'gal-5', title: 'Mặt tiền MORE Residence', category: 'APARTMENT', url: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=800&q=80', isFeatured: true, orderIndex: 5 },
  { id: 'gal-6', title: 'Rooftop Lounge Quận 1', category: 'HOTEL', url: 'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=800&q=80', isFeatured: false, orderIndex: 6 },
];

export const INITIAL_PARTNERS = [
  { id: 'pt-1', name: 'Savills Vietnam', group: 'Tư vấn & Định giá', website: 'https://savills.com.vn', orderIndex: 1, active: true },
  { id: 'pt-2', name: 'CBRE Vietnam', group: 'Quản lý & Nghiên cứu', website: 'https://cbrevietnam.com', orderIndex: 2, active: true },
  { id: 'pt-3', name: 'Booking.com', group: 'Kênh phân phối OTA', website: 'https://booking.com', orderIndex: 3, active: true },
  { id: 'pt-4', name: 'Agoda', group: 'Kênh phân phối OTA', website: 'https://agoda.com', orderIndex: 4, active: true },
  { id: 'pt-5', name: 'Vietcombank', group: 'Đối tác tài chính', website: 'https://vietcombank.com.vn', orderIndex: 5, active: true },
];

export const INITIAL_ARTICLE_CATEGORIES = [
  { id: 'cat-1', name: { vi: 'Chiến lược tài sản', en: 'Asset Strategy' }, slug: 'chien-luoc-tai-san', articleCount: 12 },
  { id: 'cat-2', name: { vi: 'Thị trường & Dòng tiền', en: 'Market & Cash Flow' }, slug: 'thi-truong-dong-tien', articleCount: 9 },
  { id: 'cat-3', name: { vi: 'Cải tạo & Tái định vị', en: 'Renovation & Repositioning' }, slug: 'cai-tao-tai-dinh-vi', articleCount: 7 },
  { id: 'cat-4', name: { vi: 'Tin tức CityHouse More', en: 'CityHouse More News' }, slug: 'tin-tuc-cityhouse-more', articleCount: 15 },
];

export const INITIAL_ARTICLES = [
  {
    id: 'art-1',
    slug: 'tai-dinh-vi-toa-nha-cu-thanh-boutique-hotel',
    title: {
      vi: 'Tái định vị tòa nhà văn phòng cũ thành Boutique Hotel: Bài toán tăng gấp đôi dòng tiền',
      en: 'Repositioning Aging Office Buildings into Boutique Hotels: Doubling Cash Flow',
    },
    excerpt: {
      vi: 'Phân tích chi phí cải tạo, cấu trúc sản phẩm và chiến lược vận hành giúp chủ đầu tư tối ưu tỷ suất sinh lời.',
      en: 'Analyzing capex, product structuring, and operational strategies to maximize owner ROI.',
    },
    content: {
      vi: '<p>Trong bối cảnh nguồn cung văn phòng hạng C cạnh tranh gay gắt, việc chuyển đổi công năng sang căn hộ dịch vụ và boutique hotel đang mở ra biên lợi nhuận vượt trội...</p>',
      en: '<p>Amid intense competition in Grade C offices, adaptive reuse into serviced residences and boutique hotels unlocks superior yield...</p>',
    },
    categoryId: 'cat-3',
    categoryName: 'Cải tạo & Tái định vị',
    tagIds: ['tag-4', 'tag-5'],
    coverImage: 'https://images.unsplash.com/photo-1618773928121-c32242e63f39?auto=format&fit=crop&w=800&q=80',
    status: 'PUBLISHED',
    publishedAt: '26/12/2026',
    views: 1480,
  },
  {
    id: 'art-2',
    slug: 'quan-ly-gia-san-bat-dong-san-the-he-moi',
    title: {
      vi: 'Quản lý gia sản bất động sản: Từ sở hữu thụ động đến khai thác chuyên nghiệp',
      en: 'Real Estate Wealth Stewardship: From Passive Ownership to Active Performance',
    },
    excerpt: {
      vi: 'Làm thế nào để tài sản gia đình duy trì giá trị bền vững qua nhiều thế hệ mà không phụ thuộc vào vận hành thủ công.',
      en: 'How family-owned real estate maintains multi-generational value without manual operational burden.',
    },
    content: {
      vi: '<p>Quản lý gia sản bất động sản đòi hỏi sự kết hợp chặt chẽ giữa pháp lý, thiết kế sản phẩm và chuẩn mực vận hành hospitality...</p>',
      en: '<p>Real estate wealth stewardship requires tight integration of legal structure, product design, and hospitality standards...</p>',
    },
    categoryId: 'cat-1',
    categoryName: 'Chiến lược tài sản',
    tagIds: ['tag-5'],
    coverImage: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=800&q=80',
    status: 'PUBLISHED',
    publishedAt: '19/12/2026',
    views: 2130,
  },
  {
    id: 'art-3',
    slug: 'bao-cao-cong-suat-khai-thac-q4-2026',
    title: {
      vi: 'Báo cáo hiệu suất vận hành chuỗi CityHouse More Quý IV/2026',
      en: 'CityHouse More Portfolio Performance Report Q4/2026',
    },
    excerpt: {
      vi: 'Tổng hợp tỷ lệ lấp đầy trung bình 91.4% và mức tăng trưởng RevPAR tại khu vực trung tâm TP.HCM.',
      en: 'Summary of 91.4% average occupancy and RevPAR growth across central Ho Chi Minh City.',
    },
    content: {
      vi: '<p>Quý IV/2026 ghi nhận sự phục hồi mạnh mẽ của nhóm khách chuyên gia dài hạn và khách doanh nhân quốc tế...</p>',
      en: '<p>Q4/2026 recorded strong demand from long-stay corporate expatriates and international business travelers...</p>',
    },
    categoryId: 'cat-2',
    categoryName: 'Thị trường & Dòng tiền',
    tagIds: ['tag-6'],
    coverImage: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=800&q=80',
    status: 'DRAFT',
    publishedAt: 'Chưa xuất bản',
    views: 0,
  },
];

export const INITIAL_FAQS = [
  { id: 'faq-1', question: { vi: 'CityHouse More nhận vận hành những loại hình bất động sản nào?', en: 'What property types does CityHouse More manage?' }, answer: { vi: 'Chúng tôi chuyên sâu vào căn hộ dịch vụ, boutique hotel, tòa nhà văn phòng và bất động sản hỗn hợp từ 15 phòng trở lên.', en: 'We specialize in serviced apartments, boutique hotels, office buildings, and mixed-use assets with 15+ units.' }, orderIndex: 1 },
  { id: 'faq-2', question: { vi: 'Thời gian khảo sát và đề xuất phương án cải tạo là bao lâu?', en: 'How long does the property assessment and proposal take?' }, answer: { vi: 'Thông thường từ 7 đến 14 ngày làm việc kể từ khi khảo sát thực tế tòa nhà.', en: 'Typically 7 to 14 business days following the on-site inspection.' }, orderIndex: 2 },
  { id: 'faq-3', question: { vi: 'Mô hình hợp tác chia sẻ doanh thu hay thuê khoán cố định?', en: 'Do you offer revenue-sharing or fixed-lease models?' }, answer: { vi: 'CityHouse More linh hoạt cả hai mô hình: Quản lý vận hành chia sẻ lợi nhuận hoặc Thuê khai thác dài hạn tùy theo hiện trạng tài sản.', en: 'We offer both management/revenue-share agreements and long-term master leases depending on asset profile.' }, orderIndex: 3 },
];

export const INITIAL_STATIC_PAGES = [
  { id: 'sp-1', slug: 'dieu-khoan-dieu-kien', title: { vi: 'Điều khoản & Điều kiện', en: 'Terms & Conditions' }, updatedAt: '15/12/2026', content: { vi: '<p>Nội dung điều khoản sử dụng dịch vụ của CityHouse More...</p>', en: '<p>Terms and conditions of CityHouse More...</p>' } },
  { id: 'sp-2', slug: 'chinh-sach-bao-mat', title: { vi: 'Chính sách bảo mật', en: 'Privacy Policy' }, updatedAt: '15/12/2026', content: { vi: '<p>Cam kết bảo mật thông tin khách hàng và chủ đầu tư...</p>', en: '<p>Commitment to protecting client and investor data...</p>' } },
  { id: 'sp-3', slug: 'khieu-nai', title: { vi: 'Tiếp nhận khiếu nại', en: 'Complaints Handling' }, updatedAt: '10/12/2026', content: { vi: '<p>Quy trình tiếp nhận và xử lý phản hồi...</p>', en: '<p>Procedure for handling feedback and complaints...</p>' } },
];

export const INITIAL_SEO_SETTINGS = [
  { id: 'seo-1', pageName: 'home', label: 'Trang chủ (/)', title: { vi: 'CityHouse More — Quản lý gia sản vững bền gia tộc', en: 'CityHouse More — Sustainable Wealth Management' }, description: { vi: 'Đồng hành cùng Chủ đầu tư từ định hướng đầu tư đến vận hành.', en: 'Partnering with investors from strategy to operations.' }, keywords: 'cityhouse more, quan ly gia san, van hanh toa nha' },
  { id: 'seo-2', pageName: 'projects', label: 'Danh mục tài sản (/danh-muc-tai-san)', title: { vi: 'Danh mục tài sản | CityHouse More', en: 'Asset Portfolio | CityHouse More' }, description: { vi: 'Các dự án khách sạn, văn phòng, căn hộ đang vận hành.', en: 'Operating hotels, offices, and serviced residences.' }, keywords: 'du an cityhouse, hotel, office' },
  { id: 'seo-3', pageName: 'solutions', label: 'Giải pháp (/giai-phap)', title: { vi: 'Giải pháp đồng hành | CityHouse More', en: 'Solutions | CityHouse More' }, description: { vi: 'Tư vấn đầu tư, cải tạo và khai thác vận hành.', en: 'Investment advisory, renovation, and operations.' }, keywords: 'giai phap dau tu, cai tao toa nha' },
];

export const INITIAL_CONSULTATIONS = [
  { id: 'con-1', fullName: 'Trần Hoàng Nam', phone: '0903 888 999', email: 'nam.tran@vinhomespartner.vn', propertyType: 'Tòa nhà căn hộ dịch vụ', interest: 'Khai thác & Vận hành', location: 'Quận 1, TP.HCM', status: 'NEW', note: 'Tòa nhà 7 tầng, 32 phòng đang hoàn thiện thô.', createdAt: '30/12/2026 08:15' },
  { id: 'con-2', fullName: 'Lê Thị Minh Châu', phone: '0918 456 789', email: 'chau.le@minhchaugroup.com', propertyType: 'Khách sạn Boutique', interest: 'Cải tạo & Tái định vị', location: 'Quận 3, TP.HCM', status: 'PROCESSING', note: 'Cần đánh giá phương án nâng cấp 28 phòng cũ.', createdAt: '29/12/2026 15:40' },
  { id: 'con-3', fullName: 'Nguyễn Quốc Bảo', phone: '0989 222 333', email: 'bao.nguyen@qbinvest.vn', propertyType: 'Văn phòng cho thuê', interest: 'Tư vấn đầu tư mới', location: 'Thảo Điền, Thủ Đức', status: 'DONE', note: 'Đã gửi báo cáo khả thi và hẹn gặp trực tiếp.', createdAt: '27/12/2026 10:20' },
];

export const INITIAL_CONTACT_MESSAGES = [
  { id: 'msg-1', fullName: 'Phạm Gia Huy', email: 'huy.pham@gmail.com', phone: '0938 111 222', subject: 'Hợp tác cung ứng nội thất dự án', message: 'Kính gửi Ban quản lý CityHouse More, công ty chúng tôi mong muốn gửi hồ sơ năng lực cung cấp nội thất gỗ cho các dự án sắp ra mắt.', isRead: false, createdAt: '30/12/2026 09:05' },
  { id: 'msg-2', fullName: 'Ms. Sarah Jenkins', email: 's.jenkins@expatrelocation.com', phone: '+84 902 444 555', subject: 'Corporate Long-stay Partnership', message: 'We are looking for 12 executive apartments in District 1 for our incoming expat team in Q1 2027.', isRead: false, createdAt: '29/12/2026 17:30' },
  { id: 'msg-3', fullName: 'Võ Thành Đạt', email: 'dat.vo@archstudio.vn', phone: '0912 777 888', subject: 'Liên hệ báo chí & phỏng vấn', message: 'Xin phép đặt lịch phỏng vấn đại diện CityHouse More về xu hướng tái định vị bất động sản 2027.', isRead: true, createdAt: '26/12/2026 11:00' },
];

export const INITIAL_SUBSCRIPTIONS = [
  { id: 'sub-1', email: 'investor01@gmail.com', source: 'Footer Newsletter', status: 'ACTIVE', createdAt: '29/12/2026' },
  { id: 'sub-2', email: 'director@saigonasset.vn', source: 'Insights Page', status: 'ACTIVE', createdAt: '27/12/2026' },
  { id: 'sub-3', email: 'linh.nguyen@capital.vn', source: 'Footer Newsletter', status: 'ACTIVE', createdAt: '24/12/2026' },
  { id: 'sub-4', email: 'thanh.le@property.com', source: 'Home Page', status: 'UNSUBSCRIBED', createdAt: '18/12/2026' },
];

export const INITIAL_USERS = [
  { id: 'usr-admin-01', name: 'Nguyễn Minh Quân', email: 'admin@cityhousemore.com', phone: '0909 123 456', role: 'ADMIN', status: 'ACTIVE', createdAt: '01/01/2026' },
  { id: 'usr-host-01', name: 'Trần Thảo Vy', email: 'vy.tran@cityhousemore.com', phone: '0908 654 321', role: 'HOST', status: 'ACTIVE', createdAt: '15/03/2026' },
  { id: 'usr-host-02', name: 'Lê Hoàng Phúc', email: 'phuc.le@cityhousemore.com', phone: '0919 888 777', role: 'HOST', status: 'ACTIVE', createdAt: '10/06/2026' },
];

export const INITIAL_CUSTOMERS = [
  { id: 'cus-1', name: 'Đặng Hữu Phước', email: 'phuoc.dang@owner.vn', phone: '0903 111 444', company: 'Gia tộc Đặng', propertiesOwned: 2, createdAt: '12/05/2026' },
  { id: 'cus-2', name: 'Nguyễn Ngọc Mai', email: 'mai.nguyen@saigonland.vn', phone: '0913 555 666', company: 'Sài Gòn Land Hold', propertiesOwned: 1, createdAt: '20/08/2026' },
  { id: 'cus-3', name: 'Mr. Kenji Takahashi', email: 'k.takahashi@nikkeiasia.jp', phone: '+84 907 333 999', company: 'Nikkei Holdings', propertiesOwned: 3, createdAt: '03/11/2026' },
];

export const INITIAL_NOTIFICATIONS = [
  { id: 'noti-1', title: 'Yêu cầu tư vấn mới', message: 'Trần Hoàng Nam vừa gửi yêu cầu tư vấn khai thác tòa nhà Quận 1.', type: 'CONSULTATION', isRead: false, createdAt: '30/12/2026 08:15' },
  { id: 'noti-2', title: 'Tin nhắn liên hệ mới', message: 'Phạm Gia Huy vừa gửi tin nhắn về hợp tác cung ứng nội thất.', type: 'MESSAGE', isRead: false, createdAt: '30/12/2026 09:05' },
  { id: 'noti-3', title: 'Cập nhật dự án Atelier Thảo Điền', message: 'Trần Thảo Vy đã cập nhật hình ảnh phối cảnh mới.', type: 'SYSTEM', isRead: true, createdAt: '29/12/2026 16:20' },
];

export const INITIAL_TRANSLATIONS = [
  { id: 'tr-1', key: 'hero.title', group: 'Trang chủ', content: { vi: 'Quản lý gia sản vững bền gia tộc', en: 'Sustainable Family Wealth Stewardship' } },
  { id: 'tr-2', key: 'hero.cta', group: 'Trang chủ', content: { vi: 'Đặt lịch tư vấn chiến lược', en: 'Book Strategy Consultation' } },
  { id: 'tr-3', key: 'nav.portfolio', group: 'Điều hướng', content: { vi: 'Danh mục tài sản', en: 'Asset Portfolio' } },
  { id: 'tr-4', key: 'nav.solutions', group: 'Điều hướng', content: { vi: 'Giải pháp', en: 'Solutions' } },
  { id: 'tr-5', key: 'footer.hotline', group: 'Chân trang', content: { vi: 'Hotline tư vấn chủ đầu tư', en: 'Investor Advisory Hotline' } },
];

export const INITIAL_TRASH = [
  { id: 'trash-1', type: 'Property', label: 'Dự án thử nghiệm Quận 7', detail: 'HOTEL · Đã xóa bởi Nguyễn Minh Quân', deletedAt: '25/12/2026 14:10' },
  { id: 'trash-2', type: 'Article', label: 'Bản nháp bài viết cũ 2025', detail: 'Tin tức · Đã xóa bởi Trần Thảo Vy', deletedAt: '22/12/2026 09:30' },
  { id: 'trash-3', type: 'Consultation', label: 'Yêu cầu tư vấn trùng lặp (0901xxx)', detail: 'Tư vấn · Đã xóa bởi Nguyễn Minh Quân', deletedAt: '20/12/2026 11:45' },
  { id: 'trash-4', type: 'User', label: 'Tài khoản thực tập sinh cũ', detail: 'HOST · Đã xóa bởi Nguyễn Minh Quân', deletedAt: '15/12/2026 17:00' },
];

export const INITIAL_WEBSITE_SETTINGS = {
  companyName: 'CityHouse More',
  tagline: { vi: 'Quản lý gia sản vững bền gia tộc', en: 'Sustainable Family Wealth Stewardship' },
  hotline: '1900 636 888',
  email: 'advisory@cityhousemore.com',
  address: '89 Trương Định, Phường Bến Thành, Quận 1, TP. Hồ Chí Minh',
  facebookUrl: 'https://facebook.com/cityhousemore',
  linkedinUrl: 'https://linkedin.com/company/cityhousemore',
  youtubeUrl: 'https://youtube.com/@cityhousemore',
  yearsExperience: '10+',
  totalUnits: '1,200+',
  occupancyRate: '91.4%',
  maintenanceMode: false,
  autoEmailNotify: true,
};
