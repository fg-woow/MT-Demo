import React from 'react';
import { CheckCircle2, ChevronRight, Lock, Info, Sparkles } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { Layout } from '../components/Layout';
import { TierMedal } from '../components/BrandLogo';
import { getNextMilestone, getTierLabel, isTierUnlocked, TIERS } from '../data/tiers';
import { CAMPAIGNS } from '../data/campaigns';

export const TiersScreen: React.FC = () => {
  const { state, navigate } = useApp();
  const { user } = state;
  const milestone = getNextMilestone(user.totalPoints);

  return (
    <Layout title="Seviyeler ve Avantajlar">
      <div className="space-y-5 animate-fade-in">
        {/* Current Status Card */}
        <div className="bg-white rounded-3xl p-5 sm:p-6 border border-slate-200/70 shadow-xs">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <TierMedal tier={user.currentTier} size="lg" />
              <div>
                <span className="text-xs font-semibold text-[#667085]">Mevcut Sadakat Seviyen</span>
                <h2 className="text-2xl font-extrabold text-[#112342]">
                  {getTierLabel(user.currentTier)}
                </h2>
                <p className="text-sm font-bold text-[#008C50] mt-0.5">
                  Toplam {user.totalPoints} Puan
                </p>
              </div>
            </div>
            <div className="sm:text-right">
              {milestone.nextTier ? (
                <>
                  <p className="text-xs text-[#667085]">Bir sonraki aşama hedefi</p>
                  <p className="text-base font-extrabold text-[#112342]">
                    {milestone.nextTier.displayName} ({milestone.targetPoints} Puan)
                  </p>
                  <p className="text-xs font-semibold text-[#008C50] mt-0.5">
                    {milestone.remainingPoints} puan kaldı
                  </p>
                </>
              ) : (
                <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#E6F4FB] text-[#168FC8] text-xs font-bold">
                  <Sparkles className="w-4 h-4" />
                  En üst seviye olan Diamond açık!
                </span>
              )}
            </div>
          </div>

          {/* 3-Step Cumulative Milestone Bar */}
          <div className="mt-5">
            <div className="h-3 bg-slate-100 rounded-full overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-[#008C50] via-[#D9A441] to-[#168FC8] rounded-full transition-all duration-500"
                style={{ width: `${Math.min(100, Math.round((user.totalPoints / 1000) * 100))}%` }}
              />
            </div>
            <div className="mt-2 grid grid-cols-3 text-xs font-semibold text-[#667085]">
              <span>Altın: 600</span>
              <span className="text-center">Platinum: 800</span>
              <span className="text-right">Diamond: 1.000</span>
            </div>
          </div>
        </div>

        {/* 3 Tier Cards (Medals, NO card designs!) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {TIERS.map((tier) => {
            const unlocked = isTierUnlocked(user.currentTier, tier.id);
            const remaining = Math.max(0, tier.targetPoints - user.totalPoints);
            return (
              <div
                key={tier.id}
                style={{ borderColor: unlocked ? tier.borderColor : '#E2E8F0' }}
                className="bg-white rounded-3xl p-5 border-2 shadow-xs flex flex-col justify-between gap-4"
              >
                <div>
                  <div className="flex items-start justify-between gap-2">
                    <TierMedal tier={tier.id} size="lg" locked={!unlocked} />
                    <span
                      className={`px-2.5 py-1 rounded-full text-[11px] font-bold inline-flex items-center gap-1 ${
                        unlocked
                          ? 'bg-[#E6F4ED] text-[#005A38]'
                          : 'bg-slate-100 text-[#667085]'
                      }`}
                    >
                      {unlocked ? (
                        <>
                          <CheckCircle2 className="w-3.5 h-3.5" /> Açıldı
                        </>
                      ) : (
                        <>
                          <Lock className="w-3 h-3" /> {remaining} Puan Kaldı
                        </>
                      )}
                    </span>
                  </div>

                  <h3 className="mt-3 text-xl font-extrabold text-[#112342]">{tier.displayName}</h3>
                  <p className="text-xs font-bold" style={{ color: tier.color }}>
                    {tier.targetPoints.toLocaleString('tr-TR')} Toplam Puan Aşaması
                  </p>
                  <p className="mt-2 text-xs text-[#667085] leading-relaxed">{tier.tagline}</p>

                  <ul className="mt-4 space-y-2">
                    {tier.benefits.map((b, i) => (
                      <li key={i} className="flex items-start gap-2 text-xs text-[#112342]">
                        <CheckCircle2
                          className="w-4 h-4 shrink-0 mt-0.5"
                          style={{ color: tier.color }}
                        />
                        <span>{b.title}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  type="button"
                  onClick={() => navigate('tier_detail', { tierId: tier.id })}
                  className="w-full min-h-[44px] rounded-xl bg-[#F4F5F9] hover:bg-[#E6F4ED] text-[#112342] hover:text-[#005A38] text-xs font-bold inline-flex items-center justify-center gap-1 transition"
                >
                  <span>{tier.name} Detaylarını Gör</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            );
          })}
        </div>

        {/* Comparison Table */}
        <div className="bg-white rounded-3xl p-5 border border-slate-200/70 shadow-xs overflow-x-auto">
          <h3 className="text-base font-extrabold text-[#112342] mb-3">Seviye Karşılaştırması</h3>
          <table className="w-full min-w-[480px] text-xs sm:text-sm">
            <thead>
              <tr className="border-b border-slate-200 text-[#667085]">
                <th className="py-2.5 text-left font-semibold">Ayrıcalık (Konsept Örnek)</th>
                <th className="py-2.5 text-center font-bold text-[#D9A441]">Altın (600)</th>
                <th className="py-2.5 text-center font-bold text-[#7B8A9E]">Platinum (800)</th>
                <th className="py-2.5 text-center font-bold text-[#168FC8]">Diamond (1.000)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-[#112342]">
              {[
                ['Kişiselleştirilmiş market/restoran fırsatları', 'Temel', 'Gelişmiş', 'En Geniş'],
                ['1 aylık dijital platform üyeliği', 'Var', 'Var', 'Var'],
                ['Seçili konser bileti fırsatları', '—', 'Var', 'Var + Özel Çekiliş'],
                ['Seçili seyahat & uçuş indirimleri', '—', '—', 'Var'],
                ['Ek kampanya erteleme hakkı', 'Standart', '+1 Ek Hak', '+2 Ek Hak'],
                ['Ek bankacılık kolaylıkları', 'Seçili', 'Seçili', 'Genişletilmiş'],
              ].map((row) => (
                <tr key={row[0]}>
                  <td className="py-3 pr-3 font-medium">{row[0]}</td>
                  <td className="py-3 text-center font-semibold">{row[1]}</td>
                  <td className="py-3 text-center font-semibold">{row[2]}</td>
                  <td className="py-3 text-center font-bold text-[#168FC8]">{row[3]}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="p-3.5 rounded-2xl bg-white border border-slate-200/70 text-xs text-[#667085] flex items-start gap-2.5">
          <Info className="w-4 h-4 text-[#008C50] shrink-0 mt-0.5" />
          <span>
            Sadakat seviyeleri kredi veya banka kartı türü değildir; yeni kart basımı ya da kart
            yükseltmesi içermez. Puanlar kümülatiftir ve nakit karşılığı yoktur.
          </span>
        </div>
      </div>
    </Layout>
  );
};

export const TierDetailScreen: React.FC = () => {
  const { state, nav, navigate } = useApp();
  const tier = TIERS.find((t) => t.id === nav.tierId) ?? TIERS[0];
  const unlocked = isTierUnlocked(state.user.currentTier, tier.id);
  const remaining = Math.max(0, tier.targetPoints - state.user.totalPoints);
  const progress = Math.min(100, Math.round((state.user.totalPoints / tier.targetPoints) * 100));

  const tierCampaigns = CAMPAIGNS.filter((c) => c.minTier === tier.id);

  return (
    <Layout title={`${tier.displayName} Seviyesi`} showBack>
      <div className="max-w-3xl mx-auto space-y-5 animate-fade-in">
        {/* Tier Hero */}
        <div
          style={{ backgroundColor: tier.bgSoft, borderColor: tier.borderColor }}
          className="rounded-3xl p-6 border-2 flex flex-col sm:flex-row items-center sm:items-start gap-5 text-center sm:text-left"
        >
          <TierMedal tier={tier.id} size="xl" locked={!unlocked} />
          <div className="flex-1">
            <span
              className="inline-block px-3 py-1 rounded-full text-xs font-bold bg-white shadow-2xs"
              style={{ color: tier.color }}
            >
              {unlocked ? 'Seviye Açık' : `${remaining} puan kaldı`}
            </span>
            <h2 className="mt-2 text-2xl sm:text-3xl font-extrabold text-[#112342]">
              {tier.displayName}
            </h2>
            <p className="mt-1.5 text-sm text-[#667085] leading-relaxed">{tier.description}</p>

            <div className="mt-4">
              <div className="flex justify-between text-xs font-bold text-[#112342] mb-1">
                <span>İlerleme Durumun</span>
                <span>
                  {state.user.totalPoints} / {tier.targetPoints} Puan
                </span>
              </div>
              <div className="h-2.5 bg-white/90 rounded-full overflow-hidden">
                <div
                  className="h-full rounded-full transition-all duration-500"
                  style={{ width: `${progress}%`, backgroundColor: tier.color }}
                />
              </div>
            </div>
          </div>
        </div>

        {/* Benefits List */}
        <div className="bg-white rounded-3xl p-5 sm:p-6 border border-slate-200/70 shadow-xs space-y-3">
          <h3 className="text-base font-extrabold text-[#112342]">
            {tier.name} Seviyesi Avantajları
          </h3>
          <div className="space-y-3">
            {tier.benefits.map((b, idx) => (
              <div
                key={idx}
                className="p-4 rounded-2xl bg-[#F4F5F9] flex items-start gap-3"
              >
                <CheckCircle2 className="w-5 h-5 shrink-0 mt-0.5" style={{ color: tier.color }} />
                <div>
                  <p className="text-sm font-bold text-[#112342]">{b.title}</p>
                  <p className="text-xs text-[#667085] mt-0.5 leading-relaxed">{b.detail}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Campaigns unlocked at this tier */}
        {tierCampaigns.length > 0 && (
          <div className="bg-white rounded-3xl p-5 sm:p-6 border border-slate-200/70 shadow-xs space-y-3">
            <h3 className="text-base font-extrabold text-[#112342]">
              Bu Seviyede Öne Çıkan Örnek Kampanyalar
            </h3>
            <div className="space-y-2.5">
              {tierCampaigns.map((camp) => (
                <button
                  key={camp.id}
                  type="button"
                  onClick={() => navigate('campaign_detail', { campaignId: camp.id })}
                  className="w-full p-4 rounded-2xl border border-slate-200 hover:border-[#008C50]/40 text-left flex items-center justify-between gap-3 transition"
                >
                  <div>
                    <p className="text-sm font-bold text-[#112342]">{camp.title}</p>
                    <p className="text-xs text-[#667085] mt-0.5">{camp.shortBenefit}</p>
                  </div>
                  <ChevronRight className="w-5 h-5 text-[#667085] shrink-0" />
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Quick switch between 3 tiers */}
        <div className="flex flex-wrap gap-2 justify-center">
          {TIERS.map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => navigate('tier_detail', { tierId: t.id })}
              className={`min-h-[42px] px-4 rounded-xl text-xs font-bold border transition ${
                t.id === tier.id
                  ? 'bg-[#112342] text-white border-[#112342]'
                  : 'bg-white text-[#667085] border-slate-200 hover:border-slate-300'
              }`}
            >
              {t.displayName} ({t.targetPoints})
            </button>
          ))}
        </div>
      </div>
    </Layout>
  );
};

