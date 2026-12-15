import { useState } from 'react';
import { Check, Copy, MapPin, Phone, Users } from 'lucide-react';
import { THAILAND_LOCATIONS, VENUES_CATALOG, type VenueItem } from '../../data/weddingCatalog';
import type { CategoryPlan, CoupleProfile } from '../../types/wedding';
import { CategoryShell } from '../CategoryShell';
import { ResilientImage } from '../CategoryVisual';

interface VenuePageProps {
  profile: CoupleProfile;
  plan?: CategoryPlan;
  onBack: () => void;
  onSaveStatus: (
    completed: boolean,
    notes: string,
    budget?: number,
    vendorOverride?: { id?: string; name?: string; phone?: string },
    extraMeta?: { province?: string; district?: string }
  ) => Promise<void>;
}

export function VenuePage({ profile, plan, onBack, onSaveStatus }: VenuePageProps) {
  const [selectedProvince, setSelectedProvince] = useState(
    plan?.province || profile.province || THAILAND_LOCATIONS[0].name
  );
  const [selectedDistrict, setSelectedDistrict] = useState(
    plan?.district || 'ทั้งหมด'
  );
  const [selectedVenue, setSelectedVenue] = useState<VenueItem | null>(() =>
    plan?.selectedVendorId
      ? VENUES_CATALOG.find((v) => v.id === plan.selectedVendorId) ?? null
      : null
  );
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const provinceObj =
    THAILAND_LOCATIONS.find((p) => p.name === selectedProvince) ?? THAILAND_LOCATIONS[0];

  const handleProvinceChange = (prov: string) => {
    setSelectedProvince(prov);
    setSelectedDistrict('ทั้งหมด');
  };

  const filteredVenues = VENUES_CATALOG.filter((v) => {
    if (v.province !== selectedProvince) return false;
    if (selectedDistrict !== 'ทั้งหมด' && v.district !== selectedDistrict) return false;
    return true;
  });

  const handleCopyLine = (id: string, lineId: string) => {
    navigator.clipboard?.writeText(lineId);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <CategoryShell
      categoryId="venue"
      isCompleted={profile.checklist.venue}
      plan={plan}
      draftVendor={
        selectedVenue
          ? {
              id: selectedVenue.id,
              name: selectedVenue.name,
              phone: selectedVenue.phone,
              estimatedBudget: selectedVenue.startingPrice,
            }
          : undefined
      }
      extraMeta={{
        province: selectedProvince,
        district: selectedDistrict === 'ทั้งหมด' ? profile.district : selectedDistrict,
      }}
      onBack={onBack}
      onSaveStatus={onSaveStatus}
    >
      {/* Step 1: Choose Preferred Location (Province & District) */}
      <section className="bg-white border border-[#E8E3DC] rounded-3xl p-5 sm:p-6 shadow-sm">
        <div className="flex items-center gap-2 mb-4">
          <MapPin className="w-5 h-5 text-[#8C2D46]" />
          <h3 className="font-semibold text-lg text-[#231B1E]">
            1. เลือกโลเคชั่นที่อยากจัดงานแต่งก่อนคร่าวๆ
          </h3>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label htmlFor="venue-province" className="block text-sm font-medium text-[#231B1E] mb-1.5">
              จังหวัดที่ต้องการ
            </label>
            <select
              id="venue-province"
              value={selectedProvince}
              onChange={(e) => handleProvinceChange(e.target.value)}
              className="w-full min-h-[48px] px-4 py-3 rounded-xl border border-[#D8D0C6] bg-[#FDFCFB] text-base focus:outline-none focus:ring-2 focus:ring-[#8C2D46]/30"
            >
              {THAILAND_LOCATIONS.map((p) => (
                <option key={p.name} value={p.name}>
                  {p.name}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="venue-district" className="block text-sm font-medium text-[#231B1E] mb-1.5">
              เขต / อำเภอ
            </label>
            <select
              id="venue-district"
              value={selectedDistrict}
              onChange={(e) => setSelectedDistrict(e.target.value)}
              className="w-full min-h-[48px] px-4 py-3 rounded-xl border border-[#D8D0C6] bg-[#FDFCFB] text-base focus:outline-none focus:ring-2 focus:ring-[#8C2D46]/30"
            >
              <option value="ทั้งหมด">ทุกเขตใน{selectedProvince}</option>
              {provinceObj.districts.map((d) => (
                <option key={d.name} value={d.name}>
                  {d.name}
                </option>
              ))}
            </select>
          </div>
        </div>
      </section>

      {/* Step 2: Matching Venues */}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="font-semibold text-lg text-[#231B1E]">
            2. สถานที่แนะนำใน{selectedProvince}
            {selectedDistrict !== 'ทั้งหมด' ? ` · ${selectedDistrict}` : ''}
          </h3>
          <span className="text-sm text-[#5E5256] tabular-nums">
            พบ {filteredVenues.length} แห่ง
          </span>
        </div>

        {filteredVenues.length === 0 ? (
          <div className="bg-white border border-[#E8E3DC] rounded-3xl p-8 text-center">
            <p className="text-base text-[#5E5256] mb-3">
              ยังไม่มีสถานที่ในเขต {selectedDistrict} ลองเลือกดูทุกเขตใน{selectedProvince}
            </p>
            <button
              type="button"
              onClick={() => setSelectedDistrict('ทั้งหมด')}
              className="min-h-[44px] px-5 py-2.5 rounded-xl bg-[#8C2D46] text-white text-sm font-medium"
            >
              แสดงทุกเขตใน{selectedProvince}
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {filteredVenues.map((venue) => {
              const isSelected = selectedVenue?.id === venue.id;
              return (
                <article
                  key={venue.id}
                  className={`bg-white rounded-3xl overflow-hidden border transition-all flex flex-col justify-between ${
                    isSelected
                      ? 'border-[#8C2D46] ring-2 ring-[#8C2D46]/20 shadow-md'
                      : 'border-[#E8E3DC] shadow-sm'
                  }`}
                >
                  <div>
                    <div className="aspect-[4/3] w-full overflow-hidden bg-[#F5F1EC]">
                      <ResilientImage
                        src={venue.image}
                        alt={venue.name}
                        fallbackVariant="venue"
                        fallbackTitle={venue.name}
                        className="w-full h-full object-cover"
                      />
                    </div>

                    <div className="p-5 sm:p-6 space-y-3">
                      <div className="flex items-center gap-2 text-xs text-[#6B5E62]">
                        <span>{venue.district}, {venue.province}</span>
                        <span aria-hidden="true">·</span>
                        <span className="inline-flex items-center gap-1 tabular-nums">
                          <Users className="w-3.5 h-3.5" />
                          {venue.capacity}
                        </span>
                      </div>

                      <h4 className="font-display text-xl font-semibold text-[#231B1E] leading-snug">
                        {venue.name}
                      </h4>

                      <p className="text-sm text-[#5E5256] leading-relaxed">
                        {venue.highlights}
                      </p>

                      <div className="pt-2 border-t border-[#EFEAE4] space-y-1.5 text-sm">
                        <div className="flex items-baseline justify-between gap-2">
                          <span className="text-[#5E5256]">ราคาแพ็กเกจคร่าวๆ</span>
                          <span className="font-semibold text-[#8C2D46] tabular-nums">
                            {venue.priceRange}
                          </span>
                        </div>
                        <p className="text-xs text-[#6B5E62]">ที่อยู่: {venue.address}</p>
                      </div>
                    </div>
                  </div>

                  <div className="px-5 sm:px-6 pb-5 sm:pb-6 space-y-2.5">
                    <div className="grid grid-cols-2 gap-2.5">
                      <a
                        href={`tel:${venue.phone.replace(/-/g, '')}`}
                        className="min-h-[44px] px-3 py-2 rounded-xl border border-[#D8D0C6] bg-[#FDFCFB] hover:bg-[#F5F1EC] text-xs sm:text-sm font-medium text-[#231B1E] flex items-center justify-center gap-1.5 tabular-nums"
                      >
                        <Phone className="w-4 h-4 text-[#8C2D46]" />
                        <span>{venue.phone}</span>
                      </a>

                      <button
                        type="button"
                        onClick={() => handleCopyLine(venue.id, venue.lineId)}
                        className="min-h-[44px] px-3 py-2 rounded-xl border border-[#D8D0C6] bg-[#FDFCFB] hover:bg-[#F5F1EC] text-xs sm:text-sm font-medium text-[#231B1E] flex items-center justify-center gap-1.5"
                      >
                        {copiedId === venue.id ? (
                          <>
                            <Check className="w-4 h-4 text-[#1F5C35]" />
                            <span>คัดลอก Line แล้ว</span>
                          </>
                        ) : (
                          <>
                            <Copy className="w-4 h-4 text-[#5E5256]" />
                            <span>Line: {venue.lineId}</span>
                          </>
                        )}
                      </button>
                    </div>

                    <button
                      type="button"
                      onClick={() => setSelectedVenue(venue)}
                      className={`w-full min-h-[48px] px-4 py-3 rounded-xl font-semibold text-sm flex items-center justify-center gap-2 transition-colors ${
                        isSelected
                          ? 'bg-[#8C2D46] text-white'
                          : 'bg-[#F7F5F2] hover:bg-[#EFEAE4] text-[#231B1E]'
                      }`}
                    >
                      {isSelected && <Check className="w-4 h-4" />}
                      <span>{isSelected ? 'เลือกสถานที่นี้ไว้ในแผนแล้ว' : 'เลือกสถานที่นี้'}</span>
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </section>
    </CategoryShell>
  );
}
