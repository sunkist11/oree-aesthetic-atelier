import heroAtelierImg from './assets/images/oree_hero_atelier_1797231292309.jpg';
import hydrationLinenImg from './assets/images/oree_hydration_linen_1797231294723.jpg';
import balanceWaterImg from './assets/images/oree_balance_water_1797231294822.jpg';
import manualHandsImg from './assets/images/oree_manual_hands_1797231295435.jpg';
import privateLoungeImg from './assets/images/oree_private_lounge_1797231297808.jpg';
import botanicalRitualImg from './assets/images/oree_botanical_ritual_1797231297641.jpg';

export type Language = 'KR' | 'EN';
export type ProgramCategory = 'FACE' | 'BODY' | 'WAXING';

export interface ProgramStep {
  step: string;
  title: string;
  detail: string;
}

export interface ProgramItem {
  id: string;
  number: string;
  slug: string;
  category: ProgramCategory;
  categoryLabel: string;
  titleEn: string;
  titleKo: string;
  shortDesc: string;
  shortDescEn: string;
  duration: string;
  durationEn: string;
  price: number;
  priceFormatted: string;
  image: string;
  imageAlt: string;
  overview: string;
  recommendedFor: string[];
  timeline: ProgramStep[];
  preCare: string[];
  postCare: string[];
  productNote: string;
}

export interface JournalArticle {
  slug: string;
  number: string;
  category: string;
  title: string;
  titleEn: string;
  excerpt: string;
  excerptEn: string;
  readingTime: string;
  publishedAt: string;
  reviewedAt: string;
  image: string;
  imageAlt: string;
  paragraphs: string[];
  keyTakeaways: string[];
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface PriceRow {
  category: ProgramCategory;
  categoryLabel: string;
  slug: string;
  titleKo: string;
  titleEn: string;
  duration: string;
  price: string;
  note: string;
}

export interface MembershipTier {
  name: string;
  sessions: string;
  totalPrice: string;
  perSessionNote: string;
  validity: string;
  description: string;
}

export const MEDIA = {
  heroDesktopVideo: './videos/hero-desktop.mp4',
  heroMobileVideo: './videos/hero-mobile.mp4',
  heroDesktopPoster: './videos/hero-desktop-poster.jpg',
  heroMobilePoster: './videos/hero-mobile-poster.jpg',
  ritualVideo: './videos/ritual.mp4',
  ritualPoster: './videos/ritual-poster.jpg',
  ritualSubtitleKo: './videos/ritual.ko.vtt',
  images: {
    heroAtelier: heroAtelierImg,
    hydrationLinen: hydrationLinenImg,
    balanceWater: balanceWaterImg,
    manualHands: manualHandsImg,
    privateLounge: privateLoungeImg,
    botanicalRitual: botanicalRitualImg,
  },
} as const;

export const BRAND = {
  name: 'ORÉE',
  fullName: 'ORÉE AESTHETIC ATELIER',
  nameKo: '오레 에스테틱 아틀리에',
  meaning: '프랑스어 orée — 숲의 가장자리, 빛이 처음 닿는 곳',
  slogan: 'YOUR SKIN, OUR RITUAL',
  taglineKo: '피부의 결을 가장 섬세한 손길로 가꿉니다',
  taglineEn: 'Cultivating skin texture with quiet, attentive hands',
  heroLabel: 'AESTHETIC ATELIER · SEOUL',
  businessInfo: {
    sampleLabel: 'Sample',
    companyName: '오레 에스테틱 아틀리에',
    representative: '홍길동',
    address: '서울특별시 OO구 샘플로 00, 2층',
    addressEn: '2F, 00 Sample-ro, OO-gu, Seoul (Sample)',
    phone: '02-000-0000',
    businessNumber: '000-00-00000',
    licenseNumber: '미용업(피부) 영업신고 제0000-00호',
    hours: '화 – 일 10:00 – 20:00 (마지막 예약 18:30)',
    hoursEn: 'Tue – Sun 10:00 – 20:00 (Last booking 18:30)',
    closedDays: '매주 월요일 및 법정 공휴일 휴무',
    closedDaysEn: 'Closed Mondays & Public Holidays',
    parking: '건물 지하 주차장 2시간 무료 지원 (발렛 없음 · 가상 안내)',
    transit: '지하철 샘플선 샘플역 3번 출구 도보 4분 / 숲길역 2번 출구 도보 6분',
  },
  disclaimer: {
    portfolioFooter:
      '본 사이트는 포트폴리오용 컨셉 작업이며, 실제 업체가 아닙니다. 영상은 AI로 생성한 컨셉 영상입니다.',
    individualDifference: '느낌과 만족도에는 개인차가 있습니다.',
    businessNotice:
      '오레 에스테틱 아틀리에는 공중위생관리법상 피부미용업 사업장 컨셉으로 구성되었습니다. 모든 수치, 인물, 주소, 사업자 정보는 포트폴리오용 가상 예시(Sample)입니다.',
  },
} as const;

export interface NavigationItem {
  label: string;
  to: string;
}

export const NAVIGATION: Record<Language, readonly NavigationItem[]> = {
  KR: [
    { label: '소개', to: '/about' },
    { label: '프로그램', to: '/programs' },
    { label: '요금', to: '/price' },
    { label: '저널', to: '/journal' },
    { label: '오시는 길', to: '/visit' },
  ],
  EN: [
    { label: 'ABOUT', to: '/about' },
    { label: 'PROGRAM', to: '/programs' },
    { label: 'PRICE', to: '/price' },
    { label: 'JOURNAL', to: '/journal' },
    { label: 'VISIT', to: '/visit' },
  ],
} as const;

export const NAV_ARIA: Record<
  Language,
  {
    homeLink: string;
    primaryNav: string;
    mobileDialog: string;
    mobileNav: string;
    footerNav: string;
    openMenu: string;
    closeMenu: string;
    languageGroup: string;
  }
> = {
  KR: {
    homeLink: 'ORÉE AESTHETIC ATELIER 홈으로 이동',
    primaryNav: '주 메뉴',
    mobileDialog: '모바일 전체 메뉴',
    mobileNav: '모바일 내비게이션',
    footerNav: '푸터 메뉴',
    openMenu: '전체 메뉴 열기',
    closeMenu: '메뉴 닫기',
    languageGroup: '언어 선택',
  },
  EN: {
    homeLink: 'Go to ORÉE AESTHETIC ATELIER home',
    primaryNav: 'Main navigation',
    mobileDialog: 'Mobile menu',
    mobileNav: 'Mobile navigation',
    footerNav: 'Footer navigation',
    openMenu: 'Open menu',
    closeMenu: 'Close menu',
    languageGroup: 'Language selector',
  },
};

export const HOME_COPY: Record<
  Language,
  {
    heroLabel: string;
    heroLine1: string;
    heroLine2: string;
    heroSub: string;
    scrollLabel: string;
    pauseVideo: string;
    playVideo: string;
    reserveButton: string;
    philosophyEyebrow: string;
    philosophyTitle: string;
    philosophyLines: string[];
    numbersEyebrow: string;
    numbersTitle: string;
    numbersCaption: string;
    numbers: { value: number; suffix: string; label: string; sub: string }[];
    programsEyebrow: string;
    programsTitle: string;
    programsSubtitle: string;
    viewDetail: string;
    viewAllPrograms: string;
    wayEyebrow: string;
    wayTitle: string;
    waySubtitle: string;
    ways: { number: string; titleEn: string; titleKo: string; desc: string }[];
    filmEyebrow: string;
    filmTitle: string;
    filmLabel: string;
    filmClickToPlay: string;
    filmAltParagraph: string;
    filmVttPreviewCues: string[];
    priceEyebrow: string;
    priceTitle: string;
    priceSubtitle: string;
    priceVatNote: string;
    priceAllButton: string;
    journalEyebrow: string;
    journalTitle: string;
    journalAllButton: string;
    visitEyebrow: string;
    visitTitle: string;
    visitSubtitle: string;
    visitHoursLabel: string;
    visitAddressLabel: string;
    visitClosedLabel: string;
    visitReserveButton: string;
  }
> = {
  KR: {
    heroLabel: 'AESTHETIC ATELIER · SEOUL',
    heroLine1: 'YOUR SKIN,',
    heroLine2: 'OUR RITUAL',
    heroSub: '피부의 결을 가장 섬세한 손길로 가꿉니다',
    scrollLabel: 'SCROLL',
    pauseVideo: '배경 영상 일시정지',
    playVideo: '배경 영상 재생',
    reserveButton: '예약 문의',
    philosophyEyebrow: 'PHILOSOPHY',
    philosophyTitle: 'CARE THAT TAKES ITS TIME',
    philosophyLines: [
      '빠른 변화보다, 오래 머무는 편안함을.',
      '오레는 한 분의 피부에 충분한 시간을 씁니다.',
      '관리 전 상담부터 홈케어 가이드까지,',
      '모든 과정을 정직하게 보여드립니다.',
    ],
    numbersEyebrow: 'ATELIER IN NUMBERS · SAMPLE',
    numbersTitle: '운영의 기준을 숫자로 투명하게 남깁니다',
    numbersCaption: '※ 포트폴리오용 예시 수치입니다',
    numbers: [
      { value: 4, suffix: '실', label: '1:1 프라이빗 룸', sub: '온전히 한 분만을 위한 독립 공간' },
      { value: 20, suffix: '분', label: '관리 전 상담', sub: '생활 습관과 피부 상태 분석 시간' },
      { value: 6, suffix: '종', label: '시그니처 프로그램', sub: '손으로 하는 매뉴얼 케어 구성' },
      { value: 100, suffix: '%', label: '사용 제품 성분표 공개', sub: '관리실 내 전 제품 성분 확인 가능' },
    ],
    programsEyebrow: 'SIGNATURE PROGRAM',
    programsTitle: '손의 온도로 완성하는 여섯 가지 리추얼',
    programsSubtitle: '카드를 좌우로 밀어 오레의 시그니처 프로그램을 살펴보세요.',
    viewDetail: '자세히 보기',
    viewAllPrograms: '전체 프로그램 보기',
    wayEyebrow: 'THE ORÉE WAY',
    wayTitle: '한 번의 관리가 일상의 리듬으로 이어지도록',
    waySubtitle: '오레는 세 가지 단계로 정갈하게 관리 순서를 설계합니다.',
    ways: [
      {
        number: '01',
        titleEn: 'LISTEN',
        titleKo: '상담과 피부 상태 분석',
        desc: '방문 당일의 컨디션, 계절 변화, 평소 세안 습관까지 충분히 듣고 현재 피부의 유수분과 결 상태를 차분히 살핍니다.',
      },
      {
        number: '02',
        titleEn: 'TAILOR',
        titleKo: '제품과 관리 순서 설계',
        desc: '전 제품 성분표가 공개된 화장품 중 오늘의 피부 상태에 어울리는 제형을 고르고, 손으로 하는 매뉴얼 케어의 리듬과 압력을 맞춥니다.',
      },
      {
        number: '03',
        titleEn: 'CONTINUE',
        titleKo: '집에서 이어갈 홈케어 가이드',
        desc: '관리가 끝난 뒤 집에서도 무리 없이 실천할 수 있는 세안 순서, 보습 레이어링, 일상 습관 가이드를 함께 정리해 드립니다.',
      },
    ],
    filmEyebrow: 'RITUAL FILM',
    filmTitle: '서두르지 않는 손길의 기록',
    filmLabel: 'AI로 생성한 컨셉 영상',
    filmClickToPlay: '리추얼 필름 재생하기',
    filmAltParagraph:
      '영상 대안 설명: 이른 아침 햇살이 드는 아이보리 린넨 커튼 아래, 오레 아틀리에의 프라이빗 룸이 정돈됩니다. 관리 전 이십 분의 상담으로 오늘의 피부 상태를 살피고, 성분표가 공개된 오일과 크림을 손의 온도로 데워 부드러운 매뉴얼 케어를 이어갑니다. 마지막으로 따뜻한 차와 함께 집에서 실천할 수 있는 홈케어 가이드를 건네는 장면을 담았습니다.',
    filmVttPreviewCues: [
      '숲의 가장자리에 첫 빛이 머물 듯, 오레의 하루는 고요한 숨 고르기로 시작됩니다.',
      '관리 전 이십 분의 대화 속에서 오늘의 피부 상태와 생활 리듬을 차분히 살핍니다.',
      '성분표를 모두 공개한 화장품과 따뜻한 손의 온도로, 한 분만을 위한 매뉴얼 케어를 이어갑니다.',
      '서두르지 않는 시간 끝에, 집에서도 이어갈 수 있는 홈케어 가이드를 함께 건넵니다.',
    ],
    priceEyebrow: 'PRICE PREVIEW · SAMPLE',
    priceTitle: '숨겨진 비용 없는 최종지급요금',
    priceSubtitle: '온라인에 안내된 모든 가격은 부가세가 포함된 최종지급요금이며 매장 요금표와 동일합니다.',
    priceVatNote: '부가세 포함 · 최종지급요금',
    priceAllButton: '전체 요금표 보기',
    journalEyebrow: 'JOURNAL',
    journalTitle: '피부와 일상을 위한 조용한 기록',
    journalAllButton: '저널 전체 보기',
    visitEyebrow: 'VISIT · SAMPLE',
    visitTitle: '빛이 처음 닿는 공간으로 초대합니다',
    visitSubtitle: '사전 예약제로 운영되어 프라이빗한 시간 속에서 차분한 관리를 경험하실 수 있습니다.',
    visitHoursLabel: '영업시간',
    visitAddressLabel: '위치 (Sample)',
    visitClosedLabel: '휴무일',
    visitReserveButton: '예약 문의하기',
  },
  EN: {
    heroLabel: 'AESTHETIC ATELIER · SEOUL',
    heroLine1: 'YOUR SKIN,',
    heroLine2: 'OUR RITUAL',
    heroSub: 'Cultivating skin texture with quiet, attentive hands',
    scrollLabel: 'SCROLL',
    pauseVideo: 'Pause background video',
    playVideo: 'Play background video',
    reserveButton: 'Inquire',
    philosophyEyebrow: 'PHILOSOPHY',
    philosophyTitle: 'CARE THAT TAKES ITS TIME',
    philosophyLines: [
      'Lasting calm over hurried change.',
      'ORÉE devotes unhurried time to each guest.',
      'From pre-care consultation to home-care guidance,',
      'every step is shared openly and honestly.',
    ],
    numbersEyebrow: 'ATELIER IN NUMBERS · SAMPLE',
    numbersTitle: 'Transparent operational facts, thoughtfully maintained',
    numbersCaption: '※ Illustrative portfolio figures (Sample)',
    numbers: [
      { value: 4, suffix: '', label: '1:1 Private Rooms', sub: 'Quiet individual suites for unhurried care' },
      { value: 20, suffix: ' min', label: 'Pre-Care Consultation', sub: 'Dedicated skin condition analysis & dialogue' },
      { value: 6, suffix: '', label: 'Signature Programs', sub: 'Curated manual skincare & conditioning rituals' },
      { value: 100, suffix: '%', label: 'Full Ingredient Disclosure', sub: 'Complete INCI lists open for every product used' },
    ],
    programsEyebrow: 'SIGNATURE PROGRAM',
    programsTitle: 'Six rituals shaped by attentive hand techniques',
    programsSubtitle: 'Drag or swipe across the cards to explore our signature programs.',
    viewDetail: 'View Details',
    viewAllPrograms: 'All Programs',
    wayEyebrow: 'THE ORÉE WAY',
    wayTitle: 'Extending calm atelier care into daily life',
    waySubtitle: 'Three thoughtful steps shape every visit at ORÉE.',
    ways: [
      {
        number: '01',
        titleEn: 'LISTEN',
        titleKo: 'Consultation & Skin Analysis',
        desc: 'We begin with an unhurried 20-minute dialogue covering daily rhythms, seasonal shifts, and current skin condition.',
      },
      {
        number: '02',
        titleEn: 'TAILOR',
        titleKo: 'Tailored Product & Care Order',
        desc: 'We select textures with fully disclosed ingredient lists and adjust hand-technique rhythm and pressure for the day.',
      },
      {
        number: '03',
        titleEn: 'CONTINUE',
        titleKo: 'Home Care Guidance',
        desc: 'Each session concludes with practical cleansing order, hydration layering, and gentle lifestyle notes to continue at home.',
      },
    ],
    filmEyebrow: 'RITUAL FILM',
    filmTitle: 'A quiet study of unhurried touch',
    filmLabel: 'AI-generated concept film',
    filmClickToPlay: 'Play Ritual Film',
    filmAltParagraph:
      'Text alternative: Morning sunlight filters through sheer ivory linen curtains inside a private room at ORÉE Atelier. Following a calm 20-minute consultation, fully disclosed botanical formulas are warmed by hand for a gentle manual skincare ritual, concluding with warm tea and a personalized home-care guide.',
    filmVttPreviewCues: [
      'As first light touches the edge of a forest, a day at ORÉE begins with a quiet breath.',
      'Through twenty minutes of dialogue, we listen closely to your skin condition and daily rhythm.',
      'With fully disclosed ingredients and warm hands, we carry out a calm manual ritual tailored to you.',
      'At the close of an unhurried hour, we share a home-care guide to continue the calm at home.',
    ],
    priceEyebrow: 'PRICE PREVIEW · SAMPLE',
    priceTitle: 'Clear final pricing with no hidden additions',
    priceSubtitle: 'All listed fees include VAT and match the printed rate card inside the atelier.',
    priceVatNote: 'VAT included · Final price',
    priceAllButton: 'View Full Price List',
    journalEyebrow: 'JOURNAL',
    journalTitle: 'Quiet notes on skin and daily rhythm',
    journalAllButton: 'Read All Journals',
    visitEyebrow: 'VISIT · SAMPLE',
    visitTitle: 'Visit the edge of quiet morning light',
    visitSubtitle: 'By appointment only, preserving privacy and unhurried pacing for every guest.',
    visitHoursLabel: 'Hours',
    visitAddressLabel: 'Address (Sample)',
    visitClosedLabel: 'Closed',
    visitReserveButton: 'Reservation Inquiry',
  },
};

export const JOURNAL_MARQUEE_KEYWORDS = [
  'HYDRATION',
  'BALANCE',
  'TEXTURE',
  'BODY',
  'SEASONAL CARE',
  'HOME CARE',
] as const;

export const PROGRAMS: ProgramItem[] = [
  {
    id: 'hydration-ritual',
    number: '01',
    slug: 'hydration-ritual',
    category: 'FACE',
    categoryLabel: 'FACE',
    titleEn: 'HYDRATION RITUAL',
    titleKo: '수분 리추얼',
    shortDesc: '건조하게 느껴지는 피부를 위한 보습 관리',
    shortDescEn: 'Layered hydration care for skin that feels dry or tight',
    duration: '70분 (상담 포함 90분)',
    durationEn: '70 min (90 min incl. consultation)',
    price: 130000,
    priceFormatted: '130,000원',
    image: MEDIA.images.hydrationLinen,
    imageAlt: '따뜻한 아이보리 린넨 타월과 앰버 유리 보습 오일 보틀, 유칼립투스 가지가 놓인 트래버틴 트레이',
    overview:
      '계절 변화나 실내 난방·냉방 환경으로 피부가 당기고 건조하게 느껴질 때, 수분을 여러 겹으로 천천히 채워 편안한 진정감을 전하는 오레의 대표 보습 관리입니다. 손의 온도를 활용한 매뉴얼 케어로 피부에 무리를 주지 않고 촉촉한 마무리감을 돕습니다.',
    recommendedFor: [
      '세안 직후 피부가 당기거나 건조하게 느껴지는 날이 잦은 분',
      '실내 냉난방 환경에 오래 머물러 수분 보충이 필요하다고 느끼는 분',
      '부드러운 손길 중심의 차분한 보습 관리를 원하시는 분',
    ],
    timeline: [
      { step: '01', title: '상담 및 피부 상태 분석', detail: '생활 환경과 평소 보습 습관을 듣고 오늘의 피부 수분도를 살핍니다.' },
      { step: '02', title: '저자극 밀크 클렌징', detail: '미온수와 부드러운 밀크 제형으로 노폐물을 천천히 닦아냅니다.' },
      { step: '03', title: '레이어링 수분 도포', detail: '성분표가 공개된 보습 토너와 에센스를 얇게 여러 번 나누어 흡수시킵니다.' },
      { step: '04', title: '핸드 테크닉 매뉴얼 케어', detail: '따뜻한 손바닥의 압력과 느린 리듬으로 얼굴과 데콜테에 편안한 진정감을 더합니다.' },
      { step: '05', title: '보습 마스크 & 마무리', detail: '수분 잠금 크림으로 마무리한 뒤 집에서 이어갈 홈케어 가이드를 안내합니다.' },
    ],
    preCare: [
      '방문 당일에는 가벼운 기초 제품만 바르고 오시면 피부 상태 분석에 도움이 됩니다.',
      '평소 사용 중인 화장품 중 민감하게 느껴졌던 성분이 있다면 상담 시 알려주세요.',
    ],
    postCare: [
      '관리 당일 저녁에는 과도한 세안제 사용을 줄이고 미온수로 가볍게 정리해 주세요.',
      '실내 습도를 적정하게 유지하고 충분한 수분을 섭취하시면 촉촉한 느낌을 오래 유지하는 데 도움이 됩니다.',
    ],
    productNote: '관리 전 사용 예정인 모든 제품의 전성분표를 직접 확인하실 수 있습니다.',
  },
  {
    id: 'balance-care',
    number: '02',
    slug: 'balance-care',
    category: 'FACE',
    categoryLabel: 'FACE',
    titleEn: 'BALANCE CARE',
    titleKo: '밸런스 케어',
    shortDesc: '유분과 수분의 균형을 살피는 관리',
    shortDescEn: 'Measured skincare observing the equilibrium of moisture and sebum',
    duration: '70분 (상담 포함 90분)',
    durationEn: '70 min (90 min incl. consultation)',
    price: 135000,
    priceFormatted: '135,000원',
    image: MEDIA.images.balanceWater,
    imageAlt: '잔잔한 물결이 담긴 매트한 도자기 볼과 자연 조약돌, 세이지 잎이 놓인 우드 카운터',
    overview:
      '부위별로 번들거림과 건조함이 동시에 느껴질 때, 피부가 필요로 하는 유분과 수분의 비중을 세심하게 나누어 돌보는 프로그램입니다. 산뜻한 딥 클렌징과 부위별 맞춤 보습으로 편안하고 정돈된 피부 컨디션을 지향합니다.',
    recommendedFor: [
      'T존은 번들거리지만 볼 주변은 건조하게 느껴져 밸런스 관리가 필요한 분',
      '계절이 바뀔 때마다 피부 유수분 리듬이 쉽게 흐트러지는 분',
      '무겁지 않고 산뜻한 마무리감의 피부관리를 선호하는 분',
    ],
    timeline: [
      { step: '01', title: '상담 및 피부 상태 분석', detail: '부위별 유분과 수분 분포를 살피고 오늘의 관리 순서를 설계합니다.' },
      { step: '02', title: '워터 & 젤 듀얼 클렌징', detail: '피지 분비가 많은 부위와 건조한 부위를 나누어 부드럽게 세안합니다.' },
      { step: '03', title: '부위별 결 정돈', detail: '자극을 줄인 순한 토너 습포로 피부 표면을 고르게 정돈합니다.' },
      { step: '04', title: '밸런싱 매뉴얼 케어', detail: '가벼운 핸드 테크닉으로 편안한 진정감과 산뜻한 컨디션을 돕습니다.' },
      { step: '05', title: '맞춤 모델링 & 홈케어 가이드', detail: '부위별 텍스처에 맞춰 마무리하고 일상 세안·보습 팁을 정리해 드립니다.' },
    ],
    preCare: [
      '방문 전날 스크럽 등 자극이 강한 각질 정리는 잠시 쉬어주시는 편이 좋습니다.',
      '최근 바꾼 기초 화장품이 있다면 상담 시 함께 공유해 주세요.',
    ],
    postCare: [
      '관리 후 24시간 동안은 사우나나 과도한 열감이 있는 환경은 피하시는 것을 권장합니다.',
      '안내해 드린 홈케어 가이드에 따라 아침과 저녁 보습량을 가볍게 조절해 보세요.',
    ],
    productNote: '부위별 사용 제품의 전성분표와 제형 특성을 관리 전 투명하게 안내해 드립니다.',
  },
  {
    id: 'glow-texture',
    number: '03',
    slug: 'glow-texture',
    category: 'FACE',
    categoryLabel: 'FACE',
    titleEn: 'GLOW TEXTURE',
    titleKo: '결 정돈 케어',
    shortDesc: '피부결을 매끄럽게 정돈하는 관리',
    shortDescEn: 'Gentle manual refinement for smooth, luminous-looking skin texture',
    duration: '80분 (상담 포함 100분)',
    durationEn: '80 min (100 min incl. consultation)',
    price: 150000,
    priceFormatted: '150,000원',
    image: MEDIA.images.botanicalRitual,
    imageAlt: '유기농 코튼 패드와 도자기 접시, 천연 밀랍 초와 드라이 보태니컬이 정갈하게 놓인 석재 테이블',
    overview:
      '거칠게 느껴지는 피부결을 부드럽게 닦아내고 맑은 광택감을 살리는 매뉴얼 결 정돈 프로그램입니다. 자극적인 방식 대신 따뜻한 스팀 타월과 순한 식물 유래 제형, 섬세한 손동작만으로 피부 표면을 매끄럽게 가꿉니다.',
    recommendedFor: [
      '화장이 들뜨거나 피부결이 평소보다 거칠게 느껴지는 분',
      '중요한 일정을 앞두고 차분하게 피부결을 정돈하고 싶은 분',
      '자극이 적은 손 중심의 부드러운 결 정돈 관리를 찾는 분',
    ],
    timeline: [
      { step: '01', title: '상담 및 피부 상태 분석', detail: '현재 피부결의 민감도와 건조 정도를 살핀 뒤 알맞은 순서를 정합니다.' },
      { step: '02', title: '온습포 클렌징', detail: '따뜻한 린넨 온습포로 피부를 부드럽게 감싸 노폐물을 정리합니다.' },
      { step: '03', title: '소프트 텍스처 정돈', detail: '순한 크림 제형과 코튼을 이용해 묵은 각질을 자극 없이 정돈합니다.' },
      { step: '04', title: '글로우 핸드 테크닉', detail: '결의 방향을 따라 천천히 쓸어 올리는 손동작으로 매끄러운 윤기를 더합니다.' },
      { step: '05', title: '진정 팩 & 마무리', detail: '보습막을 정갈하게 덮어주고 일상 결 정돈 루틴을 안내합니다.' },
    ],
    preCare: [
      '야외 활동으로 피부가 붉게 달아오른 직후라면 일정을 하루 이틀 여유 있게 잡아주세요.',
      '면도나 제모는 방문 2~3일 전에 마쳐주시는 것이 편안합니다.',
    ],
    postCare: [
      '외출 시에는 자외선 차단제를 꼼꼼히 발라 정돈된 피부결을 보호해 주세요.',
      '관리 후 일주일간은 강한 스크럽이나 기능성 각질 제품 사용을 잠시 멈추어 주세요.',
    ],
    productNote: '전 제품 성분표 공개 원칙에 따라 모든 도포 제품의 성분 구성을 사전에 확인하실 수 있습니다.',
  },
  {
    id: 'face-line-hand-care',
    number: '04',
    slug: 'face-line-hand-care',
    category: 'FACE',
    categoryLabel: 'FACE',
    titleEn: 'FACE LINE HAND CARE',
    titleKo: '페이스 라인 핸드 케어',
    shortDesc: '손으로 하는 얼굴 라인 관리',
    shortDescEn: 'Sculpting facial contour care performed exclusively by hand',
    duration: '80분 (상담 포함 100분)',
    durationEn: '80 min (100 min incl. consultation)',
    price: 165000,
    priceFormatted: '165,000원',
    image: MEDIA.images.manualHands,
    imageAlt: '아이보리 린넨 소매를 입은 관리사의 두 손이 스톤 트레이 위 식물성 오일을 따뜻하게 데우는 모습',
    overview:
      '오직 관리사의 숙련된 손길만으로 얼굴선과 목, 데콜테 주변의 긴장을 부드럽게 풀어주는 매뉴얼 집중 관리입니다. 과한 압박 대신 깊은 호흡에 맞춘 일정한 리듬으로 얼굴 윤곽을 정돈하고 편안한 이완감을 전합니다.',
    recommendedFor: [
      '장시간 업무나 피로로 얼굴과 목 주변이 뻐근하고 무겁게 느껴지는 분',
      '손으로 하는 섬세한 페이스 라인 매뉴얼 케어를 경험하고 싶은 분',
      '편안한 호흡과 함께 깊은 휴식 시간을 보내고 싶은 분',
    ],
    timeline: [
      { step: '01', title: '상담 및 피부 상태 분석', detail: '평소 긴장이 쌓이는 부위와 선호하는 손 압력의 강도를 세밀히 확인합니다.' },
      { step: '02', title: '아로마 브리딩 & 클렌징', detail: '깊은 호흡으로 긴장을 내려놓은 뒤 부드럽게 얼굴을 세안합니다.' },
      { step: '03', title: '데콜테 & 넥 릴랙싱', detail: '어깨선과 목 주변을 천천히 풀어 얼굴 관리의 바탕을 준비합니다.' },
      { step: '04', title: '페이스 라인 핸드 테크닉', detail: '손바닥과 손가락 마디의 섬세한 리듬으로 얼굴선을 따라 정교하게 관리합니다.' },
      { step: '05', title: '쿨링 진정 & 홈케어 가이드', detail: '부드러운 보습 마무리와 함께 일상에서 따라 하기 쉬운 셀프 이완 동작을 안내합니다.' },
    ],
    preCare: [
      '목과 어깨선 관리가 포함되므로 편안한 상의를 착용하고 방문하시면 좋습니다.',
      '귀걸이나 목걸이 등 장신구는 관리 전 잠시 보관함에 두어주세요.',
    ],
    postCare: [
      '관리 후 따뜻한 물이나 차를 천천히 마시며 여유 있게 휴식해 주세요.',
      '취침 전 가벼운 목 스트레칭을 함께 하시면 편안한 느낌을 이어가는 데 도움이 됩니다.',
    ],
    productNote: '식물성 베이스 오일과 크림 모두 전 제품 성분표를 투명하게 공개합니다.',
  },
  {
    id: 'body-conditioning',
    number: '05',
    slug: 'body-conditioning',
    category: 'BODY',
    categoryLabel: 'BODY',
    titleEn: 'BODY CONDITIONING',
    titleKo: '바디 컨디셔닝',
    shortDesc: '등과 어깨를 편안하게 풀어주는 관리',
    shortDescEn: 'Calm upper-body conditioning easing tension across back and shoulders',
    duration: '60분 (상담 포함 80분)',
    durationEn: '60 min (80 min incl. consultation)',
    price: 140000,
    priceFormatted: '140,000원',
    image: MEDIA.images.privateLounge,
    imageAlt: '따뜻한 우드 슬랫과 아이보리 라임워시 벽면, 도자기 찻잔이 놓인 오레 프라이빗 라운지 공간',
    overview:
      '책상 앞 긴 시간과 일상 피로가 머무는 등, 어깨, 견갑골 주변을 따뜻한 손의 온도와 일정한 리듬으로 편안하게 풀어주는 바디 컨디셔닝입니다. 개인별 선호 압력에 맞추어 무리 없이 깊은 휴식을 경험하실 수 있습니다.',
    recommendedFor: [
      '장시간 모니터 작업으로 어깨와 등 상부가 묵직하게 느껴지는 분',
      '조용한 프라이빗 룸에서 온전한 휴식과 바디 컨디셔닝을 원하는 분',
      '과한 자극보다 부드럽고 일정한 리듬의 핸드 케어를 선호하는 분',
    ],
    timeline: [
      { step: '01', title: '상담 및 컨디션 체크', detail: '불편하게 느껴지는 부위와 원하는 압력 강도, 오일 향 취향을 확인합니다.' },
      { step: '02', title: '온습포 릴랙싱', detail: '따뜻한 스팀 타월로 등 전체를 부드럽게 감싸 긴장을 낮춥니다.' },
      { step: '03', title: '등·어깨 바디 컨디셔닝', detail: '어깨선과 등 근육의 결을 따라 느리고 부드러운 매뉴얼 케어를 진행합니다.' },
      { step: '04', title: '목·두피 마무리 터치', detail: '뒷목과 관자 주변을 가볍게 정돈하여 편안한 마무리를 돕습니다.' },
      { step: '05', title: '티 타임 & 일상 가이드', detail: '따뜻한 허브 티와 함께 일상 자세·호흡 가이드를 전해드립니다.' },
    ],
    preCare: [
      '관리 직전 과한 식사는 피하고, 시작 1시간 전 가볍게 식사하시는 편이 편안합니다.',
      '프라이빗 룸 내에 전용 가운과 타월이 모두 준비되어 있습니다.',
    ],
    postCare: [
      '관리 직후에는 찬 바람을 직접 쐬지 않도록 가벼운 겉옷을 챙겨주세요.',
      '당일에는 격한 운동보다 가벼운 산책과 충분한 수분 섭취를 권장합니다.',
    ],
    productNote: '바디 컨디셔닝에 사용되는 블렌딩 오일 역시 전 성분표를 사전에 공개합니다.',
  },
  {
    id: 'waxing-brow',
    number: '06',
    slug: 'waxing-brow',
    category: 'WAXING',
    categoryLabel: 'WAXING',
    titleEn: 'WAXING & BROW',
    titleKo: '왁싱 & 브로우',
    shortDesc: '제모와 눈썹 손질',
    shortDescEn: 'Refined waxing and brow shaping with calm post-care soothing',
    duration: '50분 (상담 포함 65분)',
    durationEn: '50 min (65 min incl. consultation)',
    price: 75000,
    priceFormatted: '75,000원',
    image: MEDIA.images.heroAtelier,
    imageAlt: '햇살이 스며드는 오레 아틀리에의 미니멀 프라이빗 룸과 정돈된 린넨 베드',
    overview:
      '얼굴형과 본연의 눈썹 결을 존중하며 깔끔하게 정돈하는 제모 및 눈썹 손질 프로그램입니다. 위생적인 일회용 소모품 사용과 꼼꼼한 관리 후 진정 보습 단계까지 차분하게 챙겨드립니다.',
    recommendedFor: [
      '본연의 눈썹 흐름을 살린 자연스러운 눈썹 손질을 원하는 분',
      '중요한 촬영이나 일정을 앞두고 헤어라인·페이스 제모를 깔끔히 정돈하고 싶은 분',
      '프라이빗한 1인 공간에서 위생적이고 세심한 제모 관리를 원하는 분',
    ],
    timeline: [
      { step: '01', title: '상담 및 디자인 확인', detail: '얼굴 비율과 눈썹 결을 함께 보며 자연스러운 형태와 범위를 조율합니다.' },
      { step: '02', title: '전처리 클렌징', detail: '해당 부위의 유분과 노폐물을 순하게 닦아내어 깨끗한 상태를 만듭니다.' },
      { step: '03', title: '제모 및 눈썹 손질', detail: '피부 온도에 맞춘 저온 왁스와 정밀 트위징으로 결을 따라 섬세하게 손질합니다.' },
      { step: '04', title: '쿨링 진정 보습', detail: '시원한 진정 젤과 보습 에센스로 손질된 부위를 편안하게 감싸줍니다.' },
      { step: '05', title: '홈케어 안내', detail: '손질 이후 48시간 동안의 관리법과 다음 정돈 주기를 안내해 드립니다.' },
    ],
    preCare: [
      '방문 2주 전부터는 자가 면도나 핀셋 정리를 멈추고 오시면 라인 정돈이 더욱 매끄럽습니다.',
      '해당 부위에 강한 각질 정리 제품 사용은 방문 3일 전부터 잠시 쉬어주세요.',
    ],
    postCare: [
      '관리 후 24~48시간 동안은 뜨거운 물 세안, 사우나, 땀이 많이 나는 운동을 피해 주세요.',
      '손질 부위가 건조하지 않도록 안내해 드린 순한 진정 보습제를 가볍게 발라주세요.',
    ],
    productNote: '일회용 스패출러를 원칙으로 하며, 전처리·진정 제품의 전성분표를 모두 공개합니다.',
  },
];

export const PRICE_LIST: PriceRow[] = PROGRAMS.map((p) => ({
  category: p.category,
  categoryLabel: p.categoryLabel,
  slug: p.slug,
  titleKo: p.titleKo,
  titleEn: p.titleEn,
  duration: p.duration,
  price: p.priceFormatted,
  note: '부가세 포함 · 추가 비용 없음',
}));

export const PRICE_PAGE_COPY = {
  eyebrow: 'PRICE · SAMPLE',
  title: '최종지급요금표',
  subtitle:
    '오레 에스테틱 아틀리에의 모든 요금은 부가세가 포함된 최종지급요금입니다. 관리 도중 별도의 추가 비용을 권유하지 않습니다.',
  sameAsStoreNotice: '온라인 가격은 매장 요금표와 동일합니다.',
  vatNotice: '모든 프로그램 가격은 부가세(VAT 10%)가 포함된 최종지급요금이며, 표기된 금액 외 추가 비용은 없습니다.',
  membershipEyebrow: 'MEMBERSHIP · SAMPLE',
  membershipTitle: '정기 관리 회원권 안내',
  membershipSubtitle:
    '꾸준한 일상 관리를 원하시는 분을 위해 횟수제 회원권을 운영합니다. 가입 전 이용 기간과 정산 기준을 서면으로 먼저 안내해 드립니다.',
  memberships: [
    {
      name: 'ATELIER 5회권 (Sample)',
      sessions: '5회 이용',
      totalPrice: '600,000원',
      perSessionNote: '130,000원 프로그램 기준 회당 120,000원 (부가세 포함)',
      validity: '최초 이용일로부터 6개월',
      description: '계절 변화에 맞추어 한 달에 한두 번 여유 있게 방문하시는 분께 알맞은 구성입니다.',
    },
    {
      name: 'ATELIER 10회권 (Sample)',
      sessions: '10회 이용',
      totalPrice: '1,120,000원',
      perSessionNote: '130,000원 프로그램 기준 회당 112,000원 (부가세 포함)',
      validity: '최초 이용일로부터 12개월',
      description: '일정한 주기로 피부 상태를 살피며 장기적인 홈케어 루틴을 함께 관리하는 구성입니다.',
    },
  ] as MembershipTier[],
  refundTitle: '회원권 중도 해지 및 정산 기준 공개',
  refundRules: [
    '회원권은 이용 기간 중 언제든지 중도 해지를 요청하실 수 있습니다.',
    '해지 시 환급 금액은 [총 결제 금액 − (이미 이용한 횟수 × 해당 프로그램 1회 정상가) − 위약금(총 결제 금액의 10%)] 기준으로 정산됩니다.',
    '사업장 사유로 이용이 어려운 경우에는 위약금 없이 잔여 횟수 전액을 일할 계산하여 환급합니다.',
    '계약 체결일로부터 14일 이내 미사용 상태에서는 수수료 없이 전액 취소가 가능합니다.',
    '정산 내역과 영수증은 해지 요청 당일 서면 또는 문자로 투명하게 안내해 드립니다. (본 기준은 포트폴리오용 예시입니다.)',
  ],
};

export const ABOUT_COPY = {
  eyebrow: 'ABOUT ORÉE',
  title: '숲의 가장자리, 빛이 처음 닿는 곳',
  intro:
    '오레(orée)는 프랑스어로 ‘숲의 가장자리’를 뜻합니다. 깊은 숲을 지나 처음으로 햇빛이 스며드는 경계처럼, 바쁜 일상의 소음에서 한 걸음 물러나 본연의 호흡과 피부결을 천천히 마주하는 공간을 그렸습니다.',
  storyParagraphs: [
    '우리는 피부에 빠른 변화를 재촉하지 않습니다. 하루아침에 달라지는 자극적인 방법보다, 현재의 피부 상태를 정확히 읽고 손의 온도로 천천히 보습과 휴식을 채우는 시간이 더 오래 머문다고 믿습니다.',
    '오레의 모든 프로그램은 1:1 프라이빗 룸에서 사전 상담 20분으로 시작됩니다. 사용하는 모든 화장품의 전성분표를 투명하게 공개하고, 관리가 끝난 뒤에는 집에서도 무리 없이 이어갈 수 있는 홈케어 가이드를 함께 정리합니다.',
  ],
  spacesEyebrow: 'ATELIER SPACE',
  spacesTitle: '여백과 자연광이 머무는 공간',
  spaces: [
    {
      title: '1:1 프라이빗 룸',
      subtitle: 'Private Suite · 4 Rooms (Sample)',
      desc: '천연 트래버틴과 린넨 커튼으로 꾸민 독립된 관리 공간입니다. 예약된 시간 동안 오직 한 분만을 위해 정돈됩니다.',
      image: MEDIA.images.heroAtelier,
      imageAlt: '아이보리 린넨 커튼과 따뜻한 자연광이 드는 오레 아틀리에의 1:1 프라이빗 룸',
    },
    {
      title: '상담 라운지',
      subtitle: 'Consultation Lounge (Sample)',
      desc: '관리 전 따뜻한 차 한 잔과 함께 20분간 생활 리듬과 피부 상태 분석을 나누는 차분한 라운지입니다.',
      image: MEDIA.images.privateLounge,
      imageAlt: '우드 슬랫 벽면과 도자기 찻잔이 놓인 오레 에스테틱 아틀리에의 상담 라운지',
    },
    {
      title: '보태니컬 준비 공간',
      subtitle: 'Preparation Table (Sample)',
      desc: '사용 전 모든 화장품의 성분표를 확인하고, 린넨 타월과 도구를 위생적으로 준비하는 공간입니다.',
      image: MEDIA.images.hydrationLinen,
      imageAlt: '정갈하게 접힌 린넨 타월과 앰버 유리병, 유칼립투스가 놓인 준비 테이블',
    },
  ],
  therapistsEyebrow: 'ESTHETICIANS · SAMPLE',
  therapistsTitle: '손길로 대화를 이어가는 관리사',
  therapistsSubtitle: '모든 인물은 포트폴리오 구성을 위한 가상 프로필(Sample)입니다.',
  therapists: [
    {
      name: '서윤아 (Sample)',
      role: '수석 관리사 · 피부미용사 면허 보유',
      credential: '국가기술자격 피부미용사 면허 보유',
      bio: '8년간 매뉴얼 케어와 보습 중심 피부관리를 이어왔습니다. 충분한 대화 속에서 그날의 컨디션에 어울리는 손의 속도와 압력을 찾는 일을 가장 소중히 여깁니다.',
      image: MEDIA.images.manualHands,
      imageAlt: '아이보리 린넨을 입고 식물성 오일을 손의 온도로 데우는 관리사의 손 클로즈업',
    },
    {
      name: '이도현 (Sample)',
      role: '시니어 관리사 · 피부미용사 면허 보유',
      credential: '국가기술자격 피부미용사 면허 보유',
      bio: '섬세한 결 정돈과 바디 컨디셔닝, 눈썹 손질을 담당합니다. 관리실에서의 편안한 시간이 집에서의 세안과 보습 루틴으로 자연스럽게 이어지도록 돕습니다.',
      image: MEDIA.images.botanicalRitual,
      imageAlt: '유기농 코튼 패드와 도자기 접시, 천연 밀랍 초가 놓인 차분한 관리 준비 모습',
    },
  ],
  trustNoticeTitle: '투명한 운영 및 자격 게시 안내 (Sample)',
  trustNoticeBody:
    '영업신고증과 피부미용사 면허증은 매장 내에 게시되어 있습니다. 방문 시 상담 라운지에서 미용업(피부) 영업신고증, 담당 관리사의 피부미용사 면허증, 그리고 관리에 사용되는 전 제품 성분표를 언제든지 직접 확인하실 수 있습니다.',
  trustItems: [
    { label: '영업신고', value: '미용업(피부) 영업신고 제0000-00호 (Sample)' },
    { label: '자격 기준', value: '전 관리사 피부미용사 면허 보유 (Sample)' },
    { label: '제품 공개', value: '관리실 사용 전 제품 성분표 100% 공개' },
    { label: '요금 기준', value: '최종지급요금 및 회원권 해지 정산 기준 사전 안내' },
  ],
};

export const JOURNAL_ARTICLES: JournalArticle[] = [
  {
    slug: 'seasonal-hydration-routine',
    number: '01',
    category: 'SEASONAL CARE',
    title: '환절기 보습 루틴',
    titleEn: 'Seasonal Hydration Routine',
    excerpt: '일교차가 커지고 공기가 건조해지는 계절, 피부에 부담을 주지 않고 수분을 천천히 쌓아 올리는 일상 보습의 기본을 정리합니다.',
    excerptEn: 'Gentle hydration layering principles for transitional seasons when air turns crisp and dry.',
    readingTime: '4 min read',
    publishedAt: '2026.03.12',
    reviewedAt: '2026.11.20',
    image: MEDIA.images.hydrationLinen,
    imageAlt: '아이보리 린넨 타월과 보습 오일 보틀, 유칼립투스 잎이 놓인 환절기 보습 무드 사진',
    paragraphs: [
      '아침저녁으로 기온 차가 커지고 바람이 서늘해지는 환절기가 찾아오면, 평소와 같은 화장품을 발라도 피부가 쉽게 당기고 푸석하게 느껴지곤 합니다. 이때 가장 흔히 선택하는 방법은 단번에 무겁고 리치한 크림을 두껍게 바르는 것입니다. 그러나 수분이 충분히 채워지지 않은 상태에서 유분감이 높은 제형만 덧바르면 겉면만 답답하게 느껴지고 속 당김은 쉽게 가시지 않는 경우가 많습니다.',
      '환절기 보습 루틴의 핵심은 ‘한 번에 많이’가 아니라 ‘얇게 여러 번’ 나누어 바르는 리듬에 있습니다. 세안 직후 물기가 완전히 마르기 전, 수건으로 얼굴을 문지르지 말고 톡톡 눌러 물기만 가볍게 정리한 뒤 첫 번째 수분 단계를 시작해 보세요. 점성이 가벼운 토너나 미스트를 손바닥에 덜어 얼굴 전체를 감싸듯 천천히 눌러 흡수시키고, 삼십 초 정도 숨을 고른 뒤 한 번 더 얇게 레이어링하면 피부가 한결 편안하게 수분을 받아들입니다.',
      '수분 에센스 다음에는 본인의 피부 상태에 맞는 로션이나 크림으로 수분이 빠르게 날아가지 않도록 부드러운 보호막을 만들어 줍니다. 이마와 코 주변처럼 유분이 비교적 많은 부위는 얇게 지나가고, 눈가와 입가, 볼 바깥쪽처럼 건조함이 먼저 느껴지는 부위에는 소량을 한 번 더 덧바르는 방식이 균형을 유지하는 데 유리합니다. 손바닥을 가볍게 비벼 온기를 만든 뒤 얼굴을 감싸 마무리하면 제형이 피부결에 한층 고르게 밀착됩니다.',
      '화장품 선택만큼이나 생활 환경의 작은 조절도 중요합니다. 실내 난방이나 온풍기 바람이 얼굴에 직접 닿지 않도록 방향을 조절하고, 잠들기 전 실내 습도를 사십에서 오십 퍼센트 안팎으로 유지하는 것만으로도 아침 피부 컨디션이 훨씬 차분해집니다. 미지근한 물을 하루 동안 나누어 마시고, 뜨거운 물로 오래 샤워하는 습관을 조금 줄이는 것 역시 건조함을 덜어내는 데 도움이 됩니다. 계절이 바뀌는 시기에는 새로운 제품을 한꺼번에 여러 개 바꾸기보다, 익숙한 보습제의 양과 바르는 횟수를 세심하게 조절하며 피부의 반응을 천천히 살피는 태도가 가장 안정적입니다.',
    ],
    keyTakeaways: [
      '세안 직후 문지르지 않고 물기를 가볍게 정리한 뒤 바로 보습을 시작합니다.',
      '가벼운 수분 제형을 한 번에 많이 바르기보다 2회 이상 얇게 나누어 흡수시킵니다.',
      '부위별 건조함에 따라 크림의 양을 달리하고, 실내 습도를 적정 수준으로 유지합니다.',
    ],
  },
  {
    slug: 'home-cleansing-order',
    number: '02',
    category: 'HOME CARE',
    title: '집에서 하는 클렌징 순서',
    titleEn: 'The Order of Home Cleansing',
    excerpt: '좋은 보습의 시작은 자극을 줄인 세안에서 비롯됩니다. 물의 온도부터 손의 힘 조절까지, 매일 반복하는 클렌징 순서를 돌아봅니다.',
    excerptEn: 'Calm skincare starts with unhurried cleansing—revisiting water temperature, timing, and gentle touch.',
    readingTime: '4 min read',
    publishedAt: '2026.05.08',
    reviewedAt: '2026.11.20',
    image: MEDIA.images.balanceWater,
    imageAlt: '맑은 물이 담긴 도자기 세안 볼과 자연 조약돌이 놓인 우드 카운터',
    paragraphs: [
      '하루를 마치고 집으로 돌아와 얼굴을 씻어내는 시간은 단순한 세정 그 이상으로, 피부의 결을 지키는 가장 기본적인 출발점입니다. 많은 분들이 어떤 보습 제품을 바를지에는 오랜 시간을 고민하지만, 매일 아침저녁으로 반복하는 클렌징의 순서와 손놀림은 무심코 지나치는 경우가 많습니다. 지나치게 강한 세정력이나 서두르는 마찰은 피부에 필요한 기본 유수분막까지 한꺼번에 씻어내어 세안 직후 당김을 유발하기 쉽습니다.',
      '올바른 홈 클렌징의 첫 번째 단계는 얼굴을 만지기 전 손을 먼저 깨끗이 씻는 것입니다. 그다음 메이크업이나 자외선 차단제를 사용한 저녁이라면 클렌징 밀크, 로션, 혹은 오일 제형 중 피부에 편안한 1차 세정제를 충분한 양으로 덜어냅니다. 양이 너무 적으면 손가락이 피부를 직접 끌어당기게 되므로, 손과 피부 사이에 부드러운 쿠션감이 느껴질 만큼 여유 있게 사용하는 것이 좋습니다. 이마와 볼처럼 넓은 부위에서 시작해 콧방울과 턱선으로 부드럽게 원을 그리듯 굴려주되, 전체 시간은 일 분 이내로 가볍게 마칩니다.',
      '1차 세정제를 닦아낼 때는 체온보다 살짝 낮거나 비슷한 미온수를 사용합니다. 너무 뜨거운 물은 피부를 쉽게 건조하게 만들고, 반대로 지나치게 차가운 물은 유분과 잔여물을 깔끔히 헹구기 어렵습니다. 오일이나 밤 제형을 사용했다면 소량의 미온수를 손에 묻혀 하얗게 유화되는 과정을 십오 초 정도 거친 뒤 여러 번 충분히 헹구어 냅니다. 이어지는 2차 세안은 약산성 폼이나 젤 클렌저를 손바닥에서 미리 조밀한 거품으로 만든 뒤, 거품의 탄력으로 피부를 감싸듯 짧게 씻어내는 것으로 충분합니다.',
      '마지막으로 헤어라인과 귀 앞쪽, 턱 아래 경계에 세정제 잔여물이 남지 않았는지 꼼꼼히 헹구고 깨끗한 면 수건이나 일회용 타월로 지그시 눌러 물기를 흡수시킵니다. 아침 세안의 경우 밤사이 유분이 크게 느껴지지 않는 날이라면 미온수만 가볍게 사용하거나 아주 소량의 순한 세안제로 T존 위주만 정리해 주는 것도 좋은 방법입니다. 매일 반복하는 단 삼 분의 세안 순서를 부드럽게 바꾸는 것만으로도, 그다음에 바르는 보습 단계가 훨씬 편안하게 자리 잡습니다.',
    ],
    keyTakeaways: [
      '세안 전 손을 깨끗이 씻고, 마찰을 줄일 수 있도록 충분한 양의 세정제를 사용합니다.',
      '뜨겁지 않은 미온수로 1차 유화 및 헹굼을 충분히 진행하고, 2차 세안은 거품으로 짧게 마칩니다.',
      '헤어라인과 턱선 잔여물을 꼼꼼히 확인한 뒤 수건으로 문지르지 않고 눌러 물기를 정리합니다.',
    ],
  },
  {
    slug: 'daily-habits-around-care',
    number: '03',
    category: 'HOME CARE',
    title: '관리 전후 생활 습관',
    titleEn: 'Daily Habits Around Your Care',
    excerpt: '에스테틱 방문 전날부터 관리 이후 일주일까지, 아틀리에에서 보낸 편안한 시간이 일상 속에서 부드럽게 이어지도록 돕는 작은 습관들을 모았습니다.',
    excerptEn: 'Simple daily habits before and after your studio visit to preserve calm comfort at home.',
    readingTime: '4 min read',
    publishedAt: '2026.08.19',
    reviewedAt: '2026.11.20',
    image: MEDIA.images.privateLounge,
    imageAlt: '차분한 자연광이 드는 오레 아틀리에 라운지의 도자기 찻잔과 우드 테이블',
    paragraphs: [
      '에스테틱에서 보내는 한두 시간은 지친 일상에 쉼표를 찍어주는 소중한 순간입니다. 하지만 그 편안한 감각을 며칠 동안 고르게 이어가기 위해서는 관리실 문을 나서기 전과 후의 일상 습관을 함께 살피는 과정이 중요합니다. 특별한 노력이 필요한 것은 아니며, 피부에 불필요한 자극을 줄이고 본연의 리듬을 존중하는 소소한 선택들이 차이를 만듭니다.',
      '먼저 방문 이삼 일 전부터는 집에서 과도한 스크럽이나 새로운 고농축 화장품을 처음 시도하는 일은 잠시 미루어 두는 편이 좋습니다. 평소와 다른 자극이 더해진 상태보다는 익숙한 루틴을 유지한 채 방문하실 때 상담 중 현재 피부 상태를 훨씬 정확하게 살필 수 있습니다. 방문 당일에는 가벼운 기초 제품과 자외선 차단제 정도만 바르고, 목과 어깨선이 편안한 옷차림으로 여유 있게 도착하시면 관리 전 이십 분의 상담 시간을 온전히 누리실 수 있습니다.',
      '관리가 끝난 직후에는 피부가 부드럽게 정돈되어 수분과 온도에 평소보다 민감하게 반응할 수 있습니다. 따라서 당일 저녁에는 사우나, 찜질방, 장시간의 반신욕이나 얼굴에 열감이 많이 오르는 격한 운동은 하루 정도 쉬어주는 것을 권합니다. 세안 역시 이중·삼중으로 강하게 닦아내기보다 미온수와 순한 세안제로 가볍게 정리한 뒤, 관리사가 안내해 드린 홈케어 가이드에 맞추어 보습을 차분히 채워주세요.',
      '관리 이후 삼 일에서 일주일 동안은 일상 속 작은 마찰을 줄이는 습관이 도움이 됩니다. 베개 커버와 세안 수건을 깨끗하게 교체해 두고, 무의식중에 손으로 턱이나 볼을 자주 만지지 않도록 의식해 보세요. 외출할 때는 흐린 날이라도 자외선 차단제를 꼼꼼히 바르고, 카페인 음료 대신 미지근한 물이나 허브 티를 한두 잔 더 챙겨 마시는 것만으로도 컨디션이 한결 가벼워집니다. 아틀리에에서의 시간과 집에서의 조용한 루틴이 자연스럽게 맞물릴 때, 비로소 나만의 리추얼이 완성됩니다.',
    ],
    keyTakeaways: [
      '방문 2~3일 전에는 강한 각질 정리나 새로운 제품 시도를 잠시 쉬어주세요.',
      '관리 당일에는 사우나와 격한 운동 등 과도한 열감이 생기는 활동을 하루 피해 주세요.',
      '깨끗한 베개 커버, 충분한 수분 섭취, 꼼꼼한 자외선 차단으로 일상 컨디션을 지켜주세요.',
    ],
  },
];

export const VISIT_COPY = {
  eyebrow: 'VISIT & INQUIRY · SAMPLE',
  title: '오시는 길 및 예약 문의',
  subtitle:
    '오레 에스테틱 아틀리에는 100% 사전 예약제로 운영됩니다. 아래 안내와 자주 묻는 질문을 확인하신 뒤 편하게 문의를 남겨주세요.',
  mapCaption: 'Sample Map · 포트폴리오용 가상 약도 (실제 위치가 아닙니다)',
  faqEyebrow: 'FAQ',
  faqTitle: '자주 묻는 질문',
  faqs: [
    {
      question: '예약 변경이나 취소는 언제까지 가능한가요?',
      answer:
        '프라이빗 룸을 한 분만을 위해 비워두고 준비하는 특성상, 예약 변경 및 취소는 방문 하루 전 영업시간(오후 8시)까지 연락 부탁드립니다. 당일 변동이 생기신 경우에도 미리 전화 주시면 가능한 일정으로 조율해 드립니다.',
    },
    {
      question: '첫 방문 시 전체 소요 시간은 어느 정도인가요?',
      answer:
        '선택하신 프로그램 관리 시간에 ‘관리 전 상담 및 피부 상태 분석(약 20분)’과 마무리 티 타임이 더해집니다. 예를 들어 70분 프로그램 기준 총 90분 내외로 여유 있게 일정을 잡아주시면 편안하게 이용하실 수 있습니다.',
    },
    {
      question: '방문할 때 따로 준비해 가야 할 물건이 있나요?',
      answer:
        '별도의 준비물은 필요하지 않습니다. 1:1 프라이빗 룸 내에 전용 가운, 린넨 타월, 기초 마무리 제품, 드라이어 등이 모두 정갈하게 구비되어 있습니다. 평소 사용 중인 화장품 사진이나 성분표를 보여주시면 상담에 참고가 됩니다.',
    },
    {
      question: '회원권은 꼭 가입해야 하나요?',
      answer:
        '아니요. 모든 프로그램은 1회 단품으로도 부담 없이 이용하실 수 있으며, 회원권 가입을 강요하지 않습니다. 정기 관리를 원하시는 분께만 최종 요금과 중도 해지 정산 기준을 투명하게 안내해 드립니다.',
    },
    {
      question: '남성 고객도 관리를 받을 수 있나요?',
      answer:
        '네, 모든 공간이 1:1 프라이빗 룸으로 운영되므로 남성 고객분도 편안하게 이용하실 수 있습니다. 수분 리추얼, 결 정돈 케어, 바디 컨디셔닝, 눈썹 손질 등 원하시는 프로그램을 자유롭게 선택해 주세요.',
    },
    {
      question: '주차는 어떻게 이용하나요?',
      answer:
        '건물 지하 주차장을 2시간 무료로 이용하실 수 있습니다. (포트폴리오용 가상 안내입니다.) 대중교통 이용 시 샘플역 3번 출구에서 도보 4분 거리에 위치해 있습니다.',
    },
  ] as FaqItem[],
  formEyebrow: 'RESERVATION INQUIRY · DEMO',
  formTitle: '예약 문의 남기기',
  formSubtitle:
    '희망하시는 일정과 관심 프로그램을 남겨주시면 확인 후 안내해 드립니다. (본 폼은 포트폴리오 데모이며 실제 전송되지 않습니다.)',
  timeSlots: [
    '10:00 – 12:00 (오전)',
    '12:00 – 14:00 (낮)',
    '14:00 – 17:00 (오후)',
    '17:00 – 18:30 (저녁)',
  ],
  consentLabel: '예약 문의 응대를 위한 개인정보 수집 및 이용에 동의합니다. (필수)',
  submitButton: '예약 문의 보내기',
  demoToast: '포트폴리오 데모입니다. 실제 예약은 접수되지 않습니다.',
};

export const PRIVACY_COPY = {
  eyebrow: 'PRIVACY POLICY · SAMPLE',
  title: '개인정보처리방침 (Sample)',
  updatedAt: '시행일: 2026년 1월 1일 (포트폴리오용 샘플 문서)',
  intro:
    '오레 에스테틱 아틀리에(이하 ‘아틀리에’)는 포트폴리오용 가상 브랜드이며, 본 페이지의 내용은 정적 웹사이트 구성 예시를 위한 샘플 개인정보처리방침입니다. 본 사이트의 예약 문의 양식은 브라우저 내에서 데모 안내만 표시하며 외부 서버로 개인정보를 전송하거나 저장하지 않습니다.',
  sections: [
    {
      heading: '1. 수집하는 개인정보 항목 (예시)',
      body: '실제 사업장 운영을 가정할 경우 예약 문의 응대를 위해 이름, 연락처, 희망 방문 일시, 관심 프로그램 항목만 최소한으로 안내합니다. 불필요한 민감 정보나 자유 서술형 건강 관련 정보는 수집하지 않습니다.',
    },
    {
      heading: '2. 개인정보의 이용 목적 (예시)',
      body: '수집된 정보는 예약 일정 확인, 방문 전 안내 연락, 예약 변경 및 취소 요청 처리 목적에 한하여 이용되며, 명시된 목적 외 다른 용도로 사용되지 않습니다.',
    },
    {
      heading: '3. 보유 및 이용 기간 (예시)',
      body: '예약 문의 응대가 완료되거나 이용자가 삭제를 요청하는 경우 지체 없이 파기하는 것을 원칙으로 합니다. 관계 법령에 따라 보존이 필요한 경우에는 해당 법령이 정한 기간 동안 보관합니다.',
    },
    {
      heading: '4. 제3자 제공 및 외부 추적 도구 미사용',
      body: '본 포트폴리오 사이트는 어떠한 외부 분석 도구, 광고 추적 픽셀, 지도 임베드, 외부 API 호출도 사용하지 않으며 입력된 값을 제3자에게 제공하지 않습니다.',
    },
    {
      heading: '5. 문의처 (Sample)',
      body: '상호: 오레 에스테틱 아틀리에 · 대표자: 홍길동 · 연락처: 02-000-0000 · 주소: 서울특별시 OO구 샘플로 00 (포트폴리오용 가상 정보)',
    },
  ],
};
