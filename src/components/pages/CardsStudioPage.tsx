import { useEffect, useState } from 'react';
import {
  Check,
  CheckCircle2,
  Copy,
  ImagePlus,
  Mail,
  Phone,
  Send,
  Store,
} from 'lucide-react';
import { CARD_SHOPS_CATALOG, type CardShopItem } from '../../data/weddingCatalog';
import { type CategoryPlan, type CoupleProfile, FIELD_LIMITS } from '../../types/wedding';
import { CategoryShell } from '../CategoryShell';
import { ResilientImage } from '../CategoryVisual';

interface CardsStudioPageProps {
  profile: CoupleProfile;
  plan?: CategoryPlan;
  onBack: () => void;
  onSaveStatus: (
    completed: boolean,
    notes: string,
    budget?: number,
    vendorOverride?: { id?: string; name?: string; phone?: string },
    extraMeta?: Partial<CategoryPlan>
  ) => Promise<void>;
}

type CardTemplateId = 'ivory_floral' | 'thai_gold' | 'modern_minimal';

const CARD_TEMPLATES: {
  id: CardTemplateId;
  name: string;
  bgClass: string;
  borderClass: string;
  accentClass: string;
}[] = [
  {
    id: 'ivory_floral',
    name: 'คลาสสิกไอวอรี (Classic Ivory)',
    bgClass: 'bg-[#FAF6F0]',
    borderClass: 'border-[#D4B896]',
    accentClass: 'text-[#8C2D46]',
  },
  {
    id: 'thai_gold',
    name: 'ไทยร่วมสมัยขลิบทอง (Thai Heritage Gold)',
    bgClass: 'bg-[#FFFDF7]',
    borderClass: 'border-[#C9A25E]',
    accentClass: 'text-[#7A5524]',
  },
  {
    id: 'modern_minimal',
    name: 'มินิมอลเรียบหรู (Modern Minimal)',
    bgClass: 'bg-white',
    borderClass: 'border-[#231B1E]',
    accentClass: 'text-[#231B1E]',
  },
];

export function CardsStudioPage({
  profile,
  plan,
  onBack,
  onSaveStatus,
}: CardsStudioPageProps) {
  const [mode, setMode] = useState<'studio' | 'shops'>('studio');
  const [templateId, setTemplateId] = useState<CardTemplateId>(
    (plan?.cardTemplate as CardTemplateId) || 'ivory_floral'
  );
  const [cardTitle, setCardTitle] = useState(
    plan?.cardTitle ||
      `คุณ${profile.partner1FirstName} & คุณ${profile.partner2FirstName}`
  );
  const [cardDateText, setCardDateText] = useState(
    plan?.cardDateText ||
      (profile.targetDateLabel
        ? `วันสำคัญในเดือน ${profile.targetDateLabel}`
        : 'วันเสาร์ที่ 18 ธันวาคม 2570 · เวลา 09:00 น.')
  );
  const [cardVenueText, setCardVenueText] = useState(
    plan?.cardVenueText || `ณ ${profile.district}, ${profile.province}`
  );
  const [cardMessage, setCardMessage] = useState(
    plan?.cardMessage ||
      'ขอเรียนเชิญญาติผู้ใหญ่ เพื่อนสนิท และแขกผู้มีเกียรติทุกท่าน มาร่วมเป็นสักขีพยานและร่วมแสดงความยินดีในวันเริ่มต้นชีวิตคู่ของเราสองคน'
  );

  const storageKey = `wedding_card_photo_${profile.ownerId}`;
  const [photoDataUrl, setPhotoDataUrl] = useState<string | null>(() => {
    try {
      return localStorage.getItem(storageKey);
    } catch {
      return null;
    }
  });

  const [selectedShop, setSelectedShop] = useState<CardShopItem>(() =>
    plan?.selectedVendorId
      ? CARD_SHOPS_CATALOG.find((s) => s.id === plan.selectedVendorId) ??
        CARD_SHOPS_CATALOG[0]
      : CARD_SHOPS_CATALOG[0]
  );

  const [sentToShop, setSentToShop] = useState<boolean>(Boolean(plan?.cardSentToShop));
  const [shopSentNotice, setShopSentNotice] = useState<string | null>(null);

  const [guestEmail, setGuestEmail] = useState('');
  const [emailSentNotice, setEmailSentNotice] = useState<string | null>(null);
  const [copiedInvite, setCopiedInvite] = useState(false);

  useEffect(() => {
    try {
      if (photoDataUrl) {
        localStorage.setItem(storageKey, photoDataUrl);
      }
    } catch {
      // Ignore storage quota errors cleanly
    }
  }, [photoDataUrl, storageKey]);

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = () => {
        const canvas = document.createElement('canvas');
        const maxW = 600;
        const scale = Math.min(1, maxW / img.width);
        canvas.width = img.width * scale;
        canvas.height = img.height * scale;
        const ctx = canvas.getContext('2d');
        if (ctx) {
          ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
          setPhotoDataUrl(canvas.toDataURL('image/jpeg', 0.8));
        }
      };
      if (typeof reader.result === 'string') {
        img.src = reader.result;
      }
    };
    reader.readAsDataURL(file);
  };

  const activeTemplate =
    CARD_TEMPLATES.find((t) => t.id === templateId) ?? CARD_TEMPLATES[0];

  const handleSendToShop = async () => {
    setSentToShop(true);
    setShopSentNotice(
      `ส่งแบบการ์ดให้ "${selectedShop.name}" เรียบร้อยแล้ว! คุณสามารถโทร ${selectedShop.phone} หรือทัก Line ${selectedShop.lineId} เพื่อคอนเฟิร์มจำนวนพิมพ์ได้เลย`
    );
    await onSaveStatus(
      profile.checklist.cards,
      plan?.notes ?? `ส่งแบบการ์ดออนไลน์ให้ร้าน ${selectedShop.name} แล้ว`,
      plan?.estimatedBudget ?? 3500,
      {
        id: selectedShop.id,
        name: selectedShop.name,
        phone: selectedShop.phone,
      },
      {
        cardTemplate: templateId,
        cardTitle,
        cardDateText,
        cardVenueText,
        cardMessage,
        cardSentToShop: true,
      }
    );
  };

  const invitationEmailBody = `เรียนเชิญร่วมงานมงคลสมรส\n\n${cardTitle}\n\n${cardMessage}\n\nวันเวลา: ${cardDateText}\nสถานที่: ${cardVenueText}\n\nด้วยความเคารพและยินดียิ่ง\n${cardTitle}`;

  const handleSendEmailToGuest = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = guestEmail.trim();
    if (!trimmed || !trimmed.includes('@')) {
      setEmailSentNotice('กรุณากรอกอีเมลของเพื่อนหรือญาติให้ถูกต้อง');
      return;
    }
    const subject = encodeURIComponent(`การ์ดเชิญงานแต่งงาน — ${cardTitle}`);
    const body = encodeURIComponent(invitationEmailBody);
    window.location.href = `mailto:${encodeURIComponent(trimmed)}?subject=${subject}&body=${body}`;
    setEmailSentNotice(`เตรียมอีเมลเชิญส่งถึง ${trimmed} เรียบร้อยแล้ว`);
    setGuestEmail('');
  };

  const handleCopyInvitation = () => {
    navigator.clipboard?.writeText(invitationEmailBody);
    setCopiedInvite(true);
    setTimeout(() => setCopiedInvite(false), 2000);
  };

  return (
    <CategoryShell
      categoryId="cards"
      isCompleted={profile.checklist.cards}
      plan={plan}
      draftVendor={{
        id: selectedShop.id,
        name: selectedShop.name,
        phone: selectedShop.phone,
        estimatedBudget: plan?.estimatedBudget ?? 3500,
      }}
      extraMeta={{
        cardTemplate: templateId,
        cardTitle,
        cardDateText,
        cardVenueText,
        cardMessage,
        cardSentToShop: sentToShop,
      }}
      onBack={onBack}
      onSaveStatus={onSaveStatus}
    >
      {/* Mode Switch */}
      <div className="inline-flex p-1 bg-[#EFEAE4] rounded-xl">
        <button
          type="button"
          onClick={() => setMode('studio')}
          className={`min-h-[44px] px-4 py-2 rounded-lg text-sm font-medium transition-colors whitespace-nowrap ${
            mode === 'studio' ? 'bg-white text-[#231B1E] shadow-sm' : 'text-[#5E5256]'
          }`}
        >
          ออกแบบการ์ดออนไลน์ (ใส่รูปได้)
        </button>
        <button
          type="button"
          onClick={() => setMode('shops')}
          className={`min-h-[44px] px-4 py-2 rounded-lg text-sm font-medium transition-colors whitespace-nowrap ${
            mode === 'shops' ? 'bg-white text-[#231B1E] shadow-sm' : 'text-[#5E5256]'
          }`}
        >
          เลือกร้านพิมพ์การ์ด ({CARD_SHOPS_CATALOG.length})
        </button>
      </div>

      {mode === 'studio' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Live Interactive Card Preview */}
          <div className="lg:col-span-5">
            <p className="text-xs font-semibold text-[#5E5256] mb-2">
              ตัวอย่างการ์ดแต่งงานของคุณ
            </p>
            <div
              className={`${activeTemplate.bgClass} border-2 ${activeTemplate.borderClass} rounded-3xl p-6 sm:p-8 shadow-md text-center space-y-4`}
            >
              <p className="text-xs tracking-widest text-[#7D6E73]">
                WEDDING INVITATION
              </p>

              {/* Couple Photo Slot */}
              {photoDataUrl ? (
                <div className="w-40 h-40 mx-auto rounded-full overflow-hidden border-2 border-[#D4B896] shadow-sm">
                  <img
                    src={photoDataUrl}
                    alt="รูปคู่บ่าวสาวบนการ์ดแต่งงาน"
                    className="w-full h-full object-cover"
                  />
                </div>
              ) : (
                <div className="w-36 h-36 mx-auto rounded-full border border-dashed border-[#C9BBAE] bg-white/60 flex flex-col items-center justify-center p-3 text-[#7D6E73]">
                  <ImagePlus className="w-6 h-6 mb-1" />
                  <span className="text-[11px]">พื้นที่รูปคู่บ่าวสาว</span>
                </div>
              )}

              <h3 className={`font-display text-2xl font-semibold ${activeTemplate.accentClass}`}>
                {cardTitle}
              </h3>

              <p className="text-xs sm:text-sm text-[#4A3F43] leading-relaxed">
                {cardMessage}
              </p>

              <div className="pt-3 border-t border-[#E5DDD3] space-y-1 text-xs sm:text-sm font-medium text-[#231B1E]">
                <p>{cardDateText}</p>
                <p className="text-[#5E5256]">{cardVenueText}</p>
              </div>
            </div>
          </div>

          {/* Card Editor + Send to Shop + Email Friends/Relatives */}
          <div className="lg:col-span-7 space-y-5">
            <div className="bg-white border border-[#E8E3DC] rounded-3xl p-5 sm:p-6 shadow-sm space-y-4">
              <h3 className="font-semibold text-lg text-[#231B1E]">
                ปรับแต่งข้อความและรูปภาพในการ์ด
              </h3>

              {/* Template Picker */}
              <div>
                <label className="block text-sm font-medium text-[#231B1E] mb-2">
                  เลือกรูปแบบการ์ด
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                  {CARD_TEMPLATES.map((tpl) => (
                    <button
                      key={tpl.id}
                      type="button"
                      onClick={() => setTemplateId(tpl.id)}
                      className={`min-h-[44px] px-3 py-2 rounded-xl border text-xs font-medium text-left transition-colors ${
                        templateId === tpl.id
                          ? 'border-[#8C2D46] bg-[#8C2D46]/5 text-[#8C2D46]'
                          : 'border-[#E8E3DC] text-[#5E5256]'
                      }`}
                    >
                      {tpl.name}
                    </button>
                  ))}
                </div>
              </div>

              {/* Photo Upload */}
              <div>
                <label
                  htmlFor="card-photo-input"
                  className="block text-sm font-medium text-[#231B1E] mb-1.5"
                >
                  ใส่รูปคู่รักในการ์ด
                </label>
                <div className="flex flex-wrap items-center gap-3">
                  <label
                    htmlFor="card-photo-input"
                    className="min-h-[44px] px-4 py-2 rounded-xl border border-[#8C2D46] text-[#8C2D46] bg-[#FAF6F7] hover:bg-[#F3E9EC] text-sm font-medium inline-flex items-center gap-2 cursor-pointer"
                  >
                    <ImagePlus className="w-4 h-4" />
                    <span>{photoDataUrl ? 'เปลี่ยนรูปคู่' : 'เลือกรูปจากมือถือ'}</span>
                  </label>
                  <input
                    id="card-photo-input"
                    type="file"
                    accept="image/*"
                    onChange={handlePhotoUpload}
                    className="sr-only"
                  />
                  {photoDataUrl && (
                    <button
                      type="button"
                      onClick={() => {
                        setPhotoDataUrl(null);
                        localStorage.removeItem(storageKey);
                      }}
                      className="min-h-[40px] px-3 py-1.5 text-xs text-[#6B5E62] underline"
                    >
                      ลบรูปออก
                    </button>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label htmlFor="card-title-in" className="block text-xs font-medium text-[#5E5256] mb-1">
                    ชื่อบ่าวสาวบนการ์ด
                  </label>
                  <input
                    id="card-title-in"
                    type="text"
                    maxLength={FIELD_LIMITS.CARD_TITLE_MAX}
                    value={cardTitle}
                    onChange={(e) => setCardTitle(e.target.value)}
                    className="w-full min-h-[44px] px-3.5 py-2 rounded-xl border border-[#D8D0C6] text-sm"
                  />
                </div>
                <div>
                  <label htmlFor="card-date-in" className="block text-xs font-medium text-[#5E5256] mb-1">
                    วันและเวลา
                  </label>
                  <input
                    id="card-date-in"
                    type="text"
                    maxLength={FIELD_LIMITS.CARD_DATE_MAX}
                    value={cardDateText}
                    onChange={(e) => setCardDateText(e.target.value)}
                    className="w-full min-h-[44px] px-3.5 py-2 rounded-xl border border-[#D8D0C6] text-sm"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="card-venue-in" className="block text-xs font-medium text-[#5E5256] mb-1">
                  สถานที่จัดงาน
                </label>
                <input
                  id="card-venue-in"
                  type="text"
                  maxLength={FIELD_LIMITS.CARD_VENUE_MAX}
                  value={cardVenueText}
                  onChange={(e) => setCardVenueText(e.target.value)}
                  className="w-full min-h-[44px] px-3.5 py-2 rounded-xl border border-[#D8D0C6] text-sm"
                />
              </div>

              <div>
                <label htmlFor="card-msg-in" className="block text-xs font-medium text-[#5E5256] mb-1">
                  ข้อความเชิญ
                </label>
                <textarea
                  id="card-msg-in"
                  rows={2}
                  maxLength={FIELD_LIMITS.CARD_MESSAGE_MAX}
                  value={cardMessage}
                  onChange={(e) => setCardMessage(e.target.value)}
                  className="w-full px-3.5 py-2 rounded-xl border border-[#D8D0C6] text-sm"
                />
              </div>

              {/* Send directly to Print Shop */}
              <div className="pt-3 border-t border-[#EFEAE4] space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-sm font-medium text-[#231B1E]">
                    ส่งแบบการ์ดนี้ให้ร้านพิมพ์เลย
                  </span>
                  <select
                    aria-label="เลือกร้านพิมพ์การ์ด"
                    value={selectedShop.id}
                    onChange={(e) => {
                      const found = CARD_SHOPS_CATALOG.find(
                        (s) => s.id === e.target.value
                      );
                      if (found) setSelectedShop(found);
                    }}
                    className="min-h-[40px] px-3 py-1.5 rounded-xl border border-[#D8D0C6] text-xs bg-white"
                  >
                    {CARD_SHOPS_CATALOG.map((s) => (
                      <option key={s.id} value={s.id}>
                        {s.name}
                      </option>
                    ))}
                  </select>
                </div>

                {shopSentNotice && (
                  <div className="p-3 rounded-xl bg-[#F4FBF6] border border-[#B8DEC5] text-xs sm:text-sm text-[#1F5C35] flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />
                    <span>{shopSentNotice}</span>
                  </div>
                )}

                <button
                  type="button"
                  onClick={handleSendToShop}
                  className="w-full min-h-[48px] px-5 py-3 rounded-xl bg-[#231B1E] hover:bg-[#3A2E33] text-white font-semibold text-sm flex items-center justify-center gap-2 transition-colors"
                >
                  <Store className="w-4 h-4" />
                  <span>
                    {sentToShop
                      ? `ส่งแบบให้ ${selectedShop.name} อีกครั้ง`
                      : `ส่งแบบการ์ดให้ร้าน ${selectedShop.name} เลย`}
                  </span>
                </button>
              </div>
            </div>

            {/* Email to Friends & Relatives */}
            <form
              onSubmit={handleSendEmailToGuest}
              className="bg-white border border-[#E8E3DC] rounded-3xl p-5 sm:p-6 shadow-sm space-y-3"
            >
              <div className="flex items-center gap-2">
                <Mail className="w-5 h-5 text-[#8C2D46]" />
                <h3 className="font-semibold text-base text-[#231B1E]">
                  ส่งการ์ดเชิญให้เพื่อนหรือญาติผ่านอีเมล / คัดลอกส่งแชท
                </h3>
              </div>

              <div className="flex flex-col sm:flex-row gap-2.5">
                <input
                  type="email"
                  value={guestEmail}
                  onChange={(e) => setGuestEmail(e.target.value)}
                  placeholder="กรอกอีเมลเพื่อนหรือญาติ เช่น uncle@email.com"
                  className="flex-1 min-h-[48px] px-4 py-2.5 rounded-xl border border-[#D8D0C6] text-sm"
                />
                <button
                  type="submit"
                  className="min-h-[48px] px-5 py-2.5 rounded-xl bg-[#8C2D46] hover:bg-[#742339] text-white font-semibold text-sm flex items-center justify-center gap-2 whitespace-nowrap shrink-0"
                >
                  <Send className="w-4 h-4" />
                  <span>ส่งผ่านอีเมล</span>
                </button>
              </div>

              <button
                type="button"
                onClick={handleCopyInvitation}
                className="min-h-[42px] px-4 py-2 rounded-xl bg-[#F7F5F2] hover:bg-[#EFEAE4] text-xs font-medium text-[#231B1E] inline-flex items-center gap-1.5"
              >
                {copiedInvite ? (
                  <>
                    <Check className="w-4 h-4 text-[#1F5C35]" />
                    <span>คัดลอกข้อความการ์ดเชิญแล้ว (นำไปวางส่งใน Line ได้เลย)</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4" />
                    <span>คัดลอกข้อความเชิญไปส่งทาง Line</span>
                  </>
                )}
              </button>

              {emailSentNotice && (
                <p className="text-xs text-[#8C2D46] font-medium">{emailSentNotice}</p>
              )}
            </form>
          </div>
        </div>
      )}

      {mode === 'shops' && (
        <section className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {CARD_SHOPS_CATALOG.map((shop) => {
            const isSelected = selectedShop.id === shop.id;
            return (
              <article
                key={shop.id}
                className={`bg-white rounded-3xl overflow-hidden border flex flex-col justify-between transition-all ${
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
                      fallbackVariant="favor"
                      fallbackTitle={shop.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="p-6 space-y-3">
                    <p className="text-xs text-[#6B5E62]">{shop.area}</p>
                    <h3 className="font-display text-xl font-semibold text-[#231B1E]">
                      {shop.name}
                    </h3>
                    <p className="font-semibold text-lg text-[#8C2D46] tabular-nums">
                      {shop.pricePerCard}
                    </p>
                    <p className="text-xs text-[#5E5256] tabular-nums">
                      สั่งขั้นต่ำ {shop.minOrder} ใบ
                    </p>
                    <p className="text-sm text-[#5E5256] leading-relaxed">{shop.features}</p>
                  </div>
                </div>

                <div className="px-6 pb-6 space-y-2.5">
                  <a
                    href={`tel:${shop.phone.replace(/-/g, '')}`}
                    className="min-h-[44px] w-full px-3 py-2 rounded-xl border border-[#D8D0C6] bg-[#FDFCFB] hover:bg-[#F5F1EC] text-sm font-medium text-[#231B1E] flex items-center justify-center gap-1.5 tabular-nums"
                  >
                    <Phone className="w-4 h-4 text-[#8C2D46]" />
                    <span>{shop.phone} · {shop.lineId}</span>
                  </a>

                  <button
                    type="button"
                    onClick={() => {
                      setSelectedShop(shop);
                      setMode('studio');
                    }}
                    className={`w-full min-h-[48px] px-4 py-3 rounded-xl font-semibold text-sm flex items-center justify-center gap-2 transition-colors ${
                      isSelected
                        ? 'bg-[#8C2D46] text-white'
                        : 'bg-[#F7F5F2] hover:bg-[#EFEAE4] text-[#231B1E]'
                    }`}
                  >
                    {isSelected && <Check className="w-4 h-4" />}
                    <span>{isSelected ? 'เลือกร้านนี้แล้ว' : 'เลือกร้านนี้และออกแบบการ์ด'}</span>
                  </button>
                </div>
              </article>
            );
          })}
        </section>
      )}
    </CategoryShell>
  );
}
