import { useState } from 'react';
import {
  Camera,
  Check,
  CheckCircle2,
  Coffee,
  Gamepad2,
  Palette,
  Phone,
  PhoneCall,
  Utensils,
} from 'lucide-react';
import { EXTRAS_CATALOG, type ExtraServiceItem } from '../../data/weddingCatalog';
import type { CategoryPlan, CoupleProfile } from '../../types/wedding';
import { CategoryShell } from '../CategoryShell';
import { ResilientImage } from '../CategoryVisual';

interface ExtrasPageProps {
  profile: CoupleProfile;
  plan?: CategoryPlan;
  onBack: () => void;
  onSaveStatus: (
    completed: boolean,
    notes: string,
    budget?: number,
    vendorOverride?: { id?: string; name?: string; phone?: string },
    extraMeta?: { selectedExtras?: string[] }
  ) => Promise<void>;
}

function ExtraIcon({ type }: { type: ExtraServiceItem['iconType'] }) {
  switch (type) {
    case 'phone_booth':
      return <PhoneCall className="w-6 h-6" />;
    case 'photo_booth':
      return <Camera className="w-6 h-6" />;
    case 'claw':
      return <Gamepad2 className="w-6 h-6" />;
    case 'painter':
      return <Palette className="w-6 h-6" />;
    case 'bar':
      return <Coffee className="w-6 h-6" />;
    case 'dessert':
      return <Utensils className="w-6 h-6" />;
  }
}

export function ExtrasPage({
  profile,
  plan,
  onBack,
  onSaveStatus,
}: ExtrasPageProps) {
  const [selectedExtras, setSelectedExtras] = useState<string[]>(
    plan?.selectedExtras ?? []
  );

  const toggleExtra = (id: string) => {
    setSelectedExtras((prev) =>
      prev.includes(id)
        ? prev.filter((item) => item !== id)
        : prev.length < 10
        ? [...prev, id]
        : prev
    );
  };

  const selectedItems = EXTRAS_CATALOG.filter((e) =>
    selectedExtras.includes(e.id)
  );
  const summaryVendorName =
    selectedItems.length > 0
      ? selectedItems.map((s) => s.title.split(' (')[0]).join(', ')
      : undefined;

  return (
    <CategoryShell
      categoryId="extras"
      isCompleted={profile.checklist.extras}
      plan={plan}
      draftVendor={
        summaryVendorName
          ? {
              id: selectedItems[0]?.id,
              name: summaryVendorName,
              phone: selectedItems[0]?.phone,
            }
          : undefined
      }
      extraMeta={{ selectedExtras }}
      onBack={onBack}
      onSaveStatus={onSaveStatus}
    >
      <div className="flex flex-wrap items-center justify-between gap-2 bg-[#FAF6F7] border border-[#E8D5DA] rounded-2xl p-4">
        <p className="text-sm text-[#231B1E]">
          แตะเลือกกิจกรรมหรือบูธที่อยากเพิ่มสีสันในงานแต่งของคุณ (เลือกได้หลายรายการ)
        </p>
        <span className="text-sm font-semibold text-[#8C2D46] tabular-nums">
          เลือกแล้ว {selectedExtras.length} รายการ
        </span>
      </div>

      <section className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {EXTRAS_CATALOG.map((item) => {
          const picked = selectedExtras.includes(item.id);
          return (
            <article
              key={item.id}
              className={`bg-white rounded-3xl overflow-hidden border flex flex-col justify-between transition-all ${
                picked
                  ? 'border-[#8C2D46] ring-2 ring-[#8C2D46]/20 shadow-md'
                  : 'border-[#E8E3DC] shadow-sm'
              }`}
            >
              <div>
                <div className="aspect-[16/9] w-full overflow-hidden bg-[#F5F1EC] relative">
                  <ResilientImage
                    src={item.image}
                    alt={item.title}
                    fallbackVariant="favor"
                    fallbackTitle={item.title}
                    className="w-full h-full object-cover"
                  />
                  <div
                    className={`absolute bottom-3 left-3 w-11 h-11 rounded-2xl flex items-center justify-center shadow-sm ${
                      picked
                        ? 'bg-[#8C2D46] text-white'
                        : 'bg-white/95 text-[#8C2D46]'
                    }`}
                  >
                    <ExtraIcon type={item.iconType} />
                  </div>
                  {picked && (
                    <span className="absolute top-3 right-3 px-2.5 py-1 rounded-lg bg-[#8C2D46] text-white inline-flex items-center gap-1 text-xs font-semibold shadow-sm">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      เลือกไว้ในงานแล้ว
                    </span>
                  )}
                </div>

                <div className="p-6 space-y-3">
                  <div>
                    <h3 className="font-display text-xl font-semibold text-[#231B1E]">
                      {item.title}
                    </h3>
                    <p className="text-xs text-[#6B5E62] mt-0.5">
                      {item.shopName} · {item.duration}
                    </p>
                  </div>

                  <p className="text-sm text-[#5E5256] leading-relaxed">
                    {item.description}
                  </p>

                  <div className="pt-2 border-t border-[#EFEAE4] flex items-baseline justify-between gap-2">
                    <span className="text-sm text-[#5E5256]">ราคาคร่าวๆ</span>
                    <span className="font-semibold text-lg text-[#8C2D46] tabular-nums">
                      {item.priceRange}
                    </span>
                  </div>
                </div>
              </div>

              <div className="px-6 pb-6 space-y-2.5">
                <div className="flex items-center justify-between gap-3 text-sm">
                  <a
                    href={`tel:${item.phone.replace(/-/g, '')}`}
                    className="min-h-[44px] flex-1 px-3 py-2 rounded-xl border border-[#D8D0C6] bg-[#FDFCFB] hover:bg-[#F5F1EC] font-medium text-[#231B1E] flex items-center justify-center gap-1.5 tabular-nums"
                  >
                    <Phone className="w-4 h-4 text-[#8C2D46]" />
                    <span>{item.phone}</span>
                  </a>
                  <span className="text-xs text-[#5E5256] px-2">Line: {item.lineId}</span>
                </div>

                <button
                  type="button"
                  onClick={() => toggleExtra(item.id)}
                  className={`w-full min-h-[48px] px-4 py-3 rounded-xl font-semibold text-sm flex items-center justify-center gap-2 transition-colors ${
                    picked
                      ? 'bg-[#8C2D46] text-white'
                      : 'bg-[#F7F5F2] hover:bg-[#EFEAE4] text-[#231B1E]'
                  }`}
                >
                  {picked && <Check className="w-4 h-4" />}
                  <span>{picked ? 'เลือกกิจกรรมนี้แล้ว (แตะเพื่อเอาออก)' : 'เพิ่มกิจกรรมนี้เข้างาน'}</span>
                </button>
              </div>
            </article>
          );
        })}
      </section>
    </CategoryShell>
  );
}
