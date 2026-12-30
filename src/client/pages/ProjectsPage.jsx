import React, { useState, useEffect, useRef } from 'react';
import { projects, getLocalizedProjects } from '../data/projects.js';
import {
  fetchPublicProjects,
  mapApiPropertyToClientProject,
  sortProjectsByOperationalStatus,
} from '../utils/publicApi.js';
import { ArrowUpRight, Building2, MapPin, Star, Search, X, Check, Eye, RotateCcw, ChevronLeft, ChevronRight, ChevronDown, Layers, SlidersHorizontal } from 'lucide-react';
import { useNavigation } from '../context/NavigationContext.jsx';
import { useLanguage } from '../context/LanguageContext.jsx';
import ContactForm from '../components/ContactForm.jsx';
import ProjectDetailModal from '../components/ProjectDetailModal.jsx';
import PageHero from '../components/PageHero.jsx';
import HeroStatsStrip from '../components/common/HeroStatsStrip.jsx';

const ITEMS_PER_PAGE = 6;
const VALID_BRAND_CODES = ['MARK', 'SOUL', 'VIBE', 'TERA', 'NEST', 'OFFICE', 'CITYHOUSE'];
const VALID_CATEGORIES = ['hotel', 'apartment', 'office'];
const VALID_STATUSES = ['ACTIVE', 'COMING_SOON', 'CLOSED'];

const normalizeText = (str) =>
  (str || '')
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/g, 'd');

function resolveProjectCategory(project) {
  const cat = String(project?.category || '').toUpperCase();
  if (cat === 'OFFICE') return 'office';
  if (cat === 'APARTMENT') return 'apartment';
  if (cat === 'HOTEL') return 'hotel';
  const propTypeCat = String(project?.propertyTypeCategory || '').toLowerCase();
  if (propTypeCat === 'office' || String(project?.brand || '').toUpperCase() === 'OFFICE') return 'office';
  if (propTypeCat === 'apartment' || propTypeCat === 'complex') return 'apartment';
  return 'hotel';
}

function resolveProjectStatus(project) {
  const st = String(project?.status || 'ACTIVE').toUpperCase();
  return VALID_STATUSES.includes(st) ? st : 'ACTIVE';
}

const NAMED_DISTRICT_IDS = ['Quận 1', 'Quận 3', 'Bình Thạnh', 'Phú Nhuận', 'Tân Bình', 'Quận 7', 'Thảo Điền'];

function matchesNamedDistrict(project, targetId) {
  const d = normalizeText(`${project?.district || ''} ${project?.fullAddress || ''} ${project?.address || ''}`);
  if (targetId === 'Quận 1') {
    return d.includes('quan 1') || d.includes('district 1') || /\bq\.?\s*1\b/.test(d) || d.includes('co giang') || d.includes('cau ong lanh') || d.includes('ben thanh');
  }
  if (targetId === 'Quận 3') {
    return d.includes('quan 3') || d.includes('district 3') || /\bq\.?\s*3\b/.test(d);
  }
  if (targetId === 'Bình Thạnh') {
    return d.includes('binh thanh') || d.includes('thanh my tay');
  }
  if (targetId === 'Phú Nhuận') {
    return d.includes('phu nhuan');
  }
  if (targetId === 'Tân Bình') {
    return d.includes('tan binh') || d.includes('tan son nhat') || d.includes('hoang viet');
  }
  if (targetId === 'Quận 7') {
    return d.includes('quan 7') || d.includes('district 7') || /\bq\.?\s*7\b/.test(d);
  }
  if (targetId === 'Thảo Điền') {
    return d.includes('thao dien') || d.includes('quan 2') || d.includes('district 2') || /\bq\.?\s*2\b/.test(d) || d.includes('thu duc');
  }
  return d.includes(normalizeText(targetId));
}

function matchesDistrictFilter(project, targetId) {
  if (targetId === 'all') return true;
  if (targetId === 'other') {
    return !NAMED_DISTRICT_IDS.some((id) => matchesNamedDistrict(project, id));
  }
  return matchesNamedDistrict(project, targetId);
}

export default function ProjectsPage({ onOpenModal }) {
  const { currentSearch, navigate } = useNavigation();
  const { isEN } = useLanguage();

  const getInitialParams = () => {
    const params = new URLSearchParams(currentSearch || window.location.search);
    const brandParam = (params.get('brand') || '').toUpperCase();
    const catParam = (params.get('category') || '').toLowerCase();
    const statusParam = (params.get('status') || '').toUpperCase();
    return {
      brand: VALID_BRAND_CODES.includes(brandParam) ? brandParam : 'all',
      category: VALID_CATEGORIES.includes(catParam) ? catParam : 'all',
      status: VALID_STATUSES.includes(statusParam) ? statusParam : 'all',
    };
  };

  const initialParams = getInitialParams();
  const [selectedDistrict, setSelectedDistrict] = useState('all');
  const [selectedStatus, setSelectedStatus] = useState(initialParams.status);
  const [selectedCategory, setSelectedCategory] = useState(initialParams.category);
  const [selectedBrand, setSelectedBrand] = useState(initialParams.brand);
  const [searchQuery, setSearchQuery] = useState('');
  const [isDistrictOpen, setIsDistrictOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [apiProjects, setApiProjects] = useState(null);
  const portfolioSectionRef = useRef(null);
  const filterBarRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (filterBarRef.current && !filterBarRef.current.contains(e.target)) {
        setIsDistrictOpen(false);
      }
    };
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setIsDistrictOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  useEffect(() => {
    const params = new URLSearchParams(currentSearch || window.location.search);
    const brandParam = (params.get('brand') || '').toUpperCase();
    const catParam = (params.get('category') || '').toLowerCase();
    const statusParam = (params.get('status') || '').toUpperCase();
    if (VALID_BRAND_CODES.includes(brandParam)) {
      if (brandParam === 'OFFICE' && apiProjects && !apiProjects.some((p) => String(p?.brand?.name || p?.brand || '').toUpperCase() === 'OFFICE')) {
        setSelectedCategory('office');
        setSelectedBrand('all');
      } else {
        setSelectedBrand(brandParam);
      }
    }
    if (VALID_CATEGORIES.includes(catParam)) setSelectedCategory(catParam);
    if (VALID_STATUSES.includes(statusParam)) setSelectedStatus(statusParam);
  }, [currentSearch, apiProjects]);

  useEffect(() => {
    let active = true;
    fetchPublicProjects({ limit: 100 })
      .then((rows) => {
        if (active && rows.length > 0) setApiProjects(rows);
      })
      .catch(() => {
        // Fallback to static projects.js when BE is offline
      });
    return () => {
      active = false;
    };
  }, []);

  const projectList = React.useMemo(() => {
    if (!apiProjects) return sortProjectsByOperationalStatus(getLocalizedProjects(isEN));
    try {
      const mapped = apiProjects
        .filter((p) => p && typeof p === 'object')
        .map((p) => mapApiPropertyToClientProject(p, isEN));
      return mapped.length > 0
        ? sortProjectsByOperationalStatus(mapped)
        : sortProjectsByOperationalStatus(getLocalizedProjects(isEN));
    } catch (err) {
      console.error('Failed to map API projects:', err);
      return sortProjectsByOperationalStatus(getLocalizedProjects(isEN));
    }
  }, [apiProjects, isEN]);

  const allDistrictOptions = [
    { id: 'all', label: isEN ? 'All Districts' : 'Tất cả khu vực' },
    { id: 'Quận 1', label: isEN ? 'District 1' : 'Quận 1' },
    { id: 'Quận 3', label: isEN ? 'District 3' : 'Quận 3' },
    { id: 'Bình Thạnh', label: isEN ? 'Binh Thanh' : 'Bình Thạnh' },
    { id: 'Phú Nhuận', label: isEN ? 'Phu Nhuan' : 'Phú Nhuận' },
    { id: 'Tân Bình', label: isEN ? 'Tan Binh' : 'Tân Bình' },
    { id: 'Quận 7', label: isEN ? 'District 7' : 'Quận 7' },
    { id: 'Thảo Điền', label: isEN ? 'Thao Dien · Dist. 2' : 'Thảo Điền · Quận 2' },
    { id: 'other', label: isEN ? 'Other / Upcoming Areas' : 'Khu vực khác & Sắp công bố' },
  ];

  const statusFilters = [
    { id: 'all', label: isEN ? 'All Statuses' : 'Tất cả trạng thái' },
    { id: 'ACTIVE', label: isEN ? 'Operational' : 'Đang hoạt động', dotColor: '#10B981' },
    { id: 'COMING_SOON', label: isEN ? 'Coming Soon' : 'Sắp ra mắt', dotColor: '#B9887B' },
    { id: 'CLOSED', label: isEN ? 'Completed' : 'Đã hoàn tất', dotColor: '#64748B' },
  ];

  const categoryFilters = [
    { id: 'all', label: isEN ? 'All Categories' : 'Tất cả loại hình' },
    { id: 'hotel', label: isEN ? 'Boutique Hotel' : 'Khách sạn & Boutique' },
    { id: 'apartment', label: isEN ? 'Serviced Residence' : 'Căn hộ dịch vụ' },
    { id: 'office', label: isEN ? 'Serviced Office' : 'Văn phòng dịch vụ' },
  ];

  const allBrandFilters = [
    { id: 'all', label: isEN ? 'All Brands' : 'Tất cả thương hiệu' },
    { id: 'MARK', label: 'MARK', tag: isEN ? 'Ultra Luxury' : 'Siêu sang', color: '#C79A3B', desc: isEN ? 'Ultra-luxury villas and residences catering to elites and diplomatic envoys' : 'Biệt thự và căn hộ siêu sang phục vụ giới tinh hoa và phái đoàn ngoại giao' },
    { id: 'SOUL', label: 'SOUL', tag: 'Boutique', color: '#6E987D', desc: isEN ? 'Boutique hotel rich in heritage experiences and bespoke architecture' : 'Khách sạn boutique đậm đà trải nghiệm di sản và kiến trúc độc bản' },
    { id: 'VIBE', label: 'VIBE', tag: isEN ? 'Lifestyle' : 'Sáng tạo', color: '#B9887B', desc: isEN ? 'Contemporary tropical living and vibrant urban exploration' : 'Không gian sống nhiệt đới đương đại và du lịch đô thị năng động' },
    { id: 'TERA', label: 'TERA', tag: isEN ? 'Long-Stay' : 'Dài hạn', color: '#8A5A3D', desc: isEN ? 'Benchmark serviced residences for expats with high recurring annual leases' : 'Căn hộ dịch vụ chuẩn mực cho expat và hợp đồng thuê năm ổn định' },
    { id: 'NEST', label: 'NEST', tag: 'Studio', color: '#A37367', desc: isEN ? 'Smart compact studios optimizing high occupancy at prime transit hubs' : 'Studio thông minh, tinh gọn tối ưu công suất tại các trục kết nối trung tâm' },
    { id: 'CITYHOUSE', label: 'CITYHOUSE', tag: isEN ? 'Flagship' : 'Hệ thống', color: '#0F1A41', desc: isEN ? 'Flagship properties, boutique offices, and upcoming developments directly managed under CityHouse More' : 'Các tài sản trọng điểm, văn phòng và dự án mới do CityHouse More trực tiếp phát triển & vận hành' },
    { id: 'OFFICE', label: 'OFFICE', tag: isEN ? 'Office' : 'Văn phòng', color: '#0F1A41', desc: isEN ? 'Boutique serviced offices managed with CityHouse hospitality standards' : 'Hệ thống văn phòng vận hành chuyên nghiệp, ổn định tại khu vực trung tâm' },
  ];

  const isFiltered =
    selectedDistrict !== 'all' ||
    selectedStatus !== 'all' ||
    selectedCategory !== 'all' ||
    selectedBrand !== 'all' ||
    searchQuery.trim() !== '';

  useEffect(() => {
    setCurrentPage(1);
  }, [selectedDistrict, selectedStatus, selectedCategory, selectedBrand, searchQuery]);

  const handleReset = () => {
    setSelectedDistrict('all');
    setSelectedStatus('all');
    setSelectedCategory('all');
    setSelectedBrand('all');
    setSearchQuery('');
    setCurrentPage(1);
    if (currentSearch) {
      navigate('/danh-muc-tai-san');
    }
  };

  const matchesSearch = (p) => {
    const q = normalizeText(searchQuery.trim());
    if (!q) return true;
    const haystack = normalizeText(
      `${p.name} ${p.address || ''} ${p.fullAddress || ''} ${p.district || ''} ${p.brand || ''} ${p.propertyType || ''} ${p.tag || ''} ${p.summary || ''} ${p.description || ''}`
    );
    return haystack.includes(q);
  };

  const matchesFiltersExcept = (p, excludedKey) => {
    const matchDist = excludedKey === 'district' || matchesDistrictFilter(p, selectedDistrict);
    const matchStat = excludedKey === 'status' || selectedStatus === 'all' || resolveProjectStatus(p) === selectedStatus;
    const matchCat = excludedKey === 'category' || selectedCategory === 'all' || resolveProjectCategory(p) === selectedCategory;
    const matchBr = excludedKey === 'brand' || selectedBrand === 'all' || p.brand === selectedBrand;
    return matchDist && matchStat && matchCat && matchBr && matchesSearch(p);
  };

  const getDistrictCount = (districtId) =>
    projectList.filter((p) => matchesFiltersExcept(p, 'district') && matchesDistrictFilter(p, districtId)).length;

  const getStatusCount = (statusId) =>
    projectList.filter((p) => matchesFiltersExcept(p, 'status') && (statusId === 'all' || resolveProjectStatus(p) === statusId)).length;

  const getCategoryCount = (catId) =>
    projectList.filter((p) => matchesFiltersExcept(p, 'category') && (catId === 'all' || resolveProjectCategory(p) === catId)).length;

  const getBrandCount = (brandId) =>
    projectList.filter((p) => matchesFiltersExcept(p, 'brand') && (brandId === 'all' || p.brand === brandId)).length;

  const districtFilters = allDistrictOptions.filter(
    (d) => d.id === 'all' || d.id === selectedDistrict || projectList.some((p) => matchesDistrictFilter(p, d.id))
  );

  const visibleStatusFilters = statusFilters.filter(
    (s) => s.id === 'all' || s.id === selectedStatus || projectList.some((p) => resolveProjectStatus(p) === s.id)
  );

  const visibleBrandFilters = allBrandFilters.filter(
    (b) => b.id === 'all' || b.id === selectedBrand || projectList.some((p) => p.brand === b.id)
  );

  const activeBrandObj = allBrandFilters.find((b) => b.id === selectedBrand);

  const filteredProjects = projectList.filter((p) => matchesFiltersExcept(p, null));

  const totalPages = Math.max(1, Math.ceil(filteredProjects.length / ITEMS_PER_PAGE));
  const safePage = Math.min(currentPage, totalPages);
  const startIndex = (safePage - 1) * ITEMS_PER_PAGE;
  const paginatedProjects = filteredProjects.slice(startIndex, startIndex + ITEMS_PER_PAGE);

  const handlePageChange = (page) => {
    const target = Math.max(1, Math.min(page, totalPages));
    if (target === safePage) return;
    setCurrentPage(target);
    portfolioSectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="projects-page font-sans">
      {/* Page Hero */}
      <PageHero
        variant="portfolio"
        eyebrow={isEN ? 'ASSET PORTFOLIO — CITYHOUSE MORE' : 'DANH MỤC TÀI SẢN — CITYHOUSE MORE'}
        title={
          isEN ? (
            <>
              Operational Asset Portfolio
              <br />
              <em>delivering stable cash flow</em>
            </>
          ) : (
            <>
              Hệ thống tài sản
              <br />
              <em>đang vận hành hiệu quả</em>
            </>
          )
        }
        description={
          isEN
            ? 'Transparent, standardized, and audited data on 40+ hospitality real estate assets operated and managed by CityHouse across prime locations in Ho Chi Minh City.'
            : 'Thông tin chi tiết, chuẩn hóa và minh bạch về hơn 40 bất động sản lưu trú đang được CityHouse bảo trợ và quản lý dòng tiền tại các vị trí đắc địa nhất TP.HCM.'
        }
      >
        {/* Quick Stats Strip */}
        <HeroStatsStrip
          variant="dark"
          className="mt-10 max-w-2xl"
          ariaLabel={isEN ? 'Portfolio quick metrics' : 'Chỉ số danh mục tài sản'}
          items={[
            {
              id: 'buildings',
              value: '40+',
              label: isEN ? 'Operational Buildings' : 'Tòa nhà đang vận hành',
            },
            {
              id: 'units',
              value: '1.000+',
              label: isEN ? 'Prime Accommodations' : 'Đơn vị lưu trú cao cấp',
            },
            {
              id: 'occupancy',
              value: '95%+',
              label: isEN ? 'Average Stable Occupancy' : 'Công suất phòng ổn định',
            },
          ]}
        />
      </PageHero>

      {/* Multi-Filter Section */}
      <section ref={portfolioSectionRef} className="section-pad bg-[#F4EFEA] text-[#0F1A41] scroll-mt-24">
        <div className="relative z-30 bg-white/95 backdrop-blur-sm p-5 sm:p-8 md:p-10 border border-[#0F1A41]/10 mb-12 shadow-sm rounded-2xl font-sans">
          {/* Filter Header with Editorial Luxury Typography */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-6 mb-6 border-b border-[#0F1A41]/8 gap-4">
            <div>
              <div className="flex items-center gap-2 mb-1.5">
                <span className="w-1.5 h-1.5 rotate-45 bg-[#B9887B]"></span>
                <span className="text-[10.5px] font-bold text-[#B9887B] uppercase tracking-[0.2em] font-sans">
                  {isEN ? 'CURATED HOSPITALITY DIRECTORY' : 'TUYỂN TẬP DANH MỤC LƯU TRÚ'}
                </span>
              </div>
              <h2 className="font-serif text-2xl sm:text-3xl font-normal text-[#0F1A41] leading-[1.2] tracking-tight">
                {isEN ? 'Curated Asset Portfolio' : 'Tuyển chọn danh mục tài sản'}
              </h2>
            </div>

            <div className="flex items-center gap-3 self-start sm:self-auto">
              <div className="text-xs font-sans text-[#0F1A41] bg-[#F4EFEA] border border-[#0F1A41]/10 px-4 py-1.5 rounded-full flex items-center gap-2 shadow-2xs">
                <span className="w-1.5 h-1.5 rounded-full bg-[#B9887B]"></span>
                <span className="font-medium text-[#0F1A41]/70">{isEN ? 'Showing' : 'Hiển thị'}</span>
                <strong className="font-bold text-[#0F1A41]">{filteredProjects.length}</strong>
                <span className="text-[#0F1A41]/30">/</span>
                <span className="text-[#0F1A41]/70">{projectList.length} {isEN ? 'assets' : 'tài sản'}</span>
              </div>

              {isFiltered && (
                <button
                  onClick={handleReset}
                  className="font-sans text-xs text-[#B9887B] hover:text-[#0F1A41] font-semibold flex items-center gap-1.5 px-3.5 py-1.5 rounded-full border border-[#B9887B]/30 hover:border-[#0F1A41]/30 hover:bg-[#F4EFEA] transition-all cursor-pointer shadow-2xs"
                  title={isEN ? 'Reset all filter criteria' : 'Đặt lại toàn bộ tiêu chí lọc'}
                >
                  <RotateCcw size={11} />
                  <span>{isEN ? 'Reset' : 'Đặt lại'}</span>
                </button>
              )}
            </div>
          </div>

          {/* Unified Search + District Filter + Brand Tabs */}
          <div ref={filterBarRef} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-3">
              {/* Search Input */}
              <div className="md:col-span-8 relative">
                <Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-[#B9887B] pointer-events-none" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder={isEN ? 'Search by property name, district, address...' : 'Tìm theo tên dự án, quận, địa chỉ...'}
                  className="w-full h-11 pl-11 pr-10 text-[13.5px] font-sans bg-[#F4EFEA]/65 focus:bg-[#FFFEFB] text-[#0F1A41] placeholder:font-sans placeholder:text-[#0F1A41]/45 border border-[#0F1A41]/12 focus:border-[#B9887B] focus:ring-2 focus:ring-[#B9887B]/20 rounded-xl outline-none transition-all"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery('')}
                    aria-label={isEN ? 'Clear search' : 'Xóa tìm kiếm'}
                    className="absolute right-3.5 top-1/2 -translate-y-1/2 w-6 h-6 rounded-full flex items-center justify-center text-[#0F1A41]/45 hover:text-[#0F1A41] hover:bg-[#0F1A41]/6 cursor-pointer outline-none transition-colors"
                  >
                    <X size={14} />
                  </button>
                )}
              </div>

              {/* Custom Luxury District Dropdown */}
              <div className="md:col-span-4 relative">
                <button
                  type="button"
                  onClick={() => setIsDistrictOpen((prev) => !prev)}
                  aria-expanded={isDistrictOpen}
                  aria-haspopup="listbox"
                  className={`w-full h-11 px-4 rounded-xl border transition-all flex items-center justify-between gap-2 cursor-pointer outline-none focus-visible:ring-2 focus-visible:ring-[#B9887B]/35 ${
                    isDistrictOpen || selectedDistrict !== 'all'
                      ? 'bg-[#FFFEFB] border-[#B9887B] ring-2 ring-[#B9887B]/15 shadow-2xs'
                      : 'bg-[#F4EFEA]/65 hover:bg-[#FFFEFB] border-[#0F1A41]/12 hover:border-[#B9887B]/60'
                  }`}
                >
                  <span className="flex items-center gap-2.5 min-w-0">
                    <MapPin size={15} className="text-[#B9887B] shrink-0" />
                    <span className="font-sans text-[13.5px] font-medium text-[#0F1A41] truncate">
                      {districtFilters.find(d => d.id === selectedDistrict)?.label}
                    </span>
                  </span>
                  <span className="flex items-center gap-2 shrink-0">
                    <span className="font-sans text-[11px] font-semibold tabular-nums px-2 py-0.5 rounded-full bg-[#0F1A41]/6 text-[#0F1A41]/70">
                      {getDistrictCount(selectedDistrict)}
                    </span>
                    <ChevronDown
                      size={15}
                      className={`text-[#0F1A41]/55 transition-transform duration-200 ${isDistrictOpen ? 'rotate-180' : ''}`}
                    />
                  </span>
                </button>

                {isDistrictOpen && (
                  <div
                    role="listbox"
                    className="absolute left-0 right-0 top-full mt-2 bg-[#FFFEFB] border border-[#0F1A41]/12 rounded-xl shadow-[0_20px_50px_rgba(15,26,65,0.16)] p-1.5 z-50 max-h-80 overflow-y-auto no-scrollbar"
                  >
                    {districtFilters.map((d) => {
                      const isSelected = selectedDistrict === d.id;
                      return (
                        <button
                          key={d.id}
                          type="button"
                          role="option"
                          aria-selected={isSelected}
                          onClick={() => {
                            setSelectedDistrict(d.id);
                            setIsDistrictOpen(false);
                          }}
                          className={`w-full px-3.5 py-2.5 rounded-lg text-left flex items-center justify-between gap-2 transition-colors cursor-pointer outline-none ${
                            isSelected
                              ? 'bg-[#0F1A41] text-white'
                              : 'text-[#0F1A41]/85 hover:bg-[#F4EFEA] hover:text-[#0F1A41]'
                          }`}
                        >
                          <span className="font-sans text-[13px] font-medium">{d.label}</span>
                          <span className="flex items-center gap-2 shrink-0">
                            <span className={`font-sans text-[11px] font-semibold tabular-nums px-2 py-0.5 rounded-full ${isSelected ? 'bg-white/15 text-white' : 'bg-[#0F1A41]/6 text-[#0F1A41]/60'}`}>
                              {getDistrictCount(d.id)}
                            </span>
                            {isSelected && <Check size={14} className="text-[#B9887B]" />}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>
            </div>

            {/* Structured Category Filter Rows */}
            <div className="pt-2 space-y-3 border-t border-[#0F1A41]/8">
              {/* Row 1: Operational Status */}
              <div className="flex flex-col lg:flex-row lg:items-center gap-2 lg:gap-4">
                <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#0F1A41]/50 lg:w-32 shrink-0">
                  <SlidersHorizontal size={13} className="text-[#B9887B]" />
                  {isEN ? 'Status' : 'Trạng thái'}
                </span>
                <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-0.5">
                  {visibleStatusFilters.map((s) => {
                    const isSelected = selectedStatus === s.id;
                    const count = getStatusCount(s.id);
                    return (
                      <button
                        key={s.id}
                        type="button"
                        onClick={() => setSelectedStatus(s.id)}
                        className={`font-sans text-xs px-3.5 py-2 rounded-full transition-all duration-200 cursor-pointer outline-none flex items-center gap-1.5 border whitespace-nowrap shrink-0 ${
                          isSelected
                            ? 'bg-[#0F1A41] text-white border-[#0F1A41] shadow-xs font-semibold'
                            : 'bg-[#F4EFEA]/50 text-[#0F1A41]/75 border-[#0F1A41]/10 hover:border-[#B9887B]/50 hover:bg-[#F4EFEA] hover:text-[#0F1A41]'
                        }`}
                      >
                        {s.dotColor && (
                          <span
                            className="w-2 h-2 rounded-full shrink-0"
                            style={{ backgroundColor: isSelected ? '#FFFFFF' : s.dotColor }}
                          ></span>
                        )}
                        <span>{s.label}</span>
                        <span
                          className={`text-[10.5px] tabular-nums px-1.5 py-0.5 rounded-full font-medium ${
                            isSelected ? 'bg-white/20 text-white' : 'bg-[#0F1A41]/6 text-[#0F1A41]/55'
                          }`}
                        >
                          {count}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Row 2: Asset Category (Hotel / Apartment / Office) */}
              <div className="flex flex-col lg:flex-row lg:items-center gap-2 lg:gap-4">
                <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#0F1A41]/50 lg:w-32 shrink-0">
                  <Layers size={13} className="text-[#B9887B]" />
                  {isEN ? 'Category' : 'Loại hình'}
                </span>
                <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-0.5">
                  {categoryFilters.map((c) => {
                    const isSelected = selectedCategory === c.id;
                    const count = getCategoryCount(c.id);
                    return (
                      <button
                        key={c.id}
                        type="button"
                        onClick={() => setSelectedCategory(c.id)}
                        className={`font-sans text-xs px-3.5 py-2 rounded-full transition-all duration-200 cursor-pointer outline-none flex items-center gap-1.5 border whitespace-nowrap shrink-0 ${
                          isSelected
                            ? 'bg-[#0F1A41] text-white border-[#0F1A41] shadow-xs font-semibold'
                            : 'bg-[#F4EFEA]/50 text-[#0F1A41]/75 border-[#0F1A41]/10 hover:border-[#B9887B]/50 hover:bg-[#F4EFEA] hover:text-[#0F1A41]'
                        }`}
                      >
                        <span>{c.label}</span>
                        <span
                          className={`text-[10.5px] tabular-nums px-1.5 py-0.5 rounded-full font-medium ${
                            isSelected ? 'bg-white/20 text-white' : 'bg-[#0F1A41]/6 text-[#0F1A41]/55'
                          }`}
                        >
                          {count}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Row 3: Brand Collection */}
              <div className="flex flex-col lg:flex-row lg:items-center gap-2 lg:gap-4">
                <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#0F1A41]/50 lg:w-32 shrink-0">
                  <Building2 size={13} className="text-[#B9887B]" />
                  {isEN ? 'Brand' : 'Thương hiệu'}
                </span>
                <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-0.5">
                  {visibleBrandFilters.map((b) => {
                    const isSelected = selectedBrand === b.id;
                    const count = getBrandCount(b.id);
                    return (
                      <button
                        key={b.id}
                        type="button"
                        onClick={() => setSelectedBrand(b.id)}
                        className={`font-sans text-xs px-3.5 py-2 rounded-full transition-all duration-200 cursor-pointer outline-none flex items-center gap-1.5 border whitespace-nowrap shrink-0 ${
                          isSelected
                            ? 'bg-[#0F1A41] text-white border-[#0F1A41] shadow-xs font-semibold'
                            : 'bg-[#F4EFEA]/50 text-[#0F1A41]/75 border-[#0F1A41]/10 hover:border-[#B9887B]/50 hover:bg-[#F4EFEA] hover:text-[#0F1A41]'
                        }`}
                      >
                        {b.color && (
                          <span
                            className="w-2 h-2 rounded-full shrink-0"
                            style={{ backgroundColor: isSelected ? '#FFFFFF' : b.color }}
                          ></span>
                        )}
                        <span>{b.label}</span>
                        <span
                          className={`text-[10.5px] tabular-nums px-1.5 py-0.5 rounded-full font-medium ${
                            isSelected ? 'bg-white/20 text-white' : 'bg-[#0F1A41]/6 text-[#0F1A41]/55'
                          }`}
                        >
                          {count}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>

          {/* Active Filters Strip */}
          {isFiltered && (
            <div className="mt-4 pt-4 border-t border-[#0F1A41]/8 flex flex-wrap items-center gap-2 text-xs font-sans">
              <span className="text-[11px] font-semibold uppercase tracking-wider text-[#0F1A41]/50 mr-1">
                {isEN ? 'Active filters:' : 'Đang lọc:'}
              </span>
              {selectedStatus !== 'all' && (
                <button
                  type="button"
                  onClick={() => setSelectedStatus('all')}
                  className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#F4EFEA] text-[#0F1A41] border border-[#0F1A41]/12 hover:border-[#B9887B] cursor-pointer"
                >
                  <span>{statusFilters.find((s) => s.id === selectedStatus)?.label}</span>
                  <X size={12} className="text-[#B9887B]" />
                </button>
              )}
              {selectedCategory !== 'all' && (
                <button
                  type="button"
                  onClick={() => setSelectedCategory('all')}
                  className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#F4EFEA] text-[#0F1A41] border border-[#0F1A41]/12 hover:border-[#B9887B] cursor-pointer"
                >
                  <span>{categoryFilters.find((c) => c.id === selectedCategory)?.label}</span>
                  <X size={12} className="text-[#B9887B]" />
                </button>
              )}
              {selectedBrand !== 'all' && (
                <button
                  type="button"
                  onClick={() => setSelectedBrand('all')}
                  className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#F4EFEA] text-[#0F1A41] border border-[#0F1A41]/12 hover:border-[#B9887B] cursor-pointer"
                >
                  <span>{activeBrandObj?.label || selectedBrand}</span>
                  <X size={12} className="text-[#B9887B]" />
                </button>
              )}
              {selectedDistrict !== 'all' && (
                <button
                  type="button"
                  onClick={() => setSelectedDistrict('all')}
                  className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#F4EFEA] text-[#0F1A41] border border-[#0F1A41]/12 hover:border-[#B9887B] cursor-pointer"
                >
                  <span>{districtFilters.find((d) => d.id === selectedDistrict)?.label}</span>
                  <X size={12} className="text-[#B9887B]" />
                </button>
              )}
              {searchQuery.trim() !== '' && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#F4EFEA] text-[#0F1A41] border border-[#0F1A41]/12 hover:border-[#B9887B] cursor-pointer"
                >
                  <span>"{searchQuery.trim()}"</span>
                  <X size={12} className="text-[#B9887B]" />
                </button>
              )}
            </div>
          )}

          {/* Curated Brand Insight Strip */}
          {selectedBrand !== 'all' && activeBrandObj && activeBrandObj.desc && (
            <div className="mt-5 flex items-center gap-2.5 text-xs text-[#0F1A41]/80 font-sans bg-[#F4EFEA] px-4 py-2.5 rounded-xl border border-[#0F1A41]/8">
              <span
                className="w-2 h-2 rounded-full shrink-0"
                style={{ backgroundColor: activeBrandObj.color }}
              ></span>
              <span className="font-semibold text-[#0F1A41]">
                {isEN ? `${activeBrandObj.label} Positioning:` : `Định vị ${activeBrandObj.label}:`}
              </span>
              <span className="italic text-[#0F1A41]/75">{activeBrandObj.desc}</span>
            </div>
          )}
        </div>

        {/* Empty State when no project matches */}
        {filteredProjects.length === 0 ? (
          <div className="bg-white border border-[#0F1A41]/10 p-12 text-center my-6 shadow-sm rounded-2xl">
            <Building2 size={40} className="mx-auto text-[#B9887B]/60 mb-3" />
            <h3 className="font-serif text-xl font-bold text-[#0F1A41] mb-2">
              {isEN ? 'No matching properties found' : 'Không tìm thấy dự án phù hợp'}
            </h3>
            <p className="text-xs text-[#0F1A41]/70 max-w-md mx-auto mb-6 font-sans leading-relaxed">
              {isEN
                ? 'No assets match all of your active filter criteria simultaneously. Please adjust or reset your filters.'
                : 'Không có bất động sản nào đáp ứng đồng thời các tiêu chí lọc hiện tại. Quý khách vui lòng điều chỉnh hoặc đặt lại bộ lọc.'}
            </p>
            <button
              onClick={handleReset}
              className="inline-flex items-center gap-2 px-6 py-2.5 bg-[#0F1A41] hover:bg-[#B9887B] text-white text-xs font-sans font-bold uppercase tracking-wider transition-colors cursor-pointer rounded-full"
            >
              <RotateCcw size={13} />
              <span>{isEN ? `View all ${projectList.length} properties` : `Xem tất cả ${projectList.length} tài sản`}</span>
            </button>
          </div>
        ) : (
          /* Consistent Projects Grid */
          <>
            <div className="grid grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 lg:gap-8">
              {paginatedProjects.map((p) => (
              <article key={p.id} className="bg-white border border-[#0F1A41]/10 rounded-xl sm:rounded-2xl overflow-hidden flex flex-col hover:border-[#B9887B]/60 transition-all duration-300 group">
              {/* Card Image with Click to Open Detail Page */}
              <div
                onClick={() => navigate(`/dang-hoat-dong/${p.slug}`)}
                className="relative aspect-[4/3] sm:aspect-[16/10] overflow-hidden bg-[#0F1A41] cursor-pointer"
              >
                <img
                  src={p.image || undefined}
                  alt={p.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  loading="lazy"
                />
                <div className="absolute top-2 left-2 sm:top-3 sm:left-3 bg-[#0F1A41]/85 backdrop-blur-xs text-white text-[8px] sm:text-[9px] font-sans font-bold uppercase tracking-[0.16em] px-2.5 sm:px-3 py-1 rounded-full max-w-[75%] truncate">
                  {p.tag}
                </div>

                {p.agodaScore && p.agodaUrl && (
                  <div className="absolute bottom-2 right-2 sm:bottom-3 sm:right-3 bg-[#0F1A41]/90 backdrop-blur-md text-white text-[9.5px] sm:text-[11px] font-sans px-2.5 py-0.5 flex items-center gap-1 border border-white/15 rounded-full">
                    <Star size={10} className="fill-[#C79A3B] text-[#C79A3B] sm:w-3 sm:h-3" />
                    <span>{p.agodaScore}</span>
                  </div>
                )}

                {/* Subtle overlay hint on hover */}
                <div className="hidden sm:flex absolute inset-0 bg-[#0F1A41]/25 opacity-0 group-hover:opacity-100 transition-opacity items-center justify-center">
                  <span className="bg-white/95 text-[#0F1A41] text-[11px] font-sans font-bold uppercase tracking-[0.14em] px-4 py-2 rounded-full flex items-center gap-1.5">
                    <Eye size={13} className="text-[#B9887B]" />
                    {isEN ? 'View Details' : 'Xem chi tiết'}
                  </span>
                </div>
              </div>

              <div className="p-3.5 sm:p-6 flex flex-col flex-grow">
                <div className="flex justify-between items-center gap-2 mb-2">
                  <span className="font-sans text-[9.5px] sm:text-[10.5px] text-[#B9887B] font-bold uppercase tracking-[0.14em] truncate">
                    {p.brand} <span className="hidden sm:inline">COLLECTION</span>
                  </span>
                  {resolveProjectStatus(p) === 'COMING_SOON' ? (
                    <span className="inline-flex items-center gap-1 font-sans text-[9px] sm:text-[10px] text-[#8A5A3D] bg-[#F4EFEA] px-2 py-0.5 rounded-full font-semibold uppercase tracking-wider shrink-0">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#B9887B]"></span>
                      {isEN ? 'Coming Soon' : 'Sắp ra mắt'}
                    </span>
                  ) : resolveProjectStatus(p) === 'CLOSED' ? (
                    <span className="font-sans text-[9px] sm:text-[10px] text-[#0F1A41]/55 bg-[#0F1A41]/6 px-2 py-0.5 rounded-full font-medium uppercase tracking-wider shrink-0">
                      {isEN ? 'Completed' : 'Đã hoàn tất'}
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1 font-sans text-[9px] sm:text-[10px] text-[#0F1A41]/65 font-medium uppercase tracking-wider shrink-0">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
                      {p.occupancy || (isEN ? 'Active' : 'Vận hành')}
                    </span>
                  )}
                </div>

                <h3
                  onClick={() => navigate(`/dang-hoat-dong/${p.slug}`)}
                  className="font-serif text-sm sm:text-xl font-normal mb-3 group-hover:text-[#8A5A3D] transition-colors cursor-pointer line-clamp-2 leading-snug"
                >
                  {p.name}
                </h3>

                {/* Hairline Metadata List (no inner box) */}
                <div className="space-y-1.5 text-[11px] sm:text-xs text-[#0F1A41]/75 font-sans mb-3 sm:mb-4 pt-2.5 border-t border-[#0F1A41]/10 font-light">
                  <div className="flex items-start gap-2">
                    <MapPin size={12} className="text-[#B9887B] shrink-0 mt-0.5" />
                    <span className="truncate">{p.district || p.fullAddress}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Building2 size={12} className="text-[#B9887B] shrink-0" />
                    <span className="truncate">
                      <span className="hidden sm:inline">{isEN ? 'Scale: ' : 'Quy mô: '}</span>
                      <strong className="font-medium text-[#0F1A41]">{p.rooms}</strong>
                    </span>
                  </div>
                  <div className="hidden sm:block text-[11px] text-[#0F1A41]/60 pt-1 truncate">
                    {isEN ? 'Solution:' : 'Giải pháp:'} <span className="text-[#0F1A41] font-medium">{p.solutionLabel || p.service || (isEN ? 'Full Asset Management' : 'Quản lý Toàn diện')}</span>
                  </div>
                </div>

                <p className="hidden sm:line-clamp-2 text-xs text-[#0F1A41]/70 leading-relaxed font-light mb-4">{p.description}</p>

                {/* Card Actions Footer */}
                <div className="border-t border-[#0F1A41]/10 pt-2.5 sm:pt-3.5 mt-auto space-y-2.5">
                  <div className="hidden sm:flex justify-between items-center text-[11px] font-sans">
                    <span className="text-[#0F1A41]/60 font-semibold truncate">{p.accompanied}</span>

                    {p.agodaUrl ? (
                      <a
                        href={p.agodaUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="font-bold flex items-center gap-1 text-[#0F1A41] hover:text-[#B9887B] transition-colors shrink-0"
                        title={isEN ? 'View reviews on Agoda' : 'Xem đánh giá trên Agoda'}
                      >
                        <span>{isEN ? 'AGODA' : 'AGODA'}</span>
                        <ArrowUpRight size={12} />
                      </a>
                    ) : (
                      <button
                        onClick={() => navigate('/contact')}
                        className="font-bold flex items-center gap-1 text-[#0F1A41] hover:text-[#B9887B] shrink-0"
                      >
                        {isEN ? 'ADVISORY' : 'TƯ VẤN'} <ArrowUpRight size={12} />
                      </button>
                    )}
                  </div>

                  {/* Compact View Detail Button */}
                  <button
                    type="button"
                    onClick={() => navigate(`/dang-hoat-dong/${p.slug}`)}
                    className="w-full py-2 sm:py-2.5 px-3 sm:px-4 bg-[#0F1A41] hover:bg-[#B9887B] text-white text-[10px] sm:text-[11px] font-sans font-bold uppercase tracking-wider transition-colors flex items-center justify-center gap-1.5 rounded-full cursor-pointer group/btn shadow-xs"
                  >
                    <span>{isEN ? 'DETAILS' : 'XEM CHI TIẾT'}</span>
                    <ArrowUpRight size={12} className="sm:w-3.5 sm:h-3.5 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 transition-transform" />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>

            {/* Pagination Controls */}
            {totalPages > 1 && (
              <nav
                aria-label={isEN ? 'Properties pagination' : 'Phân trang danh sách tòa nhà'}
                className="mt-12 pt-8 border-t border-[#0F1A41]/10 flex flex-col sm:flex-row items-center justify-between gap-4 font-sans"
              >
                <p className="text-xs text-[#0F1A41]/70">
                  {isEN ? (
                    <>
                      Showing <strong className="text-[#0F1A41]">{startIndex + 1}–{Math.min(startIndex + ITEMS_PER_PAGE, filteredProjects.length)}</strong> of{' '}
                      <strong className="text-[#0F1A41]">{filteredProjects.length}</strong> properties · Page{' '}
                      <strong className="text-[#0F1A41]">{safePage}</strong>/{totalPages}
                    </>
                  ) : (
                    <>
                      Hiển thị <strong className="text-[#0F1A41]">{startIndex + 1}–{Math.min(startIndex + ITEMS_PER_PAGE, filteredProjects.length)}</strong> trong{' '}
                      <strong className="text-[#0F1A41]">{filteredProjects.length}</strong> tòa nhà · Trang{' '}
                      <strong className="text-[#0F1A41]">{safePage}</strong>/{totalPages}
                    </>
                  )}
                </p>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => handlePageChange(safePage - 1)}
                    disabled={safePage === 1}
                    className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-semibold border transition-all ${
                      safePage === 1
                        ? 'bg-white/50 text-[#0F1A41]/30 border-[#0F1A41]/8 cursor-not-allowed'
                        : 'bg-white text-[#0F1A41] border-[#0F1A41]/15 hover:border-[#B9887B] hover:text-[#B9887B] cursor-pointer shadow-2xs'
                    }`}
                    aria-label={isEN ? 'Previous page' : 'Trang trước'}
                  >
                    <ChevronLeft size={14} />
                    <span>{isEN ? 'Previous' : 'Trước'}</span>
                  </button>

                  <div className="flex items-center gap-1.5">
                    {Array.from({ length: totalPages }, (_, idx) => idx + 1).map((pageNum) => {
                      const isActive = pageNum === safePage;
                      return (
                        <button
                          key={pageNum}
                          type="button"
                          onClick={() => handlePageChange(pageNum)}
                          aria-current={isActive ? 'page' : undefined}
                          className={`w-9 h-9 rounded-full text-xs font-bold transition-all border cursor-pointer flex items-center justify-center ${
                            isActive
                              ? 'bg-[#0F1A41] text-white border-[#0F1A41] shadow-xs'
                              : 'bg-white text-[#0F1A41]/75 border-[#0F1A41]/12 hover:border-[#B9887B]/60 hover:text-[#0F1A41]'
                          }`}
                        >
                          {pageNum}
                        </button>
                      );
                    })}
                  </div>

                  <button
                    type="button"
                    onClick={() => handlePageChange(safePage + 1)}
                    disabled={safePage === totalPages}
                    className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-semibold border transition-all ${
                      safePage === totalPages
                        ? 'bg-white/50 text-[#0F1A41]/30 border-[#0F1A41]/8 cursor-not-allowed'
                        : 'bg-white text-[#0F1A41] border-[#0F1A41]/15 hover:border-[#B9887B] hover:text-[#B9887B] cursor-pointer shadow-2xs'
                    }`}
                    aria-label={isEN ? 'Next page' : 'Trang tiếp'}
                  >
                    <span>{isEN ? 'Next' : 'Tiếp'}</span>
                    <ChevronRight size={14} />
                  </button>
                </div>
              </nav>
            )}
          </>
      )}
      </section>

      {/* Property Owner Consultation CTA */}
      <section className="section-pad bg-[#0F1A41] text-white">
        <div className="contact-layout">
          <div className="contact-info-col">
            <p className="eyebrow eyebrow-accent">{isEN ? 'OWN REAL ESTATE IN HCMC?' : 'BẠN ĐANG SỞ HỮU BẤT ĐỘNG SẢN?'}</p>
            <h2 className="font-serif text-2xl sm:text-3xl md:text-4xl font-normal text-white leading-[1.2] tracking-tight">
              {isEN ? (
                <>
                  BRING YOUR ASSET<br />
                  <span>INTO CITYHOUSE NETWORK</span>
                </>
              ) : (
                <>
                  ĐƯA TÀI SẢN CỦA BẠN<br />
                  <span>VÀO HỆ THỐNG CITYHOUSE</span>
                </>
              )}
            </h2>
            <p className="text-sm sm:text-base text-white/75 leading-relaxed">
              {isEN
                ? 'Join our portfolio of 40+ professionally operated properties to access an established international client base, transparent financial reporting, and sustainable asset appreciation.'
                : 'Gia nhập mạng lưới hơn 35 tòa nhà vận hành chuyên nghiệp để tận hưởng nguồn khách quốc tế ổn định, hệ thống quản trị dòng tiền minh bạch và gia tăng giá trị tài sản bền vững.'}
            </p>
            <div className="contact-detail-list">
              <div>
                <span>{isEN ? 'DEVELOPMENT HOTLINE' : 'HOTLINE TIẾP NHẬN DỰ ÁN'}</span>
                <strong>0878 253 545</strong>
              </div>
              <div>
                <span>{isEN ? 'DEVELOPMENT TEAM EMAIL' : 'EMAIL BỘ PHẬN PHÁT TRIỂN'}</span>
                <strong>info@cityhousemore.com</strong>
              </div>
            </div>
          </div>

          <div className="contact-form-col">
            <div className="mb-6 pb-4 border-b border-[#0F1A41]/10">
              <span className="text-[10px] font-sans font-bold uppercase tracking-[0.2em] text-[#B9887B] block mb-1">
                {isEN ? 'CONNECT WITH DEVELOPMENT TEAM' : 'KẾT NỐI ĐỘI NGŨ PHÁT TRIỂN'}
              </span>
              <h3 className="font-serif text-xl sm:text-2xl font-semibold text-[#0F1A41] leading-snug">
                {isEN ? 'Register for Property Site Survey' : 'Đăng Ký Khảo Sát Bất Động Sản'}
              </h3>
              <p className="text-sm text-[#0F1A41]/75 mt-1 leading-relaxed">
                {isEN
                  ? 'Our senior development team will review and consult on optimal asset deployment.'
                  : 'Đội ngũ chuyên gia tiếp nhận hồ sơ và trực tiếp liên hệ trao đổi phương án khai thác.'}
              </p>
            </div>
            <ContactForm submitLabel={isEN ? 'SUBMIT PROPERTY INFORMATION' : 'GỬI THÔNG TIN BẤT ĐỘNG SẢN'} />
          </div>
        </div>
      </section>

      {/* Project Detail Modal */}
      <ProjectDetailModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        onConsult={() => {
          if (onOpenModal) {
            onOpenModal();
          } else {
            navigate('/contact');
          }
        }}
      />
    </div>
  );
}
