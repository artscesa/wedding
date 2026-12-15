export type CategoryId =
  | 'venue'
  | 'rings'
  | 'attire'
  | 'prewedding'
  | 'favors'
  | 'photoVideo'
  | 'cards'
  | 'extras';

export type WeddingTimeline =
  | '3_months'
  | '6_months'
  | '1_year'
  | 'more_than_1_year'
  | 'undecided';

export type ChecklistMap = Record<CategoryId, boolean>;

export interface CoupleProfile {
  ownerId: string;
  partner1FirstName: string;
  partner1LastName: string;
  partner2FirstName: string;
  partner2LastName: string;
  timeline: WeddingTimeline;
  targetDateLabel?: string;
  province: string;
  district: string;
  onboardingCompleted: boolean;
  checklist: ChecklistMap;
  createdAt?: unknown;
  updatedAt?: unknown;
}

export interface CategoryPlan {
  ownerId: string;
  categoryId: CategoryId;
  completed: boolean;
  selectedVendorId?: string;
  selectedVendorName?: string;
  vendorPhone?: string;
  estimatedBudget?: number;
  notes?: string;
  province?: string;
  district?: string;
  ringStyle?: string;
  favorMaxPrice?: number;
  favorQuantity?: number;
  selectedLocations?: string[];
  selectedExtras?: string[];
  cardTemplate?: string;
  cardTitle?: string;
  cardDateText?: string;
  cardVenueText?: string;
  cardMessage?: string;
  cardSentToShop?: boolean;
  updatedAt?: unknown;
}

export const FIELD_LIMITS = {
  NAME_MAX: 60,
  LABEL_MAX: 60,
  VENDOR_ID_MAX: 80,
  VENDOR_NAME_MAX: 120,
  PHONE_MAX: 40,
  NOTES_MAX: 500,
  CARD_TITLE_MAX: 120,
  CARD_DATE_MAX: 120,
  CARD_VENUE_MAX: 160,
  CARD_MESSAGE_MAX: 300,
  ARRAY_MAX: 10,
} as const;

export const TIMELINE_OPTIONS: { value: WeddingTimeline; label: string; hint: string }[] = [
  { value: '3_months', label: 'ภายใน 3 เดือน', hint: 'เร่งด่วน เน้นจองสถานที่และชุดก่อน' },
  { value: '6_months', label: 'ภายใน 6 เดือน', hint: 'กำลังดี มีเวลาเลือกชมร้านค้า' },
  { value: '1_year', label: 'ประมาณ 1 ปี', hint: 'วางแผนสบายๆ เก็บรายละเอียดครบ' },
  { value: 'more_than_1_year', label: 'มากกว่า 1 ปี', hint: 'เริ่มสำรวจไอเดียและงบประมาณ' },
  { value: 'undecided', label: 'ยังไม่กำหนดแน่นอน', hint: 'ดูข้อมูลไว้ก่อน ตัดสินใจทีหลัง' },
];

export const CATEGORY_META: {
  id: CategoryId;
  title: string;
  shortTitle: string;
  subtitle: string;
}[] = [
  {
    id: 'venue',
    title: 'การจองสถานที่',
    shortTitle: 'สถานที่',
    subtitle: 'เลือกจังหวัด เขต ดูรูป ราคา และติดต่อสถานที่',
  },
  {
    id: 'rings',
    title: 'แหวนแต่งงาน',
    shortTitle: 'แหวน',
    subtitle: 'เลือกรูปแบบ ดูราคา และระยะทางใกล้คุณ',
  },
  {
    id: 'attire',
    title: 'ชุดเจ้าบ่าวเจ้าสาว',
    shortTitle: 'ชุดแต่งงาน',
    subtitle: 'แบบชุดไทย ชุดราตรี สูท ราคา และโปรโมชั่น',
  },
  {
    id: 'prewedding',
    title: 'ถ่ายรูปพรีเวดดิ้ง',
    shortTitle: 'พรีเวดดิ้ง',
    subtitle: 'แพ็กเกจ สิ่งที่ได้รับ และสถานที่ถ่ายยอดนิยม',
  },
  {
    id: 'favors',
    title: 'ของชำร่วย',
    shortTitle: 'ของชำร่วย',
    subtitle: 'ระบุงบและจำนวน ค้นหาสินค้าพร้อมรีวิวคู่รัก',
  },
  {
    id: 'photoVideo',
    title: 'ช่างกล้องและวิดีโอ',
    shortTitle: 'ช่างภาพ',
    subtitle: 'ดูผลงาน ราคาคร่าวๆ และเบอร์ติดต่อทีมช่าง',
  },
  {
    id: 'cards',
    title: 'การ์ดแต่งงาน',
    shortTitle: 'การ์ด',
    subtitle: 'เลือกแบบร้าน หรือออกแบบใส่รูปคู่ส่งอีเมลได้เลย',
  },
  {
    id: 'extras',
    title: 'อื่นๆ และลูกเล่นในงาน',
    shortTitle: 'อื่นๆ',
    subtitle: 'ตู้อวยพรโทรศัพท์ ตู้ถ่ายรูป ตู้คีบตุ๊กตา วาดรูปสด',
  },
];
