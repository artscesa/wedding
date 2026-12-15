import { type ReactNode, useEffect, useState } from 'react';
import { ArrowLeft, CheckCircle2, Circle, Loader2, Save } from 'lucide-react';
import { PAGE_BACKGROUNDS } from '../data/weddingCatalog';
import {
  CATEGORY_META,
  type CategoryId,
  type CategoryPlan,
  FIELD_LIMITS,
} from '../types/wedding';
import { ResilientImage, RomanticBackdrop } from './CategoryVisual';

interface CategoryShellProps {
  categoryId: CategoryId;
  isCompleted: boolean;
  plan?: CategoryPlan;
  draftVendor?: {
    id?: string;
    name?: string;
    phone?: string;
    estimatedBudget?: number;
  };
  extraMeta?: Partial<
    Pick<
      CategoryPlan,
      | 'province'
      | 'district'
      | 'ringStyle'
      | 'favorMaxPrice'
      | 'favorQuantity'
      | 'selectedLocations'
      | 'selectedExtras'
      | 'cardTemplate'
      | 'cardTitle'
      | 'cardDateText'
      | 'cardVenueText'
      | 'cardMessage'
      | 'cardSentToShop'
    >
  >;
  onBack: () => void;
  onSaveStatus: (
    completed: boolean,
    notes: string,
    budget?: number,
    vendorOverride?: { id?: string; name?: string; phone?: string },
    extraMeta?: CategoryShellProps['extraMeta']
  ) => Promise<void>;
  children: ReactNode;
}

export function CategoryShell({
  categoryId,
  isCompleted,
  plan,
  draftVendor,
  extraMeta,
  onBack,
  onSaveStatus,
  children,
}: CategoryShellProps) {
  const meta = CATEGORY_META.find((c) => c.id === categoryId)!;
  const [notes, setNotes] = useState(plan?.notes ?? '');
  const [budgetText, setBudgetText] = useState(
    draftVendor?.estimatedBudget
      ? String(draftVendor.estimatedBudget)
      : plan?.estimatedBudget
      ? String(plan.estimatedBudget)
      : ''
  );
  const [saving, setSaving] = useState(false);
  const [feedback, setFeedback] = useState<string | null>(null);

  useEffect(() => {
    setNotes(plan?.notes ?? '');
  }, [plan?.notes]);

  useEffect(() => {
    if (draftVendor?.estimatedBudget !== undefined) {
      setBudgetText(String(draftVendor.estimatedBudget));
    } else if (plan?.estimatedBudget !== undefined) {
      setBudgetText(String(plan.estimatedBudget));
    }
  }, [draftVendor?.estimatedBudget, plan?.estimatedBudget]);

  const activeVendorName = draftVendor?.name ?? plan?.selectedVendorName;
  const activeVendorPhone = draftVendor?.phone ?? plan?.vendorPhone;
  const activeVendorId = draftVendor?.id ?? plan?.selectedVendorId;

  const handleSave = async (markCompleted: boolean) => {
    setSaving(true);
    setFeedback(null);
    const parsedBudget = budgetText.trim() ? Number(budgetText.replace(/,/g, '')) : undefined;
    try {
      await onSaveStatus(
        markCompleted,
        notes.trim(),
        Number.isFinite(parsedBudget) ? parsedBudget : undefined,
        {
          id: activeVendorId,
          name: activeVendorName,
          phone: activeVendorPhone,
        },
        extraMeta
      );
      setFeedback(
        markCompleted
          ? 'บันทึกเรียบร้อยแล้ว! อัปเดตเปอร์เซ็นต์ความพร้อมให้คุณแล้ว'
          : 'บันทึกข้อมูลไว้ในแผนเรียบร้อยแล้ว'
      );
    } finally {
      setSaving(false);
    }
  };

  const pageBg = PAGE_BACKGROUNDS[categoryId];

  return (
    <div className="min-h-screen bg-[#FDFCFB] text-[#231B1E] pb-16 relative">
      <RomanticBackdrop imageSrc={pageBg} alt={meta.title} />

      {/* Compact Sticky Top Bar */}
      <header className="sticky top-0 z-30 bg-white/90 backdrop-blur-md border-b border-[#E8E3DC]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 h-14 flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={onBack}
            className="min-h-[44px] px-2 -ml-2 rounded-xl flex items-center gap-1.5 text-sm font-medium text-[#231B1E] hover:bg-[#F7F5F2] whitespace-nowrap shrink-0"
          >
            <ArrowLeft className="w-5 h-5 text-[#8C2D46]" />
            <span>หน้าหลัก</span>
          </button>

          <h1 className="font-display text-base sm:text-lg font-semibold text-[#231B1E] truncate">
            {meta.title}
          </h1>

          <div className="flex items-center gap-1.5 text-xs font-medium shrink-0 whitespace-nowrap">
            {isCompleted ? (
              <span className="inline-flex items-center gap-1 text-[#8C2D46]">
                <CheckCircle2 className="w-4 h-4" />
                <span className="hidden sm:inline">เสร็จแล้ว</span>
              </span>
            ) : (
              <span className="inline-flex items-center gap-1 text-[#6B5E62]">
                <Circle className="w-4 h-4" />
                <span className="hidden sm:inline">กำลังวางแผน</span>
              </span>
            )}
          </div>
        </div>
      </header>

      <main className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 pt-6 space-y-8">
        {/* Unique Romantic Scenic Banner for this Subcategory */}
        <div className="relative rounded-3xl overflow-hidden border border-[#E8E3DC] shadow-sm min-h-[160px] sm:min-h-[200px] flex items-end">
          <ResilientImage
            src={pageBg}
            alt={meta.title}
            className="absolute inset-0 w-full h-full object-cover object-center"
          />
          <div
            className="absolute inset-0 bg-gradient-to-t from-[#1B1215]/85 via-[#1B1215]/45 to-[#1B1215]/15"
            aria-hidden="true"
          />
          <div className="relative z-10 p-5 sm:p-7 text-white max-w-2xl">
            <h2 className="font-display text-2xl sm:text-3xl font-semibold mb-1.5">
              {meta.title}
            </h2>
            <p className="text-sm sm:text-base text-white/90">{meta.subtitle}</p>
          </div>
        </div>

        {/* Category Specific Content */}
        {children}

        {/* Final Update & Booking Confirmation Section */}
        <section
          aria-label="อัปเดตสถานะความพร้อมหัวข้อนี้"
          className="bg-white border border-[#D9BFC6] rounded-3xl p-6 sm:p-8 shadow-sm"
        >
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-5">
            <div>
              <h3 className="font-display text-xl font-semibold text-[#231B1E]">
                อัปเดตสถานะหัวข้อนี้
              </h3>
              <p className="text-sm text-[#5E5256]">
                หากคู่ของคุณจองร้านหรือเตรียมหัวข้อนี้เรียบร้อยแล้ว กดปุ่มด้านล่างเพื่อเพิ่ม % ความพร้อม
              </p>
            </div>
            <div className="text-sm font-semibold text-[#8C2D46] flex items-center gap-1.5 shrink-0">
              {isCompleted ? (
                <>
                  <CheckCircle2 className="w-5 h-5" />
                  <span>สถานะ: จองแล้ว / เสร็จแล้ว</span>
                </>
              ) : (
                <>
                  <Circle className="w-5 h-5 text-[#7D6E73]" />
                  <span className="text-[#5E5256]">สถานะ: ยังไม่เสร็จ</span>
                </>
              )}
            </div>
          </div>

          {activeVendorName && (
            <div className="mb-5 p-4 rounded-2xl bg-[#FAF6F7] border border-[#E8D5DA]">
              <p className="text-xs font-medium text-[#6B5E62] mb-1">
                รายการ / ร้านที่เลือกไว้ในหมวดนี้
              </p>
              <p className="text-base font-semibold text-[#231B1E]">{activeVendorName}</p>
              {activeVendorPhone && (
                <p className="text-sm text-[#8C2D46] mt-0.5 tabular-nums">
                  โทรติดต่อ: {activeVendorPhone}
                </p>
              )}
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-5">
            <div className="sm:col-span-2">
              <label htmlFor="cat-notes" className="block text-sm font-medium text-[#231B1E] mb-1.5">
                บันทึกเพิ่มเติม (เช่น วันนัดลองชุด, ยอดมัดจำ, รายละเอียดที่คุยกับร้าน)
              </label>
              <textarea
                id="cat-notes"
                rows={2}
                maxLength={FIELD_LIMITS.NOTES_MAX}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="จดบันทึกสั้นๆ เพื่อกันลืม..."
                className="w-full px-4 py-3 rounded-xl border border-[#D8D0C6] bg-[#FDFCFB] text-sm focus:outline-none focus:ring-2 focus:ring-[#8C2D46]/30 focus:border-[#8C2D46]"
              />
            </div>

            <div>
              <label htmlFor="cat-budget" className="block text-sm font-medium text-[#231B1E] mb-1.5">
                งบประมาณ / ราคาโดยประมาณ (บาท)
              </label>
              <input
                id="cat-budget"
                type="number"
                min={0}
                max={100000000}
                value={budgetText}
                onChange={(e) => setBudgetText(e.target.value)}
                placeholder="เช่น 35000"
                className="w-full min-h-[48px] px-4 py-3 rounded-xl border border-[#D8D0C6] bg-[#FDFCFB] text-sm tabular-nums focus:outline-none focus:ring-2 focus:ring-[#8C2D46]/30 focus:border-[#8C2D46]"
              />
            </div>
          </div>

          {feedback && (
            <div
              role="status"
              className="mb-4 p-3.5 rounded-xl bg-[#F4FBF6] border border-[#B8DEC5] text-sm text-[#1F5C35] font-medium flex items-center gap-2"
            >
              <CheckCircle2 className="w-4 h-4 shrink-0" />
              <span>{feedback}</span>
            </div>
          )}

          <div className="flex flex-col sm:flex-row gap-3">
            <button
              type="button"
              disabled={saving}
              onClick={() => handleSave(true)}
              className="flex-1 min-h-[52px] px-6 py-3.5 rounded-2xl bg-[#8C2D46] hover:bg-[#742339] text-white font-semibold text-base flex items-center justify-center gap-2 transition-colors disabled:opacity-60"
            >
              {saving ? (
                <Loader2 className="w-5 h-5 animate-spin" />
              ) : (
                <CheckCircle2 className="w-5 h-5" />
              )}
              <span>{isCompleted ? 'อัปเดตข้อมูล (จองแล้ว / เสร็จแล้ว)' : 'ทำเสร็จแล้ว / จองเรียบร้อยแล้ว'}</span>
            </button>

            <button
              type="button"
              disabled={saving}
              onClick={() => handleSave(false)}
              className="min-h-[52px] px-5 py-3.5 rounded-2xl border border-[#D8D0C6] bg-[#FDFCFB] hover:bg-[#F5F1EC] text-[#231B1E] font-medium text-sm flex items-center justify-center gap-2 transition-colors disabled:opacity-60"
            >
              <Save className="w-4 h-4" />
              <span>{isCompleted ? 'เปลี่ยนเป็นยังไม่เสร็จ' : 'บันทึกไว้ดูต่อ'}</span>
            </button>
          </div>
        </section>
      </main>
    </div>
  );
}
