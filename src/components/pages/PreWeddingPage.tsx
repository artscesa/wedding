import { useState } from 'react';
import { Camera, Check, CheckCircle2, MapPin, Phone } from 'lucide-react';
import {
  PREWEDDING_LOCATIONS,
  PREWEDDING_PACKAGES,
  type PreWeddingPackageItem,
} from '../../data/weddingCatalog';
import type { CategoryPlan, CoupleProfile } from '../../types/wedding';
import { CategoryShell } from '../CategoryShell';
import { ResilientImage } from '../CategoryVisual';

interface PreWeddingPageProps {
  profile: CoupleProfile;
  plan?: CategoryPlan;
  onBack: () => void;
  onSaveStatus: (
    completed: boolean,
    notes: string,
    budget?: number,
    vendorOverride?: { id?: string; name?: string; phone?: string },
    extraMeta?: { selectedLocations?: string[] }
  ) => Promise<void>;
}

export function PreWeddingPage({
  profile,
  plan,
  onBack,
  onSaveStatus,
}: PreWeddingPageProps) {
  const [selectedPkg, setSelectedPkg] = useState<PreWeddingPackageItem | null>(() =>
    plan?.selectedVendorId
      ? PREWEDDING_PACKAGES.find((p) => p.id === plan.selectedVendorId) ?? null
      : null
  );
  const [selectedLocations, setSelectedLocations] = useState<string[]>(
    plan?.selectedLocations ?? []
  );

  const toggleLocation = (locId: string) => {
    setSelectedLocations((prev) =>
      prev.includes(locId)
        ? prev.filter((id) => id !== locId)
        : prev.length < 10
        ? [...prev, locId]
        : prev
    );
  };

  return (
    <CategoryShell
      categoryId="prewedding"
      isCompleted={profile.checklist.prewedding}
      plan={plan}
      draftVendor={
        selectedPkg
          ? {
              id: selectedPkg.id,
              name: selectedPkg.studioName,
              phone: selectedPkg.phone,
              estimatedBudget: selectedPkg.price,
            }
          : undefined
      }
      extraMeta={{ selectedLocations }}
      onBack={onBack}
      onSaveStatus={onSaveStatus}
    >
      {/* Part 1: Packages & What's Included */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <Camera className="w-5 h-5 text-[#8C2D46]" />
          <h3 className="font-semibold text-lg text-[#231B1E]">
            1. เลือกร้านพรีเวดดิ้งและสิ่งที่ได้ในแพ็กเกจ
          </h3>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
          {PREWEDDING_PACKAGES.map((pkg) => {
            const isSelected = selectedPkg?.id === pkg.id;
            return (
              <article
                key={pkg.id}
                className={`bg-white rounded-3xl p-5 sm:p-6 border flex flex-col justify-between transition-all ${
                  isSelected
                    ? 'border-[#8C2D46] ring-2 ring-[#8C2D46]/20 shadow-md'
                    : 'border-[#E8E3DC] shadow-sm'
                }`}
              >
                <div className="space-y-3">
                  <p className="text-xs text-[#6B5E62]">{pkg.area}</p>
                  <h4 className="font-display text-xl font-semibold text-[#231B1E]">
                    {pkg.studioName}
                  </h4>
                  <p className="font-display text-2xl font-bold text-[#8C2D46] tabular-nums">
                    ฿{pkg.price.toLocaleString()}
                  </p>

                  <div className="pt-3 border-t border-[#EFEAE4]">
                    <p className="text-xs font-semibold text-[#5E5256] mb-2">
                      สิ่งที่ได้รับในแพ็กเกจ:
                    </p>
                    <ul className="space-y-2 text-sm text-[#231B1E]">
                      {pkg.includes.map((item) => (
                        <li key={item} className="flex items-start gap-2">
                          <Check className="w-4 h-4 text-[#8C2D46] shrink-0 mt-0.5" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="mt-6 space-y-2.5">
                  <a
                    href={`tel:${pkg.phone.replace(/-/g, '')}`}
                    className="min-h-[44px] w-full px-3 py-2 rounded-xl border border-[#D8D0C6] bg-[#FDFCFB] hover:bg-[#F5F1EC] text-sm font-medium text-[#231B1E] flex items-center justify-center gap-1.5 tabular-nums"
                  >
                    <Phone className="w-4 h-4 text-[#8C2D46]" />
                    <span>{pkg.phone} · {pkg.lineId}</span>
                  </a>

                  <button
                    type="button"
                    onClick={() => setSelectedPkg(pkg)}
                    className={`w-full min-h-[48px] px-4 py-3 rounded-xl font-semibold text-sm flex items-center justify-center gap-2 transition-colors ${
                      isSelected
                        ? 'bg-[#8C2D46] text-white'
                        : 'bg-[#F7F5F2] hover:bg-[#EFEAE4] text-[#231B1E]'
                    }`}
                  >
                    {isSelected && <Check className="w-4 h-4" />}
                    <span>{isSelected ? 'เลือกสตูดิโอนี้แล้ว' : 'เลือกแพ็กเกจนี้'}</span>
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* Part 2: Popular Shooting Locations with Images */}
      <section className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <MapPin className="w-5 h-5 text-[#8C2D46]" />
            <h3 className="font-semibold text-lg text-[#231B1E]">
              2. สถานที่ยอดนิยมสำหรับถ่ายพรีเวดดิ้ง (แตะเลือกที่ชอบได้)
            </h3>
          </div>
          <span className="text-sm font-medium text-[#8C2D46] tabular-nums">
            เลือกไว้แล้ว {selectedLocations.length} แห่ง
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {PREWEDDING_LOCATIONS.map((loc) => {
            const picked = selectedLocations.includes(loc.id);
            return (
              <button
                key={loc.id}
                type="button"
                onClick={() => toggleLocation(loc.id)}
                className={`text-left bg-white rounded-2xl overflow-hidden border transition-all flex flex-col ${
                  picked
                    ? 'border-[#8C2D46] ring-2 ring-[#8C2D46]/25 shadow-md'
                    : 'border-[#E8E3DC] hover:border-[#C9BBAE]'
                }`}
              >
                <div className="aspect-[4/3] w-full relative overflow-hidden bg-[#F5F1EC]">
                  <ResilientImage
                    src={loc.image}
                    alt={loc.name}
                    fallbackVariant="prewedding"
                    fallbackTitle={loc.name}
                    className="w-full h-full object-cover"
                  />
                  {picked && (
                    <div className="absolute top-3 right-3 w-8 h-8 rounded-full bg-[#8C2D46] text-white flex items-center justify-center shadow-md">
                      <CheckCircle2 className="w-5 h-5" />
                    </div>
                  )}
                </div>

                <div className="p-4 space-y-1.5 flex-1">
                  <div className="text-xs text-[#6B5E62]">
                    {loc.provinceLabel} · เวลาแสงสวย {loc.bestTime}
                  </div>
                  <h4 className="font-semibold text-base text-[#231B1E]">{loc.name}</h4>
                  <p className="text-xs sm:text-sm text-[#5E5256] leading-relaxed">
                    {loc.vibe}
                  </p>
                  <p className="pt-2 text-xs font-semibold text-[#8C2D46]">
                    {picked ? 'เลือกสถานที่นี้แล้ว (แตะเพื่อยกเลิก)' : 'แตะเพื่อเก็บไว้ในรายการที่ชอบ'}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </section>
    </CategoryShell>
  );
}
