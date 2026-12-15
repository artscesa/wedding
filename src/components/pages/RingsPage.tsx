import { useMemo, useState } from 'react';
import { Check, Gem, MapPin, Phone } from 'lucide-react';
import {
  calculateDistanceKm,
  getCoordinates,
  RING_SHOPS_CATALOG,
  RING_STYLES,
  type RingShopItem,
  type RingStyleId,
} from '../../data/weddingCatalog';
import type { CategoryPlan, CoupleProfile } from '../../types/wedding';
import { CategoryShell } from '../CategoryShell';
import { ResilientImage } from '../CategoryVisual';

interface RingsPageProps {
  profile: CoupleProfile;
  plan?: CategoryPlan;
  onBack: () => void;
  onSaveStatus: (
    completed: boolean,
    notes: string,
    budget?: number,
    vendorOverride?: { id?: string; name?: string; phone?: string },
    extraMeta?: { ringStyle?: string }
  ) => Promise<void>;
}

export function RingsPage({ profile, plan, onBack, onSaveStatus }: RingsPageProps) {
  const [selectedStyle, setSelectedStyle] = useState<RingStyleId>(
    (plan?.ringStyle as RingStyleId) || 'solitaire'
  );
  const [selectedShop, setSelectedShop] = useState<RingShopItem | null>(() =>
    plan?.selectedVendorId
      ? RING_SHOPS_CATALOG.find((s) => s.id === plan.selectedVendorId) ?? null
      : null
  );

  const coupleCoords = useMemo(
    () => getCoordinates(profile.province, profile.district),
    [profile.province, profile.district]
  );

  const sortedShops = useMemo(() => {
    return [...RING_SHOPS_CATALOG]
      .map((shop) => ({
        ...shop,
        distanceKm: calculateDistanceKm(
          coupleCoords.lat,
          coupleCoords.lng,
          shop.lat,
          shop.lng
        ),
        stylePrice: shop.pricesByStyle[selectedStyle],
      }))
      .sort((a, b) => a.distanceKm - b.distanceKm);
  }, [coupleCoords, selectedStyle]);

  const selectedStyleObj = RING_STYLES.find((s) => s.id === selectedStyle)!;

  return (
    <CategoryShell
      categoryId="rings"
      isCompleted={profile.checklist.rings}
      plan={plan}
      draftVendor={
        selectedShop
          ? {
              id: selectedShop.id,
              name: `${selectedShop.name} (${selectedStyleObj.label})`,
              phone: selectedShop.phone,
              estimatedBudget: selectedShop.pricesByStyle[selectedStyle],
            }
          : undefined
      }
      extraMeta={{ ringStyle: selectedStyle }}
      onBack={onBack}
      onSaveStatus={onSaveStatus}
    >
      {/* Step 1: Choose Ring Style */}
      <section className="bg-white border border-[#E8E3DC] rounded-3xl p-5 sm:p-6 shadow-sm">
        <div className="flex items-center gap-2 mb-4">
          <Gem className="w-5 h-5 text-[#8C2D46]" />
          <h3 className="font-semibold text-lg text-[#231B1E]">
            1. เลือกรูปแบบแหวนแต่งงานที่สนใจ
          </h3>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {RING_STYLES.map((style) => {
            const active = selectedStyle === style.id;
            return (
              <button
                key={style.id}
                type="button"
                onClick={() => setSelectedStyle(style.id)}
                className={`min-h-[60px] p-4 rounded-2xl border text-left transition-all ${
                  active
                    ? 'border-[#8C2D46] bg-[#8C2D46]/5 ring-1 ring-[#8C2D46]'
                    : 'border-[#E8E3DC] bg-[#FDFCFB] hover:border-[#C9BBAE]'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-semibold text-base text-[#231B1E]">
                    {style.label}
                  </span>
                  {active && <Check className="w-5 h-5 text-[#8C2D46] shrink-0" />}
                </div>
                <p className="text-xs text-[#5E5256] mt-1">{style.description}</p>
              </button>
            );
          })}
        </div>
      </section>

      {/* Step 2: Shops sorted by distance from Couple Location */}
      <section className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <h3 className="font-semibold text-lg text-[#231B1E]">
            2. ราคาแต่ละร้านและระยะทางจากพื้นที่ของคุณ
          </h3>
          <span className="text-xs sm:text-sm text-[#5E5256] inline-flex items-center gap-1">
            <MapPin className="w-4 h-4 text-[#8C2D46]" />
            อ้างอิงจาก: {profile.district}, {profile.province}
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {sortedShops.map((shop) => {
            const isSelected = selectedShop?.id === shop.id;
            const distanceLabel =
              shop.distanceKm < 10
                ? `ใกล้คุณมาก · ประมาณ ${shop.distanceKm} กม.`
                : `ห่างจากคุณประมาณ ${shop.distanceKm} กม.`;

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
                      fallbackVariant="ring"
                      fallbackTitle={shop.name}
                      className="w-full h-full object-cover"
                    />
                  </div>

                  <div className="p-5 sm:p-6 space-y-3">
                    <div className="flex flex-wrap items-center gap-2 text-xs text-[#6B5E62]">
                      <span>{shop.district}, {shop.province}</span>
                      <span aria-hidden="true">·</span>
                      <span className="font-semibold text-[#8C2D46] tabular-nums">
                        {distanceLabel}
                      </span>
                    </div>

                    <h4 className="font-display text-xl font-semibold text-[#231B1E]">
                      {shop.name}
                    </h4>

                    <p className="text-xs sm:text-sm text-[#5E5256]">{shop.warranty}</p>
                    <p className="text-xs text-[#6B5E62]">ที่ตั้ง: {shop.address}</p>

                    <div className="pt-3 border-t border-[#EFEAE4] flex items-baseline justify-between gap-2">
                      <span className="text-sm text-[#5E5256]">
                        ราคาแบบ {selectedStyleObj.label.split(' ')[0]}
                      </span>
                      <span className="font-display text-2xl font-bold text-[#8C2D46] tabular-nums">
                        ฿{shop.stylePrice.toLocaleString()}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="px-5 sm:px-6 pb-5 sm:pb-6 space-y-2.5">
                  <div className="flex items-center justify-between gap-3 text-sm text-[#5E5256]">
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
                    <span>{isSelected ? 'เลือกร้านแหวนนี้แล้ว' : 'เลือกร้านแหวนนี้'}</span>
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </section>
    </CategoryShell>
  );
}
