import { useState } from 'react';
import { Camera, Check, Film, Phone, Sparkles } from 'lucide-react';
import {
  PHOTO_VIDEO_CATALOG,
  type PhotoTeamType,
  type PhotoVideoTeamItem,
} from '../../data/weddingCatalog';
import type { CategoryPlan, CoupleProfile } from '../../types/wedding';
import { CategoryShell } from '../CategoryShell';
import { ResilientImage } from '../CategoryVisual';

interface PhotoVideoPageProps {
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

export function PhotoVideoPage({
  profile,
  plan,
  onBack,
  onSaveStatus,
}: PhotoVideoPageProps) {
  const [filterType, setFilterType] = useState<PhotoTeamType>('all');
  const [selectedTeam, setSelectedTeam] = useState<PhotoVideoTeamItem | null>(() =>
    plan?.selectedVendorId
      ? PHOTO_VIDEO_CATALOG.find((t) => t.id === plan.selectedVendorId) ?? null
      : null
  );

  const filteredTeams = PHOTO_VIDEO_CATALOG.filter((team) =>
    filterType === 'all' ? true : team.category === filterType
  );

  return (
    <CategoryShell
      categoryId="photoVideo"
      isCompleted={profile.checklist.photoVideo}
      plan={plan}
      draftVendor={
        selectedTeam
          ? {
              id: selectedTeam.id,
              name: selectedTeam.teamName,
              phone: selectedTeam.phone,
              estimatedBudget: selectedTeam.price,
            }
          : undefined
      }
      onBack={onBack}
      onSaveStatus={onSaveStatus}
    >
      {/* Filter Controls */}
      <div className="flex flex-wrap items-center gap-2">
        {(
          [
            { id: 'all', label: 'ทั้งหมด' },
            { id: 'combo', label: 'ทีมคู่ ภาพนิ่ง + วิดีโอ' },
            { id: 'photo', label: 'เฉพาะช่างภาพนิ่ง' },
            { id: 'video', label: 'เฉพาะช่างวิดีโอ' },
          ] as const
        ).map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setFilterType(tab.id)}
            className={`min-h-[44px] px-4 py-2 rounded-xl text-sm font-medium transition-colors whitespace-nowrap shrink-0 ${
              filterType === tab.id
                ? 'bg-[#8C2D46] text-white'
                : 'bg-white border border-[#E8E3DC] text-[#5E5256] hover:text-[#231B1E]'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Photographer & Videographer Cards */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {filteredTeams.map((team) => {
          const isSelected = selectedTeam?.id === team.id;
          return (
            <article
              key={team.id}
              className={`bg-white rounded-3xl overflow-hidden border flex flex-col justify-between transition-all ${
                isSelected
                  ? 'border-[#8C2D46] ring-2 ring-[#8C2D46]/20 shadow-md'
                  : 'border-[#E8E3DC] shadow-sm'
              }`}
            >
              <div>
                <div className="aspect-[16/9] w-full overflow-hidden bg-[#F5F1EC]">
                  <ResilientImage
                    src={team.image}
                    alt={team.teamName}
                    fallbackVariant="couple"
                    fallbackTitle={team.teamName}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-6 space-y-4">
                  {/* Portfolio Preview Strip */}
                  <div className="rounded-2xl bg-[#F7F5F2] border border-[#EAE4DC] p-4 flex items-center justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <div className="w-11 h-11 rounded-xl bg-white text-[#8C2D46] flex items-center justify-center shadow-sm">
                      {team.category === 'video' ? (
                        <Film className="w-5 h-5" />
                      ) : (
                        <Camera className="w-5 h-5" />
                      )}
                    </div>
                    <div>
                      <p className="text-xs font-medium text-[#8C2D46]">{team.categoryLabel}</p>
                      <p className="text-xs text-[#5E5256]">{team.baseArea}</p>
                    </div>
                  </div>
                  <span className="font-display text-xl sm:text-2xl font-bold text-[#231B1E] tabular-nums shrink-0">
                    ฿{team.price.toLocaleString()}
                  </span>
                </div>

                <div>
                  <h3 className="font-display text-xl font-semibold text-[#231B1E]">
                    {team.teamName}
                  </h3>
                  <p className="text-sm text-[#5E5256] mt-1 leading-relaxed">
                    {team.deliverables}
                  </p>
                </div>

                <div className="pt-3 border-t border-[#EFEAE4]">
                  <p className="text-xs font-semibold text-[#5E5256] mb-2 flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5 text-[#A67C52]" />
                    <span>จุดเด่นและสไตล์ผลงานที่ผ่านมา</span>
                  </p>
                  <ul className="space-y-1.5 text-sm text-[#231B1E]">
                    {team.portfolioHighlights.map((hl) => (
                      <li key={hl} className="flex items-start gap-2">
                        <Check className="w-4 h-4 text-[#8C2D46] shrink-0 mt-0.5" />
                        <span>{hl}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                </div>
              </div>

              <div className="px-6 pb-6 space-y-2.5">
                <div className="flex items-center justify-between gap-3 text-sm">
                  <a
                    href={`tel:${team.phone.replace(/-/g, '')}`}
                    className="min-h-[44px] flex-1 px-3 py-2 rounded-xl border border-[#D8D0C6] bg-[#FDFCFB] hover:bg-[#F5F1EC] font-medium text-[#231B1E] flex items-center justify-center gap-1.5 tabular-nums"
                  >
                    <Phone className="w-4 h-4 text-[#8C2D46]" />
                    <span>โทร {team.phone}</span>
                  </a>
                  <span className="text-xs text-[#5E5256] px-2">Line: {team.lineId}</span>
                </div>

                <button
                  type="button"
                  onClick={() => setSelectedTeam(team)}
                  className={`w-full min-h-[48px] px-4 py-3 rounded-xl font-semibold text-sm flex items-center justify-center gap-2 transition-colors ${
                    isSelected
                      ? 'bg-[#8C2D46] text-white'
                      : 'bg-[#F7F5F2] hover:bg-[#EFEAE4] text-[#231B1E]'
                  }`}
                >
                  {isSelected && <Check className="w-4 h-4" />}
                  <span>{isSelected ? 'เลือกทีมช่างนี้แล้ว' : 'เลือกทีมช่างภาพ/วิดีโอนี้'}</span>
                </button>
              </div>
            </article>
          );
        })}
      </section>
    </CategoryShell>
  );
}
