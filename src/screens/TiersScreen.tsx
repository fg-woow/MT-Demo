import React, { useState } from 'react';
import {
  CheckCircle2,
  ChevronRight,
  Coffee,
  Info,
  Landmark,
  ShoppingBag,
  ShoppingCart,
  Utensils,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { Layout } from '../components/Layout';
import { TierMedal } from '../components/BrandLogo';
import {
  BottomGreenHills,
  MockupTitleRow,
  RibbonMedal,
  YolculugumBrandBar,
} from '../components/MockupArt';
import { getNextMilestone, isTierUnlocked, TIERS } from '../data/tiers';
import { CAMPAIGNS } from '../data/campaigns';
import type { TierId } from '../types';

type SelectableTierId = Exclude<TierId, 'baslangic'>;

const TIER_BANKING_BENEFITS: Record<
  SelectableTierId,
  { headline: string; note: string; rewards: { title: string; subtitle: string; icon: 'coffee' | 'market' | 'shopping' | 'food' }[] }
> = {
  altin: {
    headline: '2 ücretsiz FAST',
    note: 'Her ay yenilenir.',
    rewards: [
      { title: 'Kahve Keyfi', subtitle: '1 ücretsiz kahve', icon: 'coffee' },
      { title: 'Market Avantajı', subtitle: '50 TL indirim', icon: 'market' },
      { title: 'Alışveriş Keyfi', subtitle: '100 TL giyim indirimi', icon: 'shopping' },
      { title: 'Lezzet Molası', subtitle: '%10 restoran indirimi', icon: 'food' },
    ],
  },
  platinum: {
    headline: '5 ücretsiz FAST',
    note: 'Her ay yenilenir.',
    rewards: [
      { title: 'Kahve Keyfi', subtitle: '2 ücretsiz kahve', icon: 'coffee' },
      { title: 'Market Avantajı', subtitle: '100 TL indirim', icon: 'market' },
      { title: 'Alışveriş Keyfi', subtitle: '200 TL giyim indirimi', icon: 'shopping' },
      { title: 'Lezzet Molası', subtitle: '%15 restoran indirimi', icon: 'food' },
    ],
  },
  diamond: {
    headline: 'Sınırsız ücretsiz FAST',
    note: 'Her ay yenilenir.',
    rewards: [
      { title: 'Kahve Keyfi', subtitle: '4 ücretsiz kahve', icon: 'coffee' },
      { title: 'Market Avantajı', subtitle: '200 TL indirim', icon: 'market' },
      { title: 'Alışveriş Keyfi', subtitle: '350 TL giyim indirimi', icon: 'shopping' },
      { title: 'Lezzet Molası', subtitle: '%20 restoran indirimi', icon: 'food' },
    ],
  },
};

export const TiersScreen: React.FC = () => {
  const { state, navigate, goBack, showToast } = useApp();
  const { user } = state;
  const milestone = getNextMilestone(user.totalPoints);

  const initialTab: SelectableTierId =
    user.currentTier === 'baslangic' ? 'altin' : user.currentTier;
  const [selectedTierId, setSelectedTierId] = useState<SelectableTierId>(initialTab);

  const selectedTier = TIERS.find((t) => t.id === selectedTierId) ?? TIERS[0];
  const isCurrentTier =
    user.currentTier === selectedTierId ||
    (user.currentTier === 'baslangic' && selectedTierId === 'altin');
  const unlocked = isTierUnlocked(user.currentTier, selectedTierId);
  const remainingForSelected = Math.max(0, selectedTier.targetPoints - user.totalPoints);

  const nextTargetForCard =
    selectedTierId === 'altin'
      ? 800
      : selectedTierId === 'platinum'
      ? 1000
      : 1000;
  const displayTarget = unlocked ? nextTargetForCard : selectedTier.targetPoints;
  const cardProgress = Math.min(100, Math.round((user.totalPoints / displayTarget) * 100));

  const cardTheme =
    selectedTierId === 'diamond'
      ? 'from-[#F4FBFF] via-[#E8F6FE] to-[#DCF0FC] border-[#BAE6FD]/70'
      : selectedTierId === 'platinum'
      ? 'from-[#F8FAFC] via-[#F1F5F9] to-[#E5ECF2] border-slate-200/80'
      : 'from-[#FFFDF5] via-[#FFF9E6] to-[#FEF2CC] border-[#F5DFA2]/60';

  const benefitData = TIER_BANKING_BENEFITS[selectedTierId];

  const renderRewardIcon = (kind: 'coffee' | 'market' | 'shopping' | 'food') => {
    switch (kind) {
      case 'coffee':
        return <Coffee className="w-5 h-5" />;
      case 'market':
        return <ShoppingCart className="w-5 h-5" />;
      case 'shopping':
        return <ShoppingBag className="w-5 h-5" />;
      case 'food':
        return <Utensils className="w-5 h-5" />;
    }
  };

  return (
    <Layout hideTopBar whiteBg>
      <div className="space-y-4 animate-fade-in">
        {/* Garanti BBVA | Yolculuğum */}
        <YolculugumBrandBar variant="inline" />

        {/* ← Seviyelerim ⓘ */}
        <MockupTitleRow
          title="Seviyelerim"
          onBack={goBack}
          align="center"
          rightSlot={
            <button
              type="button"
              onClick={() =>
                showToast(
                  'Sadakat seviyeleri kümülatif puanla açılır ve ay sonunda sıfırlanmaz. Kart türü değildir.'
                )
              }
              aria-label="Seviyeler hakkında bilgi"
              className="w-8 h-8 rounded-full inline-flex items-center justify-center text-[#0E7A2F] hover:bg-[#E8F9EC] transition"
            >
              <Info className="w-5 h-5" />
            </button>
          }
        />

        {/* 3-Segment Pill Tabs (Gold | Platinum | Diamond) matching Mockup 3 */}
        <div className="bg-[#F3F5F7] rounded-full p-1 grid grid-cols-3 gap-1">
          {TIERS.map((t) => {
            const active = selectedTierId === t.id;
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => setSelectedTierId(t.id)}
                className={`py-2 rounded-full text-[14px] font-bold transition ${
                  active
                    ? 'bg-[#0E7A2F] text-white shadow-xs'
                    : 'text-[#1F2937] hover:text-[#0E7A2F]'
                }`}
              >
                {t.shortName}
              </button>
            );
          })}
        </div>

        {/* Selected Tier Hero Card matching Mockup 3 */}
        <div className={`rounded-[22px] p-4 bg-gradient-to-br border shadow-[0_6px_20px_rgba(17,35,66,0.05)] ${cardTheme}`}>
          <div className="flex items-center gap-3.5">
            <RibbonMedal tier={selectedTierId} size="md" />
            <div className="flex-1 min-w-0">
              <h2 className="text-[20px] font-extrabold text-[#0B1F17] leading-tight">
                {selectedTier.shortName} Seviye
              </h2>
              <p className="text-[12.5px] text-[#475467] mt-0.5">
                {isCurrentTier
                  ? user.currentTier === 'baslangic'
                    ? 'Sıradaki seviyen'
                    : 'Mevcut seviyen'
                  : unlocked
                  ? 'Açık seviye'
                  : 'Hedef seviye'}
              </p>
              <p className="text-[15px] font-semibold text-[#111827] mt-0.5">
                <strong className="text-[#0E7A2F] font-extrabold">
                  {user.totalPoints.toLocaleString('tr-TR')}
                </strong>{' '}
                / {displayTarget.toLocaleString('tr-TR')} Puan
              </p>
            </div>
          </div>

          <div className="mt-3.5 h-2.5 bg-black/8 rounded-full overflow-hidden">
            <div
              className="h-full bg-[#15803D] rounded-full transition-all duration-500"
              style={{ width: `${Math.max(8, cardProgress)}%` }}
            />
          </div>

          <p className="mt-2.5 text-[12.5px] text-[#374151]">
            {unlocked ? (
              milestone.nextTier ? (
                <>
                  {milestone.nextTier.shortName} seviyesine ulaşmana{' '}
                  <strong className="text-[#0E7A2F] font-extrabold">
                    {milestone.remainingPoints} puan
                  </strong>{' '}
                  kaldı!
                </>
              ) : (
                <strong className="text-[#0E7A2F] font-extrabold">
                  Diamond seviyesine ulaştın! Tüm ayrıcalıklar açık.
                </strong>
              )
            ) : (
              <>
                {selectedTier.shortName} seviyesine ulaşmana{' '}
                <strong className="text-[#0E7A2F] font-extrabold">
                  {remainingForSelected} puan
                </strong>{' '}
                kaldı!
              </>
            )}
          </p>
        </div>

        {/* 3-Step Connected Milestone Stepper (Gold 600 — Platinum 800 — Diamond 1.000) */}
        <div className="relative px-2 pt-1">
          <div
            className="absolute top-[25px] left-14 right-14 h-[2px] bg-slate-200 pointer-events-none"
            aria-hidden="true"
          />
          <div className="grid grid-cols-3 gap-2 relative z-10">
            {TIERS.map((tier) => {
              const active = selectedTierId === tier.id;
              return (
                <button
                  key={tier.id}
                  type="button"
                  onClick={() => setSelectedTierId(tier.id)}
                  className="flex flex-col items-center text-center group"
                >
                  <div
                    className={`rounded-full p-0.5 transition ${
                      active ? 'ring-2 ring-[#0E7A2F]/40 scale-105' : 'opacity-90 group-hover:opacity-100'
                    }`}
                  >
                    <TierMedal tier={tier.id} size="md" />
                  </div>
                  <span className="mt-1.5 text-[13px] font-extrabold text-[#111827]">
                    {tier.shortName}
                  </span>
                  <span className="text-[12px] font-bold text-[#0E7A2F]">
                    {tier.targetPoints.toLocaleString('tr-TR')} Puan
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Monthly Banking Advantage Card (2 ücretsiz FAST) matching Mockup 3 */}
        <div className="rounded-[20px] bg-[#EEF9F0] border border-[#D4F0DA] px-4 py-3.5 flex items-center gap-3.5">
          <div className="w-10 h-10 rounded-xl bg-white/75 text-[#0E7A2F] flex items-center justify-center shrink-0">
            <Landmark className="w-6 h-6 stroke-[1.9]" />
          </div>
          <div className="h-10 w-[1px] bg-[#BCE4C5] shrink-0" aria-hidden="true" />
          <div className="flex-1 min-w-0">
            <p className="text-[12px] text-[#374151] font-medium">Aylık bankacılık avantajın</p>
            <p className="text-[18px] font-extrabold text-[#0E7A2F] leading-tight">
              {benefitData.headline}
            </p>
            <p className="text-[11.5px] text-[#475467] mt-0.5">{benefitData.note}</p>
          </div>
          <button
            type="button"
            onClick={() =>
              showToast(`${selectedTier.shortName} seviyesinde ${benefitData.headline} avantajı her ay yenilenir.`)
            }
            aria-label="Bankacılık avantajı bilgisi"
            className="w-7 h-7 rounded-full inline-flex items-center justify-center text-[#667085] hover:text-[#0E7A2F] shrink-0"
          >
            <Info className="w-4.5 h-4.5" />
          </button>
        </div>

        {/* "Seçebileceğin ödüller" Section matching Mockup 3 */}
        <section className="space-y-2.5 pt-0.5">
          <h3 className="text-[16px] font-extrabold text-[#0B1F17]">Seçebileceğin ödüller</h3>
          <div className="space-y-2">
            {benefitData.rewards.map((item) => (
              <button
                key={item.title}
                type="button"
                onClick={() => navigate('rewards')}
                className="w-full bg-white rounded-[18px] px-3.5 py-3 border border-slate-100 shadow-[0_4px_14px_rgba(17,35,66,0.05)] hover:border-[#16A34A]/35 transition flex items-center gap-3 text-left active:scale-[0.99]"
              >
                <div className="w-10 h-10 rounded-xl bg-[#E8F9EC] text-[#0E7A2F] flex items-center justify-center shrink-0">
                  {renderRewardIcon(item.icon)}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-[14px] font-extrabold text-[#0B1F17] leading-snug">
                    {item.title}
                  </p>
                  <p className="text-[12px] text-[#475467]">{item.subtitle}</p>
                </div>
                <ChevronRight className="w-4.5 h-4.5 text-[#15803D] shrink-0" />
              </button>
            ))}
          </div>
        </section>

        <BottomGreenHills />
      </div>
    </Layout>
  );
};

export const TierDetailScreen: React.FC = () => {
  const { state, nav, navigate, goBack } = useApp();
  const tier = TIERS.find((t) => t.id === nav.tierId) ?? TIERS[0];
  const unlocked = isTierUnlocked(state.user.currentTier, tier.id);
  const remaining = Math.max(0, tier.targetPoints - state.user.totalPoints);
  const progress = Math.min(100, Math.round((state.user.totalPoints / tier.targetPoints) * 100));

  const tierCampaigns = CAMPAIGNS.filter((c) => c.minTier === tier.id);

  return (
    <Layout hideTopBar whiteBg>
      <div className="space-y-4 animate-fade-in">
        <YolculugumBrandBar variant="inline" />
        <MockupTitleRow title={`${tier.shortName} Seviye`} onBack={goBack} align="center" />

        {/* Tier Hero */}
        <div
          style={{ backgroundColor: tier.bgSoft, borderColor: tier.borderColor }}
          className="rounded-[22px] p-5 border flex items-center gap-4"
        >
          <RibbonMedal tier={tier.id} size="md" />
          <div className="flex-1 min-w-0">
            <span
              className="inline-block px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-white shadow-2xs"
              style={{ color: tier.color }}
            >
              {unlocked ? 'Seviye Açık' : `${remaining} puan kaldı`}
            </span>
            <h2 className="mt-1.5 text-xl font-extrabold text-[#0B1F17]">{tier.displayName}</h2>
            <p className="mt-1 text-xs text-[#475467] leading-relaxed">{tier.description}</p>
            <div className="mt-3">
              <div className="flex justify-between text-xs font-bold text-[#112342] mb-1">
                <span>İlerleme</span>
                <span>
                  {state.user.totalPoints} / {tier.targetPoints} Puan
                </span>
              </div>
              <div className="h-2.5 bg-white/90 rounded-full overflow-hidden">
                <div
                  className="h-full rounded-full transition-all duration-500"
                  style={{ width: `${progress}%`, backgroundColor: '#15803D' }}
                />
              </div>
            </div>
          </div>
        </div>

        {/* Benefits List */}
        <div className="bg-white rounded-[22px] p-4 border border-slate-100 shadow-xs space-y-2.5">
          <h3 className="text-sm font-extrabold text-[#0B1F17]">
            {tier.shortName} Seviyesi Avantajları
          </h3>
          {tier.benefits.map((b, idx) => (
            <div key={idx} className="p-3.5 rounded-2xl bg-[#F4F9F5] flex items-start gap-2.5">
              <CheckCircle2 className="w-4.5 h-4.5 text-[#0E7A2F] shrink-0 mt-0.5" />
              <div>
                <p className="text-xs font-extrabold text-[#0B1F17]">{b.title}</p>
                <p className="text-[11.5px] text-[#475467] mt-0.5 leading-snug">{b.detail}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Campaigns unlocked at this tier */}
        {tierCampaigns.length > 0 && (
          <div className="bg-white rounded-[22px] p-4 border border-slate-100 shadow-xs space-y-2.5">
            <h3 className="text-sm font-extrabold text-[#0B1F17]">
              Öne Çıkan Kampanyalar
            </h3>
            {tierCampaigns.map((camp) => (
              <button
                key={camp.id}
                type="button"
                onClick={() => navigate('campaign_detail', { campaignId: camp.id })}
                className="w-full p-3.5 rounded-2xl border border-slate-100 hover:border-[#0E7A2F]/40 text-left flex items-center justify-between gap-3 transition"
              >
                <div className="min-w-0">
                  <p className="text-sm font-bold text-[#0B1F17] truncate">{camp.title}</p>
                  <p className="text-xs text-[#475467] mt-0.5 line-clamp-1">{camp.shortBenefit}</p>
                </div>
                <ChevronRight className="w-4.5 h-4.5 text-[#0E7A2F] shrink-0" />
              </button>
            ))}
          </div>
        )}

        <BottomGreenHills />
      </div>
    </Layout>
  );
};
