import React, { useState, useMemo } from 'react';
import { CheckCircle2, ChevronRight, RotateCcw, SlidersHorizontal, Sparkles } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { Layout } from '../components/Layout';
import { DynamicIcon, TierMedal } from '../components/BrandLogo';
import { TASKS } from '../data/tasks';
import { INTEREST_OPTIONS, MONTHLY_BILL_POINTS_CAP } from '../data/interests';
import { getNextMilestone, getTierLabel } from '../data/tiers';
import type { TaskCategory } from '../types';

type TaskTab = 'recommended' | 'all' | 'completed';

export const TasksScreen: React.FC = () => {
  const { state, nav, navigate, restoreTask } = useApp();
  const { user, userTasks } = state;

  const [activeTab, setActiveTab] = useState<TaskTab>('recommended');
  const [selectedCategory, setSelectedCategory] = useState<TaskCategory | 'all'>(
    nav.initialTaskCategory ?? 'all'
  );
  const [showAllItems, setShowAllItems] = useState(false);

  const milestone = getNextMilestone(user.totalPoints);
  const activeInterestBanner =
    selectedCategory !== 'all' && selectedCategory !== 'temel'
      ? INTEREST_OPTIONS.find((i) => i.id === selectedCategory)
      : null;

  const filteredTasks = useMemo(() => {
    return TASKS.filter((task) => {
      const ut = userTasks[task.id];
      const status = ut?.status ?? 'not_started';

      if (selectedCategory !== 'all' && task.category !== selectedCategory) {
        return false;
      }

      if (activeTab === 'completed') {
        return status === 'completed';
      }

      if (activeTab === 'recommended') {
        if (status === 'completed' || status === 'skipped') return false;
        if (selectedCategory !== 'all') return true;
        return user.interests.includes(task.category as never) || task.category === 'temel';
      }

      // 'all' tab shows everything (including skipped & completed)
      return true;
    }).sort((a, b) => {
      const aDone = userTasks[a.id]?.status === 'completed' ? 1 : 0;
      const bDone = userTasks[b.id]?.status === 'completed' ? 1 : 0;
      if (aDone !== bDone) return aDone - bDone;

      const aMatch = user.interests.includes(a.category as never) ? 2 : 0;
      const bMatch = user.interests.includes(b.category as never) ? 2 : 0;
      const aFocus = user.focus && a.focusBoost?.includes(user.focus) ? 1 : 0;
      const bFocus = user.focus && b.focusBoost?.includes(user.focus) ? 1 : 0;
      return bMatch + bFocus - (aMatch + aFocus);
    });
  }, [activeTab, selectedCategory, user.interests, user.focus, userTasks]);

  const visibleTasks = showAllItems ? filteredTasks : filteredTasks.slice(0, 8);
  const hasMore = filteredTasks.length > 8 && !showAllItems;

  return (
    <Layout title="Görevlerim">
      <div className="space-y-4 animate-fade-in">
        {/* Compact Points & Tier Summary Strip */}
        <button
          type="button"
          onClick={() => navigate('tiers')}
          className="w-full bg-white rounded-2xl p-4 border border-slate-200/70 shadow-xs flex items-center justify-between gap-4 hover:border-[#008C50]/40 transition"
        >
          <div className="flex items-center gap-3">
            <TierMedal tier={user.currentTier} size="sm" />
            <div className="text-left">
              <p className="text-[11px] font-semibold text-[#667085]">Toplam Puanım</p>
              <p className="text-xl font-extrabold text-[#005A38] leading-tight">{user.totalPoints}</p>
            </div>
          </div>
          <div className="flex-1 max-w-xs text-left">
            <div className="flex items-center justify-between text-xs mb-1">
              <span className="font-bold text-[#112342]">{getTierLabel(user.currentTier)}</span>
              <span className="font-semibold text-[#667085]">
                {user.totalPoints} / {milestone.targetPoints}
              </span>
            </div>
            <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
              <div
                className="h-full bg-[#008C50] rounded-full transition-all duration-500"
                style={{ width: `${milestone.progressPercent}%` }}
              />
            </div>
          </div>
          <ChevronRight className="w-5 h-5 text-[#667085] shrink-0" />
        </button>

        {/* Tabs: Sana Özel / Tümü / Tamamlanan */}
        <div className="bg-white rounded-2xl p-1.5 border border-slate-200/70 grid grid-cols-3 gap-1">
          {[
            { id: 'recommended' as const, label: 'Sana Özel' },
            { id: 'all' as const, label: 'Tümü' },
            { id: 'completed' as const, label: 'Tamamlanan' },
          ].map((tab) => {
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => {
                  setActiveTab(tab.id);
                  setShowAllItems(false);
                }}
                className={`min-h-[42px] rounded-xl text-sm font-bold transition ${
                  active
                    ? 'bg-[#008C50] text-white shadow-xs'
                    : 'text-[#667085] hover:bg-slate-50 hover:text-[#112342]'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Category Filter Chips */}
        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
          <button
            type="button"
            onClick={() => setSelectedCategory('all')}
            className={`min-h-[38px] px-3.5 rounded-full text-xs font-bold shrink-0 border transition ${
              selectedCategory === 'all'
                ? 'bg-[#112342] text-white border-[#112342]'
                : 'bg-white text-[#667085] border-slate-200 hover:border-slate-300'
            }`}
          >
            Tümü
          </button>
          {INTEREST_OPTIONS.map((opt) => (
            <button
              key={opt.id}
              type="button"
              onClick={() => setSelectedCategory(opt.id)}
              className={`min-h-[38px] px-3.5 rounded-full text-xs font-bold shrink-0 border transition inline-flex items-center gap-1.5 ${
                selectedCategory === opt.id
                  ? 'bg-[#E6F4ED] text-[#005A38] border-[#008C50]'
                  : 'bg-white text-[#667085] border-slate-200 hover:border-slate-300'
              }`}
            >
              <DynamicIcon name={opt.iconName} className="w-3.5 h-3.5" />
              <span>{opt.label}</span>
            </button>
          ))}
          <button
            type="button"
            onClick={() => setSelectedCategory('temel')}
            className={`min-h-[38px] px-3.5 rounded-full text-xs font-bold shrink-0 border transition ${
              selectedCategory === 'temel'
                ? 'bg-[#E6F4ED] text-[#005A38] border-[#008C50]'
                : 'bg-white text-[#667085] border-slate-200 hover:border-slate-300'
            }`}
          >
            Temel Bankacılık
          </button>
        </div>

        {/* Category Specific Photo Banner (like Mockup 6: Seyahat Tutkunlarına Özel Görevler) */}
        {activeInterestBanner && (
          <div className="relative rounded-3xl overflow-hidden min-h-[136px] flex items-center shadow-xs">
            <img
              src={activeInterestBanner.image}
              alt={activeInterestBanner.bannerTitle}
              className="absolute inset-0 w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#005A38]/92 via-[#005A38]/75 to-transparent" />
            <div className="relative z-10 p-5 text-white max-w-md">
              <h2 className="text-lg sm:text-xl font-extrabold leading-tight">
                {activeInterestBanner.bannerTitle}
              </h2>
              <p className="text-xs sm:text-sm text-emerald-50 mt-1">
                {activeInterestBanner.bannerSubtitle}
              </p>
            </div>
          </div>
        )}

        {/* Personalization Info Line */}
        {activeTab === 'recommended' && !activeInterestBanner && (
          <div className="flex items-center justify-between text-xs text-[#667085] px-1">
            <span className="inline-flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-[#008C50]" />
              Görevler isteğe bağlıdır; detaylar görev sayfasında yer alır.
            </span>
            <button
              type="button"
              onClick={() => navigate('preferences')}
              className="inline-flex items-center gap-1 font-bold text-[#008C50] hover:underline shrink-0 ml-2"
            >
              <SlidersHorizontal className="w-3.5 h-3.5" />
              <span>Tercihler</span>
            </button>
          </div>
        )}

        {/* Compact Task Cards List */}
        {visibleTasks.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {visibleTasks.map((task) => {
              const ut = userTasks[task.id];
              const status = ut?.status ?? 'not_started';
              const isCompleted = status === 'completed';
              const isSkipped = status === 'skipped';
              const isBill = task.interactionType === 'bill_payment';
              const billPts = ut?.meta?.monthlyBillPoints ?? 0;

              return (
                <div
                  key={task.id}
                  className={`bg-white rounded-2xl p-4 border shadow-xs transition flex flex-col justify-between gap-3 ${
                    isCompleted
                      ? 'border-[#008C50]/30 bg-[#F8FDFB]'
                      : isSkipped
                      ? 'border-slate-200 opacity-75'
                      : 'border-slate-200/70 hover:border-[#008C50]/40 hover:shadow-sm'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => navigate('task_detail', { taskId: task.id })}
                    className="text-left flex items-start gap-3.5 w-full"
                  >
                    <div
                      className={`w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 ${
                        isCompleted
                          ? 'bg-[#008C50] text-white'
                          : 'bg-[#E6F4ED] text-[#008C50]'
                      }`}
                    >
                      {isCompleted ? (
                        <CheckCircle2 className="w-6 h-6" />
                      ) : (
                        <DynamicIcon name={task.iconName} className="w-6 h-6" />
                      )}
                    </div>

                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-2">
                        <h3 className="text-sm sm:text-base font-bold text-[#112342] leading-snug">
                          {task.title}
                        </h3>
                        <ChevronRight className="w-4 h-4 text-[#667085] shrink-0 mt-0.5" />
                      </div>
                      <p className="text-xs text-[#667085] mt-0.5 line-clamp-2">{task.summary}</p>
                    </div>
                  </button>

                  {/* Compact Footer Row */}
                  <div className="flex items-center justify-between gap-2 pt-2 border-t border-slate-100">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span
                        className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-bold ${
                          isCompleted
                            ? 'bg-[#008C50] text-white'
                            : 'bg-[#E6F4ED] text-[#005A38]'
                        }`}
                      >
                        {isCompleted
                          ? `Tamamlandı (+${ut?.awardedPoints ?? task.maxPoints} Puan)`
                          : task.rewardLabel}
                      </span>
                      {isBill && !isCompleted && billPts > 0 && (
                        <span className="text-[11px] font-semibold text-[#667085]">
                          Bu ay: {billPts}/{MONTHLY_BILL_POINTS_CAP} Puan
                        </span>
                      )}
                      {isSkipped && (
                        <span className="text-[11px] font-semibold text-[#D18B24]">Atlandı</span>
                      )}
                    </div>

                    {isSkipped ? (
                      <button
                        type="button"
                        onClick={() => restoreTask(task.id)}
                        className="min-h-[36px] px-3 rounded-xl bg-slate-100 hover:bg-slate-200 text-xs font-bold text-[#112342] inline-flex items-center gap-1"
                      >
                        <RotateCcw className="w-3.5 h-3.5" />
                        <span>Geri Al</span>
                      </button>
                    ) : (
                      <button
                        type="button"
                        onClick={() => navigate('task_detail', { taskId: task.id })}
                        className={`min-h-[36px] px-3.5 rounded-xl text-xs font-bold transition ${
                          isCompleted
                            ? 'bg-slate-100 text-[#667085] hover:bg-slate-200'
                            : 'bg-[#008C50] hover:bg-[#005A38] text-white'
                        }`}
                      >
                        {isCompleted ? 'Detay' : task.ctaLabel}
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="bg-white rounded-3xl p-8 text-center border border-slate-200/70">
            <p className="text-base font-bold text-[#112342]">Bu görünümde gösterilecek görev yok</p>
            <p className="text-xs text-[#667085] mt-1">
              Diğer görevleri görmek için &quot;Tümü&quot; sekmesine geçebilir veya filtreyi temizleyebilirsin.
            </p>
            <div className="mt-4 flex justify-center gap-2">
              <button
                type="button"
                onClick={() => {
                  setActiveTab('all');
                  setSelectedCategory('all');
                }}
                className="min-h-[42px] px-5 rounded-xl bg-[#008C50] text-white text-xs font-bold"
              >
                Tüm Görevleri Gör
              </button>
            </div>
          </div>
        )}

        {hasMore && (
          <div className="text-center pt-1">
            <button
              type="button"
              onClick={() => setShowAllItems(true)}
              className="min-h-[44px] px-6 rounded-2xl bg-white border border-slate-200 hover:border-[#008C50] text-sm font-bold text-[#008C50] transition"
            >
              Daha Fazla Görev Göster ({filteredTasks.length - 8} görev daha)
            </button>
          </div>
        )}
      </div>
    </Layout>
  );
};
