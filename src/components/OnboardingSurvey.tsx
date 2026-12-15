import { useState } from 'react';
import { ArrowLeft, ArrowRight, Check, CheckCircle2, Heart, Loader2, MapPin, Calendar } from 'lucide-react';
import { PAGE_BACKGROUNDS, THAILAND_LOCATIONS } from '../data/weddingCatalog';
import {
  CATEGORY_META,
  type CategoryId,
  type ChecklistMap,
  type CoupleProfile,
  FIELD_LIMITS,
  TIMELINE_OPTIONS,
  type WeddingTimeline,
} from '../types/wedding';
import { RomanticBackdrop } from './CategoryVisual';

interface OnboardingSurveyProps {
  initialEmail?: string | null;
  onComplete: (profileData: Omit<CoupleProfile, 'ownerId' | 'createdAt' | 'updatedAt'>) => Promise<void>;
  onSignOut: () => void;
}

const DEFAULT_CHECKLIST: ChecklistMap = {
  venue: false,
  rings: false,
  attire: false,
  prewedding: false,
  favors: false,
  photoVideo: false,
  cards: false,
  extras: false,
};

export function OnboardingSurvey({
  initialEmail,
  onComplete,
  onSignOut,
}: OnboardingSurveyProps) {
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [partner1FirstName, setPartner1FirstName] = useState('');
  const [partner1LastName, setPartner1LastName] = useState('');
  const [partner2FirstName, setPartner2FirstName] = useState('');
  const [partner2LastName, setPartner2LastName] = useState('');

  const [timeline, setTimeline] = useState<WeddingTimeline>('1_year');
  const [targetDateLabel, setTargetDateLabel] = useState('');
  const [province, setProvince] = useState(THAILAND_LOCATIONS[0].name);
  const [district, setDistrict] = useState(THAILAND_LOCATIONS[0].districts[0].name);

  const [checklist, setChecklist] = useState<ChecklistMap>(DEFAULT_CHECKLIST);
  const [error, setError] = useState<string | null>(null);
  const [isSaving, setIsSaving] = useState(false);

  const currentProvinceObj =
    THAILAND_LOCATIONS.find((p) => p.name === province) ?? THAILAND_LOCATIONS[0];

  const handleProvinceChange = (newProvince: string) => {
    setProvince(newProvince);
    const found = THAILAND_LOCATIONS.find((p) => p.name === newProvince);
    if (found && found.districts.length > 0) {
      setDistrict(found.districts[0].name);
    }
  };

  const toggleChecklistItem = (id: CategoryId, value: boolean) => {
    setChecklist((prev) => ({ ...prev, [id]: value }));
  };

  const handleNextFromStep1 = () => {
    if (
      !partner1FirstName.trim() ||
      !partner1LastName.trim() ||
      !partner2FirstName.trim() ||
      !partner2LastName.trim()
    ) {
      setError('กรุณากรอกชื่อและนามสกุลของทั้งเจ้าสาวและเจ้าบ่าวให้ครบถ้วน');
      return;
    }
    setError(null);
    setStep(2);
  };

  const handleSubmit = async () => {
    setError(null);
    setIsSaving(true);
    try {
      await onComplete({
        partner1FirstName: partner1FirstName.trim(),
        partner1LastName: partner1LastName.trim(),
        partner2FirstName: partner2FirstName.trim(),
        partner2LastName: partner2LastName.trim(),
        timeline,
        targetDateLabel: targetDateLabel.trim() || undefined,
        province,
        district,
        onboardingCompleted: true,
        checklist,
      });
    } catch (err) {
      setError(err instanceof Error ? err.message : 'ไม่สามารถบันทึกข้อมูลได้ กรุณาลองใหม่');
      setIsSaving(false);
    }
  };

  const completedCount = Object.values(checklist).filter(Boolean).length;

  return (
    <div className="min-h-screen bg-[#FDFCFB] text-[#231B1E] flex flex-col relative">
      <RomanticBackdrop
        imageSrc={PAGE_BACKGROUNDS.onboarding}
        alt="ทางเดินพิธีแต่งงานประดับดอกไม้สีขาวและแสงแดดอ่อนๆ สุดโรแมนติก"
      />
      {/* Clean compact header */}
      <header className="sticky top-0 z-20 bg-white/90 backdrop-blur-md border-b border-[#E8E3DC]">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 h-14 flex items-center justify-between gap-4">
          <div className="flex items-center gap-2 whitespace-nowrap shrink-0">
            <Heart className="w-5 h-5 text-[#8C2D46] fill-[#8C2D46]" />
            <span className="font-display text-lg font-semibold text-[#231B1E]">
              Wedding Planning
            </span>
          </div>
          <div className="flex items-center gap-3 text-xs sm:text-sm text-[#5E5256]">
            <span className="tabular-nums font-medium">ขั้นตอน {step} / 3</span>
            <button
              type="button"
              onClick={onSignOut}
              className="min-h-[40px] px-3 py-1.5 text-xs font-medium text-[#5E5256] hover:text-[#231B1E] underline underline-offset-2"
            >
              เปลี่ยนบัญชี
            </button>
          </div>
        </div>
        {/* Progress hairline */}
        <div className="h-1 bg-[#EFEAE4] w-full">
          <div
            className="h-full bg-[#8C2D46] transition-all duration-300"
            style={{ width: `${(step / 3) * 100}%` }}
          />
        </div>
      </header>

      <main className="relative z-10 flex-1 max-w-3xl w-full mx-auto px-4 sm:px-6 py-6 sm:py-10">
        {initialEmail && (
          <p className="text-xs text-[#6B5E62] mb-4">
            กำลังสมัครด้วยบัญชี: {initialEmail}
          </p>
        )}

        {error && (
          <div
            role="alert"
            className="mb-6 p-4 rounded-2xl bg-red-50 border border-red-200 text-sm text-red-800"
          >
            {error}
          </div>
        )}

        {step === 1 && (
          <section className="bg-white border border-[#E8E3DC] rounded-3xl p-6 sm:p-8 shadow-sm">
            <h1 className="font-display text-2xl sm:text-3xl font-semibold text-[#231B1E] mb-2">
              ยินดีด้วยกับว่าที่คู่บ่าวสาว
            </h1>
            <p className="text-base text-[#5E5256] mb-8">
              เริ่มต้นด้วยการบอกชื่อ-นามสกุลของคุณทั้งสองคน เพื่อจัดทำหน้าวางแผนส่วนตัว
            </p>

            <div className="space-y-6">
              <div>
                <h2 className="text-base font-semibold text-[#8C2D46] mb-3">
                  ข้อมูลคู่รักคนที่ 1 (เจ้าสาว / คู่หมั้น)
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="p1-first" className="block text-sm font-medium text-[#231B1E] mb-1.5">
                      ชื่อจริง
                    </label>
                    <input
                      id="p1-first"
                      type="text"
                      maxLength={FIELD_LIMITS.NAME_MAX}
                      value={partner1FirstName}
                      onChange={(e) => setPartner1FirstName(e.target.value)}
                      placeholder="เช่น พิมพ์ชนก"
                      className="w-full min-h-[48px] px-4 py-3 rounded-xl border border-[#D8D0C6] bg-[#FDFCFB] text-base focus:outline-none focus:ring-2 focus:ring-[#8C2D46]/30 focus:border-[#8C2D46]"
                    />
                  </div>
                  <div>
                    <label htmlFor="p1-last" className="block text-sm font-medium text-[#231B1E] mb-1.5">
                      นามสกุล
                    </label>
                    <input
                      id="p1-last"
                      type="text"
                      maxLength={FIELD_LIMITS.NAME_MAX}
                      value={partner1LastName}
                      onChange={(e) => setPartner1LastName(e.target.value)}
                      placeholder="เช่น สุขใจ"
                      className="w-full min-h-[48px] px-4 py-3 rounded-xl border border-[#D8D0C6] bg-[#FDFCFB] text-base focus:outline-none focus:ring-2 focus:ring-[#8C2D46]/30 focus:border-[#8C2D46]"
                    />
                  </div>
                </div>
              </div>

              <div className="border-t border-[#EFEAE4] pt-6">
                <h2 className="text-base font-semibold text-[#8C2D46] mb-3">
                  ข้อมูลคู่รักคนที่ 2 (เจ้าบ่าว / คู่หมั้น)
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="p2-first" className="block text-sm font-medium text-[#231B1E] mb-1.5">
                      ชื่อจริง
                    </label>
                    <input
                      id="p2-first"
                      type="text"
                      maxLength={FIELD_LIMITS.NAME_MAX}
                      value={partner2FirstName}
                      onChange={(e) => setPartner2FirstName(e.target.value)}
                      placeholder="เช่น ณัฐพล"
                      className="w-full min-h-[48px] px-4 py-3 rounded-xl border border-[#D8D0C6] bg-[#FDFCFB] text-base focus:outline-none focus:ring-2 focus:ring-[#8C2D46]/30 focus:border-[#8C2D46]"
                    />
                  </div>
                  <div>
                    <label htmlFor="p2-last" className="block text-sm font-medium text-[#231B1E] mb-1.5">
                      นามสกุล
                    </label>
                    <input
                      id="p2-last"
                      type="text"
                      maxLength={FIELD_LIMITS.NAME_MAX}
                      value={partner2LastName}
                      onChange={(e) => setPartner2LastName(e.target.value)}
                      placeholder="เช่น วงศ์ดี"
                      className="w-full min-h-[48px] px-4 py-3 rounded-xl border border-[#D8D0C6] bg-[#FDFCFB] text-base focus:outline-none focus:ring-2 focus:ring-[#8C2D46]/30 focus:border-[#8C2D46]"
                    />
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-8">
              <button
                type="button"
                onClick={handleNextFromStep1}
                className="w-full min-h-[52px] px-6 py-3.5 rounded-2xl bg-[#8C2D46] hover:bg-[#742339] text-white font-semibold text-base flex items-center justify-center gap-2 transition-colors"
              >
                <span>ถัดไป: เวลาและพื้นที่ที่อยากแต่งงาน</span>
                <ArrowRight className="w-5 h-5" />
              </button>
            </div>
          </section>
        )}

        {step === 2 && (
          <section className="bg-white border border-[#E8E3DC] rounded-3xl p-6 sm:p-8 shadow-sm">
            <h1 className="font-display text-2xl sm:text-3xl font-semibold text-[#231B1E] mb-2">
              แผนเวลาและพื้นที่ของคุณ
            </h1>
            <p className="text-base text-[#5E5256] mb-6">
              เพื่อช่วยแนะนำร้านสถานที่ใกล้บ้าน และคำนวณระยะทางไปร้านแหวนแต่งงานให้คุณ
            </p>

            <div className="space-y-6">
              <div>
                <div className="flex items-center gap-2 text-base font-semibold text-[#231B1E] mb-3">
                  <Calendar className="w-5 h-5 text-[#8C2D46]" />
                  <span>คาดว่าจะจัดงานแต่งงานช่วงไหน?</span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {TIMELINE_OPTIONS.map((opt) => {
                    const active = timeline === opt.value;
                    return (
                      <button
                        key={opt.value}
                        type="button"
                        onClick={() => setTimeline(opt.value)}
                        className={`min-h-[56px] p-4 rounded-2xl border text-left transition-all ${
                          active
                            ? 'border-[#8C2D46] bg-[#8C2D46]/5 ring-1 ring-[#8C2D46]'
                            : 'border-[#E8E3DC] bg-[#FDFCFB] hover:border-[#C9BBAE]'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-semibold text-base text-[#231B1E]">{opt.label}</span>
                          {active && <CheckCircle2 className="w-5 h-5 text-[#8C2D46] shrink-0" />}
                        </div>
                        <p className="text-xs text-[#5E5256] mt-1">{opt.hint}</p>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <label htmlFor="target-date-note" className="block text-sm font-medium text-[#231B1E] mb-1.5">
                  เดือนหรือวันที่ตั้งใจไว้ (ไม่บังคับ)
                </label>
                <input
                  id="target-date-note"
                  type="text"
                  maxLength={FIELD_LIMITS.LABEL_MAX}
                  value={targetDateLabel}
                  onChange={(e) => setTargetDateLabel(e.target.value)}
                  placeholder="เช่น ปลายปี 2570 หรือ พฤศจิกายน"
                  className="w-full min-h-[48px] px-4 py-3 rounded-xl border border-[#D8D0C6] bg-[#FDFCFB] text-base focus:outline-none focus:ring-2 focus:ring-[#8C2D46]/30 focus:border-[#8C2D46]"
                />
              </div>

              <div className="border-t border-[#EFEAE4] pt-6">
                <div className="flex items-center gap-2 text-base font-semibold text-[#231B1E] mb-3">
                  <MapPin className="w-5 h-5 text-[#8C2D46]" />
                  <span>จังหวัดและเขตที่สะดวกเดินทาง / อยากจัดงาน</span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="onboard-province" className="block text-sm font-medium text-[#231B1E] mb-1.5">
                      จังหวัด
                    </label>
                    <select
                      id="onboard-province"
                      value={province}
                      onChange={(e) => handleProvinceChange(e.target.value)}
                      className="w-full min-h-[48px] px-4 py-3 rounded-xl border border-[#D8D0C6] bg-[#FDFCFB] text-base focus:outline-none focus:ring-2 focus:ring-[#8C2D46]/30 focus:border-[#8C2D46]"
                    >
                      {THAILAND_LOCATIONS.map((p) => (
                        <option key={p.name} value={p.name}>
                          {p.name}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label htmlFor="onboard-district" className="block text-sm font-medium text-[#231B1E] mb-1.5">
                      เขต / อำเภอ
                    </label>
                    <select
                      id="onboard-district"
                      value={district}
                      onChange={(e) => setDistrict(e.target.value)}
                      className="w-full min-h-[48px] px-4 py-3 rounded-xl border border-[#D8D0C6] bg-[#FDFCFB] text-base focus:outline-none focus:ring-2 focus:ring-[#8C2D46]/30 focus:border-[#8C2D46]"
                    >
                      {currentProvinceObj.districts.map((d) => (
                        <option key={d.name} value={d.name}>
                          {d.name}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-8 flex flex-col sm:flex-row gap-3">
              <button
                type="button"
                onClick={() => setStep(1)}
                className="min-h-[52px] px-5 py-3.5 rounded-2xl border border-[#D8D0C6] text-[#231B1E] font-medium text-base flex items-center justify-center gap-2 hover:bg-[#F7F5F2] transition-colors"
              >
                <ArrowLeft className="w-5 h-5" />
                <span>ย้อนกลับ</span>
              </button>
              <button
                type="button"
                onClick={() => setStep(3)}
                className="flex-1 min-h-[52px] px-6 py-3.5 rounded-2xl bg-[#8C2D46] hover:bg-[#742339] text-white font-semibold text-base flex items-center justify-center gap-2 transition-colors"
              >
                <span>ถัดไป: เช็คความพร้อมที่มีแล้ว</span>
                <ArrowRight className="w-5 h-5" />
              </button>
            </div>
          </section>
        )}

        {step === 3 && (
          <section className="bg-white border border-[#E8E3DC] rounded-3xl p-6 sm:p-8 shadow-sm">
            <h1 className="font-display text-2xl sm:text-3xl font-semibold text-[#231B1E] mb-2">
              ตอนนี้มีอะไรพร้อมแล้วบ้าง?
            </h1>
            <p className="text-base text-[#5E5256] mb-6">
              แตะเลือกหัวข้อที่เตรียมไว้หรือจองแล้วได้เลย (ตอนนี้พร้อมแล้ว{' '}
              <span className="font-semibold text-[#8C2D46] tabular-nums">{completedCount} / 8</span> หัวข้อ)
            </p>

            <div className="space-y-3">
              {CATEGORY_META.map((cat) => {
                const isDone = checklist[cat.id];
                return (
                  <div
                    key={cat.id}
                    className="p-4 rounded-2xl border border-[#E8E3DC] bg-[#FDFCFB] flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                  >
                    <div>
                      <h2 className="font-semibold text-base text-[#231B1E]">{cat.title}</h2>
                      <p className="text-xs text-[#5E5256] mt-0.5">{cat.subtitle}</p>
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      <button
                        type="button"
                        onClick={() => toggleChecklistItem(cat.id, true)}
                        className={`min-h-[44px] px-4 py-2 rounded-xl text-sm font-medium flex items-center gap-1.5 transition-colors ${
                          isDone
                            ? 'bg-[#8C2D46] text-white'
                            : 'bg-white border border-[#D8D0C6] text-[#5E5256] hover:border-[#8C2D46]'
                        }`}
                      >
                        <Check className="w-4 h-4" />
                        <span>มีแล้ว</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => toggleChecklistItem(cat.id, false)}
                        className={`min-h-[44px] px-4 py-2 rounded-xl text-sm font-medium transition-colors ${
                          !isDone
                            ? 'bg-[#231B1E] text-white'
                            : 'bg-white border border-[#D8D0C6] text-[#5E5256] hover:border-[#231B1E]'
                        }`}
                      >
                        ยังไม่มี
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="mt-8 flex flex-col sm:flex-row gap-3">
              <button
                type="button"
                disabled={isSaving}
                onClick={() => setStep(2)}
                className="min-h-[52px] px-5 py-3.5 rounded-2xl border border-[#D8D0C6] text-[#231B1E] font-medium text-base flex items-center justify-center gap-2 hover:bg-[#F7F5F2] transition-colors"
              >
                <ArrowLeft className="w-5 h-5" />
                <span>ย้อนกลับ</span>
              </button>
              <button
                type="button"
                disabled={isSaving}
                onClick={handleSubmit}
                className="flex-1 min-h-[52px] px-6 py-3.5 rounded-2xl bg-[#8C2D46] hover:bg-[#742339] text-white font-semibold text-base flex items-center justify-center gap-2 transition-colors disabled:opacity-60"
              >
                {isSaving ? (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin" />
                    <span>กำลังบันทึกแผนของคุณ...</span>
                  </>
                ) : (
                  <>
                    <CheckCircle2 className="w-5 h-5" />
                    <span>บันทึกและเข้าสู่หน้าวางแผน</span>
                  </>
                )}
              </button>
            </div>
          </section>
        )}
      </main>
    </div>
  );
}
