import type { Tier, TierId } from '../types';

export const TIERS: Tier[] = [
  {
    id: 'altin',
    name: 'Altın',
    displayName: 'Altın (Gold)',
    shortName: 'Gold',
    targetPoints: 600,
    color: '#D9A441',
    bgSoft: '#FEF7E6',
    borderColor: '#F3D48B',
    tagline: 'Yolculuğunun ilk büyük adımı',
    description:
      '600 toplam puana ulaştığında Altın (Gold) sadakat rozetini açarsın. Günlük yaşamda kullanabileceğin temel kişiselleştirilmiş kampanyalar ve 1 aylık dijital platform fırsatı seni bekler.',
    postponementBonus: 0,
    benefits: [
      {
        title: 'Temel kişiselleştirilmiş kampanyalar',
        detail: 'Seçtiğin ilgi alanlarına göre öne çıkan konsept kampanyalara erişim.',
        highlight: true,
      },
      {
        title: 'Seçili restoran ve market fırsatları',
        detail: 'Günlük market ve yemek siparişlerinde örnek kupon ve bonus avantajları.',
      },
      {
        title: '1 aylık dijital platform abonelik fırsatı',
        detail: 'Müzik veya video platformlarında 1 aylık demo abonelik avantajı.',
        highlight: true,
      },
      {
        title: 'Kampanya erteleme esnekliği',
        detail: 'Uygun kampanyalarda 1 kez erteleme hakkı ile zamanını kendin yönet.',
      },
    ],
  },
  {
    id: 'platinum',
    name: 'Platinum',
    displayName: 'Platinum',
    shortName: 'Platinum',
    targetPoints: 800,
    color: '#7B8A9E',
    bgSoft: '#F1F5F9',
    borderColor: '#CBD5E1',
    tagline: 'Daha geniş ayrıcalıklar ve esneklik',
    description:
      'Altın aşamasının ardından 800 toplam puana ulaştığında Platinum sadakat rozetini kazanırsın. Daha yüksek restoran/market fırsatları, konser bileti ayrıcalıkları ve ek erteleme hakkı açılır.',
    postponementBonus: 1,
    benefits: [
      {
        title: 'Daha geniş kampanya seçimi',
        detail: 'Altın seviyesindeki tüm avantajlara ek olarak genişletilmiş marka kataloğu.',
        highlight: true,
      },
      {
        title: 'Gelişmiş restoran ve market fırsatları',
        detail: 'Standart tekliflere kıyasla daha yüksek oranlı sana özel örnek avantajlar.',
      },
      {
        title: 'Seçili konser bileti fırsatları',
        detail: 'Popüler etkinlik ve konserlerde öncelikli indirim veya demo kontenjanı.',
        highlight: true,
      },
      {
        title: 'Ek kampanya erteleme imkânı',
        detail: 'Uygun kampanyalarda ekstra erteleme hakkıyla fırsatları kaçırma.',
      },
    ],
  },
  {
    id: 'diamond',
    name: 'Diamond',
    displayName: 'Diamond',
    shortName: 'Diamond',
    targetPoints: 1000,
    color: '#168FC8',
    bgSoft: '#E6F4FB',
    borderColor: '#93D3F2',
    tagline: 'En kapsamlı ayrıcalıklar dünyası',
    description:
      '1.000 toplam puan kilometre taşına ulaştığında Diamond sadakat rozetinin kilidi açılır. Seçili seyahat indirimleri, özel konser deneyimleri ve uygun müşterilere ek bankacılık kolaylıkları sunulur.',
    postponementBonus: 2,
    benefits: [
      {
        title: 'En geniş fırsat seçimi',
        detail: 'Tüm Yolculuğum konsept kampanyalarına tam ve öncelikli erişim.',
        highlight: true,
      },
      {
        title: 'Seçili seyahat indirimleri',
        detail: 'Uçak bileti ve konaklama harcamalarına yönelik özel demo indirim fırsatları.',
        highlight: true,
      },
      {
        title: 'Özel konser çekilişleri ve deneyimleri',
        detail: 'İki kişilik konser bileti çekilişleri ve seçili kültür-sanat deneyimleri.',
      },
      {
        title: 'Ek bankacılık kolaylıkları',
        detail: 'Uygun müşteriler için ücretsiz transfer gibi konsept bankacılık kolaylıkları.',
      },
    ],
  },
];

export const TIER_ORDER: TierId[] = ['baslangic', 'altin', 'platinum', 'diamond'];

export function getTierFromPoints(points: number): TierId {
  if (points >= 1000) return 'diamond';
  if (points >= 800) return 'platinum';
  if (points >= 600) return 'altin';
  return 'baslangic';
}

export function getTierLabel(tierId: TierId): string {
  switch (tierId) {
    case 'altin':
      return 'Altın (Gold)';
    case 'platinum':
      return 'Platinum';
    case 'diamond':
      return 'Diamond';
    default:
      return 'Başlangıç';
  }
}

export function getNextMilestone(points: number): {
  currentTier: TierId;
  nextTier: Tier | null;
  targetPoints: number;
  remainingPoints: number;
  progressPercent: number;
} {
  const currentTier = getTierFromPoints(points);
  if (points < 600) {
    const nextTier = TIERS[0];
    return {
      currentTier,
      nextTier,
      targetPoints: 600,
      remainingPoints: Math.max(0, 600 - points),
      progressPercent: Math.min(100, Math.round((points / 600) * 100)),
    };
  }
  if (points < 800) {
    const nextTier = TIERS[1];
    return {
      currentTier,
      nextTier,
      targetPoints: 800,
      remainingPoints: Math.max(0, 800 - points),
      progressPercent: Math.min(100, Math.round((points / 800) * 100)),
    };
  }
  if (points < 1000) {
    const nextTier = TIERS[2];
    return {
      currentTier,
      nextTier,
      targetPoints: 1000,
      remainingPoints: Math.max(0, 1000 - points),
      progressPercent: Math.min(100, Math.round((points / 1000) * 100)),
    };
  }
  return {
    currentTier: 'diamond',
    nextTier: null,
    targetPoints: 1000,
    remainingPoints: 0,
    progressPercent: 100,
  };
}

export function isTierUnlocked(userTier: TierId, requiredTier: TierId): boolean {
  return TIER_ORDER.indexOf(userTier) >= TIER_ORDER.indexOf(requiredTier);
}
