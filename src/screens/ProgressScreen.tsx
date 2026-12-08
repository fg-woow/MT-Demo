import React from 'react';
import { CheckCircle2, ChevronRight, Award, Target, Gift, Sparkles } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { Layout } from '../components/Layout';
import { TierMedal } from '../components/BrandLogo';
import { getNextMilestone, getTierLabel, isTierUnlocked, TIERS } from '../data/tiers';
import { TASKS } from '../data/tasks';

export const ProgressScreen: React.FC = () => {
  const { state, navigate } = useApp();
  const { user, userTasks, userCampaigns, rewards } = state;

  const milestone = getNextMilestone(user.totalPoints);
  const completedTasks = TASKS.filter((t) => userTasks[t.id]?.status === 'completed');
  const activeCampaignCount = Object.values(userCampaigns).filter((c) => c.status === 'active').length;
  const totalBenefitTL = rewards.reduce((sum, r) => sum + r.estimatedValueTL, 0);

  const nextSuggestions = TASKS.filter((t) => {
    const st = userTasks[t.id]?.status;
    return st !== 'completed' && st !== 'skipped';
  }).slice(0, 3);

  return (
    <Layout title="İlerlemem">
      <div className="@container space-y-5 animate-fade-in">
        {/* Top Metrics */}
        <div className="grid grid-cols-2 @2xl:grid-cols-4 gap-3">
          <div className="bg-white rounded-2xl p-4 border border-slate-200/70 shadow-xs">
            <p className="text-xs font-semibold text-[#667085]">Toplam Puanım</p>
            <p className="text-2xl font-extrabold text-[#008C50] mt-1">{user.totalPoints}</p>
            <p className="text-[11px] text-[#667085] mt-0.5">Kümülatif, sıfırlanmaz</p>
          </div>
          <div className="bg-white rounded-2xl p-4 border border-slate-200/70 shadow-xs">
            <p className="text-xs font-semibold text-[#667085]">Tamamlanan Görev</p>
            <p className="text-2xl font-extrabold text-[#112342] mt-1">
              {completedTasks.length}{' '}
              <span className="text-sm font-semibold text-[#667085]">/ {TASKS.length}</span>
            </p>
            <p className="text-[11px] text-[#667085] mt-0.5">İsteğe bağlı ilerleme</p>
          </div>
          <div className="bg-white rounded-2xl p-4 border border-slate-200/70 shadow-xs">
            <p className="text-xs font-semibold text-[#667085]">Aktif Kampanya</p>
            <p className="text-2xl font-extrabold text-[#112342] mt-1">{activeCampaignCount}</p>
            <p className="text-[11px] text-[#667085] mt-0.5">Katıldığın fırsatlar</p>
          </div>
          <div className="bg-white rounded-2xl p-4 border border-slate-200/70 shadow-xs">
            <p className="text-xs font-semibold text-[#667085]">Tahmini Fayda</p>
            <p className="text-2xl font-extrabold text-[#D9A441] mt-1">
              {totalBenefitTL.toLocaleString('tr-TR')} TL
            </p>
            <p className="text-[11px] text-[#667085] mt-0.5">{rewards.length} aktif ödül</p>
          </div>
        </div>

        {/* Tier Roadmap */}
        <div className="bg-white rounded-3xl p-4 @xl:p-6 border border-slate-200/70 shadow-xs">
          <div className="flex items-start justify-between gap-2 mb-4">
            <div className="min-w-0">
              <h2 className="text-base font-extrabold text-[#112342]">Yolculuk Aşamaları</h2>
              <p className="text-xs text-[#667085] mt-0.5 leading-snug">
                Mevcut seviyen: <strong>{getTierLabel(user.currentTier)}</strong>
                {milestone.nextTier &&
                  ` • ${milestone.nextTier.displayName} hedefine ${milestone.remainingPoints} puan kaldı`}
              </p>
            </div>
            <button
              type="button"
              onClick={() => navigate('tiers')}
              className="text-xs font-bold text-[#008C50] hover:underline shrink-0"
            >
              Detaylar
            </button>
          </div>

          <div className="grid grid-cols-3 gap-2 @xl:gap-3">
            {TIERS.map((tier) => {
              const unlocked = isTierUnlocked(user.currentTier, tier.id);
              return (
                <button
                  key={tier.id}
                  type="button"
                  onClick={() => navigate('tier_detail', { tierId: tier.id })}
                  className={`p-2.5 @xl:p-4 rounded-2xl border flex flex-col items-center text-center @xl:flex-row @xl:items-center @xl:text-left gap-2 @xl:gap-3 transition min-w-0 ${
                    unlocked
                      ? 'border-[#008C50]/40 bg-[#F8FDFB]'
                      : 'border-slate-200 bg-white hover:border-slate-300'
                  }`}
                >
                  <TierMedal tier={tier.id} size="md" locked={!unlocked} />
                  <div className="min-w-0 w-full @xl:flex-1">
                    <p className="text-xs @xl:text-sm font-extrabold text-[#112342] truncate">
                      <span className="@xl:hidden">{tier.shortName}</span>
                      <span className="hidden @xl:inline">{tier.displayName}</span>
                    </p>
                    <p className="text-[11px] @xl:text-xs text-[#667085]">{tier.targetPoints} Puan</p>
                    <p
                      className="text-[10px] @xl:text-[11px] font-bold mt-0.5 leading-tight"
                      style={{ color: unlocked ? '#008C50' : '#667085' }}
                    >
                      {unlocked ? 'Açıldı' : `${Math.max(0, tier.targetPoints - user.totalPoints)} puan kaldı`}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Next Recommended Actions */}
        {nextSuggestions.length > 0 && (
          <div className="bg-white rounded-3xl p-5 border border-slate-200/70 shadow-xs space-y-3">
            <div className="flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-[#008C50]" />
              <h2 className="text-base font-extrabold text-[#112342]">Sıradaki Öneriler</h2>
            </div>
            <div className="space-y-2.5">
              {nextSuggestions.map((task) => (
                <button
                  key={task.id}
                  type="button"
                  onClick={() => navigate('task_detail', { taskId: task.id })}
                  className="w-full p-3.5 rounded-2xl bg-[#F4F5F9] hover:bg-[#E6F4ED]/60 transition flex items-center justify-between gap-3 text-left"
                >
                  <div className="min-w-0">
                    <p className="text-sm font-bold text-[#112342] truncate">{task.title}</p>
                    <p className="text-xs text-[#667085] truncate">{task.summary}</p>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <span className="px-2.5 py-1 rounded-full bg-white text-[#005A38] text-xs font-bold">
                      {task.rewardLabel}
                    </span>
                    <ChevronRight className="w-4 h-4 text-[#667085]" />
                  </div>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Completed Tasks History */}
        <div className="bg-white rounded-3xl p-5 border border-slate-200/70 shadow-xs space-y-3">
          <h2 className="text-base font-extrabold text-[#112342]">Tamamlanan Görevler</h2>
          {completedTasks.length > 0 ? (
            <div className="divide-y divide-slate-100">
              {completedTasks.map((task) => {
                const ut = userTasks[task.id];
                return (
                  <div key={task.id} className="py-3 flex items-center justify-between gap-3">
                    <div className="flex items-center gap-2.5 min-w-0">
                      <CheckCircle2 className="w-5 h-5 text-[#008C50] shrink-0" />
                      <div className="min-w-0">
                        <p className="text-sm font-bold text-[#112342] truncate">{task.title}</p>
                        {ut?.completedAt && (
                          <p className="text-[11px] text-[#667085]">
                            Tamamlandı: {ut.completedAt.split('-').reverse().join('.')}
                          </p>
                        )}
                      </div>
                    </div>
                    <span className="text-xs font-extrabold text-[#008C50] shrink-0">
                      +{ut?.awardedPoints ?? task.maxPoints} Puan
                    </span>
                  </div>
                );
              })}
            </div>
          ) : (
            <p className="text-xs text-[#667085]">Henüz tamamlanan görev yok.</p>
          )}
        </div>

        {/* Quick Links */}
        <div className="grid grid-cols-3 gap-2.5">
          <button
            type="button"
            onClick={() => navigate('tasks')}
            className="p-3.5 rounded-2xl bg-white border border-slate-200/70 text-xs font-bold text-[#112342] flex flex-col items-center gap-1.5"
          >
            <Target className="w-5 h-5 text-[#008C50]" />
            <span>Görevlerim</span>
          </button>
          <button
            type="button"
            onClick={() => navigate('campaigns')}
            className="p-3.5 rounded-2xl bg-white border border-slate-200/70 text-xs font-bold text-[#112342] flex flex-col items-center gap-1.5"
          >
            <Gift className="w-5 h-5 text-[#008C50]" />
            <span>Kampanyalar</span>
          </button>
          <button
            type="button"
            onClick={() => navigate('rewards')}
            className="p-3.5 rounded-2xl bg-white border border-slate-200/70 text-xs font-bold text-[#112342] flex flex-col items-center gap-1.5"
          >
            <Award className="w-5 h-5 text-[#008C50]" />
            <span>Ödüllerim</span>
          </button>
        </div>
      </div>
    </Layout>
  );
};

