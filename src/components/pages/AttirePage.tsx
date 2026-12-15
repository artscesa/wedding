import { useState } from 'react';
import { Check, Phone, Tag } from 'lucide-react';
import { ATTIRE_SHOPS_CATALOG, type AttireShopItem } from '../../data/weddingCatalog';
import type { CategoryPlan, CoupleProfile } from '../../types/wedding';
import { CategoryShell } from '../CategoryShell';
import { ResilientImage } from '../CategoryVisual';

interface AttirePageProps {
  profile: CoupleProfile;
  plan?: CategoryPlan;
  onBack: () => void;
  onSaveStatus: (
    completed: boolean,
    notes: string,
    budget?: number,
    vendorOverride?: { id?: string; name?: string; phone?: string }
  ) => Promise<void>;
}

export function AttirePage({ profile, plan, onBack, onSaveStatus }: AttirePageProps) {
  const [selectedShop, setSelectedShop] = useState<AttireShopItem | null>(() =>
    plan?.selectedVendorId
      ? ATTIRE_SHOPS_CATALOG.find((s) => s.id === plan.selectedVendorId) ?? null
      : null
  );

  return (
    <CategoryShell
      categoryId="attire"
      isCompleted={profile.checklist.attire}
      plan={plan}
      draftVendor={
        selectedShop
          ? {
              id: selectedShop.id,
              name: selectedShop.name,
              phone: selectedShop.phone,
              estimatedBudget: selectedShop.startingPrice,
            }
          : undefined
      }
      onBack={onBack}
      onSaveStatus={onSaveStatus}
    >
      <section className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {ATTIRE_SHOPS_CATALOG.map((shop) => {
          const isSelected = selectedShop?.id === shop.id;
          return (
            <article
              key={shop.id}
              className={`bg-white rounded-3xl overflow-hidden border transition-all flex flex-col justify-between ${
                isSelected
                  ? 'border-[#8C2D46] ring-2 ring-[#8C2D46]/20 shadow-md'
                  : 'border-[#E8E3DC] shadow-sm'
              }`}
            >
              <div>
                <div className="aspect-[4/3] w-full overflow-hidden bg-[#F5F1EC]">
                  <ResilientImage
                    src={shop.image}
                    alt={shop.name}
                    fallbackVariant="attire"
                    fallbackTitle={shop.name}
                    className="w-full h-full object-cover"
                  />
                </div>

                <div className="p-5 sm:p-6 space-y-3.5">
                  <p className="text-xs text-[#6B5E62]">{shop.area}</p>
                  <h3 className="font-display text-xl font-semibold text-[#231B1E]">
                    {shop.name}
                  </h3>

                  <div>
                    <p className="text-xs font-semibold text-[#5E5256] mb-1.5">
                      รูปแบบชุดที่มีให้บริการ
                    </p>
                    <ul className="space-y-1 text-sm text-[#231B1E]">
                      {shop.styles.map((styleName) => (
                        <li key={styleName} className="flex items-center gap-2">
                          <span className="w-1.5 h-1.5 rounded-full bg-[#A67C52]" aria-hidden="true" />
                          <span>{styleName}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Promotion callout without thick left accent bars */}
                  <div className="p-3.5 rounded-2xl bg-[#FAF6F7] border border-[#E8D5DA]">
                    <div className="flex items-center gap-1.5 text-xs font-semibold text-[#8C2D46] mb-1">
                      <Tag className="w-3.5 h-3.5" />
                      <span>โปรโมชั่นพิเศษ</span>
                    </div>
                    <p className="text-xs sm:text-sm text-[#231B1E] leading-relaxed">
                      {shop.promotion}
                    </p>
                  </div>

                  <div className="pt-2 border-t border-[#EFEAE4] flex items-baseline justify-between gap-2">
                    <span className="text-sm text-[#5E5256]">ราคาแพ็กเกจเช่า/ตัด</span>
                    <span className="font-semibold text-lg text-[#8C2D46] tabular-nums">
                      {shop.priceRange}
                    </span>
                  </div>
                </div>
              </div>

              <div className="px-5 sm:px-6 pb-5 sm:pb-6 space-y-2.5">
                <div className="flex items-center justify-between gap-3 text-sm">
                  <a
                    href={`tel:${shop.phone.replace(/-/g, '')}`}
                    className="min-h-[44px] flex-1 px-3 py-2 rounded-xl border border-[#D8D0C6] bg-[#FDFCFB] hover:bg-[#F5F1EC] font-medium text-[#231B1E] flex items-center justify-center gap-1.5 tabular-nums"
                  >
                    <Phone className="w-4 h-4 text-[#8C2D46]" />
                    <span>{shop.phone}</span>
                  </a>
                  <span className="text-xs text-[#5E5256] px-2">Line: {shop.lineId}</span>
                </div>

                <button
                  type="button"
                  onClick={() => setSelectedShop(shop)}
                  className={`w-full min-h-[48px] px-4 py-3 rounded-xl font-semibold text-sm flex items-center justify-center gap-2 transition-colors ${
                    isSelected
                      ? 'bg-[#8C2D46] text-white'
                      : 'bg-[#F7F5F2] hover:bg-[#EFEAE4] text-[#231B1E]'
                  }`}
                >
                  {isSelected && <Check className="w-4 h-4" />}
                  <span>{isSelected ? 'เลือกร้านชุดนี้แล้ว' : 'เลือกร้านชุดแต่งงานนี้'}</span>
                </button>
              </div>
            </article>
          );
        })}
      </section>
    </CategoryShell>
  );
}
