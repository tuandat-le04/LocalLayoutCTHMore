import React, { useState, useEffect, useRef } from 'react';
import { projects, getLocalizedProjects } from '../data/projects.js';
import { ArrowUpRight, Building2, MapPin, Star, SlidersHorizontal, Check, Eye, RotateCcw, ChevronLeft, ChevronRight } from 'lucide-react';
import { useNavigation } from '../context/NavigationContext.jsx';
import { useLanguage } from '../context/LanguageContext.jsx';
import ContactForm from '../components/ContactForm.jsx';
import ProjectDetailModal from '../components/ProjectDetailModal.jsx';
import PageHero from '../components/PageHero.jsx';

const ITEMS_PER_PAGE = 6;
const VALID_BRAND_CODES = ['MARK', 'SOUL', 'VIBE', 'TERA', 'NEST', 'OFFICE'];

export default function ProjectsPage({ onOpenModal }) {
  const { currentSearch, navigate } = useNavigation();
  const { t, isEN } = useLanguage();

  const getInitialBrand = () => {
    const param = new URLSearchParams(currentSearch || window.location.search).get('brand');
    const upper = param ? param.toUpperCase() : '';
    return VALID_BRAND_CODES.includes(upper) ? upper : 'all';
  };

  const [selectedDistrict, setSelectedDistrict] = useState('all');
  const [selectedBrand, setSelectedBrand] = useState(getInitialBrand);
  const [selectedProject, setSelectedProject] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const portfolioSectionRef = useRef(null);

  useEffect(() => {
    const param = new URLSearchParams(currentSearch || window.location.search).get('brand');
    const upper = param ? param.toUpperCase() : '';
    if (VALID_BRAND_CODES.includes(upper)) {
      setSelectedBrand(upper);
    }
  }, [currentSearch]);

  const projectList = getLocalizedProjects(isEN);

  const districtFilters = [
    { id: 'all', label: isEN ? 'All Districts' : 'Tất cả khu vực' },
    { id: 'Quận 1', label: isEN ? 'District 1' : 'Quận 1' },
    { id: 'Quận 3', label: isEN ? 'District 3' : 'Quận 3' },
    { id: 'Phú Nhuận', label: 'Phú Nhuận' },
    { id: 'Tân Bình', label: isEN ? 'Tan Binh' : 'Tân Bình' },
    { id: 'Quận 7', label: isEN ? 'District 7' : 'Quận 7' },
    { id: 'Thảo Điền', label: isEN ? 'Thao Dien' : 'Thảo Điền' },
  ];

  const brandFilters = [
    { id: 'all', label: isEN ? 'All Brands' : 'Tất cả thương hiệu' },
    { id: 'MARK', label: 'MARK', tag: isEN ? 'Ultra Luxury' : 'Siêu sang', color: '#C79A3B', desc: isEN ? 'Ultra-luxury villas and residences catering to elites and diplomatic envoys' : 'Biệt thự và căn hộ siêu sang phục vụ giới tinh hoa và phái đoàn ngoại giao' },
    { id: 'SOUL', label: 'SOUL', tag: 'Boutique', color: '#6E987D', desc: isEN ? 'Boutique hotel rich in heritage experiences and bespoke architecture' : 'Khách sạn boutique đậm đà trải nghiệm di sản và kiến trúc độc bản' },
    { id: 'VIBE', label: 'VIBE', tag: isEN ? 'Lifestyle' : 'Sáng tạo', color: '#B9887B', desc: isEN ? 'Contemporary tropical living and vibrant urban exploration' : 'Không gian sống nhiệt đới đương đại và du lịch đô thị năng động' },
    { id: 'TERA', label: 'TERA', tag: isEN ? 'Long-Stay' : 'Dài hạn', color: '#8A5A3D', desc: isEN ? 'Benchmark serviced residences for expats with high recurring annual leases' : 'Căn hộ dịch vụ chuẩn mực cho expat và hợp đồng thuê năm ổn định' },
    { id: 'NEST', label: 'NEST', tag: 'Studio', color: '#A37367', desc: isEN ? 'Smart compact studios optimizing high occupancy at prime transit hubs' : 'Studio thông minh, tinh gọn tối ưu công suất tại các trục kết nối trung tâm' },
    { id: 'OFFICE', label: 'OFFICE', tag: isEN ? 'Office' : 'Văn phòng', color: '#0F1A41', desc: isEN ? 'Boutique serviced offices managed with CityHouse hospitality standards' : 'Hệ thống văn phòng vận hành chuyên nghiệp, ổn định tại khu vực trung tâm' },
  ];

  const isFiltered = selectedDistrict !== 'all' || selectedBrand !== 'all';

  useEffect(() => {
    setCurrentPage(1);
  }, [selectedDistrict, selectedBrand]);

  const handleReset = () => {
    setSelectedDistrict('all');
    setSelectedBrand('all');
    setCurrentPage(1);
    if (currentSearch) {
      navigate('/danh-muc-tai-san');
    }
  };

  const matchesDistrict = (itemDistrict, targetId) => {
    if (targetId === 'all') return true;
    const d = (itemDistrict || '').toLowerCase();
    if (targetId === 'Quận 1') return d.includes('quận 1') || d.includes('district 1') || d === 'q.1' || d === 'q1';
    if (targetId === 'Quận 3') return d.includes('quận 3') || d.includes('district 3') || d === 'q.3' || d === 'q3';
    if (targetId === 'Bình Thạnh') return d.includes('bình thạnh') || d.includes('binh thanh');
    if (targetId === 'Phú Nhuận') return d.includes('phú nhuận') || d.includes('phu nhuan');
    if (targetId === 'Tân Bình') return d.includes('tân bình') || d.includes('tan binh');
    if (targetId === 'Quận 7') return d.includes('quận 7') || d.includes('district 7') || d === 'q.7' || d === 'q7';
    if (targetId === 'Thảo Điền') return d.includes('thảo điền') || d.includes('thao dien');
    return d.includes(targetId.toLowerCase());
  };

  const getDistrictCount = (districtId) => {
    if (districtId === 'all') return projectList.length;
    return projectList.filter(p => matchesDistrict(p.district, districtId)).length;
  };

  const getBrandCount = (brandId) => {
    if (brandId === 'all') return projectList.length;
    return projectList.filter(p => p.brand === brandId).length;
  };

  const activeBrandObj = brandFilters.find(b => b.id === selectedBrand);

  const filteredProjects = projectList.filter(p => {
    const matchDistrict = matchesDistrict(p.district, selectedDistrict);
    const matchBrand = selectedBrand === 'all' || p.brand === selectedBrand;
    return matchDistrict && matchBrand;
  });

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
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mt-10 max-w-2xl border-t border-white/10 pt-6 font-sans">
          <div>
            <div className="font-serif text-3xl font-bold text-[#B9887B]">40+</div>
            <div className="font-sans text-[11px] font-bold text-white/70 mt-1 uppercase tracking-wider">{isEN ? 'Operational Buildings' : 'Tòa nhà đang vận hành'}</div>
          </div>
          <div>
            <div className="font-serif text-3xl font-bold text-[#B9887B]">1.000+</div>
            <div className="font-sans text-[11px] font-bold text-white/70 mt-1 uppercase tracking-wider">{isEN ? 'Prime Accommodations' : 'Đơn vị lưu trú cao cấp'}</div>
          </div>
          <div>
            <div className="font-serif text-3xl font-bold text-[#B9887B]">95%+</div>
            <div className="font-sans text-[11px] font-bold text-white/70 mt-1 uppercase tracking-wider">{isEN ? 'Average Stable Occupancy' : 'Công suất phòng ổn định'}</div>
          </div>
        </div>
      </PageHero>

      {/* Multi-Filter Section */}
      <section ref={portfolioSectionRef} className="section-pad bg-[#F4EFEA] text-[#0F1A41] scroll-mt-24">
        <div className="bg-white/95 backdrop-blur-sm p-6 sm:p-8 md:p-10 border border-[#0F1A41]/10 mb-12 shadow-sm rounded-2xl font-sans">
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

          {/* Filter Rows - Clean Architectural Layout */}
          <div className="space-y-5">
            {/* Filter by District */}
            <div className="flex flex-col lg:flex-row lg:items-center gap-3 lg:gap-6">
              <div className="font-sans text-[11px] text-[#0F1A41]/80 uppercase font-bold tracking-[0.15em] lg:w-44 shrink-0 flex items-center gap-2">
                <MapPin size={13} className="text-[#B9887B]" />
                <span>{isEN ? 'LOCATION / DISTRICT:' : 'TỌA ĐỘ VỊ TRÍ:'}</span>
              </div>
              <div className="flex flex-wrap gap-2 flex-grow items-center">
                {districtFilters.map((d) => {
                  const isSelected = selectedDistrict === d.id;
                  const count = getDistrictCount(d.id);
                  return (
                    <button
                      key={d.id}
                      onClick={() => setSelectedDistrict(d.id)}
                      className={`font-sans text-xs px-4 py-2 rounded-full transition-all duration-200 cursor-pointer flex items-center gap-1.5 border ${
                        isSelected
                          ? 'bg-[#0F1A41] text-white border-[#0F1A41] shadow-xs font-semibold'
                          : 'bg-white text-[#0F1A41]/75 border-[#0F1A41]/12 hover:border-[#B9887B]/50 hover:bg-[#F4EFEA] hover:text-[#0F1A41]'
                      }`}
                    >
                      <span>{d.label}</span>
                      <span
                        className={`text-[10px] px-1.5 py-0.2 rounded-full font-medium ${
                          isSelected ? 'bg-white/20 text-white' : 'bg-[#0F1A41]/5 text-[#0F1A41]/50'
                        }`}
                      >
                        {count}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Filter by Brand */}
            <div className="flex flex-col lg:flex-row lg:items-center gap-3 lg:gap-6 pt-5 border-t border-[#0F1A41]/8">
              <div className="font-sans text-[11px] text-[#0F1A41]/80 uppercase font-bold tracking-[0.15em] lg:w-44 shrink-0 flex items-center gap-2">
                <Building2 size={13} className="text-[#B9887B]" />
                <span>{isEN ? 'BRAND LINE:' : 'DÒNG THƯƠNG HIỆU:'}</span>
              </div>
              <div className="flex flex-wrap gap-2 flex-grow items-center">
                {brandFilters.map((b) => {
                  const isSelected = selectedBrand === b.id;
                  const count = getBrandCount(b.id);
                  return (
                    <button
                      key={b.id}
                      onClick={() => setSelectedBrand(b.id)}
                      className={`font-sans text-xs px-4 py-2 rounded-full transition-all duration-200 cursor-pointer flex items-center gap-1.5 border ${
                        isSelected
                          ? 'bg-[#0F1A41] text-white border-[#0F1A41] shadow-xs font-semibold'
                          : 'bg-white text-[#0F1A41]/75 border-[#0F1A41]/12 hover:border-[#B9887B]/50 hover:bg-[#F4EFEA] hover:text-[#0F1A41]'
                      }`}
                    >
                      {b.color && (
                        <span
                          className="w-1.5 h-1.5 rounded-full shrink-0"
                          style={{ backgroundColor: isSelected ? '#FFFFFF' : b.color }}
                        ></span>
                      )}
                      <span>{b.label}</span>
                      {b.tag && (
                        <span className={`text-[10.5px] ${isSelected ? 'text-white/80' : 'text-[#0F1A41]/50'}`}>
                          · {b.tag}
                        </span>
                      )}
                      <span
                        className={`text-[10px] px-1.5 py-0.2 rounded-full font-medium ${
                          isSelected ? 'bg-white/20 text-white' : 'bg-[#0F1A41]/5 text-[#0F1A41]/50'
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

          {/* Curated Brand Insight Strip */}
          {selectedBrand !== 'all' && activeBrandObj && activeBrandObj.desc && (
            <div className="mt-5 pt-4 border-t border-[#0F1A41]/8 flex items-center gap-2.5 text-xs text-[#0F1A41]/80 font-sans bg-[#F4EFEA] px-4 py-2.5 rounded-xl border border-[#0F1A41]/6">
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
                ? 'No assets match the selected district and brand criteria simultaneously. Please adjust your search filters.'
                : 'Không có bất động sản nào đáp ứng đồng thời cả khu vực và dòng thương hiệu đã chọn. Quý khách vui lòng điều chỉnh tiêu chí tìm kiếm.'}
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
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {paginatedProjects.map((p) => (
              <article key={p.id} className="bg-white border border-[#0F1A41]/10 rounded-2xl overflow-hidden flex flex-col hover:shadow-xl transition-all group">
              {/* Card Image with Click to Open Detail Page */}
              <div
                onClick={() => navigate(`/dang-hoat-dong/${p.slug}`)}
                className="relative aspect-[16/10] overflow-hidden bg-[#0F1A41] cursor-pointer"
              >
                <img
                  src={p.image}
                  alt={p.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  loading="lazy"
                />
                <div className="absolute top-3 left-3 bg-[#B9887B] text-white text-[9px] font-sans font-bold uppercase tracking-wider px-3 py-1 rounded-full">
                  {p.tag}
                </div>

                {p.agodaScore && p.agodaUrl && (
                  <div className="absolute bottom-3 right-3 bg-[#0F1A41]/90 backdrop-blur-md text-white text-[11px] font-sans px-3 py-1 flex items-center gap-1 border border-white/20 rounded-full">
                    <Star size={12} className="fill-[#C79A3B] text-[#C79A3B]" />
                    <span>{p.agodaScore}</span>
                  </div>
                )}

                {/* Subtle overlay hint on hover */}
                <div className="absolute inset-0 bg-[#0F1A41]/30 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <span className="bg-white/95 text-[#0F1A41] text-xs font-sans font-bold px-3.5 py-1.5 rounded-full shadow-lg flex items-center gap-1.5">
                    <Eye size={13} className="text-[#B9887B]" />
                    {isEN ? 'View Details' : 'Xem trang chi tiết'}
                  </span>
                </div>
              </div>

              <div className="p-6 flex flex-col flex-grow">
                <div className="flex justify-between items-center mb-2">
                  <span className="font-sans text-xs text-[#B9887B] font-bold">{p.brand} COLLECTION</span>
                  <span className="font-sans text-[10px] text-green-700 bg-green-50 px-2.5 py-0.5 border border-green-200 rounded-full">
                    {p.occupancy
                      ? (isEN ? `Occupancy ${p.occupancy}` : `Kín phòng ${p.occupancy}`)
                      : (isEN ? 'Operational' : 'Đang vận hành')}
                  </span>
                </div>

                <h3
                  onClick={() => navigate(`/dang-hoat-dong/${p.slug}`)}
                  className="font-serif text-xl font-semibold mb-3 group-hover:text-[#B9887B] transition-colors cursor-pointer"
                >
                  {p.name}
                </h3>

                {/* Standardized Information Table */}
                <div className="space-y-2 text-xs text-[#0F1A41]/85 font-sans mb-4 bg-[#FFFEFB] p-3.5 rounded-lg border border-[#0F1A41]/8">
                  <div className="flex items-start gap-2">
                    <MapPin size={12} className="text-[#0F1A41]/60 shrink-0 mt-0.5" />
                    <span className="truncate">{p.fullAddress}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Building2 size={12} className="text-[#0F1A41]/60 shrink-0" />
                    <span>{isEN ? 'Scale:' : 'Quy mô:'} <strong>{p.rooms}</strong>{p.scale ? ` (${p.scale})` : ''}</span>
                  </div>
                  <div className="text-[11px] text-[#0F1A41]/60 pt-1.5 border-t border-[#0F1A41]/6">
                    {isEN ? 'Solution:' : 'Gói giải pháp:'} <span className="text-[#0F1A41] font-bold">{p.solutionLabel || p.service || (isEN ? 'Full Asset Management' : 'Quản lý Toàn diện')}</span>
                  </div>
                </div>

                <p className="text-sm text-[#0F1A41]/75 leading-relaxed mb-5 line-clamp-2">{p.description}</p>

                {/* Card Actions Footer */}
                <div className="border-t border-[#0F1A41]/10 pt-4 mt-auto space-y-3">
                  <div className="flex justify-between items-center text-xs font-sans">
                    <span className="text-[#0F1A41]/60 font-semibold">{p.accompanied}</span>

                    {p.agodaUrl ? (
                      <a
                        href={p.agodaUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="font-bold flex items-center gap-1 text-[#0F1A41] hover:text-[#B9887B] transition-colors"
                        title={isEN ? 'View reviews on Agoda' : 'Xem đánh giá trên Agoda'}
                      >
                        <span>{isEN ? 'AGODA REVIEWS' : 'ĐÁNH GIÁ AGODA'}</span>
                        <ArrowUpRight size={13} />
                      </a>
                    ) : (
                      <button
                        onClick={() => navigate('/contact')}
                        className="font-bold flex items-center gap-1 text-[#0F1A41] hover:text-[#B9887B]"
                      >
                        {isEN ? 'PROJECT ADVISORY' : 'TƯ VẤN DỰ ÁN'} <ArrowUpRight size={13} />
                      </button>
                    )}
                  </div>

                  {/* Prominent View Detail Button */}
                  <button
                    type="button"
                    onClick={() => navigate(`/dang-hoat-dong/${p.slug}`)}
                    className="w-full py-2.5 px-4 bg-[#0F1A41] hover:bg-[#B9887B] text-white text-xs font-sans font-bold uppercase tracking-wider transition-colors flex items-center justify-center gap-2 rounded-full cursor-pointer group/btn shadow-xs"
                  >
                    <span>{isEN ? 'EXPLORE PROPERTY DETAILS' : 'XEM CHI TIẾT DỰ ÁN'}</span>
                    <ArrowUpRight size={14} className="group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 transition-transform" />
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
              <h3 className="font-serif text-xl sm:text-2xl font-semibold text-[#0F1A41] leading-tight">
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
