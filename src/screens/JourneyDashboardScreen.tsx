import React from 'react';
import {
  ChevronRight,
  Target,
  Gift,
  Award,
  Sparkles,
  CheckCircle2,
  Coins,
  Info,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { Layout } from '../components/Layout';
import { DynamicIcon, TierMedal } from '../components/BrandLogo';
import { getNextMilestone, getTierLabel, isTierUnlocked, TIERS } from '../data/tiers';
import { TASKS } from '../data/tasks';
import { INTEREST_OPTIONS } from '../data/interests';

export const JourneyDashboardScreen: React.FC = () => {
  const { state, navigate } = useApp();
  const { user, userTasks } = state;
  const milestone = getNextMilestone(user.totalPoints);

  // Personalized tasks for preview (matching user's interests & not completed/skipped)
  const recommendedTasks = TASKS.filter((t) => {
    const ut = userTasks[t.id];
    if (ut?.status === 'completed' || ut?.status === 'skipped') return false;
    return user.interests.includes(t.category as never) || t.category === 'temel';
  })
    .sort((a, b) => {
      const aInterest = user.interests.includes(a.category as never) ? 2 : 0;
      const bInterest = user.interests.includes(b.category as never) ? 2 : 0;
      const aFocus = user.focus && a.focusBoost?.includes(user.focus) ? 1 : 0;
      const bFocus = user.focus && b.focusBoost?.includes(user.focus) ? 1 : 0;
      return bInterest + bFocus - (aInterest + aFocus);
    })
    .slice(0, 3);

  return (
    <Layout title="Yolculuğum" darkHeader>
      <div className="space-y-5 animate-fade-in">
        {/* Deep Garanti Green Hero Banner */}
        <section className="-mx-4 sm:mx-0 sm:rounded-3xl bg-gradient-to-br from-[#005A38] via-[#007443] to-[#008C50] text-white px-5 pt-5 pb-7 shadow-md relative overflow-hidden">
          <div className="flex items-start justify-between gap-4 relative z-10">
            <div className="max-w-lg">
              <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-white/15 text-[11px] font-semibold">
                <Sparkles className="w-3 h-3" />
                Kişiselleştirilmiş Sadakat Deneyimi
              </span>
              <h2 className="mt-2 text-2xl sm:text-3xl font-extrabold tracking-tight">
                Merhaba {user.displayName},
              </h2>
              <p className="mt-1 text-sm text-emerald-50/95 leading-relaxed">
                Bankacılık deneyimini zenginleştir, isteğe bağlı görevleri tamamlayarak ayrıcalıklara ulaş.
              </p>
            </div>
            <div className="hidden sm:flex items-center justify-center w-16 h-16 rounded-2xl bg-white/15 shrink-0">
              <Gift className="w-8 h-8 text-[#FCD34D]" />
            </div>
          </div>

          {/* Progress Card inside Hero */}
          <button
            type="button"
            onClick={() => navigate('tiers')}
            className="mt-5 w-full text-left bg-white text-[#112342] rounded-2xl p-4 sm:p-5 shadow-lg hover:shadow-xl transition flex flex-col gap-3"
          >
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <TierMedal tier={milestone.nextTier ? milestone.nextTier.id : 'diamond'} size="md" />
                <div>
                  <p className="text-xs font-semibold text-[#667085]">
                    Mevcut Seviyen: <strong className="text-[#112342]">{getTierLabel(user.currentTier)}</strong>
                  </p>
                  <p className="text-sm sm:text-base font-extrabold text-[#112342]">
                    {milestone.nextTier
                      ? `${milestone.nextTier.displayName} Seviyeye İlerliyorsun`
                      : 'Diamond Seviyesine Ulaştın!'}
                  </p>
                </div>
              </div>
              <ChevronRight className="w-5 h-5 text-[#667085] shrink-0" />
            </div>

            <div>
              <div className="flex items-baseline justify-between mb-1.5">
                <div className="text-lg font-extrabold text-[#008C50]">
                  {user.totalPoints}{' '}
                  <span className="text-sm font-semibold text-[#667085]">
                    / {milestone.targetPoints} Puan
                  </span>
                </div>
                {milestone.nextTier && (
                  <span className="text-xs font-semibold text-[#667085]">
                    {milestone.remainingPoints} puan kaldı
                  </span>
                )}
              </div>
              <div className="h-2.5 bg-slate-100 rounded-full overflow-hidden">
                <div
                  className="h-full bg-[#008C50] rounded-full transition-all duration-500"
                  style={{ width: `${milestone.progressPercent}%` }}
                />
              </div>
            </div>
          </button>
        </section>

        {/* 3 Tier Badges (Gold 600, Platinum 800, Diamond 1.000 — Medals, NOT cards!) */}
        <section aria-labelledby="tiers-row-heading">
          <div className="flex items-center justify-between mb-2.5">
            <h3 id="tiers-row-heading" className="text-sm font-bold text-[#112342]">
              Sadakat Seviyeleri
            </h3>
            <button
              type="button"
              onClick={() => navigate('tiers')}
              className="text-xs font-bold text-[#008C50] hover:underline inline-flex items-center gap-0.5"
            >
              <span>Karşılaştır</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>
          <div className="grid grid-cols-3 gap-2.5 sm:gap-4">
            {TIERS.map((tier) => {
              const unlocked = isTierUnlocked(user.currentTier, tier.id);
              return (
                <button
                  key={tier.id}
                  type="button"
                  onClick={() => navigate('tier_detail', { tierId: tier.id })}
                  style={{
                    backgroundColor: unlocked ? tier.bgSoft : '#FFFFFF',
                    borderColor: unlocked ? tier.borderColor : '#E2E8F0',
                  }}
                  className="rounded-2xl p-3.5 sm:p-4 border shadow-xs hover:shadow-md transition flex flex-col items-center text-center relative"
                >
                  {unlocked && (
                    <span className="absolute top-2 right-2 text-[#008C50]" title="Açıldı">
                      <CheckCircle2 className="w-4 h-4" />
                    </span>
                  )}
                  <TierMedal tier={tier.id} size="md" locked={!unlocked} />
                  <span className="mt-2 text-sm font-extrabold text-[#112342]">{tier.shortName}</span>
                  <span className="text-xs font-semibold text-[#667085]">
                    {tier.targetPoints.toLocaleString('tr-TR')} Puan
                  </span>
                </button>
              );
            })}
          </div>
        </section>

        {/* Total Points Bar */}
        <button
          type="button"
          onClick={() => navigate('progress')}
          className="w-full bg-[#E6F4ED] hover:bg-[#daf0e4] border border-[#008C50]/15 rounded-2xl px-4 py-3.5 flex items-center justify-between transition"
        >
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-white text-[#D9A441] flex items-center justify-center shadow-xs">
              <Coins className="w-5 h-5" />
            </div>
            <div className="text-left">
              <p className="text-xs font-semibold text-[#005A38]">Toplam Puanım (Kümülatif)</p>
              <p className="text-lg font-extrabold text-[#005A38]">{user.totalPoints} Puan</p>
            </div>
          </div>
          <div className="flex items-center gap-1 text-xs font-bold text-[#005A38]">
            <span>İlerlemem</span>
            <ChevronRight className="w-4 h-4" />
          </div>
        </button>

        {/* 3 Quick Shortcuts: Görevlerim, Kampanyalar, Ödüller */}
        <div className="grid grid-cols-3 gap-2.5 sm:gap-4">
          {[
            { label: 'Görevlerim', icon: Target, screen: 'tasks' as const },
            { label: 'Kampanyalar', icon: Gift, screen: 'campaigns' as const },
            { label: 'Ödüllerim', icon: Award, screen: 'rewards' as const },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.label}
                type="button"
                onClick={() => navigate(item.screen)}
                className="bg-white rounded-2xl p-4 border border-slate-200/70 shadow-xs hover:border-[#008C50]/40 hover:shadow-sm transition flex flex-col items-center justify-center gap-2 min-h-[96px]"
              >
                <div className="w-11 h-11 rounded-2xl bg-[#E6F4ED] text-[#008C50] flex items-center justify-center">
                  <Icon className="w-5 h-5" />
                </div>
                <span className="text-xs sm:text-sm font-bold text-[#112342]">{item.label}</span>
              </button>
            );
          })}
        </div>

        {/* Personalized Recommended Tasks */}
        <section aria-labelledby="recommended-heading">
          <div className="flex items-center justify-between mb-3">
            <div>
              <h3 id="recommended-heading" className="text-base font-extrabold text-[#112342]">
                Sana Özel Görevler
              </h3>
              <p className="text-xs text-[#667085]">
                Seçtiğin ilgi alanlarına göre öne çıkarıldı
              </p>
            </div>
            <button
              type="button"
              onClick={() => navigate('tasks')}
              className="text-xs font-bold text-[#008C50] hover:underline inline-flex items-center gap-0.5 min-h-[36px]"
            >
              <span>Tümünü Gör</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>

          {recommendedTasks.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              {recommendedTasks.map((task) => (
                <button
                  key={task.id}
                  type="button"
                  onClick={() => navigate('task_detail', { taskId: task.id })}
                  className="bg-white rounded-2xl p-4 border border-slate-200/70 shadow-xs hover:border-[#008C50]/40 hover:shadow-sm transition text-left flex items-center md:flex-col md:items-start gap-3.5"
                >
                  <div className="w-12 h-12 rounded-2xl bg-[#E6F4ED] text-[#008C50] flex items-center justify-center shrink-0">
                    <DynamicIcon name={task.iconName} className="w-6 h-6" />
                  </div>
                  <div className="flex-1 min-w-0 w-full">
                    <p className="text-sm font-bold text-[#112342] leading-snug">{task.title}</p>
                    <p className="text-xs text-[#667085] mt-0.5 line-clamp-2">{task.summary}</p>
                    <div className="mt-2.5 flex items-center justify-between">
                      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-[#E6F4ED] text-[#005A38] text-xs font-bold">
                        {task.rewardLabel}
                      </span>
                      <span className="text-xs font-bold text-[#008C50] inline-flex items-center">
                        {task.ctaLabel}
                        <ChevronRight className="w-3.5 h-3.5" />
                      </span>
                    </div>
                  </div>
                </button>
              ))}
            </div>
          ) : (
            <div className="bg-white rounded-2xl p-5 border border-slate-200/70 text-center">
              <p className="text-sm font-bold text-[#112342]">Öne çıkan tüm görevleri tamamladın!</p>
              <button
                type="button"
                onClick={() => navigate('tasks')}
                className="mt-2 text-xs font-bold text-[#008C50] hover:underline"
              >
                Diğer tüm görevlere göz at
              </button>
            </div>
          )}
        </section>

        {/* Browse Tasks by Interest Category */}
        <section aria-labelledby="interest-grid-heading">
          <div className="flex items-center justify-between mb-3">
            <h3 id="interest-grid-heading" className="text-base font-extrabold text-[#112342]">
              İlgi Alanlarına Göre Görevler
            </h3>
            <button
              type="button"
              onClick={() => navigate('preferences')}
              className="text-xs font-semibold text-[#667085] hover:text-[#008C50]"
            >
              Tercihleri Düzenle
            </button>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
            {INTEREST_OPTIONS.map((opt) => {
              const isFav = user.interests.includes(opt.id);
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => navigate('tasks', { initialTaskCategory: opt.id })}
                  className="bg-white rounded-2xl p-4 border border-slate-200/70 hover:border-[#008C50]/40 hover:shadow-sm transition text-left flex flex-col justify-between min-h-[104px] relative"
                >
                  {isFav && (
                    <span className="absolute top-2.5 right-2.5 w-2 h-2 rounded-full bg-[#008C50]" title="İlgi alanın" />
                  )}
                  <div
                    className="w-10 h-10 rounded-xl flex items-center justify-center"
                    style={{ backgroundColor: opt.bgSoft, color: opt.color }}
                  >
                    <DynamicIcon name={opt.iconName} className="w-5 h-5" />
                  </div>
                  <div className="mt-3 flex items-center justify-between gap-1">
                    <span className="text-xs sm:text-sm font-bold text-[#112342]">{opt.label}</span>
                    <ChevronRight className="w-4 h-4 text-[#667085] shrink-0" />
                  </div>
                </button>
              );
            })}
          </div>
        </section>

        {/* Subtle Non-Card & Non-Cash Disclaimer */}
        <div className="p-3.5 rounded-2xl bg-white border border-slate-200/70 text-xs text-[#667085] flex items-start gap-2.5">
          <Info className="w-4 h-4 text-[#008C50] shrink-0 mt-0.5" />
          <span>
            Altın, Platinum ve Diamond sadakat seviyeleridir; ödeme kartı türü değildir. Kazanılan
            puanlar kümülatif olarak birikir, harcanabilir nakit yerine geçmez ve ay değişince sıfırlanmaz.
          </span>
        </div>
      </div>
    </Layout>
  );
};

