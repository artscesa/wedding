import { useState } from 'react';
import {
  CheckCircle2,
  ChevronRight,
  Circle,
  Heart,
  LayoutGrid,
  ListChecks,
  LogOut,
  Mail,
  MapPin,
  Settings,
} from 'lucide-react';
import { CATEGORY_IMAGES, PAGE_BACKGROUNDS } from '../data/weddingCatalog';
import {
  CATEGORY_META,
  type CategoryId,
  type CategoryPlan,
  type CoupleProfile,
  TIMELINE_OPTIONS,
} from '../types/wedding';
import { CategoryIcon, ResilientImage, RomanticBackdrop } from './CategoryVisual';

interface DashboardHomeProps {
  profile: CoupleProfile;
  plans: Partial<Record<CategoryId, CategoryPlan>>;
  onSelectCategory: (categoryId: CategoryId) => void;
  onToggleChecklist: (categoryId: CategoryId) => void;
  onOpenProfileModal: () => void;
  onSignOut: () => void;
}

export function DashboardHome({
  profile,
  plans,
  onSelectCategory,
  onToggleChecklist,
  onOpenProfileModal,
  onSignOut,
}: DashboardHomeProps) {
  const [activeTab, setActiveTab] = useState<'categories' | 'checklist'>('categories');
  const [checklistFilter, setChecklistFilter] = useState<'all' | 'pending' | 'done'>('all');

  const completedCategories = CATEGORY_META.filter((c) => profile.checklist[c.id]);
  const readinessPercent = Math.round(
    (completedCategories.length / CATEGORY_META.length) * 100
  );

  const timelineLabel =
    TIMELINE_OPTIONS.find((t) => t.value === profile.timeline)?.label ?? 'ยังไม่กำหนด';

  const readinessMessage =
    readinessPercent === 100
      ? 'เตรียมพร้อมครบทุกหัวข้อแล้ว ขอให้มีความสุขในวันสำคัญนะครับ'
      : readinessPercent >= 50
      ? 'เตรียมไปได้เกินครึ่งทางแล้ว กดเลือกหัวข้อที่เหลือเพื่อดูร้านแนะนำได้เลย'
      : 'ค่อยๆ เตรียมทีละหัวข้อไปด้วยกัน แตะที่หมวดหมู่ด้านล่างเพื่อเริ่มต้น';

  const filteredChecklistItems = CATEGORY_META.filter((item) => {
    const done = profile.checklist[item.id];
    if (checklistFilter === 'done') return done;
    if (checklistFilter === 'pending') return !done;
    return true;
  });

  return (
    <div className="min-h-screen bg-[#FDFCFB] text-[#231B1E] pb-24 lg:pb-12 relative">
      <RomanticBackdrop
        imageSrc={PAGE_BACKGROUNDS.dashboard}
        alt="งานเลี้ยงแต่งงานกลางสวนยามค่ำคืนประดับไฟระยิบระยับสุดโรแมนติก"
      />
      {/* Desktop & Mobile Top Navigation */}
      <header className="sticky top-0 z-30 bg-white/90 backdrop-blur-md border-b border-[#E8E3DC]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-14 sm:h-16 flex items-center justify-between gap-8">
          {/* Zone 1: Brand wordmark */}
          <button
            type="button"
            onClick={() => setActiveTab('categories')}
            className="flex items-center gap-2 text-left whitespace-nowrap shrink-0"
          >
            <Heart className="w-5 h-5 text-[#8C2D46] fill-[#8C2D46]" />
            <span className="font-display text-lg sm:text-xl font-semibold text-[#231B1E]">
              Wedding Planning
            </span>
          </button>

          {/* Zone 2: Desktop concise nav links */}
          <nav className="hidden lg:flex items-center gap-7 text-sm font-medium text-[#5E5256]">
            <button
              type="button"
              onClick={() => setActiveTab('categories')}
              className={`whitespace-nowrap shrink-0 py-1 border-b-2 transition-colors ${
                activeTab === 'categories'
                  ? 'border-[#8C2D46] text-[#231B1E]'
                  : 'border-transparent hover:text-[#231B1E]'
              }`}
            >
              หมวดวางแผน
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('checklist')}
              className={`whitespace-nowrap shrink-0 py-1 border-b-2 transition-colors ${
                activeTab === 'checklist'
                  ? 'border-[#8C2D46] text-[#231B1E]'
                  : 'border-transparent hover:text-[#231B1E]'
              }`}
            >
              เช็คลิสต์ที่เสร็จแล้ว
            </button>
            <button
              type="button"
              onClick={() => onSelectCategory('cards')}
              className="whitespace-nowrap shrink-0 py-1 border-b-2 border-transparent hover:text-[#231B1E] transition-colors"
            >
              ออกแบบการ์ด
            </button>
            <button
              type="button"
              onClick={() => onSelectCategory('venue')}
              className="whitespace-nowrap shrink-0 py-1 border-b-2 border-transparent hover:text-[#231B1E] transition-colors"
            >
              ค้นหาสถานที่
            </button>
          </nav>

          {/* Zone 3: Single primary action */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={onOpenProfileModal}
              className="min-h-[40px] px-3.5 py-2 rounded-xl border border-[#DFD8CF] bg-[#FDFCFB] hover:bg-[#F5F1EC] text-xs sm:text-sm font-medium text-[#231B1E] flex items-center gap-1.5 whitespace-nowrap shrink-0 transition-colors"
            >
              <Settings className="w-4 h-4 text-[#8C2D46]" />
              <span>ข้อมูลคู่รัก</span>
            </button>
          </div>
        </div>
      </header>

      <main className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 sm:pt-8 space-y-8">
        {/* Hero Readiness Overview */}
        <section className="bg-white/95 backdrop-blur-sm border border-[#E8E3DC] rounded-3xl p-6 sm:p-8 shadow-sm">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center">
            <div className="lg:col-span-7 space-y-3">
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-[#5E5256]">
                <span>แผนเวลา: {timelineLabel}</span>
                {profile.targetDateLabel && (
                  <>
                    <span aria-hidden="true">·</span>
                    <span>{profile.targetDateLabel}</span>
                  </>
                )}
                <span aria-hidden="true">·</span>
                <span className="inline-flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5 text-[#8C2D46]" />
                  {profile.district}, {profile.province}
                </span>
              </div>

              <h1 className="font-display text-2xl sm:text-4xl font-semibold text-[#231B1E] text-balance leading-snug">
                คุณ{profile.partner1FirstName} &amp; คุณ{profile.partner2FirstName}
              </h1>
              <p className="text-sm sm:text-base text-[#5E5256] leading-relaxed max-w-xl">
                {readinessMessage}
              </p>
            </div>

            {/* Readiness Progress Gauge */}
            <div className="lg:col-span-5 bg-[#F7F5F2] border border-[#E8E3DC] rounded-2xl p-5 sm:p-6">
              <div className="flex items-baseline justify-between gap-4 mb-3">
                <span className="text-sm font-semibold text-[#231B1E]">
                  ระดับความพร้อมโดยรวม
                </span>
                <span className="font-display text-3xl sm:text-4xl font-bold text-[#8C2D46] tabular-nums">
                  {readinessPercent}%
                </span>
              </div>

              {/* Progress Bar */}
              <div
                className="w-full h-3.5 bg-[#E4DDD5] rounded-full overflow-hidden mb-3"
                role="progressbar"
                aria-valuenow={readinessPercent}
                aria-valuemin={0}
                aria-valuemax={100}
                aria-label="ระดับความพร้อมงานแต่งงาน"
              >
                <div
                  className="h-full bg-[#8C2D46] rounded-full transition-all duration-500"
                  style={{ width: `${readinessPercent}%` }}
                />
              </div>

              <div className="flex items-center justify-between text-xs sm:text-sm text-[#5E5256] tabular-nums">
                <span>
                  เสร็จแล้ว {completedCategories.length} จาก {CATEGORY_META.length} หัวข้อ
                </span>
                <button
                  type="button"
                  onClick={() =>
                    setActiveTab(activeTab === 'categories' ? 'checklist' : 'categories')
                  }
                  className="font-semibold text-[#8C2D46] hover:underline"
                >
                  {activeTab === 'categories' ? 'ดูเช็คลิสต์ทั้งหมด' : 'ดูการ์ดหัวข้อ'}
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* Segmented Switch (Visible on tablet/mobile or quick toggle) */}
        <div className="flex items-center justify-between gap-4 flex-wrap">
          <div className="inline-flex p-1 bg-[#EFEAE4] rounded-xl">
            <button
              type="button"
              onClick={() => setActiveTab('categories')}
              className={`min-h-[44px] px-4 py-2 rounded-lg text-sm font-medium transition-colors whitespace-nowrap shrink-0 ${
                activeTab === 'categories'
                  ? 'bg-white text-[#231B1E] shadow-sm'
                  : 'text-[#5E5256] hover:text-[#231B1E]'
              }`}
            >
              หัวข้อย่อย (8 หมวด)
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('checklist')}
              className={`min-h-[44px] px-4 py-2 rounded-lg text-sm font-medium transition-colors whitespace-nowrap shrink-0 ${
                activeTab === 'checklist'
                  ? 'bg-white text-[#231B1E] shadow-sm'
                  : 'text-[#5E5256] hover:text-[#231B1E]'
              }`}
            >
              เช็คลิสต์ความพร้อม ({completedCategories.length}/8)
            </button>
          </div>

          <button
            type="button"
            onClick={onSignOut}
            className="hidden sm:inline-flex min-h-[44px] px-3 py-2 text-sm text-[#5E5256] hover:text-[#8C2D46] items-center gap-1.5"
          >
            <LogOut className="w-4 h-4" />
            <span>ออกจากระบบ</span>
          </button>
        </div>

        {/* View 1: 8 Interactive Category Cards */}
        {activeTab === 'categories' && (
          <section aria-label="หัวข้อย่อยการวางแผนแต่งงาน">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
              {CATEGORY_META.map((cat, idx) => {
                const isDone = profile.checklist[cat.id];
                const savedPlan = plans[cat.id];

                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => onSelectCategory(cat.id)}
                    className={`group text-left rounded-2xl overflow-hidden border transition-all flex flex-col justify-between active:scale-[0.99] ${
                      isDone
                        ? 'bg-[#FAF6F7]/95 border-[#D9BFC6] hover:border-[#8C2D46]'
                        : 'bg-white/95 border-[#E8E3DC] hover:border-[#A67C52] shadow-sm'
                    }`}
                  >
                    <div>
                      <div className="aspect-[16/9] w-full overflow-hidden bg-[#F5F1EC] relative">
                        <ResilientImage
                          src={CATEGORY_IMAGES[cat.id]}
                          alt={cat.title}
                          fallbackTitle={cat.title}
                          className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
                        />
                        <div
                          className="absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent"
                          aria-hidden="true"
                        />
                        <div
                          className={`absolute bottom-3 left-3 w-9 h-9 rounded-xl flex items-center justify-center shadow-sm ${
                            isDone
                              ? 'bg-[#8C2D46] text-white'
                              : 'bg-white/95 text-[#8C2D46]'
                          }`}
                        >
                          <CategoryIcon categoryId={cat.id} className="w-4 h-4" />
                        </div>
                        <span className="absolute bottom-3 right-3 text-xs font-medium text-white/95 tabular-nums drop-shadow">
                          0{idx + 1}
                        </span>
                      </div>

                      <div className="p-4 sm:p-5 pb-2">
                        <h2 className="font-semibold text-lg text-[#231B1E] mb-1">
                          {cat.title}
                        </h2>
                        <p className="text-xs sm:text-sm text-[#5E5256] leading-relaxed">
                          {cat.subtitle}
                        </p>
                      </div>
                    </div>

                    <div className="mx-4 sm:mx-5 mb-4 sm:mb-5 mt-2 pt-3 border-t border-[#ECE6DF] flex items-center justify-between gap-2">
                      <div className="flex items-center gap-1.5 min-w-0">
                        {isDone ? (
                          <>
                            <CheckCircle2 className="w-4 h-4 text-[#8C2D46] shrink-0" />
                            <span className="text-xs font-semibold text-[#8C2D46] truncate">
                              {savedPlan?.selectedVendorName
                                ? `จองแล้ว · ${savedPlan.selectedVendorName}`
                                : 'เตรียมพร้อมแล้ว'}
                            </span>
                          </>
                        ) : (
                          <>
                            <Circle className="w-4 h-4 text-[#A3979B] shrink-0" />
                            <span className="text-xs font-medium text-[#6B5E62] truncate">
                              {savedPlan?.selectedVendorName
                                ? `ดูไว้: ${savedPlan.selectedVendorName}`
                                : 'แตะเพื่อดูร้านและข้อมูล'}
                            </span>
                          </>
                        )}
                      </div>
                      <ChevronRight className="w-4 h-4 text-[#7D6E73] group-hover:translate-x-0.5 transition-transform shrink-0" />
                    </div>
                  </button>
                );
              })}
            </div>
          </section>
        )}

        {/* View 2: Checklist Summary & Quick Toggle */}
        {activeTab === 'checklist' && (
          <section className="bg-white border border-[#E8E3DC] rounded-3xl p-5 sm:p-7 shadow-sm">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
              <div>
                <h2 className="font-display text-xl sm:text-2xl font-semibold text-[#231B1E]">
                  เช็คลิสต์ความพร้อมงานแต่งงาน
                </h2>
                <p className="text-sm text-[#5E5256] mt-0.5">
                  แตะปุ่มด้านซ้ายเพื่ออัปเดตสถานะ หรือแตะชื่อหัวข้อเพื่อเข้าไปเลือกร้านค้า
                </p>
              </div>

              <div className="flex items-center gap-1 p-1 bg-[#F7F5F2] rounded-xl self-start">
                {(
                  [
                    { id: 'all', label: 'ทั้งหมด' },
                    { id: 'pending', label: 'ยังไม่เสร็จ' },
                    { id: 'done', label: 'เสร็จแล้ว' },
                  ] as const
                ).map((f) => (
                  <button
                    key={f.id}
                    type="button"
                    onClick={() => setChecklistFilter(f.id)}
                    className={`min-h-[38px] px-3 py-1.5 rounded-lg text-xs font-medium transition-colors whitespace-nowrap ${
                      checklistFilter === f.id
                        ? 'bg-white text-[#231B1E] shadow-sm'
                        : 'text-[#5E5256] hover:text-[#231B1E]'
                    }`}
                  >
                    {f.label}
                  </button>
                ))}
              </div>
            </div>

            {filteredChecklistItems.length === 0 ? (
              <div className="py-12 text-center text-sm text-[#5E5256]">
                ไม่มีรายการในหมวดหมู่นี้
              </div>
            ) : (
              <div className="divide-y divide-[#EFEAE4]">
                {filteredChecklistItems.map((item) => {
                  const isDone = profile.checklist[item.id];
                  const savedPlan = plans[item.id];
                  return (
                    <div
                      key={item.id}
                      className="py-4 flex items-center justify-between gap-3"
                    >
                      <div className="flex items-center gap-3.5 min-w-0 flex-1">
                        <button
                          type="button"
                          onClick={() => onToggleChecklist(item.id)}
                          aria-label={`เปลี่ยนสถานะ ${item.title}`}
                          className={`min-w-[44px] min-h-[44px] rounded-xl flex items-center justify-center shrink-0 transition-colors ${
                            isDone
                              ? 'bg-[#8C2D46] text-white'
                              : 'border border-[#D8D0C6] bg-[#FDFCFB] text-[#A3979B] hover:border-[#8C2D46]'
                          }`}
                        >
                          {isDone ? (
                            <CheckCircle2 className="w-5 h-5" />
                          ) : (
                            <Circle className="w-5 h-5" />
                          )}
                        </button>

                        <button
                          type="button"
                          onClick={() => onSelectCategory(item.id)}
                          className="text-left min-w-0 flex-1 py-1"
                        >
                          <div className="flex items-center gap-2 flex-wrap">
                            <span
                              className={`text-base font-semibold ${
                                isDone ? 'text-[#231B1E]' : 'text-[#231B1E]'
                              }`}
                            >
                              {item.title}
                            </span>
                            <span className="text-xs text-[#6B5E62]">
                              · {isDone ? 'ทำเสร็จ / จองแล้ว' : 'ยังไม่เสร็จ'}
                            </span>
                          </div>
                          {savedPlan?.selectedVendorName && (
                            <p className="text-xs text-[#8C2D46] mt-0.5 truncate">
                              ร้านที่เลือก: {savedPlan.selectedVendorName}
                            </p>
                          )}
                          {savedPlan?.notes && (
                            <p className="text-xs text-[#5E5256] mt-0.5 truncate">
                              บันทึก: {savedPlan.notes}
                            </p>
                          )}
                        </button>
                      </div>

                      <button
                        type="button"
                        onClick={() => onSelectCategory(item.id)}
                        className="min-h-[44px] px-3.5 py-2 rounded-xl bg-[#F7F5F2] hover:bg-[#EFEAE4] text-xs font-medium text-[#231B1E] flex items-center gap-1 shrink-0 whitespace-nowrap"
                      >
                        <span>เปิดดู</span>
                        <ChevronRight className="w-4 h-4" />
                      </button>
                    </div>
                  );
                })}
              </div>
            )}
          </section>
        )}
      </main>

      {/* Mobile Fixed Bottom Thumb Navigation (< 10% viewport height) */}
      <nav
        aria-label="เมนูหลักมือถือ"
        className="lg:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-md border-t border-[#E8E3DC]"
      >
        <div className="grid grid-cols-4 h-16 items-center">
          <button
            type="button"
            onClick={() => setActiveTab('categories')}
            className={`flex flex-col items-center justify-center h-full gap-1 ${
              activeTab === 'categories' ? 'text-[#8C2D46]' : 'text-[#6B5E62]'
            }`}
          >
            <LayoutGrid className="w-5 h-5" />
            <span className="text-[11px] font-medium">หน้าหลัก</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('checklist')}
            className={`flex flex-col items-center justify-center h-full gap-1 ${
              activeTab === 'checklist' ? 'text-[#8C2D46]' : 'text-[#6B5E62]'
            }`}
          >
            <ListChecks className="w-5 h-5" />
            <span className="text-[11px] font-medium">เช็คลิสต์</span>
          </button>

          <button
            type="button"
            onClick={() => onSelectCategory('cards')}
            className="flex flex-col items-center justify-center h-full gap-1 text-[#6B5E62] hover:text-[#8C2D46]"
          >
            <Mail className="w-5 h-5" />
            <span className="text-[11px] font-medium">การ์ด</span>
          </button>

          <button
            type="button"
            onClick={onOpenProfileModal}
            className="flex flex-col items-center justify-center h-full gap-1 text-[#6B5E62] hover:text-[#8C2D46]"
          >
            <Settings className="w-5 h-5" />
            <span className="text-[11px] font-medium">คู่รัก</span>
          </button>
        </div>
      </nav>
    </div>
  );
}
