export interface DistrictOption {
  name: string;
  lat: number;
  lng: number;
}

export interface ProvinceOption {
  name: string;
  districts: DistrictOption[];
}

export const THAILAND_LOCATIONS: ProvinceOption[] = [
  {
    name: 'กรุงเทพมหานคร',
    districts: [
      { name: 'วัฒนา', lat: 13.7336, lng: 100.5768 },
      { name: 'ปทุมวัน', lat: 13.7462, lng: 100.5347 },
      { name: 'บางรัก', lat: 13.7248, lng: 100.5236 },
      { name: 'จตุจักร', lat: 13.8161, lng: 100.5608 },
      { name: 'ลาดพร้าว', lat: 13.8037, lng: 100.6075 },
    ],
  },
  {
    name: 'นนทบุรี',
    districts: [
      { name: 'เมืองนนทบุรี', lat: 13.8591, lng: 100.5217 },
      { name: 'ปากเกร็ด', lat: 13.9125, lng: 100.4981 },
    ],
  },
  {
    name: 'เชียงใหม่',
    districts: [
      { name: 'เมืองเชียงใหม่', lat: 18.7883, lng: 98.9853 },
      { name: 'แม่ริม', lat: 18.9136, lng: 98.9447 },
    ],
  },
  {
    name: 'ชลบุรี',
    districts: [
      { name: 'บางละมุง (พัทยา)', lat: 12.9236, lng: 100.8825 },
      { name: 'เมืองชลบุรี', lat: 13.3611, lng: 100.9847 },
    ],
  },
  {
    name: 'ภูเก็ต',
    districts: [
      { name: 'เมืองภูเก็ต', lat: 7.8804, lng: 98.3923 },
      { name: 'ถลาง', lat: 8.0287, lng: 98.3347 },
    ],
  },
];

export function getCoordinates(provinceName: string, districtName: string): { lat: number; lng: number } {
  const province = THAILAND_LOCATIONS.find((p) => p.name === provinceName) ?? THAILAND_LOCATIONS[0];
  const district = province.districts.find((d) => d.name === districtName) ?? province.districts[0];
  return { lat: district.lat, lng: district.lng };
}

export function calculateDistanceKm(
  lat1: number,
  lng1: number,
  lat2: number,
  lng2: number
): number {
  const R = 6371;
  const dLat = ((lat2 - lat1) * Math.PI) / 180;
  const dLng = ((lng2 - lng1) * Math.PI) / 180;
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos((lat1 * Math.PI) / 180) *
      Math.cos((lat2 * Math.PI) / 180) *
      Math.sin(dLng / 2) *
      Math.sin(dLng / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return Math.round(R * c * 10) / 10;
}

export const GENERATED_IMAGES = {
  heroCouple: '/src/assets/images/hero_wedding_couple_1797310744771.jpg',
  venueGlasshouse: '/src/assets/images/venue_garden_glasshouse_1797310746326.jpg',
  ringsShowcase: '/src/assets/images/wedding_rings_showcase_1797310746047.jpg',
  attireBoutique: '/src/assets/images/wedding_attire_thai_gown_1797310745937.jpg',
  preweddingMountain: '/src/assets/images/prewedding_sea_mountain_1797310745474.jpg',
  favorsCrafts: '/src/assets/images/wedding_favors_crafts_1797310746521.jpg',
  onboardingAisle: '/src/assets/images/bg_onboarding_aisle_1797316279007.jpg',
  dashboardCourtyard: '/src/assets/images/bg_dashboard_courtyard_1797316279100.jpg',
  photoVideoScene: '/src/assets/images/cat_photo_video_1797316279752.jpg',
  cardsSuite: '/src/assets/images/cat_wedding_cards_1797316279843.jpg',
  extrasCorner: '/src/assets/images/cat_wedding_extras_1797316278828.jpg',
  venueSunsetBeach: '/src/assets/images/bg_venue_sunset_beach_1797316280636.jpg',
} as const;

export const CATEGORY_IMAGES = {
  venue: GENERATED_IMAGES.venueGlasshouse,
  rings: GENERATED_IMAGES.ringsShowcase,
  attire: GENERATED_IMAGES.attireBoutique,
  prewedding: GENERATED_IMAGES.preweddingMountain,
  favors: GENERATED_IMAGES.favorsCrafts,
  photoVideo: GENERATED_IMAGES.photoVideoScene,
  cards: GENERATED_IMAGES.cardsSuite,
  extras: GENERATED_IMAGES.extrasCorner,
} as const;

export const PAGE_BACKGROUNDS = {
  welcome: GENERATED_IMAGES.heroCouple,
  onboarding: GENERATED_IMAGES.onboardingAisle,
  dashboard: GENERATED_IMAGES.dashboardCourtyard,
  venue: GENERATED_IMAGES.venueSunsetBeach,
  rings: GENERATED_IMAGES.ringsShowcase,
  attire: GENERATED_IMAGES.attireBoutique,
  prewedding: GENERATED_IMAGES.preweddingMountain,
  favors: GENERATED_IMAGES.favorsCrafts,
  photoVideo: GENERATED_IMAGES.photoVideoScene,
  cards: GENERATED_IMAGES.cardsSuite,
  extras: GENERATED_IMAGES.extrasCorner,
} as const;

export interface VenueItem {
  id: string;
  name: string;
  province: string;
  district: string;
  address: string;
  capacity: string;
  priceRange: string;
  startingPrice: number;
  phone: string;
  lineId: string;
  highlights: string;
  image?: string;
  motif: 'glasshouse' | 'ballroom' | 'riverside' | 'garden';
}

export const VENUES_CATALOG: VenueItem[] = [
  {
    id: 'venue-1',
    name: 'เรือนกระจก สุขุมวิท กลาสเฮาส์ (Sukhumvit Glasshouse)',
    province: 'กรุงเทพมหานคร',
    district: 'วัฒนา',
    address: 'ซอยสุขุมวิท 49 เขตวัฒนา กรุงเทพฯ',
    capacity: '120–250 ท่าน',
    priceRange: '฿165,000 – ฿240,000',
    startingPrice: 165000,
    phone: '081-452-8890',
    lineId: '@sukhumvitglass',
    highlights: 'รวมพิธีเช้า-เลี้ยงเที่ยง ตกแต่งดอกไม้สดและอาหารบุฟเฟต์นานาชาติ พร้อมที่จอดรถ 80 คัน',
    image: GENERATED_IMAGES.venueGlasshouse,
    motif: 'glasshouse',
  },
  {
    id: 'venue-2',
    name: 'เดอะ ริเวอร์ ไซด์ พาวิลเลียน (The Riverside Pavilion)',
    province: 'กรุงเทพมหานคร',
    district: 'บางรัก',
    address: 'ถนนเจริญกรุง เขตบางรัก กรุงเทพฯ',
    capacity: '150–400 ท่าน',
    priceRange: '฿220,000 – ฿380,000',
    startingPrice: 220000,
    phone: '02-630-5511',
    lineId: '@riversidewedding',
    highlights: 'ห้องบอลรูมวิวแม่น้ำเจ้าพระยา เพดานสูง 7 เมตร มีแพ็กเกจโต๊ะจีนและค็อกเทล',
    image: GENERATED_IMAGES.dashboardCourtyard,
    motif: 'riverside',
  },
  {
    id: 'venue-3',
    name: 'ปทุมวัน ออคิด บอลรูม (Pathumwan Orchid)',
    province: 'กรุงเทพมหานคร',
    district: 'ปทุมวัน',
    address: 'ถนนพญาไท เขตปทุมวัน กรุงเทพฯ (ติด BTS)',
    capacity: '200–500 ท่าน',
    priceRange: '฿250,000 – ฿450,000',
    startingPrice: 250000,
    phone: '02-216-3700',
    lineId: '@pathumwanwedding',
    highlights: 'เดินทางสะดวกติดรถไฟฟ้า ห้องจัดเลี้ยงหรูหรา แถมห้องพักบ่าวสาวคืนวันงาน',
    image: GENERATED_IMAGES.onboardingAisle,
    motif: 'ballroom',
  },
  {
    id: 'venue-4',
    name: 'การ์เดน วิลล่า ลาดพร้าว (Garden Villa 71)',
    province: 'กรุงเทพมหานคร',
    district: 'ลาดพร้าว',
    address: 'ซอยนาคนิวาส ลาดพร้าว กรุงเทพฯ',
    capacity: '80–180 ท่าน',
    priceRange: '฿98,000 – ฿160,000',
    startingPrice: 98000,
    phone: '089-774-2300',
    lineId: '@gardenvilla71',
    highlights: 'บรรยากาศบ้านในสวนอบอุ่น เหมาะกับงานหมั้นพิธีไทยและงานเลี้ยงขนาดอบอุ่น',
    image: GENERATED_IMAGES.venueGlasshouse,
    motif: 'garden',
  },
  {
    id: 'venue-5',
    name: 'บ้านสวนจตุจักร เอเทรียม (Chatuchak Atrium)',
    province: 'กรุงเทพมหานคร',
    district: 'จตุจักร',
    address: 'ถนนพหลโยธิน เขตจตุจักร กรุงเทพฯ',
    capacity: '100–220 ท่าน',
    priceRange: '฿135,000 – ฿210,000',
    startingPrice: 135000,
    phone: '086-312-9940',
    lineId: '@chatuchakatrium',
    highlights: 'โถงกระจกโปร่งสบาย พร้อมทีมรันคิวงานเช้า-เที่ยงครบวงจร',
    image: GENERATED_IMAGES.venueGlasshouse,
    motif: 'glasshouse',
  },
  {
    id: 'venue-6',
    name: 'เรือนไทยริมน้ำ นนทบุรี (Chaophraya Heritage)',
    province: 'นนทบุรี',
    district: 'เมืองนนทบุรี',
    address: 'ถนนพิบูลสงคราม เมืองนนทบุรี',
    capacity: '100–280 ท่าน',
    priceRange: '฿89,000 – ฿155,000',
    startingPrice: 89000,
    phone: '081-902-4412',
    lineId: '@nonthaburiheritage',
    highlights: 'เรือนไทยไม้สักแท้ติดริมน้ำ รวมชุดขันหมาก พิธีสงฆ์ และอาหารไทยชาววัง',
    image: GENERATED_IMAGES.dashboardCourtyard,
    motif: 'riverside',
  },
  {
    id: 'venue-7',
    name: 'แจ้งวัฒนะ ฮอลล์ แอนด์ การ์เดน (Parkview Pakkret)',
    province: 'นนทบุรี',
    district: 'ปากเกร็ด',
    address: 'ถนนแจ้งวัฒนะ ปากเกร็ด นนทบุรี',
    capacity: '180–380 ท่าน',
    priceRange: '฿145,000 – ฿260,000',
    startingPrice: 145000,
    phone: '02-583-9111',
    lineId: '@parkviewpakkret',
    highlights: 'ที่จอดรถกว้างขวางกว่า 200 คัน ญาติผู้ใหญ่เดินทางสะดวก มีห้องรับรองส่วนตัว',
    image: GENERATED_IMAGES.onboardingAisle,
    motif: 'ballroom',
  },
  {
    id: 'venue-8',
    name: 'ล้านนา โบทานิคอล คอร์ทยาร์ด (Lanna Courtyard)',
    province: 'เชียงใหม่',
    district: 'เมืองเชียงใหม่',
    address: 'ถนนนิมมานเหมินท์ เมืองเชียงใหม่',
    capacity: '80–200 ท่าน',
    priceRange: '฿110,000 – ฿190,000',
    startingPrice: 110000,
    phone: '053-224-890',
    lineId: '@lannacourtyard',
    highlights: 'ผสมผสานสถาปัตยกรรมล้านนากับสวนสวยกลางเมือง พร้อมดนตรีพื้นเมืองร่วมสมัย',
    image: GENERATED_IMAGES.venueGlasshouse,
    motif: 'garden',
  },
  {
    id: 'venue-9',
    name: 'ม่อนแจ่ม ฮิลล์ไซด์ พาวิลเลียน (Mae Rim Hills)',
    province: 'เชียงใหม่',
    district: 'แม่ริม',
    address: 'อำเภอแม่ริม เชียงใหม่',
    capacity: '60–160 ท่าน',
    priceRange: '฿128,000 – ฿220,000',
    startingPrice: 128000,
    phone: '084-612-7733',
    lineId: '@maerimhills',
    highlights: 'จัดงานกลางแจ้งวิวภูเขาและสายหมอก อากาศเย็นสบายตลอดปี',
    image: GENERATED_IMAGES.preweddingMountain,
    motif: 'garden',
  },
  {
    id: 'venue-10',
    name: 'โอเชียน บรีซ พัทยา (Ocean Breeze Beachfront)',
    province: 'ชลบุรี',
    district: 'บางละมุง (พัทยา)',
    address: 'นาจอมเทียน บางละมุง ชลบุรี',
    capacity: '100–260 ท่าน',
    priceRange: '฿175,000 – ฿295,000',
    startingPrice: 175000,
    phone: '038-255-700',
    lineId: '@oceanbreezewed',
    highlights: 'ซุ้มดอกไม้ริมหาดส่วนตัว ชมพระอาทิตย์ตกยามเย็น พร้อม After Party ริมสระ',
    image: GENERATED_IMAGES.venueSunsetBeach,
    motif: 'riverside',
  },
  {
    id: 'venue-11',
    name: 'บางแสน เบย์วิว ฮอลล์ (Bangsaen Bayview)',
    province: 'ชลบุรี',
    district: 'เมืองชลบุรี',
    address: 'ถนนเลียบชายหาดบางแสน เมืองชลบุรี',
    capacity: '150–320 ท่าน',
    priceRange: '฿115,000 – ฿195,000',
    startingPrice: 115000,
    phone: '038-381-445',
    lineId: '@bangsaenbayview',
    highlights: 'ห้องจัดเลี้ยงติดทะเล เดินทางจากกรุงเทพฯ เพียง 1 ชั่วโมง อาหารทะเลสดใหม่',
    image: GENERATED_IMAGES.venueSunsetBeach,
    motif: 'ballroom',
  },
  {
    id: 'venue-12',
    name: 'อันดามัน ซันเซ็ต วิลล่า (Andaman Sunset)',
    province: 'ภูเก็ต',
    district: 'ถลาง',
    address: 'หาดลายัน อำเภอถลาง ภูเก็ต',
    capacity: '60–150 ท่าน',
    priceRange: '฿210,000 – ฿360,000',
    startingPrice: 210000,
    phone: '076-318-220',
    lineId: '@andamansunset',
    highlights: 'วิลล่าส่วนตัวริมทะเลอันดามัน เหมาะสำหรับงานแต่งงานสุดโรแมนติก',
    image: GENERATED_IMAGES.venueSunsetBeach,
    motif: 'riverside',
  },
];

export type RingStyleId = 'solitaire' | 'classic_band' | 'eternity' | 'minimal_pair';

export const RING_STYLES: { id: RingStyleId; label: string; description: string }[] = [
  { id: 'solitaire', label: 'เพชรชูเม็ดเดี่ยว (Solitaire)', description: 'คลาสสิกตลอดกาล ชูความโดดเด่นของเพชรกลาง' },
  { id: 'classic_band', label: 'แหวนเกลี้ยงเรียบหรู (Classic Band)', description: 'สวมใส่สบายทุกวัน สลักชื่อคู่รักด้านในได้' },
  { id: 'eternity', label: 'เพชรเรียงรอบวง (Eternity)', description: 'ประกายเพชรเรียงสวยรอบตัวเรือน ทองคำขาวหรือพิงค์โกลด์' },
  { id: 'minimal_pair', label: 'แหวนคู่ดีไซน์มินิมอล (Minimal Pair)', description: 'ออกแบบเข้าคู่บ่าวสาว เรียบง่ายทันสมัย' },
];

export interface RingShopItem {
  id: string;
  name: string;
  province: string;
  district: string;
  address: string;
  lat: number;
  lng: number;
  phone: string;
  lineId: string;
  warranty: string;
  pricesByStyle: Record<RingStyleId, number>;
  image?: string;
}

export const RING_SHOPS_CATALOG: RingShopItem[] = [
  {
    id: 'ring-1',
    name: 'ออโรร่า เจมส์ สยาม (Aurora Gems Siam)',
    province: 'กรุงเทพมหานคร',
    district: 'ปทุมวัน',
    address: 'สยามสแควร์ ซอย 2 เขตปทุมวัน กรุงเทพฯ',
    lat: 13.7453,
    lng: 100.5331,
    phone: '02-658-4410',
    lineId: '@auroragems',
    warranty: 'ใบรับรอง GIA · ล้างฟรีตลอดชีพ · ปรับไซส์ฟรี 1 ครั้ง',
    pricesByStyle: {
      solitaire: 48900,
      classic_band: 24500,
      eternity: 39900,
      minimal_pair: 32900,
    },
    image: GENERATED_IMAGES.ringsShowcase,
  },
  {
    id: 'ring-2',
    name: 'บ้านเพชรสีลม (Silom Diamond Atelier)',
    province: 'กรุงเทพมหานคร',
    district: 'บางรัก',
    address: 'ถนนสีลม เขตบางรัก กรุงเทพฯ',
    lat: 13.7265,
    lng: 100.5282,
    phone: '02-234-8900',
    lineId: '@silomdiamond',
    warranty: 'เพชรแท้ใบเซอร์ HRD/GIA · สลักเลเซอร์ชื่อฟรี',
    pricesByStyle: {
      solitaire: 42000,
      classic_band: 19800,
      eternity: 34500,
      minimal_pair: 28500,
    },
    image: GENERATED_IMAGES.ringsShowcase,
  },
  {
    id: 'ring-3',
    name: 'ทองหล่อ จิวเวลรี่ คราฟต์ (Thonglor Craft)',
    province: 'กรุงเทพมหานคร',
    district: 'วัฒนา',
    address: 'ทองหล่อ ซอย 13 เขตวัฒนา กรุงเทพฯ',
    lat: 13.7359,
    lng: 100.5819,
    phone: '081-822-6611',
    lineId: '@thonglorcraft',
    warranty: 'สั่งทำตามงบประมาณคู่รัก · ทองแท้ 18K / Platinum',
    pricesByStyle: {
      solitaire: 52000,
      classic_band: 26900,
      eternity: 41500,
      minimal_pair: 35000,
    },
    image: GENERATED_IMAGES.ringsShowcase,
  },
  {
    id: 'ring-4',
    name: 'เซ็นทรัลพลาซา แจ้งวัฒนะ ไฟน์จิวเวลรี่',
    province: 'นนทบุรี',
    district: 'ปากเกร็ด',
    address: 'ถนนแจ้งวัฒนะ ปากเกร็ด นนทบุรี',
    lat: 13.9038,
    lng: 100.5282,
    phone: '02-835-3200',
    lineId: '@nonthaburijewels',
    warranty: 'ผ่อน 0% 10 เดือน · รับประกันตัวเรือนตลอดอายุ',
    pricesByStyle: {
      solitaire: 39500,
      classic_band: 18500,
      eternity: 31900,
      minimal_pair: 25900,
    },
    image: GENERATED_IMAGES.ringsShowcase,
  },
  {
    id: 'ring-5',
    name: 'นิมมาน ไดมอนด์ เชียงใหม่ (Nimman Diamond)',
    province: 'เชียงใหม่',
    district: 'เมืองเชียงใหม่',
    address: 'ถนนนิมมานเหมินท์ ซอย 9 เมืองเชียงใหม่',
    lat: 18.7972,
    lng: 98.9675,
    phone: '053-211-909',
    lineId: '@nimmandiamond',
    warranty: 'บริการวัดไซส์ถึงบ้านในเชียงใหม่ · ใบเซอร์ GIA',
    pricesByStyle: {
      solitaire: 41000,
      classic_band: 19000,
      eternity: 32500,
      minimal_pair: 26800,
    },
    image: GENERATED_IMAGES.ringsShowcase,
  },
  {
    id: 'ring-6',
    name: 'พัทยา พรีเมียร์ เจมส์ (Pattaya Premier Gems)',
    province: 'ชลบุรี',
    district: 'บางละมุง (พัทยา)',
    address: 'พัทยากลาง บางละมุง ชลบุรี',
    lat: 12.9355,
    lng: 100.8911,
    phone: '038-422-710',
    lineId: '@pattayagems',
    warranty: 'กล่องแหวนกำมะหยี่คู่ · สลักชื่อฟรี 2 วง',
    pricesByStyle: {
      solitaire: 43500,
      classic_band: 21000,
      eternity: 35000,
      minimal_pair: 29000,
    },
    image: GENERATED_IMAGES.ringsShowcase,
  },
];

export interface AttireShopItem {
  id: string;
  name: string;
  area: string;
  styles: string[];
  priceRange: string;
  startingPrice: number;
  promotion: string;
  phone: string;
  lineId: string;
  image?: string;
}

export const ATTIRE_SHOPS_CATALOG: AttireShopItem[] = [
  {
    id: 'attire-1',
    name: 'ห้องเสื้อวนัช กูตูร์ (Vanus Bridal Studio)',
    area: 'ลาดพร้าว · กรุงเทพฯ',
    styles: ['ชุดไทยศิวาลัย/จักรพรรดิ', 'ชุดราตรีเจ้าสาวทรงบอลกาวน์', 'ชุดสูทเจ้าบ่าวสั่งตัด'],
    priceRange: '฿25,900 – ฿59,000',
    startingPrice: 25900,
    promotion: 'จองแพ็กเกจคู่บ่าวสาว 4 ชุด (เช้า+เย็น) ลดทันที 20% แถมเครื่องประดับไทยครบชุด',
    phone: '081-634-7788',
    lineId: '@vanusbridal',
    image: GENERATED_IMAGES.attireBoutique,
  },
  {
    id: 'attire-2',
    name: 'มิลาน มินิมอล ไบรดัล (Milan Minimal Bridal)',
    area: 'ทองหล่อ · กรุงเทพฯ',
    styles: ['ชุดเจ้าสาวซาตินมินิมอล', 'ชุดอาฟเตอร์ปาร์ตี้', 'สูททักซิโดเจ้าบ่าว'],
    priceRange: '฿19,500 – ฿45,000',
    startingPrice: 19500,
    promotion: 'ทดลองชุดฟรี 3 ชุด · ฟรีบริการแก้ไซส์พอดีตัวก่อนวันงาน 7 วัน',
    phone: '089-440-1212',
    lineId: '@milanminimal',
    image: GENERATED_IMAGES.attireBoutique,
  },
  {
    id: 'attire-3',
    name: 'เรือนผ้าไหมไท่ (Thai Silk Wedding House)',
    area: 'เมืองนนทบุรี · นนทบุรี',
    styles: ['ชุดไทยประยุกต์', 'ชุดไทยบรมพิมาน', 'เสื้อราชปะแตน & โจงกระเบน'],
    priceRange: '฿12,900 – ฿28,000',
    startingPrice: 12900,
    promotion: 'แพ็กเกจชุดพิธีเช้า 2 ท่าน เริ่มต้น 12,900 บาท พร้อมพวงมาลัยบ่าวสาว',
    phone: '085-119-5500',
    lineId: '@thaisilkhouse',
    image: GENERATED_IMAGES.attireBoutique,
  },
  {
    id: 'attire-4',
    name: 'เดอะ ซูท เทเลอร์ (The Suit Tailor & Bride)',
    area: 'ปทุมวัน · กรุงเทพฯ',
    styles: ['สูทเจ้าบ่าวอิตาเลียนวูล', 'ชุดเจ้าสาวทรงเอไลน์', 'รองเท้าเจ้าบ่าวหนังแท้'],
    priceRange: '฿18,000 – ฿39,000',
    startingPrice: 18000,
    promotion: 'ตัดสูทเจ้าบ่าว 1 ชุด แถมเชิ้ตสั่งตัด + เนคไทผ้าไหมฟรี',
    phone: '02-611-7890',
    lineId: '@thesuittailor',
    image: GENERATED_IMAGES.attireBoutique,
  },
];

export interface PreWeddingPackageItem {
  id: string;
  studioName: string;
  area: string;
  price: number;
  includes: string[];
  phone: string;
  lineId: string;
}

export const PREWEDDING_PACKAGES: PreWeddingPackageItem[] = [
  {
    id: 'pw-1',
    studioName: 'ซันเดย์ สตูดิโอ พรีเวดดิ้ง (Sunday Studio)',
    area: 'กรุงเทพฯ และออกกองต่างจังหวัด',
    price: 18900,
    includes: [
      'ถ่ายภาพไม่จำกัดช็อต ส่งไฟล์ปรับสีครบทุกใบ',
      'แต่งหน้าทำผมบ่าวสาว 2 ลุค พร้อมช่างดูแลตลอดวัน',
      'ชุดถ่ายพรีเวดดิ้ง 3 ชุด (ชุดราตรี + ชุดลำลอง)',
      'ภาพรีทัชละเอียด 30 ภาพ + กรอบรูปขนาด 20×30 นิ้ว 1 กรอบ',
    ],
    phone: '082-901-3344',
    lineId: '@sundayprewed',
  },
  {
    id: 'pw-2',
    studioName: 'นอร์ธเทิร์น ฟิล์ม สตูดิโอ (Northern Film)',
    area: 'เชียงใหม่ & ภาคเหนือ',
    price: 24500,
    includes: [
      'ช่างภาพสายแคนดิด + กล้องฟิล์ม 2 ม้วน',
      'แต่งหน้าทำผม 2 ลุค + ช่อดอกไม้สดสำหรับถ่ายรูป',
      'ชุดเจ้าสาวสไตล์มินิมอล 2 ชุด + สูทเจ้าบ่าว 2 ชุด',
      'อัลบั้ม LCD ขนาด 8×12 นิ้ว จำนวน 20 หน้า',
    ],
    phone: '089-551-2209',
    lineId: '@northernfilm',
  },
  {
    id: 'pw-3',
    studioName: 'ซีบรีซ พรีเวดดิ้ง (Sea Breeze Studio)',
    area: 'ชลบุรี · พัทยา · หัวหิน',
    price: 15900,
    includes: [
      'ถ่ายภาพริมทะเล 1 วันเต็ม (ช่วงเช้า-พระอาทิตย์ตก)',
      'ส่งไฟล์ภาพทั้งหมดผ่าน Google Drive ภายใน 7 วัน',
      'รีทัช 25 ภาพ + มินิสไลด์วิดีโอเปิดในงานแต่งฟรี',
    ],
    phone: '086-772-1900',
    lineId: '@seabreezeprewed',
  },
];

export interface PreWeddingLocationItem {
  id: string;
  name: string;
  provinceLabel: string;
  vibe: string;
  bestTime: string;
  image?: string;
  sceneTheme: 'mountain' | 'beach' | 'studio' | 'garden' | 'oldtown' | 'cafe';
}

export const PREWEDDING_LOCATIONS: PreWeddingLocationItem[] = [
  {
    id: 'loc-mountain',
    name: 'ดอยหลวงเชียงดาว / ม่อนแจ่ม',
    provinceLabel: 'เชียงใหม่',
    vibe: 'วิวภูเขา สายหมอก และแสงอาทิตย์ยามเช้าสุดโรแมนติก',
    bestTime: '06:00 – 09:00 น.',
    image: GENERATED_IMAGES.preweddingMountain,
    sceneTheme: 'mountain',
  },
  {
    id: 'loc-beach',
    name: 'หาดบางแสน / หาดนาจอมเทียน',
    provinceLabel: 'ชลบุรี · พัทยา',
    vibe: 'ริมทะเลลมเย็น หาดทรายขาว และแสงสีทองยามเย็น',
    bestTime: '16:30 – 18:15 น.',
    image: GENERATED_IMAGES.venueSunsetBeach,
    sceneTheme: 'beach',
  },
  {
    id: 'loc-garden',
    name: 'สวนวชิรเบญจทัศ (สวนรถไฟ) / สวนหลวง ร.9',
    provinceLabel: 'กรุงเทพมหานคร',
    vibe: 'ต้นไม้ใหญ่ สนามหญ้าสีเขียว บรรยากาศเป็นธรรมชาติในเมือง',
    bestTime: '07:00 – 09:30 น.',
    image: GENERATED_IMAGES.heroCouple,
    sceneTheme: 'garden',
  },
  {
    id: 'loc-oldtown',
    name: 'ย่านเจริญกรุง – ทรงวาด – พระนคร',
    provinceLabel: 'กรุงเทพมหานคร',
    vibe: 'ตึกเก่าคลาสสิก สตรีทอาร์ต วินเทจมีเอกลักษณ์',
    bestTime: '15:30 – 17:30 น.',
    image: GENERATED_IMAGES.photoVideoScene,
    sceneTheme: 'oldtown',
  },
  {
    id: 'loc-studio',
    name: 'สตูดิโอมินิมอลแสงธรรมชาติ (ลาดพร้าว/เอกมัย)',
    provinceLabel: 'กรุงเทพมหานคร',
    vibe: 'ไม่ร้อน ไม่เปียกฝน ควบคุมแสงสวยสไตล์เกาหลี',
    bestTime: 'ได้ตลอดทั้งวัน',
    image: GENERATED_IMAGES.attireBoutique,
    sceneTheme: 'studio',
  },
  {
    id: 'loc-cafe',
    name: 'เขาใหญ่ สวนสไตล์ยุโรป',
    provinceLabel: 'นครราชสีมา',
    vibe: 'ปราสาทหิน ทุ่งดอกไม้ และทิวเขาเหมือนอยู่ต่างประเทศ',
    bestTime: '16:00 – 18:00 น.',
    image: GENERATED_IMAGES.onboardingAisle,
    sceneTheme: 'cafe',
  },
];

export interface FavorProductItem {
  id: string;
  name: string;
  shopName: string;
  pricePerPiece: number;
  minOrder: number;
  leadTimeDays: number;
  phone: string;
  lineId: string;
  rating: number;
  reviewCount: number;
  reviewQuote: string;
  reviewerName: string;
  image?: string;
  itemType: 'honey' | 'coaster' | 'candle' | 'tea' | 'bag' | 'sachet';
}

export const FAVORS_CATALOG: FavorProductItem[] = [
  {
    id: 'favor-1',
    name: 'น้ำผึ้งดอกไม้ป่าขวดแก้ว ผูกโบว์ผ้าลินิน',
    shopName: 'บ้านน้ำผึ้งหวาน (Sweet Honey Favor)',
    pricePerPiece: 29,
    minOrder: 100,
    leadTimeDays: 14,
    phone: '081-490-3321',
    lineId: '@sweethoneyfavor',
    rating: 4.9,
    reviewCount: 142,
    reviewQuote: 'แขกผู้ใหญ่ชมทุกโต๊ะเลยค่ะ แพ็กเกจเรียบหรู ป้ายชื่อบ่าวสาวพิมพ์คมชัดมาก',
    reviewerName: 'คุณพลอย & คุณก้อง (สั่ง 300 ชิ้น)',
    image: GENERATED_IMAGES.favorsCrafts,
    itemType: 'honey',
  },
  {
    id: 'favor-2',
    name: 'ที่รองแก้วเซรามิกเพ้นท์ลายดอกไม้',
    shopName: 'คราฟต์สโตน สตูดิโอ (CraftStone)',
    pricePerPiece: 45,
    minOrder: 100,
    leadTimeDays: 21,
    phone: '089-221-8840',
    lineId: '@craftstonefavor',
    rating: 4.8,
    reviewCount: 96,
    reviewQuote: 'ใช้งานได้จริง แขกหยิบกลับบ้านหมดเกลี้ยง ร้านห่อกันกระแทกมาอย่างดี',
    reviewerName: 'คุณเมย์ & คุณต้น (สั่ง 250 ชิ้น)',
    image: GENERATED_IMAGES.favorsCrafts,
    itemType: 'coaster',
  },
  {
    id: 'favor-3',
    name: 'เทียนหอมไขถั่วเหลืองกลิ่นดอกมะลิ-วานิลลา',
    shopName: 'กลิ่นหอม อโรมา (Klinhom Aroma)',
    pricePerPiece: 58,
    minOrder: 80,
    leadTimeDays: 14,
    phone: '086-554-7100',
    lineId: '@klinhomaroma',
    rating: 4.9,
    reviewCount: 118,
    reviewQuote: 'กลิ่นหอมละมุนไม่ฉุน เปิดงานมาหอมมาก ร้านส่งตัวอย่างให้ดมก่อนสั่งด้วยค่ะ',
    reviewerName: 'คุณนุ่น & คุณภูมิ (สั่ง 200 ชิ้น)',
    image: GENERATED_IMAGES.favorsCrafts,
    itemType: 'candle',
  },
  {
    id: 'favor-4',
    name: 'กระเป๋าผ้าแคนวาสมินิมอล สกรีนโลโก้บ่าวสาว',
    shopName: 'ถุงผ้าคู่รัก (Couple Bag Print)',
    pricePerPiece: 22,
    minOrder: 100,
    leadTimeDays: 10,
    phone: '084-332-9910',
    lineId: '@couplebagprint',
    rating: 4.7,
    reviewCount: 205,
    reviewQuote: 'ราคาประหยัด ผ้าหนาเกินราคา แขกเอาไปใส่ของต่อได้จริง คุ้มมากๆ ครับ',
    reviewerName: 'คุณบอย & คุณแพร (สั่ง 500 ชิ้น)',
    image: GENERATED_IMAGES.favorsCrafts,
    itemType: 'bag',
  },
  {
    id: 'favor-5',
    name: 'ชาสมุนไพรออร์แกนิกในตลับดีบุกสีทอง',
    shopName: 'ทีไทม์ กิฟต์ (TeaTime Gift)',
    pricePerPiece: 38,
    minOrder: 100,
    leadTimeDays: 14,
    phone: '085-780-1122',
    lineId: '@teatimegift',
    rating: 4.8,
    reviewCount: 84,
    reviewQuote: 'ตลับสวยดูแพงมาก แม่เจ้าบ่าวชอบสุดๆ ส่งตรงเวลาไม่เลทเลยค่ะ',
    reviewerName: 'คุณมายด์ & คุณเจ (สั่ง 350 ชิ้น)',
    image: GENERATED_IMAGES.favorsCrafts,
    itemType: 'tea',
  },
  {
    id: 'favor-6',
    name: 'ถุงบุหงาหอมสมุนไพรไทย พร้อมแท็กชื่อคู่รัก',
    shopName: 'หอมไทย แฮนด์เมด (HomThai Craft)',
    pricePerPiece: 18,
    minOrder: 100,
    leadTimeDays: 7,
    phone: '087-990-4455',
    lineId: '@homthaicraft',
    rating: 4.8,
    reviewCount: 163,
    reviewQuote: 'งานด่วนก็ทำทัน ราคาเบาๆ แต่ดูเรียบร้อยเหมาะกับงานหมั้นพิธีเช้ามากค่ะ',
    reviewerName: 'คุณอ้อม & คุณตั้ม (สั่ง 400 ชิ้น)',
    image: GENERATED_IMAGES.favorsCrafts,
    itemType: 'sachet',
  },
];

export type PhotoTeamType = 'all' | 'photo' | 'video' | 'combo';

export interface PhotoVideoTeamItem {
  id: string;
  teamName: string;
  category: 'photo' | 'video' | 'combo';
  categoryLabel: string;
  baseArea: string;
  price: number;
  deliverables: string;
  portfolioHighlights: string[];
  phone: string;
  lineId: string;
  image: string;
}

export const PHOTO_VIDEO_CATALOG: PhotoVideoTeamItem[] = [
  {
    id: 'pv-1',
    teamName: 'เมมโมรี่ เฟรม (Memory Frame Team)',
    category: 'combo',
    categoryLabel: 'ทีมคู่ ภาพนิ่ง + วิดีโอ Cinema',
    baseArea: 'กรุงเทพฯ และปริมณฑล (ไม่คิดค่าเดินทาง)',
    price: 28900,
    deliverables: 'ช่างภาพ 2 คน + ช่างวิดีโอ Cinema 2 คน · คิวงานเช้า-เที่ยง · ส่งงานครบภายใน 14 วัน',
    portfolioHighlights: [
      'โทนสีอบอุ่นละมุนเป็นธรรมชาติ เก็บอารมณ์ครอบครัวครบถ้วน',
      'วิดีโอไฮไลท์ความยาว 4–5 นาที ตัดต่อเร็วพร้อมแชร์',
      'ถ่ายงานโรงแรมและงานในสวนมาแล้วกว่า 320 คู่',
    ],
    phone: '081-776-5432',
    lineId: '@memoryframeteam',
    image: GENERATED_IMAGES.photoVideoScene,
  },
  {
    id: 'pv-2',
    teamName: 'คุณเอก แคนดิด โฟโต้ (Ake Candid)',
    category: 'photo',
    categoryLabel: 'ช่างภาพนิ่งแคนดิด',
    baseArea: 'กรุงเทพฯ · นนทบุรี · ชลบุรี',
    price: 14500,
    deliverables: 'ช่างภาพหลัก 1 คน + ผู้ช่วยจัดแสง 1 คน · ถ่ายไม่จำกัดรูป · ส่งงาน 7 วัน',
    portfolioHighlights: [
      'เน้นภาพจังหวะยิ้ม หัวเราะ และโมเมนต์ซึ้งใจที่ไม่ต้องเกร็งโพส',
      'บรีฟง่าย ใจเย็น แนะนำท่าทางให้คู่ที่ไม่ถนัดถ่ายรูป',
      'มีไฟล์ภาพเร่งด่วน 30 รูปส่งให้ลงโซเชียลในคืนวันงาน',
    ],
    phone: '089-123-8877',
    lineId: '@akecandid',
    image: GENERATED_IMAGES.heroCouple,
  },
  {
    id: 'pv-3',
    teamName: 'เลิฟสตอรี่ ซินีม่า (LoveStory Cinema)',
    category: 'video',
    categoryLabel: 'ทีมวิดีโองานแต่ง Cinema',
    baseArea: 'ทั่วประเทศไทย',
    price: 16900,
    deliverables: 'กล้อง 4K 2 ตัว + บันทึกเสียงคำอวยพรคมชัด + Same-Day Edit เปิดในงานได้',
    portfolioHighlights: [
      'เก็บเสียงคำกล่าวขอบคุณและเสียงอวยพรผู้ใหญ่ชัดเจน',
      'มีโดรนถ่ายมุมสูงสำหรับงานกลางแจ้งและริมทะเล',
      'ส่งไฟล์เต็มความยาวงานพิธี + คลิปสั้นสำหรับ Reels/TikTok',
    ],
    phone: '086-455-9011',
    lineId: '@lovestorycinema',
    image: GENERATED_IMAGES.dashboardCourtyard,
  },
  {
    id: 'pv-4',
    teamName: 'วันเดย์ เว็ดดิ้ง โปรดักชัน (OneDay Production)',
    category: 'combo',
    categoryLabel: 'ทีมคู่ ภาพนิ่ง + วิดีโอครบเซ็ต',
    baseArea: 'เชียงใหม่ · เชียงราย · กรุงเทพฯ',
    price: 22500,
    deliverables: 'ช่างภาพ 2 คน + วิดีโอ 1 คน · พิธีหมั้นเช้า + เลี้ยงฉลองกลางวัน/เย็น',
    portfolioHighlights: [
      'เชี่ยวชาญคิวพิธีไทย-จีน รู้ลำดับขั้นตอน ช่วยเตือนจังหวะบ่าวสาว',
      'ปรับโทนสีสว่างใส ดูสบายตา',
      'รับประกันส่งงานตรงเวลา 100%',
    ],
    phone: '084-889-2311',
    lineId: '@onedaywedding',
    image: GENERATED_IMAGES.preweddingMountain,
  },
];

export interface CardShopItem {
  id: string;
  name: string;
  area: string;
  pricePerCard: string;
  minOrder: number;
  features: string;
  phone: string;
  lineId: string;
  image: string;
}

export const CARD_SHOPS_CATALOG: CardShopItem[] = [
  {
    id: 'card-shop-1',
    name: 'โรงพิมพ์การ์ดรัก (CardRak Print Studio)',
    area: 'บางรัก · กรุงเทพฯ (ส่งทั่วไทย)',
    pricePerCard: '฿12 – ฿24 / ใบ (รวมซอง)',
    minOrder: 100,
    features: 'กระดาษการ์ดอาร์ต 300 แกรม ปั๊มฟอยล์ทองได้ ส่งแบบออนไลน์ปุ๊บคอนเฟิร์มคิวพิมพ์ทันที',
    phone: '081-223-4567',
    lineId: '@cardrakstudio',
    image: GENERATED_IMAGES.cardsSuite,
  },
  {
    id: 'card-shop-2',
    name: 'ละมุน การ์ด แอนด์ ซอง (Lamoon Press)',
    area: 'จตุจักร · กรุงเทพฯ',
    pricePerCard: '฿15 – ฿28 / ใบ (รวมซองสีพาสเทล)',
    minOrder: 100,
    features: 'พิมพ์รูปคู่รักสีคมชัด แถมฟรีไฟล์ E-Card สำหรับส่ง Line และอีเมล',
    phone: '089-665-7700',
    lineId: '@lamoonpress',
    image: GENERATED_IMAGES.cardsSuite,
  },
  {
    id: 'card-shop-3',
    name: 'สยาม เปเปอร์ คราฟต์ (Siam Paper Craft)',
    area: 'ปทุมวัน · กรุงเทพฯ',
    pricePerCard: '฿18 – ฿35 / ใบ (กระดาษฝ้าย/การ์ดมุก)',
    minOrder: 50,
    features: 'รับทำจำนวนน้อยตั้งแต่ 50 ใบ เหมาะกับงานอบอุ่นในครอบครัว',
    phone: '02-215-8832',
    lineId: '@siampapercraft',
    image: GENERATED_IMAGES.cardsSuite,
  },
];

export interface ExtraServiceItem {
  id: string;
  title: string;
  shopName: string;
  priceRange: string;
  duration: string;
  description: string;
  phone: string;
  lineId: string;
  iconType: 'phone_booth' | 'photo_booth' | 'claw' | 'painter' | 'bar' | 'dessert';
  image: string;
}

export const EXTRAS_CATALOG: ExtraServiceItem[] = [
  {
    id: 'extra-phone',
    title: 'ตู้อวยพรผ่านโทรศัพท์ (Audio Guestbook)',
    shopName: 'ฮัลโหล เว็ดดิ้ง (Hello Wedding)',
    priceRange: '฿4,900 – ฿7,500',
    duration: 'ตลอดงาน 4–6 ชั่วโมง',
    description: 'แขกยกหูโทรศัพท์วินเทจเพื่อฝากเสียงอวยพรให้บ่าวสาว เก็บไว้ฟังได้ตลอดไป พร้อมไฟล์เสียงรวมทุกคำอวยพร',
    phone: '081-334-7890',
    lineId: '@helloweddingth',
    iconType: 'phone_booth',
    image: GENERATED_IMAGES.extrasCorner,
  },
  {
    id: 'extra-photobooth',
    title: 'ตู้ถ่ายรูปหน้างาน (Photobooth)',
    shopName: 'สแนปปี้ บูธ (Snappy Booth)',
    priceRange: '฿8,900 – ฿13,900',
    duration: '4 ชั่วโมง ปริ้นท์รูปไม่อั้น',
    description: 'แขกถ่ายรูปหน้างานแล้วรับภาพปริ้นท์กลับบ้านเป็นที่ระลึกทันที ออกแบบกรอบรูปใส่ชื่อบ่าวสาวฟรี',
    phone: '089-880-1123',
    lineId: '@snappybooth',
    iconType: 'photo_booth',
    image: GENERATED_IMAGES.extrasCorner,
  },
  {
    id: 'extra-claw',
    title: 'ตู้คีบตุ๊กตางานแต่ง (Wedding Claw Machine)',
    shopName: 'ฟันนี่ เวดดิ้ง อาร์เคด (Funny Arcade)',
    priceRange: '฿7,900 – ฿12,000',
    duration: 'ตลอดงาน พร้อมตุ๊กตา 80–120 ตัว',
    description: 'เพิ่มความสนุกให้แขกทุกวัยคีบตุ๊กตาหรือของรางวัลหน้างาน แต่งป้ายชื่อบ่าวสาวบนตู้ให้เข้าธีมงาน',
    phone: '086-229-5501',
    lineId: '@funnyarcade',
    iconType: 'claw',
    image: GENERATED_IMAGES.dashboardCourtyard,
  },
  {
    id: 'extra-painter',
    title: 'ช่างวาดรูปสดในงานแต่ง (Live Wedding Painter)',
    shopName: 'อาร์ต ออน แคนวาส (Art On Canvas)',
    priceRange: '฿9,500 – ฿18,000',
    duration: '4 ชั่วโมง (วาดภาพแขกหรือภาพคู่บ่าวสาว)',
    description: 'ศิลปินวาดภาพสีน้ำสดๆ มอบให้แขกเป็นของที่ระลึก หรือวาดภาพบรรยากาศพิธีบนผืนผ้าใบขนาดใหญ่',
    phone: '084-771-3399',
    lineId: '@artoncanvas',
    iconType: 'painter',
    image: GENERATED_IMAGES.photoVideoScene,
  },
  {
    id: 'extra-bar',
    title: 'บาร์ม็อกเทล-ค็อกเทลต้อนรับ (Signature Drink Bar)',
    shopName: 'บาร์รัก โมบายบาร์ (BarRak)',
    priceRange: '฿12,000 – ฿22,000',
    duration: '4 ชั่วโมง (150–250 แก้ว)',
    description: 'เครื่องดื่มสูตรพิเศษตั้งชื่อตามชื่อบ่าวสาว มีทั้งแบบไม่มีแอลกอฮอล์สำหรับทุกวัยและซิกเนเจอร์ค็อกเทล',
    phone: '082-554-8899',
    lineId: '@barrakbar',
    iconType: 'bar',
    image: GENERATED_IMAGES.venueGlasshouse,
  },
  {
    id: 'extra-dessert',
    title: 'ซุ้มขนมไทยมงคล & ไอศกรีมโฮมเมด',
    shopName: 'หวานละมุน เคเทอริ่ง (WanLamoon)',
    priceRange: '฿6,500 – ฿11,500',
    duration: '3–4 ชั่วโมง (200 เสิร์ฟ)',
    description: 'ขนมไทยมงคล 9 อย่างและไอศกรีมกะทิสดท็อปปิ้งโบราณ แขกผู้ใหญ่และเด็กๆ ชอบมาก',
    phone: '085-660-4411',
    lineId: '@wanlamoon',
    iconType: 'dessert',
    image: GENERATED_IMAGES.favorsCrafts,
  },
];
