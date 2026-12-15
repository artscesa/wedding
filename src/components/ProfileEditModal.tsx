import { useState } from 'react';
import { Loader2, LogOut, Save, X } from 'lucide-react';
import { THAILAND_LOCATIONS } from '../data/weddingCatalog';
import {
  type CoupleProfile,
  FIELD_LIMITS,
  TIMELINE_OPTIONS,
  type WeddingTimeline,
} from '../types/wedding';

interface ProfileEditModalProps {
  profile: CoupleProfile;
  onSave: (updates: {
    partner1FirstName: string;
    partner1LastName: string;
    partner2FirstName: string;
    partner2LastName: string;
    timeline: WeddingTimeline;
    targetDateLabel?: string;
    province: string;
    district: string;
  }) => Promise<void>;
  onSignOut: () => void;
  onClose: () => void;
}

export function ProfileEditModal({
  profile,
  onSave,
  onSignOut,
  onClose,
}: ProfileEditModalProps) {
  const [p1First, setP1First] = useState(profile.partner1FirstName);
  const [p1Last, setP1Last] = useState(profile.partner1LastName);
  const [p2First, setP2First] = useState(profile.partner2FirstName);
  const [p2Last, setP2Last] = useState(profile.partner2LastName);
  const [timeline, setTimeline] = useState<WeddingTimeline>(profile.timeline);
  const [targetDateLabel, setTargetDateLabel] = useState(profile.targetDateLabel ?? '');
  const [province, setProvince] = useState(profile.province);
  const [district, setDistrict] = useState(profile.district);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const provinceObj =
    THAILAND_LOCATIONS.find((p) => p.name === province) ?? THAILAND_LOCATIONS[0];

  const handleProvinceChange = (newProvince: string) => {
    setProvince(newProvince);
    const found = THAILAND_LOCATIONS.find((p) => p.name === newProvince);
    if (found && found.districts.length > 0) {
      setDistrict(found.districts[0].name);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!p1First.trim() || !p1Last.trim() || !p2First.trim() || !p2Last.trim()) {
      setError('กรุณากรอกชื่อและนามสกุลทั้งคู่ให้ครบ');
      return;
    }
    setSaving(true);
    setError(null);
    try {
      await onSave({
        partner1FirstName: p1First.trim(),
        partner1LastName: p1Last.trim(),
        partner2FirstName: p2First.trim(),
        partner2LastName: p2Last.trim(),
        timeline,
        targetDateLabel: targetDateLabel.trim(),
        province,
        district,
      });
      onClose();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'บันทึกไม่สำเร็จ');
      setSaving(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-end sm:items-center justify-center p-0 sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="profile-modal-title"
    >
      <div className="w-full sm:max-w-lg bg-white rounded-t-3xl sm:rounded-3xl p-6 max-h-[90vh] overflow-y-auto border border-[#E8E3DC] shadow-xl">
        <div className="flex items-center justify-between gap-4 mb-5">
          <h2 id="profile-modal-title" className="font-display text-xl font-semibold text-[#231B1E]">
            แก้ไขข้อมูลคู่รักและแผนเวลา
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="ปิดหน้าต่าง"
            className="min-w-[44px] min-h-[44px] rounded-xl flex items-center justify-center text-[#5E5256] hover:bg-[#F7F5F2]"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {error && (
          <div className="mb-4 p-3 rounded-xl bg-red-50 border border-red-200 text-sm text-red-800">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-medium text-[#5E5256] mb-1">
                ชื่อคู่รักคนที่ 1
              </label>
              <input
                type="text"
                maxLength={FIELD_LIMITS.NAME_MAX}
                value={p1First}
                onChange={(e) => setP1First(e.target.value)}
                className="w-full min-h-[44px] px-3.5 py-2 rounded-xl border border-[#D8D0C6] text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-[#5E5256] mb-1">
                นามสกุลคนที่ 1
              </label>
              <input
                type="text"
                maxLength={FIELD_LIMITS.NAME_MAX}
                value={p1Last}
                onChange={(e) => setP1Last(e.target.value)}
                className="w-full min-h-[44px] px-3.5 py-2 rounded-xl border border-[#D8D0C6] text-sm"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-medium text-[#5E5256] mb-1">
                ชื่อคู่รักคนที่ 2
              </label>
              <input
                type="text"
                maxLength={FIELD_LIMITS.NAME_MAX}
                value={p2First}
                onChange={(e) => setP2First(e.target.value)}
                className="w-full min-h-[44px] px-3.5 py-2 rounded-xl border border-[#D8D0C6] text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-[#5E5256] mb-1">
                นามสกุลคนที่ 2
              </label>
              <input
                type="text"
                maxLength={FIELD_LIMITS.NAME_MAX}
                value={p2Last}
                onChange={(e) => setP2Last(e.target.value)}
                className="w-full min-h-[44px] px-3.5 py-2 rounded-xl border border-[#D8D0C6] text-sm"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-medium text-[#5E5256] mb-1">
              แผนเวลาแต่งงาน
            </label>
            <select
              value={timeline}
              onChange={(e) => setTimeline(e.target.value as WeddingTimeline)}
              className="w-full min-h-[44px] px-3.5 py-2 rounded-xl border border-[#D8D0C6] text-sm bg-white"
            >
              {TIMELINE_OPTIONS.map((t) => (
                <option key={t.value} value={t.value}>
                  {t.label}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-medium text-[#5E5256] mb-1">
              เดือน/ปีที่ตั้งใจไว้ (ไม่บังคับ)
            </label>
            <input
              type="text"
              maxLength={FIELD_LIMITS.LABEL_MAX}
              value={targetDateLabel}
              onChange={(e) => setTargetDateLabel(e.target.value)}
              placeholder="เช่น ธันวาคม 2570"
              className="w-full min-h-[44px] px-3.5 py-2 rounded-xl border border-[#D8D0C6] text-sm"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-medium text-[#5E5256] mb-1">
                จังหวัดที่อยู่ / สะดวก
              </label>
              <select
                value={province}
                onChange={(e) => handleProvinceChange(e.target.value)}
                className="w-full min-h-[44px] px-3.5 py-2 rounded-xl border border-[#D8D0C6] text-sm bg-white"
              >
                {THAILAND_LOCATIONS.map((p) => (
                  <option key={p.name} value={p.name}>
                    {p.name}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-xs font-medium text-[#5E5256] mb-1">
                เขต / อำเภอ
              </label>
              <select
                value={district}
                onChange={(e) => setDistrict(e.target.value)}
                className="w-full min-h-[44px] px-3.5 py-2 rounded-xl border border-[#D8D0C6] text-sm bg-white"
              >
                {provinceObj.districts.map((d) => (
                  <option key={d.name} value={d.name}>
                    {d.name}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="pt-3 flex flex-col gap-2.5">
            <button
              type="submit"
              disabled={saving}
              className="w-full min-h-[48px] px-5 py-3 rounded-xl bg-[#8C2D46] hover:bg-[#742339] text-white font-semibold text-sm flex items-center justify-center gap-2 disabled:opacity-60"
            >
              {saving ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
              <span>บันทึกการเปลี่ยนแปลง</span>
            </button>

            <button
              type="button"
              onClick={onSignOut}
              className="w-full min-h-[44px] px-4 py-2.5 rounded-xl border border-[#E8E3DC] text-[#5E5256] hover:text-[#8C2D46] text-sm font-medium flex items-center justify-center gap-2"
            >
              <LogOut className="w-4 h-4" />
              <span>ออกจากระบบ</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
