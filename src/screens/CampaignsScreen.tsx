import React, { useState, useMemo } from 'react';
import { Calendar, CheckCircle2, ChevronRight, Info, Lock, Sparkles } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { Layout } from '../components/Layout';
import { CAMPAIGNS, CAMPAIGN_CATEGORY_LABELS } from '../data/campaigns';
import { getTierLabel, isTierUnlocked } from '../data/tiers';

export const CampaignsScreen: React.FC = () => {
  const { state, navigate } = useApp();
  const { user, userCampaigns } = state;

  const [tab, setTab] = useState<'special' | 'all'>('special');
  const [category, setCategory] = useState<string>('all');

  const filtered = useMemo(() => {
    return CAMPAIGNS.filter((camp) => {
      if (category !== 'all' && camp.category !== category) return false;
      if (tab === 'special') {
        const interestMatch = camp.relatedInterests.some((i) => user.interests.includes(i));
        const unlocked = isTierUnlocked(user.currentTier, camp.minTier);
        return interestMatch || unlocked;
      }
      return true;
    }).sort((a, b) => {
      const aUnlocked = isTierUnlocked(user.currentTier, a.minTier) ? 1 : 0;
      const bUnlocked = isTierUnlocked(user.currentTier, b.minTier) ? 1 : 0;
      if (aUnlocked !== bUnlocked) return bUnlocked - aUnlocked;
      const aInterest = a.relatedInterests.some((i) => user.interests.includes(i)) ? 1 : 0;
      const bInterest = b.relatedInterests.some((i) => user.interests.includes(i)) ? 1 : 0;
      return bInterest - aInterest;
    });
  }, [tab, category, user.interests, user.currentTier]);

  return (
    <Layout title="Kampanyalar">
      <div className="space-y-4 animate-fade-in">
        {/* Concept Example Disclaimer */}
        <div className="p-3.5 rounded-2xl bg-[#FEF7E6] border border-[#F3D48B] text-xs text-[#7A5311] flex items-start gap-2.5">
          <Info className="w-4 h-4 shrink-0 mt-0.5" />
          <span>
            <strong>Konsept Örnek Kataloğu:</strong> Aşağıdaki marka ortaklıkları, oranlar ve ödüller
            yalnızca demo amaçlıdır; gerçek ve onaylı Garanti BBVA kampanyası değildir.
          </span>
        </div>

        {/* Sana Özel / Tümü Tabs */}
        <div className="bg-white rounded-2xl p-1.5 border border-slate-200/70 grid grid-cols-2 gap-1">
          <button
            type="button"
            onClick={() => setTab('special')}
            className={`min-h-[42px] rounded-xl text-sm font-bold transition ${
              tab === 'special'
                ? 'bg-[#008C50] text-white shadow-xs'
                : 'text-[#667085] hover:bg-slate-50'
            }`}
          >
            Sana Özel
          </button>
          <button
            type="button"
            onClick={() => setTab('all')}
            className={`min-h-[42px] rounded-xl text-sm font-bold transition ${
              tab === 'all'
                ? 'bg-[#008C50] text-white shadow-xs'
                : 'text-[#667085] hover:bg-slate-50'
            }`}
          >
            Tümü ({CAMPAIGNS.length})
          </button>
        </div>

        {/* Category Filter Pills */}
        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
          {Object.entries(CAMPAIGN_CATEGORY_LABELS).map(([key, label]) => (
            <button
              key={key}
              type="button"
              onClick={() => setCategory(key)}
              className={`min-h-[38px] px-3.5 rounded-full text-xs font-bold shrink-0 border transition ${
                category === key
                  ? 'bg-[#112342] text-white border-[#112342]'
                  : 'bg-white text-[#667085] border-slate-200 hover:border-slate-300'
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        {/* Campaign Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filtered.map((camp) => {
            const uc = userCampaigns[camp.id];
            const unlocked = isTierUnlocked(user.currentTier, camp.minTier);
            const isActive = uc?.status === 'active';
            const isPostponed = uc?.status === 'postponed';

            return (
              <button
                key={camp.id}
                type="button"
                onClick={() => navigate('campaign_detail', { campaignId: camp.id })}
                className="bg-white rounded-3xl overflow-hidden border border-slate-200/70 shadow-xs hover:border-[#008C50]/40 hover:shadow-md transition text-left flex flex-col"
              >
                {camp.image && (
                  <div className="relative h-32 w-full">
                    <img src={camp.image} alt={camp.title} className="w-full h-full object-cover" />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#112342]/75 via-[#112342]/20 to-transparent" />
                    <div className="absolute top-3 left-3 flex items-center gap-1.5">
                      <span className="px-2.5 py-1 rounded-full bg-white/95 text-[#005A38] text-[11px] font-extrabold shadow-xs">
                        {camp.valueLabel}
                      </span>
                      {camp.minTier !== 'baslangic' && (
                        <span
                          className={`px-2.5 py-1 rounded-full text-[11px] font-bold inline-flex items-center gap-1 ${
                            unlocked
                              ? 'bg-[#008C50] text-white'
                              : 'bg-[#112342]/85 text-white'
                          }`}
                        >
                          {!unlocked && <Lock className="w-3 h-3" />}
                          {getTierLabel(camp.minTier)}
                        </span>
                      )}
                    </div>
                    <div className="absolute bottom-2.5 left-3 right-3 text-white">
                      <p className="text-[11px] font-medium text-white/85">{camp.brandExample}</p>
                      <h3 className="text-base font-extrabold leading-tight">{camp.title}</h3>
                    </div>
                  </div>
                )}

                <div className="p-4 flex-1 flex flex-col justify-between gap-3">
                  <div>
                    <p className="text-xs text-[#667085] leading-relaxed">{camp.shortBenefit}</p>
                    {camp.specialAdvantage && (
                      <div className="mt-2.5 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-[#E6F4ED] text-[#005A38] text-[11px] font-bold">
                        <Sparkles className="w-3.5 h-3.5 shrink-0" />
                        <span>{camp.specialAdvantage}</span>
                      </div>
                    )}
                  </div>

                  <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs">
                    <div className="flex items-center gap-1.5 text-[#667085] font-medium">
                      <Calendar className="w-3.5 h-3.5" />
                      <span>Son tarih: {(uc?.selectedDate ?? camp.validUntil).split('-').reverse().join('.')}</span>
                    </div>

                    {isActive ? (
                      <span className="inline-flex items-center gap-1 font-bold text-[#008C50]">
                        <CheckCircle2 className="w-4 h-4" /> Aktif
                      </span>
                    ) : isPostponed ? (
                      <span className="font-bold text-[#D18B24]">Ertelendi</span>
                    ) : (
                      <span className="inline-flex items-center gap-0.5 font-bold text-[#008C50]">
                        İncele <ChevronRight className="w-4 h-4" />
                      </span>
                    )}
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </Layout>
  );
};
