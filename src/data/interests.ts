import type { FocusId, InterestId, ShoppingSectorId } from '../types';

export interface InterestOption {
  id: InterestId;
  label: string;
  shortDesc: string;
  bannerTitle: string;
  bannerSubtitle: string;
  color: string;
  bgSoft: string;
  iconName: string;
  image: string;
}

export const INTEREST_OPTIONS: InterestOption[] = [
  {
    id: 'seyahat',
    label: 'Seyahat',
    shortDesc: 'Uçuş, konaklama ve rota planları',
    bannerTitle: 'Seyahat Tutkunlarına Özel Görevler',
    bannerSubtitle: 'Seyahat planlarını yap, işlemlerini tamamla, puan kazan!',
    color: '#0284C7',
    bgSoft: '#E0F2FE',
    iconName: 'Plane',
    image: '/images/travel-banner.jpg',
  },
  {
    id: 'alisveris',
    label: 'Alışveriş',
    shortDesc: 'Market, giyim, restoran ve e-ticaret',
    bannerTitle: 'Alışverişte Kazandıran Görevler',
    bannerSubtitle: 'Günlük harcamalarına uygun bütçe hedefini seç, puanlarını artır.',
    color: '#008C50',
    bgSoft: '#E6F4ED',
    iconName: 'ShoppingBag',
    image: '/images/shopping-lifestyle.jpg',
  },
  {
    id: 'birikim',
    label: 'Birikim',
    shortDesc: 'Düzenli hedefler ve harcama takibi',
    bannerTitle: 'Birikim Alışkanlığı Kazandıran Görevler',
    bannerSubtitle: 'Küçük adımlarla hedefini belirle, finansal dengeni güçlendir.',
    color: '#D9A441',
    bgSoft: '#FEF6E4',
    iconName: 'PiggyBank',
    image: '/images/savings-digital.jpg',
  },
  {
    id: 'dijital',
    label: 'Dijital Dünya',
    shortDesc: 'Uygulama keşfi ve dijital abonelikler',
    bannerTitle: 'Dijital Dünyayı Keşfet',
    bannerSubtitle: 'Dijital aboneliklerini ve mobil bankacılık kısayollarını yönet.',
    color: '#7C3AED',
    bgSoft: '#F3E8FF',
    iconName: 'Laptop',
    image: '/images/savings-digital.jpg',
  },
  {
    id: 'egitim',
    label: 'Eğitim',
    shortDesc: 'Finansal okuryazarlık ve kurs fırsatları',
    bannerTitle: 'Kendini Geliştiren Görevler',
    bannerSubtitle: 'Kısa finansal içerikler ve eğitim fırsatlarıyla puan kazan.',
    color: '#2563EB',
    bgSoft: '#EFF6FF',
    iconName: 'GraduationCap',
    image: '/images/savings-digital.jpg',
  },
  {
    id: 'yasam_saglik',
    label: 'Yaşam & Sağlık',
    shortDesc: 'Wellness ve güvence bilgilendirmeleri',
    bannerTitle: 'Yaşam & Sağlık Görevleri',
    bannerSubtitle: 'Sağlıklı yaşam fırsatlarını ve güvence ürünlerini keşfet.',
    color: '#E11D48',
    bgSoft: '#FFE4E6',
    iconName: 'HeartPulse',
    image: '/images/welcome-hero.jpg',
  },
];

export interface FocusOption {
  id: FocusId;
  title: string;
  description: string;
  iconName: string;
  accentBg: string;
  accentColor: string;
}

export const FOCUS_OPTIONS: FocusOption[] = [
  {
    id: 'biriktir',
    title: 'Daha çok biriktir',
    description: 'Birikim alışkanlığı kazan, hedeflerine daha hızlı ulaş.',
    iconName: 'Coins',
    accentBg: '#FEF6E4',
    accentColor: '#C28A20',
  },
  {
    id: 'seyahat_planla',
    title: 'Seyahatini planla',
    description: 'Seyahat planlarında puan kazan, avantajlardan yararlan.',
    iconName: 'Luggage',
    accentBg: '#E0F2FE',
    accentColor: '#0284C7',
  },
  {
    id: 'avantaj_kesfet',
    title: 'Avantajları keşfet',
    description: 'Sana özel kampanya ve sürpriz ödüllere ulaş.',
    iconName: 'Gift',
    accentBg: '#E6F4ED',
    accentColor: '#008C50',
  },
  {
    id: 'finansal_farkindalik',
    title: 'Finansal farkındalığını artır',
    description: 'Harcamalarını daha iyi yönet, finansal hedeflerine ilerle.',
    iconName: 'TrendingUp',
    accentBg: '#EFF6FF',
    accentColor: '#2563EB',
  },
];

export interface ShoppingSectorOption {
  id: ShoppingSectorId;
  label: string;
  iconName: string;
  bgSoft: string;
  color: string;
}

export const SHOPPING_SECTORS: ShoppingSectorOption[] = [
  { id: 'market', label: 'Market ve Gıda', iconName: 'ShoppingCart', bgSoft: '#E6F4ED', color: '#008C50' },
  { id: 'giyim', label: 'Giyim ve Aksesuar', iconName: 'Shirt', bgSoft: '#F3E8FF', color: '#7C3AED' },
  { id: 'akaryakit', label: 'Akaryakıt', iconName: 'Fuel', bgSoft: '#DCFCE7', color: '#15803D' },
  { id: 'egitim', label: 'Eğitim', iconName: 'GraduationCap', bgSoft: '#EFF6FF', color: '#2563EB' },
  { id: 'restoran', label: 'Restoran ve Kafe', iconName: 'Utensils', bgSoft: '#FEF3C7', color: '#D97706' },
  { id: 'elektronik', label: 'Elektronik ve Teknoloji', iconName: 'Smartphone', bgSoft: '#E0F2FE', color: '#0284C7' },
  { id: 'saglik_kozmetik', label: 'Sağlık ve Kozmetik', iconName: 'Heart', bgSoft: '#FFE4E6', color: '#E11D48' },
  { id: 'seyahat_konaklama', label: 'Seyahat ve Konaklama', iconName: 'Briefcase', bgSoft: '#CFFAFE', color: '#0891B2' },
  { id: 'e_ticaret', label: 'E-ticaret', iconName: 'Package', bgSoft: '#EDE9FE', color: '#6D28D9' },
];

export interface ShoppingBudgetOption {
  amount: number;
  label: string;
  points: number;
  note: string;
}

export const SHOPPING_BUDGET_TARGETS: ShoppingBudgetOption[] = [
  { amount: 500, label: '500 TL Hedef', points: 50, note: 'Günlük küçük alışverişler için ideal' },
  { amount: 1000, label: '1.000 TL Hedef', points: 100, note: 'Aylık temel bütçe dostu seçenek' },
  { amount: 2000, label: '2.000 TL Hedef', points: 150, note: 'Maksimum görev puanı' },
];

export const BILL_PAYMENT_TIERS = [
  { label: "500 TL'ye kadar", min: 1, max: 500, points: 10 },
  { label: '501 – 1.000 TL', min: 501, max: 1000, points: 20 },
  { label: '1.001 – 1.499 TL', min: 1001, max: 1499, points: 30 },
  { label: '1.500 TL ve üzeri', min: 1500, max: Infinity, points: 40 },
];

export const MONTHLY_BILL_POINTS_CAP = 120;

export function calculateBillPoints(amount: number): number {
  if (amount <= 0) return 0;
  if (amount <= 500) return 10;
  if (amount <= 1000) return 20;
  if (amount <= 1499) return 30;
  return 40;
}
