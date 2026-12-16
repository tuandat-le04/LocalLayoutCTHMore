import React from 'react';
import Story from '../components/sections/Story.jsx';
import Awards from '../components/sections/Awards.jsx';
import { useNavigation } from '../context/NavigationContext.jsx';
import { useLanguage } from '../context/LanguageContext.jsx';
import LuxuryIcon from '../components/common/LuxuryIcon.jsx';
import HeroBackground from '../components/HeroBackground.jsx';

export default function AboutPage() {
  const { navigate } = useNavigation();
  const { isEN } = useLanguage();

  const coreValues = [
    {
      icon: 'shield',
      title: isEN ? 'Wealth Preservation & Enhancement' : 'Bảo tồn và Gia tăng gia sản',
      desc: isEN
        ? 'Protecting real estate integrity while multiplying recurring cash flows across generations.'
        : 'Bảo vệ nguyên vẹn giá trị công trình và nhân bội dòng tiền theo thời gian qua các thế hệ.'
    },
    {
      icon: 'target',
      title: isEN ? 'Absolute Transparency' : 'Minh bạch tuyệt đối',
      desc: isEN
        ? 'Real-time Cloud PMS and itemized financial reconciliation on the 5th of every month.'
        : 'Hệ thống PMS số hóa cập nhật thời gian thực, đối soát chi tiết từng đồng vào ngày 5 hàng tháng.'
    },
    {
      icon: 'compass',
      title: isEN ? 'International Hospitality Benchmarks' : 'Tiêu chuẩn vận hành quốc tế',
      desc: isEN
        ? '5-star SOPs from housekeeping to engineering, sustaining 9.0+ review ratings globally.'
        : 'Quy chuẩn SOP 5 sao từ buồng phòng đến kỹ thuật, duy trì điểm đánh giá 9.0+ từ du khách toàn cầu.'
    },
    {
      icon: 'handshake',
      title: isEN ? 'Enduring Partnership' : 'Đồng hành thủy chung',
      desc: isEN
        ? "Treating owners' properties as our own, sharing risks, and building mutual generational prosperity."
        : 'Xem tài sản của Chủ đầu tư như của chính mình, cùng chia sẻ rủi ro và gắn bó bền vững.'
    }
  ];

  return (
    <div className="about-page font-sans">
      {/* Hero */}
      <section className="inner-hero section-pad relative overflow-hidden font-sans">
        <HeroBackground variant="about" />
        <div className="relative z-10">
        <p className="text-[11px] font-bold tracking-[0.25em] text-[#B9887B] uppercase mb-4 flex items-center gap-2">
          <span className="w-1.5 h-1.5 rotate-45 bg-[#B9887B]"></span>
          {isEN ? 'ABOUT THE ECOSYSTEM — CITYHOUSE MORE' : 'VỀ HỆ THỐNG — CITYHOUSE MORE'}
        </p>
        <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl text-white leading-[1.18] font-normal mb-5">
          {isEN ? (
            <>
              <span className="block">A Journey of Creating</span>{' '}
              <span className="block text-[#B9887B] font-serif italic">sustainable cash flow value</span>
            </>
          ) : (
            <>
              <span className="block">Hành trình kiến tạo</span>{' '}
              <span className="block text-[#B9887B] font-serif italic">giá trị dòng tiền bền vững</span>
            </>
          )}
        </h1>
        <p className="lead text-sm sm:text-base md:text-lg text-[#F4EFEA]/80 max-w-2xl leading-relaxed font-normal">
          {isEN
            ? 'CityHouse More originated from the vision to solve commercial real estate asset management in Vietnam, helping property owners transform static assets into enduring, high-yield cash-flow generators.'
            : 'CityHouse More ra đời từ khát vọng giải quyết bài toán vận hành bất động sản dòng tiền chuyên nghiệp tại Việt Nam, giúp các Chủ đầu tư biến tài sản tĩnh thành những cỗ máy tạo dòng tiền ổn định và trường tồn.'}
        </p>
        </div>
      </section>

      {/* Brand Story và Mission */}
      <section className="section-pad bg-[#F9F8F5] text-[#0F1A41]">
        {/* Section Header */}
        <div className="max-w-3xl mb-10">
          <p className="eyebrow eyebrow-accent flex items-center gap-2 mb-2">
            <span className="w-1.5 h-1.5 rotate-45 bg-[#B9887B]"></span>
            {isEN ? 'STRATEGIC STORY & VISION' : 'CÂU CHUYỆN VÀ TẦM NHÌN CHIẾN LƯỢC'}
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-semibold leading-[1.2] mb-3">
            {isEN ? (
              <>
                From Proven Operational Track Record<br />
                to <em>Private Wealth Stewardship</em>
              </>
            ) : (
              <>
                Từ kinh nghiệm thực chiến<br />
                đến nền tảng <em>quản lý gia sản</em>
              </>
            )}
          </h2>
          <p className="text-sm sm:text-base text-[#0F1A41]/80 leading-relaxed font-normal">
            {isEN
              ? 'Starting with the iconic Saigon Pavillon in 2009, CityHouse More currently oversees 40+ properties with over 1,000 units, stewarding over 5,000+ billion VND in real estate value across Ho Chi Minh City.'
              : 'Bắt đầu từ dự án biểu tượng Saigon Pavillon năm 2009, CityHouse More hiện quản lý danh mục hơn 40 tòa nhà với trên 1.000 đơn vị lưu trú, bảo toàn giá trị tài sản hơn 5.000 tỷ đồng tại TP.HCM.'}
          </p>
        </div>

        {/* Master Balanced Grid: Left = Visual Anchor và Factsheet; Right = Strategic Vision, Commitments và Operational Edge */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          {/* Left Column (5 cols): Headquarters Visual + 3 Heritage Milestones */}
          <div className="lg:col-span-5 flex flex-col gap-4 justify-between">
            {/* Headquarters Photo */}
            <div className="relative aspect-[16/10] sm:aspect-[4/3] w-full rounded-2xl overflow-hidden border border-[#0F1A41]/10 shadow-sm group bg-[#0F1A41]">
              <img
                src="https://cityhousemore.com/uploads/b810c46ef2e5a1410010b30aac5981d6a1.jpeg"
                alt={isEN ? 'CityHouse More Operations & Executive Headquarters' : 'Không gian làm việc và điều hành CityHouse More'}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0F1A41]/90 via-[#0F1A41]/25 to-transparent"></div>
              <div className="absolute bottom-3 left-3 right-3 bg-[#0F1A41]/90 backdrop-blur-md text-white p-3.5 rounded-xl border border-white/10">
                <span className="font-sans text-[10px] text-[#B9887B] uppercase tracking-wider font-bold block mb-0.5">
                  {isEN ? 'Central Executive Headquarters' : 'Trụ sở điều hành trung tâm'}
                </span>
                <div className="text-xs font-semibold">
                  {isEN
                    ? 'CityHouse More Operations & Partner Reception Center (District 3)'
                    : 'Trung tâm Điều hành và Tiếp đón đối tác CityHouse More (Quận 3)'}
                </div>
              </div>
            </div>

            {/* 3 Heritage Milestone Cards */}
            <div className="flex flex-col gap-3 flex-grow justify-between">
              <div className="bg-white p-4.5 rounded-2xl border border-[#0F1A41]/10 shadow-sm hover:shadow-md transition-shadow">
                <div className="flex items-baseline justify-between mb-1.5">
                  <span className="font-serif text-2xl font-bold text-[#0F1A41]">2009</span>
                  <span className="font-sans text-[10px] uppercase tracking-wider text-[#B9887B] font-bold px-2.5 py-0.5 bg-[#B9887B]/10 rounded-full">
                    {isEN ? 'Foundation' : 'Khởi nguồn năng lực'}
                  </span>
                </div>
                <div className="text-xs font-bold text-[#0F1A41] mb-0.5">Saigon Pavillon Coteccons</div>
                <p className="text-[11.5px] text-[#0F1A41]/70 leading-relaxed">
                  {isEN
                    ? 'Established benchmarks in premium serviced apartment development and operations in HCMC.'
                    : 'Đặt nền móng chuyên sâu về phát triển và quản lý căn hộ dịch vụ cao cấp bậc nhất TP.HCM.'}
                </p>
              </div>

              <div className="bg-white p-4.5 rounded-2xl border border-[#0F1A41]/10 shadow-sm hover:shadow-md transition-shadow">
                <div className="flex items-baseline justify-between mb-1.5">
                  <span className="font-serif text-2xl font-bold text-[#0F1A41]">40+</span>
                  <span className="font-sans text-[10px] uppercase tracking-wider text-[#B9887B] font-bold px-2.5 py-0.5 bg-[#B9887B]/10 rounded-full">
                    {isEN ? 'Scale' : 'Quy mô vận hành'}
                  </span>
                </div>
                <div className="text-xs font-bold text-[#0F1A41] mb-0.5">
                  {isEN ? '1,000+ Serviced Units & Boutique Rooms' : 'Hơn 1.000 căn hộ và phòng khách sạn'}
                </div>
                <p className="text-[11.5px] text-[#0F1A41]/70 leading-relaxed">
                  {isEN
                    ? 'Present in central business districts and multinational expat communities (Districts 1, 3, Binh Thanh, Thao Dien).'
                    : 'Hiện diện tại các quận trung tâm và cộng đồng chuyên gia quốc tế (Quận 1, 3, Bình Thạnh, Thảo Điền).'}
                </p>
              </div>

              <div className="bg-white p-4.5 rounded-2xl border border-[#0F1A41]/10 shadow-sm hover:shadow-md transition-shadow">
                <div className="flex items-baseline justify-between mb-1.5">
                  <span className="font-serif text-2xl font-bold text-[#0F1A41]">5.000+ Tỷ</span>
                  <span className="font-sans text-[10px] uppercase tracking-wider text-[#B9887B] font-bold px-2.5 py-0.5 bg-[#B9887B]/10 rounded-full">
                    {isEN ? 'Stewardship' : 'Bảo toàn gia sản'}
                  </span>
                </div>
                <div className="text-xs font-bold text-[#0F1A41] mb-0.5">
                  {isEN ? 'Total Asset Value Under Management' : 'Tổng giá trị tài sản đang quản lý'}
                </div>
                <p className="text-[11.5px] text-[#0F1A41]/70 leading-relaxed">
                  {isEN
                    ? 'Ensuring safe annualized returns, resilient cash flow, and intergenerational asset appreciation.'
                    : 'Đảm bảo tỷ suất sinh lời an toàn, dòng tiền ổn định và giữ gìn giá trị tài sản truyền đời.'}
                </p>
              </div>
            </div>
          </div>

          {/* Right Column (7 cols): Strategic Vision, Commitments, 4 Operational Pillars và Signature Pledge */}
          <div className="lg:col-span-7 bg-white p-6 sm:p-8 md:p-9 rounded-2xl border border-[#0F1A41]/10 shadow-sm flex flex-col justify-between gap-5">
            <div className="space-y-4.5">
              {/* Header */}
              <div className="border-b border-[#0F1A41]/10 pb-3.5">
                <div className="inline-flex items-center gap-2 font-sans text-[11px] uppercase tracking-widest text-[#B9887B] font-bold mb-1">
                  <span className="w-1.5 h-1.5 rotate-45 bg-[#B9887B]"></span>
                  {isEN ? 'DEVELOPMENT DIRECTION & COMMITMENT' : 'ĐỊNH HƯỚNG PHÁT TRIỂN VÀ CAM KẾT ĐỒNG HÀNH'}
                </div>
                <h3 className="font-serif text-2xl md:text-3xl font-bold text-[#0F1A41]">
                  {isEN ? 'Foundational Vision & Service Mission' : 'Tầm nhìn kiến tạo và Sứ mệnh phụng sự'}
                </h3>
              </div>

              {/* 1. Tầm nhìn và Sứ mệnh (Compact 2-col) */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="bg-[#FAF9F6] p-4 rounded-xl border border-[#0F1A41]/8">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="w-1.5 h-1.5 rotate-45 bg-[#B9887B] shrink-0"></span>
                    <span className="font-sans text-[11px] text-[#0F1A41] uppercase tracking-wider font-bold">
                      {isEN ? 'VISION 2030' : 'TẦM NHÌN 2030'}
                    </span>
                  </div>
                  <p className="text-xs text-[#0F1A41]/80 leading-relaxed font-normal">
                    {isEN
                      ? 'To become the leading trusted commercial real estate stewardship platform for family offices, property owners, and institutional investors.'
                      : 'Trở thành hệ sinh thái quản lý bất động sản dòng tiền được tin cậy hàng đầu cho các gia tộc và nhà đầu tư.'}
                  </p>
                </div>

                <div className="bg-[#FAF9F6] p-4 rounded-xl border border-[#0F1A41]/8">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="w-1.5 h-1.5 rotate-45 bg-[#B9887B] shrink-0"></span>
                    <span className="font-sans text-[11px] text-[#0F1A41] uppercase tracking-wider font-bold">
                      {isEN ? 'PARTNERSHIP MISSION' : 'SỨ MỆNH ĐỒNG HÀNH'}
                    </span>
                  </div>
                  <p className="text-xs text-[#0F1A41]/80 leading-relaxed font-normal">
                    {isEN
                      ? 'Transforming every square meter of real estate into safe, resilient passive income and long-term generational wealth.'
                      : 'Biến mỗi mét vuông bất động sản thành nguồn thu nhập thụ động an toàn, bền bỉ và gia tăng giá trị truyền đời.'}
                  </p>
                </div>
              </div>

              {/* 2. Ba cam kết bảo tồn gia sản */}
              <div>
                <span className="font-sans text-[11px] text-[#B9887B] uppercase tracking-[0.16em] block font-bold mb-2 flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rotate-45 bg-[#B9887B]"></span>
                  {isEN ? '3 PRINCIPLES OF RESILIENT ASSET STEWARDSHIP:' : '3 NGUYÊN TẮC BẢO TOÀN GIA SẢN VỮNG BỀN:'}
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div className="p-3.5 bg-[#FAF9F6] rounded-xl border border-[#0F1A41]/8">
                    <div className="font-serif text-2xl font-bold text-[#B9887B] mb-0.5">92%+</div>
                    <span className="text-xs font-bold text-[#0F1A41] block mb-1">
                      {isEN ? 'Stable Occupancy' : 'Công suất ổn định'}
                    </span>
                    <p className="text-[11px] text-[#0F1A41]/70 leading-relaxed font-normal">
                      {isEN
                        ? 'Distributed across 8+ global OTA channels and 120+ multinational corporate leases.'
                        : 'Phân phối 8+ kênh OTA toàn cầu và mạng lưới 120+ tập đoàn FDI.'}
                    </p>
                  </div>

                  <div className="p-3.5 bg-[#FAF9F6] rounded-xl border border-[#0F1A41]/8">
                    <div className="font-serif text-2xl font-bold text-[#B9887B] mb-0.5">100%</div>
                    <span className="text-xs font-bold text-[#0F1A41] block mb-1">
                      {isEN ? 'Financial Transparency' : 'Minh bạch tài chính'}
                    </span>
                    <p className="text-[11px] text-[#0F1A41]/70 leading-relaxed font-normal">
                      {isEN
                        ? 'Real-time Cloud PMS monitoring and audited monthly reconciliations on the 5th.'
                        : 'Cloud PMS giám sát thời gian thực, đối soát dòng tiền chuẩn xác ngày 5 hàng tháng.'}
                    </p>
                  </div>

                  <div className="p-3.5 bg-[#FAF9F6] rounded-xl border border-[#0F1A41]/8">
                    <div className="font-serif text-2xl font-bold text-[#B9887B] mb-0.5">24/7</div>
                    <span className="text-xs font-bold text-[#0F1A41] block mb-1">
                      {isEN ? 'Preventative Maintenance' : 'Bảo dưỡng công trình'}
                    </span>
                    <p className="text-[11px] text-[#0F1A41]/70 leading-relaxed font-normal">
                      {isEN
                        ? 'Rigorous preventative MEP engineering protocols keeping assets in showroom condition.'
                        : 'Quy trình bảo trì kỹ thuật MEP phòng ngừa giữ tài sản luôn bền mới theo năm tháng.'}
                    </p>
                  </div>
                </div>
              </div>

              {/* 3. Bốn trụ cột năng lực vận hành thực chiến */}
              <div>
                <span className="font-sans text-[11px] text-[#B9887B] uppercase tracking-[0.16em] block font-bold mb-2 flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rotate-45 bg-[#B9887B]"></span>
                  {isEN ? '4 OPERATIONAL COMPETENCY PILLARS:' : '4 TRỤ CỘT NĂNG LỰC VẬN HÀNH THỰC CHIẾN:'}
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  <div className="p-3 bg-[#FAF9F6] rounded-xl border border-[#0F1A41]/8 flex items-start gap-3">
                    <div className="w-8 h-8 rounded-lg bg-[#B9887B]/10 text-[#B9887B] flex items-center justify-center shrink-0 mt-0.5">
                      <LuxuryIcon name="growth" size={15} strokeWidth={1.3} />
                    </div>
                    <div>
                      <div className="text-xs font-bold text-[#0F1A41] mb-0.5">
                        {isEN ? 'Omnichannel Revenue Management' : 'Quản trị Doanh thu Đa kênh'}
                      </div>
                      <p className="text-[11px] text-[#0F1A41]/70 leading-relaxed">
                        {isEN
                          ? 'Dynamic pricing, 8+ global OTAs, and 120+ corporate tenant contracts.'
                          : 'Dynamic pricing tối ưu theo mùa vụ, 8+ kênh OTA quốc tế và 120+ hợp đồng FDI.'}
                      </p>
                    </div>
                  </div>

                  <div className="p-3 bg-[#FAF9F6] rounded-xl border border-[#0F1A41]/8 flex items-start gap-3">
                    <div className="w-8 h-8 rounded-lg bg-[#B9887B]/10 text-[#B9887B] flex items-center justify-center shrink-0 mt-0.5">
                      <LuxuryIcon name="laptop" size={15} strokeWidth={1.3} />
                    </div>
                    <div>
                      <div className="text-xs font-bold text-[#0F1A41] mb-0.5">
                        {isEN ? 'Cloud PMS Digitization' : 'Hệ thống Số hóa Cloud PMS'}
                      </div>
                      <p className="text-[11px] text-[#0F1A41]/70 leading-relaxed">
                        {isEN
                          ? 'Real-time occupancy tracking and 24/7 transparent owner financial dashboard.'
                          : 'Kiểm soát công suất theo thời gian thực, chủ nhà theo dõi doanh thu minh bạch 24/7.'}
                      </p>
                    </div>
                  </div>

                  <div className="p-3 bg-[#FAF9F6] rounded-xl border border-[#0F1A41]/8 flex items-start gap-3">
                    <div className="w-8 h-8 rounded-lg bg-[#B9887B]/10 text-[#B9887B] flex items-center justify-center shrink-0 mt-0.5">
                      <LuxuryIcon name="concierge" size={15} strokeWidth={1.3} />
                    </div>
                    <div>
                      <div className="text-xs font-bold text-[#0F1A41] mb-0.5">
                        {isEN ? '5-Star SOP Hospitality Standards' : 'Chuẩn mực Dịch vụ SOP 5 Sao'}
                      </div>
                      <p className="text-[11px] text-[#0F1A41]/70 leading-relaxed">
                        {isEN
                          ? 'Professional concierge and housekeeping maintaining 9.0+ Agoda scores.'
                          : 'Đội ngũ quản gia & buồng phòng chuyên nghiệp, duy trì điểm đánh giá 9.0+ từ du khách.'}
                      </p>
                    </div>
                  </div>

                  <div className="p-3 bg-[#FAF9F6] rounded-xl border border-[#0F1A41]/8 flex items-start gap-3">
                    <div className="w-8 h-8 rounded-lg bg-[#B9887B]/10 text-[#B9887B] flex items-center justify-center shrink-0 mt-0.5">
                      <LuxuryIcon name="wrench" size={15} strokeWidth={1.3} />
                    </div>
                    <div>
                      <div className="text-xs font-bold text-[#0F1A41] mb-0.5">
                        {isEN ? 'Preventative MEP Maintenance' : 'Bảo trì Kỹ thuật MEP Dự phòng'}
                      </div>
                      <p className="text-[11px] text-[#0F1A41]/70 leading-relaxed">
                        {isEN
                          ? 'Periodic MEP and fire safety audits preserving enduring structural integrity.'
                          : 'Kiểm tra định kỳ hệ MEP và PCCC, bảo toàn giá trị công trình bền vững qua các năm.'}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Executive Pledge Signature Quote */}
            <div className="pt-3.5 border-t border-[#0F1A41]/10 bg-gradient-to-r from-[#FAF9F6] to-[#F4EFEA] p-4 rounded-xl flex items-start gap-3.5 border border-[#B9887B]/20 shadow-sm">
              <div className="w-8 h-8 rounded-full bg-[#B9887B]/15 text-[#B9887B] flex items-center justify-center shrink-0 mt-0.5">
                <LuxuryIcon name="quote" size={15} strokeWidth={1.3} />
              </div>
              <div className="flex-1">
                <p className="font-serif text-xs sm:text-[13px] italic text-[#0F1A41] leading-relaxed">
                  {isEN
                    ? '"Building an exquisite property is only the first step. Knowing how to infuse life and operate it to yield resilient cash flow is the true secret to preserving generational wealth."'
                    : '"Xây dựng một tòa nhà đẹp là chưa đủ, biết cách thổi hồn và vận hành để tạo ra dòng tiền bền bỉ mới là chìa khóa giữ gìn gia sản truyền đời."'}
                </p>
                <div className="flex items-center gap-2 mt-1.5">
                  <span className="w-1.5 h-1.5 rotate-45 bg-[#B9887B]"></span>
                  <span className="font-sans text-[10.5px] uppercase tracking-wider text-[#B9887B] font-bold">
                    {isEN ? 'CityHouse More Founding Board' : 'Ban Sáng Lập CityHouse More'}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4 Core Values */}
      <section className="section-pad bg-[#0B1330] text-white">
        <div className="section-heading text-center max-w-2xl mx-auto">
          <p className="eyebrow eyebrow-accent">{isEN ? 'OPERATIONAL PHILOSOPHY' : 'TRIẾT LÝ HÀNH ĐỘNG'}</p>
          <h2>
            {isEN ? (
              <>4 Core Values<br /><em>defining our excellence</em></>
            ) : (
              <>4 Giá trị cốt lõi<br /><em>làm nên sự khác biệt</em></>
            )}
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mt-12">
          {coreValues.map((val, idx) => (
            <div key={idx} className="p-8 border border-white/10 bg-white/[0.02] hover:border-[#B9887B]/40 hover:bg-white/[0.04] transition-all duration-300 rounded-2xl flex flex-col group">
              <span className="font-serif text-3xl font-normal text-[#B9887B] mb-5 block">
                0{idx + 1}
              </span>
              <h3 className="font-serif text-xl font-semibold mb-3 group-hover:text-[#B9887B] transition-colors">{val.title}</h3>
              <p className="text-xs text-white/70 leading-relaxed">{val.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 15 Years Story Component */}
      <Story />

      {/* CityHouse Awards Component */}
      <Awards />
    </div>
  );
}

