import React, { useState } from 'react';
import { Calendar, CheckCircle2, Info, Lock, Sparkles } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { Layout } from '../components/Layout';
import { PostponeCampaignModal } from '../components/Modals';
import { CAMPAIGNS } from '../data/campaigns';
import { getTierLabel, isTierUnlocked } from '../data/tiers';

export const CampaignDetailScreen: React.FC = () => {
  const { state, nav, navigate, startCampaign, postponeCampaign, showToast } = useApp();
  const camp = CAMPAIGNS.find((c) => c.id === nav.campaignId) ?? CAMPAIGNS[0];
  const uc = state.userCampaigns[camp.id];

  const [showPostponeModal, setShowPostponeModal] = useState(false);

  const unlocked = isTierUnlocked(state.user.currentTier, camp.minTier);
  const isActive = uc?.status === 'active';
  const remainingRights = uc?.postponementsRemaining ?? 0;
  const currentDate = uc?.selectedDate ?? camp.validUntil;

  const handleStart = () => {
    const res = startCampaign(camp.id);
    if (!res.ok && res.reason) {
      showToast(res.reason);
    }
  };

  const handlePostponeConfirm = (days: number) => {
    const res = postponeCampaign(camp.id, days);
    if (!res.ok && res.reason) {
      showToast(res.reason);
    }
    setShowPostponeModal(false);
  };

  return (
    <Layout title="Kampanya Detayı" showBack>
      <div className="max-w-3xl mx-auto space-y-4 animate-fade-in">
        {/* Hero Card */}
        <div className="bg-white rounded-3xl overflow-hidden border border-slate-200/70 shadow-xs">
          {camp.image && (
            <div className="relative h-48 w-full">
              <img src={camp.image} alt={camp.title} className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#112342]/80 via-[#112342]/25 to-transparent" />
              <div className="absolute top-4 left-4 flex items-center gap-2">
                <span className="px-3 py-1 rounded-full bg-white text-[#005A38] text-xs font-extrabold">
                  {camp.valueLabel}
                </span>
                <span className="px-3 py-1 rounded-full bg-[#112342]/80 text-white text-xs font-bold">
                  Konsept Örnek
                </span>
              </div>
              <div className="absolute bottom-4 left-5 right-5 text-white">
                <p className="text-xs text-white/85 font-medium">{camp.brandExample}</p>
                <h2 className="text-xl sm:text-2xl font-extrabold leading-tight mt-0.5">
                  {camp.title}
                </h2>
              </div>
            </div>
          )}

          <div className="p-5 space-y-4">
            <p className="text-sm text-[#112342] leading-relaxed font-medium">{camp.shortBenefit}</p>

            {/* Standard vs Sana Özel Comparison */}
            {camp.standardAdvantage && camp.specialAdvantage && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="p-3.5 rounded-2xl bg-[#F4F5F9] border border-slate-200/70">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-[#667085]">
                    Standart Avantaj
                  </p>
                  <p className="text-sm font-semibold text-[#112342] mt-1">
                    {camp.standardAdvantage}
                  </p>
                </div>
                <div className="p-3.5 rounded-2xl bg-[#E6F4ED] border border-[#008C50]/25">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-[#005A38] inline-flex items-center gap-1">
                    <Sparkles className="w-3.5 h-3.5" /> Sana Özel Avantaj
                  </p>
                  <p className="text-sm font-extrabold text-[#005A38] mt-1">
                    {camp.specialAdvantage}
                  </p>
                </div>
              </div>
            )}

            {/* Key Facts */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
              <div className="p-3.5 rounded-2xl bg-slate-50">
                <p className="text-[11px] font-semibold text-[#667085]">Uygunluk</p>
                <p className="text-xs font-bold text-[#112342] mt-0.5">{camp.eligibility}</p>
              </div>
              <div className="p-3.5 rounded-2xl bg-slate-50">
                <p className="text-[11px] font-semibold text-[#667085]">Geçerlilik Son Tarihi</p>
                <p className="text-xs font-bold text-[#008C50] mt-0.5 inline-flex items-center gap-1.5">
                  <Calendar className="w-3.5 h-3.5" />
                  {currentDate.split('-').reverse().join('.')}
                  {uc?.status === 'postponed' && ' (Ertelendi)'}
                </p>
              </div>
            </div>

            {/* Action Buttons: Kampanyayı Başlat + Kampanyayı Ertele */}
            {!unlocked ? (
              <div className="p-4 rounded-2xl bg-[#F4F5F9] border border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="flex items-start gap-2.5">
                  <Lock className="w-5 h-5 text-[#667085] shrink-0 mt-0.5" />
                  <div>
                    <p className="text-sm font-bold text-[#112342]">
                      {getTierLabel(camp.minTier)} Seviyesinde Açılır
                    </p>
                    <p className="text-xs text-[#667085]">
                      Görev tamamlayarak puanını artır ve bu ayrıcalığın kilidini aç.
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => navigate('tasks')}
                  className="min-h-[44px] px-4 rounded-xl bg-[#008C50] text-white text-xs font-bold shrink-0"
                >
                  Görevlere Git
                </button>
              </div>
            ) : (
              <div className="space-y-2.5 pt-2">
                {isActive ? (
                  <div className="p-4 rounded-2xl bg-[#008C50] text-white flex items-center justify-between gap-3">
                    <div className="flex items-center gap-2.5">
                      <CheckCircle2 className="w-6 h-6 shrink-0" />
                      <div>
                        <p className="text-sm font-bold">Kampanya Aktif!</p>
                        <p className="text-xs text-emerald-100">
                          Demo avantajın Ödüllerim ekranında seni bekliyor.
                        </p>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => navigate('rewards')}
                      className="min-h-[40px] px-3.5 rounded-xl bg-white text-[#005A38] text-xs font-bold shrink-0"
                    >
                      Ödüllere Git
                    </button>
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={handleStart}
                    className="w-full min-h-[50px] rounded-2xl bg-[#008C50] hover:bg-[#005A38] text-white font-bold text-sm transition"
                  >
                    Kampanyayı Başlat (Demo)
                  </button>
                )}

                {camp.postponable && (
                  <div className="space-y-1">
                    <button
                      type="button"
                      disabled={remainingRights <= 0}
                      onClick={() => setShowPostponeModal(true)}
                      className="w-full min-h-[46px] rounded-2xl border-2 border-slate-200 hover:border-[#008C50] disabled:opacity-50 disabled:hover:border-slate-200 bg-white text-[#112342] font-bold text-sm transition inline-flex items-center justify-center gap-2"
                    >
                      <Calendar className="w-4 h-4 text-[#008C50]" />
                      <span>
                        {remainingRights > 0
                          ? `Kampanyayı Ertele (${remainingRights} erteleme hakkın kaldı)`
                          : `Erteleme Hakkı Doldu (0/${camp.maxPostponements})`}
                      </span>
                    </button>
                    {remainingRights <= 0 && (
                      <p className="text-[11px] text-center text-[#667085]">
                        Bu kampanya için tüm erteleme haklarını kullandın.
                      </p>
                    )}
                  </div>
                )}
              </div>
            )}
          </div>
        </div>

        {/* Reward Earning & Conditions */}
        <div className="bg-white rounded-3xl p-5 border border-slate-200/70 shadow-xs space-y-4">
          <div>
            <h3 className="text-sm font-extrabold text-[#112342] mb-1">Ödül Kazanımı</h3>
            <p className="text-xs text-[#667085] leading-relaxed">{camp.rewardEarning}</p>
          </div>
          <div className="pt-3 border-t border-slate-100">
            <h3 className="text-sm font-extrabold text-[#112342] mb-2 inline-flex items-center gap-1.5">
              <Info className="w-4 h-4 text-[#008C50]" />
              Kampanya Koşulları (Konsept Demo)
            </h3>
            <ul className="space-y-2 text-xs text-[#667085] list-disc pl-4">
              {camp.terms.map((t, i) => (
                <li key={i} className="leading-relaxed">
                  {t}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {showPostponeModal && (
        <PostponeCampaignModal
          campaign={camp}
          currentDate={currentDate}
          remainingRights={remainingRights}
          onClose={() => setShowPostponeModal(false)}
          onConfirm={handlePostponeConfirm}
        />
      )}
    </Layout>
  );
};

