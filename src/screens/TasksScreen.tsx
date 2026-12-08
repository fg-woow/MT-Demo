import React, { useState, useMemo } from 'react';
import { CheckCircle2, ChevronRight, RotateCcw, Sparkles, X } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { Layout } from '../components/Layout';
import { DynamicIcon } from '../components/BrandLogo';
import {
  BottomGreenHills,
  MockupTitleRow,
  MockupTrophy,
  YolculugumBrandBar,
} from '../components/MockupArt';
import { TASKS } from '../data/tasks';
import { INTEREST_OPTIONS } from '../data/interests';
import type { TaskCategory } from '../types';

type TaskTab = 'recommended' | 'all';

const CATEGORY_ICON_STYLE: Record<string, { bg: string; color: string }> = {
  alisveris: { bg: '#E8F9EC', color: '#16A34A' },
  seyahat: { bg: '#E6F6FD', color: '#0284C7' },
  birikim: { bg: '#FEF9E7', color: '#CA8A04' },
  dijital: { bg: '#F3ECFE', color: '#7C3AED' },
  egitim: { bg: '#EEF4FF', color: '#2563EB' },
  yasam_saglik: { bg: '#FEEFF2', color: '#E11D48' },
  temel: { bg: '#E8F9EC', color: '#0E7A2F' },
};

export const TasksScreen: React.FC = () => {
  const { state, nav, navigate, goBack, restoreTask } = useApp();
  const { user, userTasks } = state;

  const [activeTab, setActiveTab] = useState<TaskTab>('recommended');
  const [selectedCategory, setSelectedCategory] = useState<TaskCategory | 'all'>(
    nav.initialTaskCategory ?? 'all'
  );
  const [showAllItems, setShowAllItems] = useState(false);

  const activeCategoryLabel =
    selectedCategory === 'all'
      ? null
      : selectedCategory === 'temel'
      ? 'Temel Bankacılık'
      : INTEREST_OPTIONS.find((i) => i.id === selectedCategory)?.label ?? null;

  const filteredTasks = useMemo(() => {
    return TASKS.filter((task) => {
      const ut = userTasks[task.id];
      const status = ut?.status ?? 'not_started';

      if (selectedCategory !== 'all' && task.category !== selectedCategory) {
        return false;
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
    <Layout hideTopBar whiteBg>
      <div className="space-y-3.5 animate-fade-in">
        {/* Garanti BBVA | Yolculuğum */}
        <YolculugumBrandBar variant="inline" />

        {/* Soft Mint Motivation Banner with Green Trophy (matches Mockup 2) */}
        <div className="rounded-[22px] bg-gradient-to-r from-[#F4FCF5] via-[#EEFBF0] to-[#E2F7E6] px-4 py-3.5 relative overflow-hidden flex items-center justify-between gap-2 border border-[#D8F3DD]">
          <div className="flex items-start gap-2 relative z-10 max-w-[66%]">
            <Sparkles className="w-4 h-4 text-[#65A30D] fill-[#84CC16] shrink-0 mt-0.5" />
            <p className="text-[13.5px] text-[#1F2937] leading-snug">
              Sana özel görevlerle puanlarını artır,{' '}
              <strong className="font-extrabold text-[#0B2E1E]">seviyeni yükselt!</strong>
            </p>
          </div>
          <MockupTrophy className="w-16 h-15 relative z-10" />
          <svg
            viewBox="0 0 220 36"
            className="absolute right-0 bottom-0 w-44 h-8 pointer-events-none"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <path d="M0 36 Q70 8 220 26 L220 36 Z" fill="#BCEFB8" fillOpacity="0.55" />
          </svg>
        </div>

        {/* ← Görevlerim */}
        <MockupTitleRow title="Görevlerim" onBack={goBack} align="left" />

        {/* Clean 2-Tab Bar (Sana Özel / Tümü) matching Mockup 2 */}
        <div className="grid grid-cols-2 gap-2.5 items-end">
          <button
            type="button"
            onClick={() => {
              setActiveTab('recommended');
              setShowAllItems(false);
            }}
            className={`pb-2.5 pt-2 text-[15px] font-extrabold transition relative text-center ${
              activeTab === 'recommended'
                ? 'text-[#0E7A2F]'
                : 'text-[#374151] bg-[#F5F7F9] rounded-full py-2.5'
            }`}
          >
            Sana Özel
            {activeTab === 'recommended' && (
              <span className="absolute bottom-0 inset-x-0 h-[3.5px] rounded-full bg-[#16B828]" />
            )}
          </button>

          <button
            type="button"
            onClick={() => {
              setActiveTab('all');
              setShowAllItems(false);
            }}
            className={`pb-2.5 pt-2 text-[15px] font-extrabold transition relative text-center ${
              activeTab === 'all'
                ? 'text-[#0E7A2F]'
                : 'text-[#374151] bg-[#F5F7F9] rounded-full py-2.5'
            }`}
          >
            Tümü
            {activeTab === 'all' && (
              <span className="absolute bottom-0 inset-x-0 h-[3.5px] rounded-full bg-[#16B828]" />
            )}
          </button>
        </div>

        {/* Active Category Filter Chip (shown only if navigated from a specific category) */}
        {activeCategoryLabel && (
          <div className="flex items-center gap-2">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#E8F9EC] text-[#0E7A2F] text-xs font-bold">
              <span>Kategori: {activeCategoryLabel}</span>
              <button
                type="button"
                onClick={() => setSelectedCategory('all')}
                aria-label="Filtreyi temizle"
                className="hover:bg-[#0E7A2F]/10 rounded-full p-0.5"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </span>
          </div>
        )}

        {/* Clean White Task Cards matching Mockup 2 */}
        {visibleTasks.length > 0 ? (
          <div className="space-y-3 pt-1">
            {visibleTasks.map((task) => {
              const ut = userTasks[task.id];
              const status = ut?.status ?? 'not_started';
              const isCompleted = status === 'completed';
              const isSkipped = status === 'skipped';
              const iconStyle = CATEGORY_ICON_STYLE[task.category] ?? CATEGORY_ICON_STYLE.temel;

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
                  className={`bg-white rounded-[20px] p-4 border shadow-[0_6px_22px_rgba(17,35,66,0.06)] transition flex items-center gap-3.5 cursor-pointer active:scale-[0.99] ${
                    isCompleted
                      ? 'border-[#16A34A]/30 bg-[#F7FDF9]'
                      : isSkipped
                      ? 'border-slate-200 opacity-75'
                      : 'border-slate-100 hover:border-[#16A34A]/35'
                  }`}
                >
                  {/* Pastel Rounded-Square Icon Tile */}
                  <div
                    className="w-14 h-14 rounded-2xl flex items-center justify-center shrink-0"
                    style={{ backgroundColor: iconStyle.bg, color: iconStyle.color }}
                  >
                    <DynamicIcon name={task.iconName} className="w-7 h-7" strokeWidth={1.9} />
                  </div>

                  {/* Title + Description + Soft Green Points Pill */}
                  <div className="flex-1 min-w-0">
                    <h3 className="text-[15px] font-extrabold text-[#0B1F17] leading-snug">
                      {task.title}
                    </h3>
                    <p className="text-[12.5px] text-[#475467] mt-0.5 line-clamp-2 leading-snug">
                      {task.summary}
                    </p>
                    <div className="mt-2 flex items-center gap-2">
                      <span className="inline-flex items-center px-3 py-0.5 rounded-full bg-[#DCFCE7] text-[#0E7A2F] text-[12.5px] font-extrabold">
                        {isCompleted
                          ? `+${ut?.awardedPoints ?? task.maxPoints} Puan`
                          : task.rewardLabel}
                      </span>
                      {isCompleted && (
                        <span className="inline-flex items-center gap-1 text-[11.5px] font-bold text-[#15803D]">
                          <CheckCircle2 className="w-3.5 h-3.5" />
                          Tamamlandı
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Right Action */}
                  {isSkipped ? (
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        restoreTask(task.id);
                      }}
                      className="min-h-[34px] px-3 rounded-full bg-slate-100 text-[#112342] text-xs font-bold inline-flex items-center gap-1 shrink-0"
                    >
                      <RotateCcw className="w-3.5 h-3.5" />
                      <span>Geri Al</span>
                    </button>
                  ) : (
                    <ChevronRight className="w-5 h-5 text-[#1F2937] shrink-0" />
                  )}
                </div>
              );
            })}
          </div>
        ) : (
          <div className="bg-white rounded-[22px] p-7 text-center border border-slate-100 shadow-xs">
            <p className="text-sm font-extrabold text-[#112342]">Bu sekmede görev bulunmuyor</p>
            <p className="text-xs text-[#667085] mt-1">
              Diğer görevleri görmek için &quot;Tümü&quot; sekmesine geçebilirsin.
            </p>
            <button
              type="button"
              onClick={() => {
                setActiveTab('all');
                setSelectedCategory('all');
              }}
              className="mt-3 min-h-[40px] px-5 rounded-full bg-[#0E7A2F] text-white text-xs font-bold"
            >
              Tüm Görevleri Gör
            </button>
          </div>
        )}

        {hasMore && (
          <div className="text-center pt-1">
            <button
              type="button"
              onClick={() => setShowAllItems(true)}
              className="min-h-[40px] px-5 rounded-full bg-[#F5F7F9] hover:bg-[#E8F9EC] text-xs font-bold text-[#0E7A2F] transition"
            >
              Daha Fazla Görev ({filteredTasks.length - 8})
            </button>
          </div>
        )}

        <BottomGreenHills />
      </div>
    </Layout>
  );
};
