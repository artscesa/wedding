import { useState } from 'react';
import { Check, Gift, Phone, Search, Star } from 'lucide-react';
import { FAVORS_CATALOG, type FavorProductItem } from '../../data/weddingCatalog';
import type { CategoryPlan, CoupleProfile } from '../../types/wedding';
import { CategoryShell } from '../CategoryShell';
import { ResilientImage } from '../CategoryVisual';

interface FavorsPageProps {
  profile: CoupleProfile;
  plan?: CategoryPlan;
  onBack: () => void;
  onSaveStatus: (
    completed: boolean,
    notes: string,
    budget?: number,
    vendorOverride?: { id?: string; name?: string; phone?: string },
    extraMeta?: { favorMaxPrice?: number; favorQuantity?: number }
  ) => Promise<void>;
}

export function FavorsPage({ profile, plan, onBack, onSaveStatus }: FavorsPageProps) {
  const [maxPrice, setMaxPrice] = useState<number>(plan?.favorMaxPrice ?? 50);
  const [quantity, setQuantity] = useState<number>(plan?.favorQuantity ?? 200);
  const [hasSearched, setHasSearched] = useState<boolean>(true);
  const [appliedMaxPrice, setAppliedMaxPrice] = useState<number>(plan?.favorMaxPrice ?? 50);
  const [appliedQuantity, setAppliedQuantity] = useState<number>(plan?.favorQuantity ?? 200);

  const [selectedFavor, setSelectedFavor] = useState<FavorProductItem | null>(() =>
    plan?.selectedVendorId
      ? FAVORS_CATALOG.find((f) => f.id === plan.selectedVendorId) ?? null
      : null
  );

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setAppliedMaxPrice(Math.max(10, maxPrice));
    setAppliedQuantity(Math.max(50, quantity));
    setHasSearched(true);
  };

  const matchingFavors = FAVORS_CATALOG.filter(
    (item) => item.pricePerPiece <= appliedMaxPrice
  );

  return (
    <CategoryShell
      categoryId="favors"
      isCompleted={profile.checklist.favors}
      plan={plan}
      draftVendor={
        selectedFavor
          ? {
              id: selectedFavor.id,
              name: `${selectedFavor.name} — ${selectedFavor.shopName}`,
              phone: selectedFavor.phone,
              estimatedBudget: selectedFavor.pricePerPiece * appliedQuantity,
            }
          : undefined
      }
      extraMeta={{
        favorMaxPrice: appliedMaxPrice,
        favorQuantity: appliedQuantity,
      }}
      onBack={onBack}
      onSaveStatus={onSaveStatus}
    >
      {/* Step 1: Price & Quantity Specification */}
      <form
        onSubmit={handleSearch}
        className="bg-white border border-[#E8E3DC] rounded-3xl p-5 sm:p-6 shadow-sm space-y-5"
      >
        <div className="flex items-center gap-2">
          <Gift className="w-5 h-5 text-[#8C2D46]" />
          <h3 className="font-semibold text-lg text-[#231B1E]">
            1. ระบุงบราคาต่อชิ้นและจำนวนที่ต้องการคร่าวๆ
          </h3>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <div>
            <label htmlFor="favor-max-price" className="block text-sm font-medium text-[#231B1E] mb-2">
              งบไม่เกินชิ้นละ (บาท)
            </label>
            <div className="flex flex-wrap gap-2 mb-2.5">
              {[25, 35, 50, 70].map((preset) => (
                <button
                  key={preset}
                  type="button"
                  onClick={() => setMaxPrice(preset)}
                  className={`min-h-[40px] px-3.5 py-1.5 rounded-xl text-sm font-medium tabular-nums transition-colors ${
                    maxPrice === preset
                      ? 'bg-[#8C2D46] text-white'
                      : 'bg-[#F7F5F2] text-[#231B1E] hover:bg-[#EFEAE4]'
                  }`}
                >
                  ไม่เกิน {preset}฿
                </button>
              ))}
            </div>
            <input
              id="favor-max-price"
              type="number"
              min={10}
              max={1000}
              value={maxPrice}
              onChange={(e) => setMaxPrice(Number(e.target.value) || 0)}
              className="w-full min-h-[48px] px-4 py-2.5 rounded-xl border border-[#D8D0C6] bg-[#FDFCFB] text-base tabular-nums"
            />
          </div>

          <div>
            <label htmlFor="favor-qty" className="block text-sm font-medium text-[#231B1E] mb-2">
              จำนวนของชำร่วยโดยประมาณ (ชิ้น)
            </label>
            <div className="flex flex-wrap gap-2 mb-2.5">
              {[100, 200, 300, 500].map((qtyPreset) => (
                <button
                  key={qtyPreset}
                  type="button"
                  onClick={() => setQuantity(qtyPreset)}
                  className={`min-h-[40px] px-3.5 py-1.5 rounded-xl text-sm font-medium tabular-nums transition-colors ${
                    quantity === qtyPreset
                      ? 'bg-[#8C2D46] text-white'
                      : 'bg-[#F7F5F2] text-[#231B1E] hover:bg-[#EFEAE4]'
                  }`}
                >
                  {qtyPreset} ชิ้น
                </button>
              ))}
            </div>
            <input
              id="favor-qty"
              type="number"
              min={20}
              max={10000}
              value={quantity}
              onChange={(e) => setQuantity(Number(e.target.value) || 0)}
              className="w-full min-h-[48px] px-4 py-2.5 rounded-xl border border-[#D8D0C6] bg-[#FDFCFB] text-base tabular-nums"
            />
          </div>
        </div>

        <button
          type="submit"
          className="w-full sm:w-auto min-h-[48px] px-6 py-3 rounded-2xl bg-[#8C2D46] hover:bg-[#742339] text-white font-semibold text-base flex items-center justify-center gap-2 transition-colors"
        >
          <Search className="w-5 h-5" />
          <span>ค้นหาร้านและสินค้าตามงบนี้</span>
        </button>
      </form>

      {/* Step 2: Matching Products & Reviews */}
      {hasSearched && (
        <section className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="font-semibold text-lg text-[#231B1E]">
              2. ร้านและของชำร่วยที่ตรงกับงบไม่เกิน{' '}
              <span className="text-[#8C2D46] tabular-nums">{appliedMaxPrice} บาท</span> (จำนวน{' '}
              <span className="tabular-nums">{appliedQuantity}</span> ชิ้น)
            </h3>
            <span className="text-sm text-[#5E5256] tabular-nums">
              พบ {matchingFavors.length} รายการ
            </span>
          </div>

          {matchingFavors.length === 0 ? (
            <div className="bg-white border border-[#E8E3DC] rounded-3xl p-8 text-center">
              <p className="text-base text-[#5E5256] mb-3">
                ยังไม่พบสินค้าในงบไม่เกิน {appliedMaxPrice} บาทต่อชิ้น ลองปรับงบขึ้นเป็น 35 หรือ 50 บาท
              </p>
              <button
                type="button"
                onClick={() => {
                  setMaxPrice(50);
                  setAppliedMaxPrice(50);
                }}
                className="min-h-[44px] px-5 py-2.5 rounded-xl bg-[#8C2D46] text-white text-sm font-medium"
              >
                แสดงสินค้าไม่เกิน 50 บาท
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {matchingFavors.map((item) => {
                const isSelected = selectedFavor?.id === item.id;
                const totalEstimate = item.pricePerPiece * appliedQuantity;
                return (
                  <article
                    key={item.id}
                    className={`bg-white rounded-3xl overflow-hidden border flex flex-col justify-between transition-all ${
                      isSelected
                        ? 'border-[#8C2D46] ring-2 ring-[#8C2D46]/20 shadow-md'
                        : 'border-[#E8E3DC] shadow-sm'
                    }`}
                  >
                    <div>
                      <div className="aspect-[4/3] w-full overflow-hidden bg-[#F5F1EC]">
                        <ResilientImage
                          src={item.image}
                          alt={item.name}
                          fallbackVariant="favor"
                          fallbackTitle={item.name}
                          className="w-full h-full object-cover"
                        />
                      </div>

                      <div className="p-5 sm:p-6 space-y-3">
                        <div className="flex items-center justify-between gap-2 text-xs text-[#6B5E62]">
                          <span>{item.shopName}</span>
                          <span className="inline-flex items-center gap-1 font-semibold text-[#231B1E] tabular-nums">
                            <Star className="w-3.5 h-3.5 text-[#A67C52] fill-[#A67C52]" />
                            {item.rating} ({item.reviewCount} รีวิว)
                          </span>
                        </div>

                        <h4 className="font-display text-xl font-semibold text-[#231B1E]">
                          {item.name}
                        </h4>

                        <div className="flex items-baseline justify-between gap-2 pt-1">
                          <span className="text-sm text-[#5E5256] tabular-nums">
                            ชิ้นละ ฿{item.pricePerPiece} · ขั้นต่ำ {item.minOrder} ชิ้น
                          </span>
                          <span className="font-display text-xl font-bold text-[#8C2D46] tabular-nums">
                            รวม ~฿{totalEstimate.toLocaleString()}
                          </span>
                        </div>

                        {/* Couple Review */}
                        <div className="p-3.5 rounded-2xl bg-[#F7F5F2] border border-[#E8E3DC] text-xs sm:text-sm space-y-1">
                          <p className="text-[#231B1E] leading-relaxed">“{item.reviewQuote}”</p>
                          <p className="text-[#6B5E62] font-medium">— {item.reviewerName}</p>
                        </div>
                      </div>
                    </div>

                    <div className="px-5 sm:px-6 pb-5 sm:pb-6 space-y-2.5">
                      <div className="flex items-center justify-between gap-3 text-sm">
                        <a
                          href={`tel:${item.phone.replace(/-/g, '')}`}
                          className="min-h-[44px] flex-1 px-3 py-2 rounded-xl border border-[#D8D0C6] bg-[#FDFCFB] hover:bg-[#F5F1EC] font-medium text-[#231B1E] flex items-center justify-center gap-1.5 tabular-nums"
                        >
                          <Phone className="w-4 h-4 text-[#8C2D46]" />
                          <span>{item.phone}</span>
                        </a>
                        <span className="text-xs text-[#5E5256]">ผลิต {item.leadTimeDays} วัน</span>
                      </div>

                      <button
                        type="button"
                        onClick={() => setSelectedFavor(item)}
                        className={`w-full min-h-[48px] px-4 py-3 rounded-xl font-semibold text-sm flex items-center justify-center gap-2 transition-colors ${
                          isSelected
                            ? 'bg-[#8C2D46] text-white'
                            : 'bg-[#F7F5F2] hover:bg-[#EFEAE4] text-[#231B1E]'
                        }`}
                      >
                        {isSelected && <Check className="w-4 h-4" />}
                        <span>{isSelected ? 'เลือกของชำร่วยนี้แล้ว' : 'เลือกของชำร่วยนี้'}</span>
                      </button>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </section>
      )}
    </CategoryShell>
  );
}
