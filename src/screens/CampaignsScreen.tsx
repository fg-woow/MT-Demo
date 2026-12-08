import React, { useState, useMemo } from 'react';
import { ArrowRight, CheckCircle2, Clock } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { Layout } from '../components/Layout';
import { DynamicIcon } from '../components/BrandLogo';
import {
  BottomGreenHills,
  MockupTitleRow,
  YolculugumBrandBar,
} from '../components/MockupArt';
import { CAMPAIGNS } from '../data/campaigns';
import { isTierUnlocked } from '../data/tiers';

type CampaignTab = 'special' | 'joined' | 'postponed';

export const CampaignsScreen: React.FC = () => {
  const { state, navigate, goBack } = useApp();
  const { user, userCampaigns } = state;

  const [tab, setTab] = useState<CampaignTab>('special');

  const filtered = useMemo(() => {
    return CAMPAIGNS.filter((camp) => {
      const uc = userCampaigns[camp.id];
      if (tab === 'joined') return uc?.status === 'active';
      if (tab === 'postponed') return uc?.status === 'postponed';
      return true;
    }).sort((a, b) => {
      const aUnlocked = isTierUnlocked(user.currentTier, a.minTier) ? 1 : 0;
      const bUnlocked = isTierUnlocked(user.currentTier, b.minTier) ? 1 : 0;
      if (aUnlocked !== bUnlocked) return bUnlocked - aUnlocked;
      const aInterest = a.relatedInterests.some((i) => user.interests.includes(i)) ? 1 : 0;
      const bInterest = b.relatedInterests.some((i) => user.interests.includes(i)) ? 1 : 0;
      return bInterest - aInterest;
    });
  }, [tab, user.interests, user.currentTier, userCampaigns]);

  return (
    <Layout hideTopBar whiteBg>
      <div className="space-y-4 animate-fade-in">
        {/* Garanti BBVA | Yolculuğum */}
        <YolculugumBrandBar variant="inline" />

        {/* ← Kampanyalarım */}
        <MockupTitleRow title="Kampanyalarım" onBack={goBack} align="center" />

        {/* 3-Tab Bar (Sana Özel | Katıldıklarım | Ertelediklerim) matching Mockup 4 */}
        <div className="grid grid-cols-3 gap-1 border-b border-slate-100 pb-1">
          {[
            { id: 'special' as const, label: 'Sana Özel' },
            { id: 'joined' as const, label: 'Katıldıklarım' },
            { id: 'postponed' as const, label: 'Ertelediklerim' },
          ].map((t) => {
            const active = tab === t.id;
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => setTab(t.id)}
                className={`pb-2.5 pt-1.5 text-[13.5px] font-extrabold transition relative text-center ${
                  active ? 'text-[#0E7A2F]' : 'text-[#1F2937] hover:text-[#0E7A2F]'
                }`}
              >
                {t.label}
                {active && (
                  <span className="absolute bottom-0 left-1 right-1 h-[3.5px] rounded-full bg-[#16B828]" />
                )}
              </button>
            );
          })}
        </div>

        {/* Horizontal Split Campaign Cards with Curved Photo Mask (matching Mockup 4) */}
        {filtered.length > 0 ? (
          <div className="space-y-3.5">
            {filtered.map((camp) => {
              const uc = userCampaigns[camp.id];
              const isActive = uc?.status === 'active';
              const isPostponed = uc?.status === 'postponed';

              return (
                <button
                  key={camp.id}
                  type="button"
                  onClick={() => navigate('campaign_detail', { campaignId: camp.id })}
                  className="w-full bg-white rounded-[22px] overflow-hidden border border-slate-100 shadow-[0_6px_22px_rgba(17,35,66,0.07)] hover:border-[#16A34A]/35 transition text-left flex items-stretch min-h-[144px] active:scale-[0.99]"
                >
                  {/* Left Text & Icon Column */}
                  <div className="flex-1 min-w-0 p-4 pr-2 flex flex-col justify-between">
                    <div className="flex items-start gap-2.5">
                      <div className="w-10 h-10 rounded-full bg-[#E8F9EC] text-[#15803D] flex items-center justify-center shrink-0 mt-0.5">
                        <DynamicIcon name={camp.iconName} className="w-5 h-5" strokeWidth={2} />
                      </div>
                      <div className="min-w-0">
                        <h3 className="text-[15.5px] font-extrabold text-[#0B1F17] leading-snug line-clamp-2">
                          {camp.title}
                        </h3>
                        <p className="text-[12.5px] text-[#475467] mt-1 leading-snug line-clamp-2">
                          {camp.shortBenefit}
                        </p>
                      </div>
                    </div>

                    <div className="mt-3 inline-flex items-center gap-1.5 text-[13.5px] font-extrabold text-[#0E7A2F]">
                      <span>Kampanyayı incele</span>
                      <ArrowRight className="w-4 h-4 stroke-[2.5]" />
                    </div>
                  </div>

                  {/* Right Full-Bleed Photo with Curved White Blend Edge */}
                  <div className="w-[41%] shrink-0 relative overflow-hidden bg-[#EBF9EE]">
                    {camp.image && (
                      <img
                        src={camp.image}
                        alt={camp.title}
                        className="w-full h-full object-cover"
                      />
                    )}
                    {/* Curved white overlay along left edge matching Mockup 4 */}
                    <svg
                      viewBox="0 0 36 160"
                      preserveAspectRatio="none"
                      className="absolute inset-y-0 left-0 h-full w-6 pointer-events-none"
                      aria-hidden="true"
                    >
                      <path
                        d="M0,0 L34,0 C12,48 12,112 22,160 L0,160 Z"
                        fill="#FFFFFF"
                      />
                      <path
                        d="M34,0 C12,48 12,112 22,160"
                        fill="none"
                        stroke="#E2F5E6"
                        strokeWidth="6"
                        strokeOpacity="0.7"
                      />
                    </svg>

                    {/* Status Pill if Active or Postponed */}
                    {isActive && (
                      <span className="absolute top-2.5 right-2.5 px-2 py-0.5 rounded-full bg-[#0E7A2F] text-white text-[10px] font-bold inline-flex items-center gap-1 shadow-xs">
                        <CheckCircle2 className="w-3 h-3" />
                        Katıldın
                      </span>
                    )}
                    {isPostponed && !isActive && (
                      <span className="absolute top-2.5 right-2.5 px-2 py-0.5 rounded-full bg-[#D97706] text-white text-[10px] font-bold inline-flex items-center gap-1 shadow-xs">
                        <Clock className="w-3 h-3" />
                        Ertelendi
                      </span>
                    )}
                  </div>
                </button>
              );
            })}
          </div>
        ) : (
          <div className="bg-white rounded-[22px] p-7 text-center border border-slate-100 shadow-xs">
            <p className="text-sm font-extrabold text-[#0B1F17]">
              {tab === 'joined'
                ? 'Henüz katıldığın kampanya yok'
                : 'Henüz ertelediğin kampanya yok'}
            </p>
            <p className="text-xs text-[#667085] mt-1">
              &quot;Sana Özel&quot; sekmesinden kampanyaları inceleyip katılabilir veya erteleyebilirsin.
            </p>
            <button
              type="button"
              onClick={() => setTab('special')}
              className="mt-3 min-h-[40px] px-5 rounded-full bg-[#0E7A2F] text-white text-xs font-bold"
            >
              Sana Özel Kampanyalar
            </button>
          </div>
        )}

        <BottomGreenHills />
      </div>
    </Layout>
  );
};
