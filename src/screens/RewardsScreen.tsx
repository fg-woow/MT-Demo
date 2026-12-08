import React, { useState } from 'react';
import { Check, CheckCircle2, Copy, Gift, Landmark } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { Layout } from '../components/Layout';
import {
  BottomGreenHills,
  MockupTitleRow,
  RewardItemArt,
  RibbonMedal,
  YolculugumBrandBar,
} from '../components/MockupArt';

const SELECTABLE_REWARDS = [
  {
    id: 'kahve',
    kind: 'coffee' as const,
    title: 'Kahve keyfi',
    subtitle: '1 ücretsiz kahve',
    estimatedValueTL: 90,
    category: 'Restoran & Kafe',
  },
  {
    id: 'market',
    kind: 'market' as const,
    title: 'Market avantajı',
    subtitle: '50 TL indirim',
    estimatedValueTL: 50,
    category: 'Market',
  },
  {
    id: 'alisveris',
    kind: 'shopping' as const,
    title: 'Alışveriş keyfi',
    subtitle: '100 TL giyim indirimi',
    estimatedValueTL: 100,
    category: 'Alışveriş',
  },
  {
    id: 'lezzet',
    kind: 'restaurant' as const,
    title: 'Lezzet molası',
    subtitle: '%10 restoran indirimi',
    estimatedValueTL: 120,
    category: 'Restoran & Kafe',
  },
];

export const RewardsScreen: React.FC = () => {
  const { state, goBack, useReward, claimTierReward, showToast } = useApp();
  const { user, rewards } = state;
  const [selectedId, setSelectedId] = useState<string>('kahve');

  const selectedOption =
    SELECTABLE_REWARDS.find((r) => r.id === selectedId) ?? SELECTABLE_REWARDS[0];

  const tierName =
    user.currentTier === 'diamond'
      ? 'Diamond'
      : user.currentTier === 'platinum'
      ? 'Platinum'
      : 'Gold';

  const fastBenefit =
    user.currentTier === 'diamond'
      ? 'Sınırsız ücretsiz FAST'
      : user.currentTier === 'platinum'
      ? '5 ücretsiz FAST'
      : '2 ücretsiz FAST';

  const handleSelectReward = () => {
    claimTierReward({
      title: selectedOption.title,
      subtitle: selectedOption.subtitle,
      estimatedValueTL: selectedOption.estimatedValueTL,
      category: selectedOption.category,
    });
  };

  return (
    <Layout hideTopBar whiteBg>
      <div className="space-y-3.5 animate-fade-in">
        {/* Garanti BBVA | Yolculuğum */}
        <YolculugumBrandBar variant="inline" />

        {/* ← Ödüllerim */}
        <MockupTitleRow title="Ödüllerim" onBack={goBack} align="center" />

        {/* "Tebrikler!" Gold Celebration Card matching Mockup 6 */}
        <div className="rounded-[22px] p-4 bg-gradient-to-br from-[#FFFDF4] via-[#FFF8E2] to-[#FEF0C6] border border-[#F5DFA2]/60 relative overflow-hidden flex items-center gap-3.5">
          {/* Subtle Green Leaf Corner Accent */}
          <div
            className="absolute -top-6 -right-6 w-24 h-24 rounded-full bg-[#4ADE80]/30 pointer-events-none"
            aria-hidden="true"
          />
          <div
            className="absolute -top-8 -right-2 w-16 h-16 rounded-full bg-[#22C55E]/40 pointer-events-none"
            aria-hidden="true"
          />

          <RibbonMedal
            tier={user.currentTier === 'baslangic' ? 'altin' : user.currentTier}
            size="md"
            sparkles
            greenRibbon
          />

          <div className="relative z-10 flex-1 min-w-0">
            <h2 className="text-[24px] font-extrabold text-[#0E7A2F] leading-tight tracking-tight">
              Tebrikler!
            </h2>
            <p className="text-[14.5px] font-extrabold text-[#0B1F17] mt-0.5 leading-snug">
              {user.currentTier === 'baslangic'
                ? 'Yolculuğum ödülün hazır.'
                : `${tierName} seviyesine ulaştın.`}
            </p>
            <p className="text-[12.5px] text-[#475467] mt-0.5">
              Şimdi sana özel ödülünü seç.
            </p>
          </div>
        </div>

        {/* 4 Selectable Reward Cards matching Mockup 6 */}
        <div className="space-y-2.5" role="radiogroup" aria-label="Ödül seçimi">
          {SELECTABLE_REWARDS.map((item) => {
            const active = selectedId === item.id;
            return (
              <button
                key={item.id}
                type="button"
                role="radio"
                aria-checked={active}
                onClick={() => setSelectedId(item.id)}
                className={`w-full rounded-[20px] px-3.5 py-2.5 border transition flex items-center gap-3 text-left active:scale-[0.99] ${
                  active
                    ? 'border-[#0E7A2F] bg-[#EEFBF1] shadow-[0_4px_14px_rgba(14,122,47,0.08)]'
                    : 'border-slate-100 bg-white shadow-[0_4px_14px_rgba(17,35,66,0.05)] hover:border-slate-200'
                }`}
              >
                <RewardItemArt kind={item.kind} />
                <div className="flex-1 min-w-0">
                  <p className="text-[15px] font-extrabold text-[#0B1F17] leading-snug">
                    {item.title}
                  </p>
                  <p className="text-[13px] text-[#475467]">{item.subtitle}</p>
                </div>
                <span
                  className={`w-7 h-7 rounded-full flex items-center justify-center shrink-0 transition ${
                    active
                      ? 'bg-[#0E7A2F] text-white'
                      : 'border-[1.8px] border-slate-300 bg-white'
                  }`}
                >
                  {active && <Check className="w-4 h-4 stroke-[3]" />}
                </span>
              </button>
            );
          })}
        </div>

        {/* Monthly Banking Advantage Row (2 ücretsiz FAST) matching Mockup 6 */}
        <div className="rounded-[20px] bg-[#EEF9F0] border border-[#D4F0DA] px-4 py-3.5 flex items-center gap-3.5">
          <div className="w-10 h-10 rounded-xl bg-white/80 text-[#0E7A2F] flex items-center justify-center shrink-0">
            <Landmark className="w-6 h-6 stroke-[1.9]" />
          </div>
          <div className="h-9 w-[1px] bg-[#BCE4C5] shrink-0" aria-hidden="true" />
          <div className="flex-1 min-w-0">
            <p className="text-[16px] font-extrabold text-[#0E7A2F] leading-tight">
              {fastBenefit}
            </p>
            <p className="text-[12.5px] text-[#374151]">Aylık seviye avantajın</p>
          </div>
          <span className="w-7 h-7 rounded-full bg-[#229944] text-white flex items-center justify-center shrink-0">
            <Check className="w-4 h-4 stroke-[3]" />
          </span>
        </div>

        {/* Primary CTA "Ödülümü Seç" + "Daha sonra seç" */}
        <div className="pt-1 space-y-2.5 text-center">
          <button
            type="button"
            onClick={handleSelectReward}
            className="w-full min-h-[54px] rounded-full bg-[#0A7D28] hover:bg-[#086320] text-white font-bold text-[16px] shadow-md shadow-emerald-900/15 transition active:scale-[0.99]"
          >
            Ödülümü Seç
          </button>
          <button
            type="button"
            onClick={goBack}
            className="text-[13.5px] font-semibold text-[#0E7A2F] underline underline-offset-4 py-1 hover:text-[#085E20] transition"
          >
            Daha sonra seç
          </button>
        </div>

        {/* Kazanılmış Demo Ödüller (Kupon kodları ve kullanım takibi korunur) */}
        {rewards.length > 0 && (
          <section className="pt-3 space-y-2.5">
            <div className="flex items-center justify-between">
              <h3 className="text-[14.5px] font-extrabold text-[#0B1F17]">
                Aktif Ödüllerim ({rewards.length})
              </h3>
            </div>
            <div className="space-y-2.5">
              {rewards.map((reward) => {
                const isUsed = reward.status === 'used';
                return (
                  <div
                    key={reward.id}
                    className={`bg-white rounded-[18px] p-3.5 border shadow-2xs space-y-2.5 ${
                      isUsed ? 'border-slate-200 opacity-75' : 'border-[#BCE4C5]'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex items-center gap-2.5 min-w-0">
                        <div className="w-9 h-9 rounded-xl bg-[#E8F9EC] text-[#0E7A2F] flex items-center justify-center shrink-0">
                          <Gift className="w-4.5 h-4.5" />
                        </div>
                        <div className="min-w-0">
                          <p className="text-xs font-extrabold text-[#0B1F17] truncate">
                            {reward.title}
                          </p>
                          <p className="text-[11px] text-[#475467] truncate">{reward.subtitle}</p>
                        </div>
                      </div>
                      <span
                        className={`px-2 py-0.5 rounded-full text-[10.5px] font-bold shrink-0 ${
                          isUsed
                            ? 'bg-slate-100 text-[#667085]'
                            : 'bg-[#E8F9EC] text-[#0E7A2F]'
                        }`}
                      >
                        {isUsed ? 'Kullanıldı' : 'Kullanılabilir'}
                      </span>
                    </div>

                    <div className="flex items-center justify-between gap-2 px-3 py-2 rounded-xl bg-[#F4F6F8]">
                      <span className="font-mono text-xs font-bold text-[#112342]">
                        {reward.demoCode}
                      </span>
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => {
                            navigator.clipboard?.writeText(reward.demoCode).catch(() => {});
                            showToast('Demo ödül kodu kopyalandı.');
                          }}
                          className="text-[11.5px] font-bold text-[#0E7A2F] inline-flex items-center gap-1"
                        >
                          <Copy className="w-3.5 h-3.5" /> Kopyala
                        </button>
                        {!isUsed ? (
                          <button
                            type="button"
                            onClick={() => useReward(reward.id)}
                            className="px-2.5 py-1 rounded-full bg-[#0E7A2F] text-white text-[11px] font-bold"
                          >
                            Kullan
                          </button>
                        ) : (
                          <CheckCircle2 className="w-4 h-4 text-[#0E7A2F]" />
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>
        )}

        <BottomGreenHills />
      </div>
    </Layout>
  );
};
