import React, { useState, useMemo } from 'react';
import { CheckCircle2, ChevronRight, Gift, Plane, RotateCcw, Star } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { Layout } from '../components/Layout';
import { DynamicIcon } from '../components/BrandLogo';
import { GoldStarCoin } from '../components/RichIcons';
import { TASKS } from '../data/tasks';
import { INTEREST_OPTIONS, MONTHLY_BILL_POINTS_CAP } from '../data/interests';
import { getNextMilestone } from '../data/tiers';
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
    <Layout>
      <div className="space-y-4 animate-fade-in">
        {/* Top Light-Green Sunlit Header with Golden Gift Box (matches Görevlerim Ekranı-5.png) */}
        {!activeInterestBanner ? (
          <section className="-mx-4 -mt-2 relative overflow-hidden bg-white px-4 pt-3 pb-4">
            <img
              src="/images/gift-hero-light.jpg"
              alt=""
              aria-hidden="true"
              className="absolute right-0 top-0 h-44 w-full object-cover object-right pointer-events-none select-none"
            />
            <div className="relative z-10 max-w-[65%]">
              <h1 className="text-[28px] font-extrabold text-[#006834] tracking-tight leading-tight">
                Görevlerim
              </h1>
              <p className="mt-1 text-xs text-[#344054] leading-snug font-medium">
                Sana özel görevleri tamamla, puan kazan, avantajlardan yararlan.
              </p>
            </div>

            {/* Floating White Split Summary Card (matches Görevlerim Ekranı-5.png) */}
            <button
              type="button"
              onClick={() => navigate('tiers')}
              className="mt-4 w-full relative z-10 bg-white rounded-[22px] p-3.5 shadow-[0_8px_24px_rgba(17,35,66,0.08)] border border-slate-100 flex items-center gap-3 text-left"
            >
              <GoldStarCoin className="w-12 h-12" />
              <div className="pr-3 border-r border-slate-200">
                <p className="text-[11px] font-semibold text-[#475467]">Toplam Puanım</p>
                <p className="text-2xl font-extrabold text-[#006834] leading-tight">
                  {user.totalPoints}
                </p>
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-xs font-extrabold text-[#112342]">
                  {milestone.nextTier ? `${milestone.nextTier.shortName} Seviye` : 'Diamond Seviye'}
                </p>
                <p className="text-xs font-semibold text-[#475467] mt-0.5">
                  <strong className="text-[#112342]">{user.totalPoints}</strong> / {milestone.targetPoints} Puan
                </p>
                <div className="mt-1.5 h-2 bg-[#E3F5EA] rounded-full overflow-hidden">
                  <div
                    className="h-full bg-[#008C50] rounded-full transition-all duration-500"
                    style={{ width: `${milestone.progressPercent}%` }}
                  />
                </div>
              </div>
              <ChevronRight className="w-4 h-4 text-[#112342] shrink-0" />
            </button>
          </section>
        ) : (
          /* Category-specific Photo Banner (matches Seyahat Görevleri Ekranı-6.png) */
          <div className="relative rounded-[24px] overflow-hidden min-h-[138px] flex items-center shadow-[0_8px_22px_rgba(17,35,66,0.08)]">
            <img
              src={activeInterestBanner.image}
              alt={activeInterestBanner.bannerTitle}
              className="absolute inset-0 w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#E9F9F2] via-[#E9F9F2]/85 to-transparent" />
            <div className="relative z-10 p-4 max-w-[66%]">
              <h1 className="text-[20px] font-extrabold text-[#005A38] leading-tight">
                {activeInterestBanner.bannerTitle}
              </h1>
              <p className="text-xs text-[#112342] mt-1.5 font-medium leading-snug">
                {activeInterestBanner.bannerSubtitle}
              </p>
            </div>
          </div>
        )}

        {/* Underlined Tabs matching Görevlerim Ekranı-5.png */}
        <div className="flex items-center border-b border-slate-200/80 -mx-4 px-4 bg-white">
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
                className={`flex-1 min-h-[44px] text-sm font-bold transition relative ${
                  active ? 'text-[#007A3D]' : 'text-[#667085] hover:text-[#112342]'
                }`}
              >
                <span className="inline-flex items-center gap-1">
                  {active && selectedCategory === 'seyahat' && tab.id === 'recommended' && (
                    <Plane className="w-3.5 h-3.5" />
                  )}
                  {tab.label}
                </span>
                {active && (
                  <span className="absolute bottom-0 left-3 right-3 h-[3px] rounded-t-full bg-[#008C50]" />
                )}
              </button>
            );
          })}
        </div>

        {/* Category Filter Pills */}
        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-0.5">
          <button
            type="button"
            onClick={() => setSelectedCategory('all')}
            className={`min-h-[34px] px-3.5 rounded-full text-xs font-bold shrink-0 border transition ${
              selectedCategory === 'all'
                ? 'bg-[#007A3D] text-white border-[#007A3D]'
                : 'bg-white text-[#475467] border-slate-200'
            }`}
          >
            Tümü
          </button>
          {INTEREST_OPTIONS.map((opt) => (
            <button
              key={opt.id}
              type="button"
              onClick={() => setSelectedCategory(opt.id)}
              className={`min-h-[34px] px-3.5 rounded-full text-xs font-bold shrink-0 border transition inline-flex items-center gap-1.5 ${
                selectedCategory === opt.id
                  ? 'bg-[#E9FBF0] text-[#006834] border-[#008C50]'
                  : 'bg-white text-[#475467] border-slate-200'
              }`}
            >
              <DynamicIcon name={opt.iconName} className="w-3.5 h-3.5" />
              <span>{opt.label}</span>
            </button>
          ))}
          <button
            type="button"
            onClick={() => setSelectedCategory('temel')}
            className={`min-h-[34px] px-3.5 rounded-full text-xs font-bold shrink-0 border transition ${
              selectedCategory === 'temel'
                ? 'bg-[#E9FBF0] text-[#006834] border-[#008C50]'
                : 'bg-white text-[#475467] border-slate-200'
            }`}
          >
            Temel Bankacılık
          </button>
        </div>

        {/* Task Cards */}
        {visibleTasks.length > 0 ? (
          <div className="space-y-3">
            {visibleTasks.map((task) => {
              const ut = userTasks[task.id];
              const status = ut?.status ?? 'not_started';
              const isCompleted = status === 'completed';
              const isSkipped = status === 'skipped';
              const isBill = task.interactionType === 'bill_payment';
              const billPts = ut?.meta?.monthlyBillPoints ?? 0;

              /* Category view style (matches Seyahat Görevleri Ekranı-6.png with progress bar) */
              if (activeInterestBanner) {
                const progressPct = isCompleted ? 100 : isBill ? Math.round((billPts / MONTHLY_BILL_POINTS_CAP) * 100) : 0;
                const progressText = isCompleted ? '1/1' : isBill ? `${billPts}/${MONTHLY_BILL_POINTS_CAP}` : '0/1';
                return (
                  <button
                    key={task.id}
                    type="button"
                    onClick={() => navigate('task_detail', { taskId: task.id })}
                    className={`w-full text-left rounded-[22px] p-4 border transition flex items-center gap-3.5 ${
                      isCompleted
                        ? 'bg-[#EDFAF2] border-[#BCECD0]'
                        : 'bg-white border-slate-100 shadow-[0_6px_18px_rgba(17,35,66,0.06)]'
                    }`}
                  >
                    <div className="w-12 h-12 rounded-full bg-[#E5F7EC] text-[#008C50] flex items-center justify-center shrink-0">
                      <DynamicIcon name={task.iconName} className="w-6 h-6" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-2">
                        <h3 className="text-[14.5px] font-extrabold text-[#112342] leading-snug">
                          {task.title}
                        </h3>
                        <ChevronRight className="w-4 h-4 text-[#475467] shrink-0 mt-0.5" />
                      </div>
                      <p className="text-xs text-[#667085] mt-0.5 line-clamp-1">{task.summary}</p>
                      <p className="text-xs font-extrabold text-[#007A3D] mt-1">{task.rewardLabel}</p>
                      <div className="mt-1.5 flex items-center gap-2">
                        <div className="flex-1 h-2 bg-slate-200/80 rounded-full overflow-hidden">
                          <div
                            className="h-full bg-[#00A859] rounded-full transition-all duration-500"
                            style={{ width: `${progressPct}%` }}
                          />
                        </div>
                        <span className="text-[11px] font-bold text-[#475467] shrink-0">
                          {progressText}
                        </span>
                        {isCompleted && <CheckCircle2 className="w-4 h-4 text-[#008C50] shrink-0" />}
                      </div>
                    </div>
                  </button>
                );
              }

              /* Main Görevlerim card style (matches Görevlerim Ekranı-5.png with left square thumbnail + green pill CTA) */
              return (
                <div
                  key={task.id}
                  onClick={() => !isSkipped && navigate('task_detail', { taskId: task.id })}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if ((e.key === 'Enter' || e.key === ' ') && !isSkipped) {
                      navigate('task_detail', { taskId: task.id });
                    }
                  }}
                  className={`bg-white rounded-[22px] p-3 border shadow-[0_6px_20px_rgba(17,35,66,0.06)] transition flex items-center gap-3 cursor-pointer ${
                    isCompleted
                      ? 'border-[#008C50]/30 bg-[#F4FCF7]'
                      : isSkipped
                      ? 'border-slate-200 opacity-75'
                      : 'border-slate-100 hover:border-[#008C50]/35'
                  }`}
                >
                  {/* Square Rounded Thumbnail on Left */}
                  <div className="w-[82px] h-[82px] rounded-2xl overflow-hidden bg-[#E9FBF0] shrink-0 relative">
                    {task.image ? (
                      <img
                        src={task.image}
                        alt={task.title}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-[#008C50]">
                        <DynamicIcon name={task.iconName} className="w-8 h-8" />
                      </div>
                    )}
                    {isCompleted && (
                      <div className="absolute inset-0 bg-[#008C50]/35 flex items-center justify-center">
                        <CheckCircle2 className="w-7 h-7 text-white drop-shadow" />
                      </div>
                    )}
                  </div>

                  {/* Middle & Bottom Right Pill CTA */}
                  <div className="flex-1 min-w-0 flex flex-col justify-between">
                    <div>
                      <h3 className="text-[14px] font-extrabold text-[#112342] leading-snug">
                        {task.title}
                      </h3>
                      <p className="text-[11.5px] text-[#475467] mt-0.5 line-clamp-2 leading-snug">
                        {task.summary}
                      </p>
                    </div>

                    <div className="mt-2.5 flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#E9FBF0] text-[#006834] text-[11.5px] font-extrabold">
                        <Star className="w-3.5 h-3.5 fill-[#FBBF24] text-[#D97706]" />
                        <span>
                          {isCompleted
                            ? `+${ut?.awardedPoints ?? task.maxPoints} Puan`
                            : task.rewardLabel}
                        </span>
                      </span>

                      {isSkipped ? (
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            restoreTask(task.id);
                          }}
                          className="min-h-[34px] px-3 rounded-full bg-slate-100 text-[#112342] text-[11.5px] font-bold inline-flex items-center gap-1"
                        >
                          <RotateCcw className="w-3 h-3" />
                          <span>Geri Al</span>
                        </button>
                      ) : (
                        <span
                          className={`min-h-[34px] px-3.5 rounded-full text-[11.5px] font-bold inline-flex items-center gap-0.5 shrink-0 ${
                            isCompleted
                              ? 'bg-[#E9FBF0] text-[#006834]'
                              : 'bg-[#007A3D] text-white shadow-xs'
                          }`}
                        >
                          <span>{isCompleted ? 'Tamamlandı' : task.ctaLabel}</span>
                          {!isCompleted && <ChevronRight className="w-3.5 h-3.5" />}
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="bg-white rounded-[22px] p-7 text-center border border-slate-100">
            <p className="text-sm font-extrabold text-[#112342]">Bu görünümde görev bulunmuyor</p>
            <p className="text-xs text-[#667085] mt-1">
              Diğer görevleri görmek için &quot;Tümü&quot; sekmesine geçebilirsin.
            </p>
            <button
              type="button"
              onClick={() => {
                setActiveTab('all');
                setSelectedCategory('all');
              }}
              className="mt-3 min-h-[40px] px-5 rounded-full bg-[#007A3D] text-white text-xs font-bold"
            >
              Tüm Görevleri Gör
            </button>
          </div>
        )}

        {/* Category Bonus Footer Banner (matches bottom of Seyahat Görevleri Ekranı-6.png) */}
        {activeInterestBanner && (
          <div className="rounded-[22px] bg-[#E8F9EE] border border-[#C6EED6] p-4 flex items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-white text-[#008C50] flex items-center justify-center shrink-0">
                <Gift className="w-5 h-5" />
              </div>
              <p className="text-xs font-semibold text-[#112342] leading-snug">
                Bu kategorideki görevleri tamamla,{' '}
                <strong className="text-[#006834]">ek sürpriz ödül fırsatlarını yakala!</strong>
              </p>
            </div>
          </div>
        )}

        {hasMore && (
          <div className="text-center pt-1">
            <button
              type="button"
              onClick={() => setShowAllItems(true)}
              className="min-h-[42px] px-5 rounded-full bg-white border border-slate-200 text-xs font-bold text-[#007A3D] shadow-2xs"
            >
              Daha Fazla Görev ({filteredTasks.length - 8})
            </button>
          </div>
        )}
      </div>
    </Layout>
  );
};
