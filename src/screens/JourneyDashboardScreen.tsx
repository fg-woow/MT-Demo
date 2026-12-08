import React from 'react';
import {
  ArrowRight,
  ChevronRight,
  Gem,
  Gift,
  ListChecks,
  TicketPercent,
  User as UserIcon,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { Layout } from '../components/Layout';
import { BrandLogo } from '../components/BrandLogo';
import {
  BottomGreenHills,
  MockupGiftBox,
  MockupShoppingBags,
  RibbonMedal,
} from '../components/MockupArt';
import { getNextMilestone } from '../data/tiers';
import { TASKS } from '../data/tasks';

export const JourneyDashboardScreen: React.FC = () => {
  const { state, navigate } = useApp();
  const { user, userTasks, rewards } = state;
  const milestone = getNextMilestone(user.totalPoints);

  const nextTask =
    TASKS.find((t) => {
      const st = userTasks[t.id]?.status;
      return st !== 'completed' && st !== 'skipped' && user.interests.includes(t.category as never);
    }) ??
    TASKS.find((t) => {
      const st = userTasks[t.id]?.status;
      return st !== 'completed' && st !== 'skipped';
    }) ??
    TASKS[0];

  const totalBenefitTL = rewards.reduce((sum, r) => sum + r.estimatedValueTL, 0);

  const tierTitle =
    user.currentTier === 'diamond'
      ? 'Diamond Seviye'
      : user.currentTier === 'platinum'
      ? 'Platinum Seviye'
      : user.currentTier === 'altin'
      ? 'Gold Seviye'
      : 'Başlangıç Seviye';

  const tierCardStyle =
    user.currentTier === 'diamond'
      ? {
          bg: 'from-[#F4FBFF] via-[#E8F6FE] to-[#DCF0FC]',
          border: 'border-[#BAE6FD]/70',
          title: 'text-[#0369A1]',
          bar: 'from-[#38BDF8] to-[#0284C7]',
        }
      : user.currentTier === 'platinum'
      ? {
          bg: 'from-[#F8FAFC] via-[#F1F5F9] to-[#E2E8F0]',
          border: 'border-slate-200',
          title: 'text-[#475569]',
          bar: 'from-[#94A3B8] to-[#475569]',
        }
      : {
          bg: 'from-[#FFFDF5] via-[#FFF8E4] to-[#FEEFC8]',
          border: 'border-[#F5DFA2]/60',
          title: 'text-[#8C6210]',
          bar: 'from-[#E5B84B] via-[#C68E1E] to-[#9E6B0D]',
        };

  return (
    <Layout hideTopBar whiteBg>
      <div className="space-y-4 animate-fade-in">
        {/* Top Centered Garanti BBVA + Right Profile Icon + Big "Yolculuğum" Title */}
        <header className="pt-3 pb-1 relative flex flex-col items-center">
          <div className="w-full flex items-center justify-center relative">
            <BrandLogo />
            <button
              type="button"
              onClick={() => navigate('preferences')}
              aria-label="Tercihlerim ve Profil"
              className="absolute right-0 w-9 h-9 rounded-full border-2 border-[#168A3E] text-[#168A3E] hover:bg-[#EBF9EE] inline-flex items-center justify-center transition"
            >
              <UserIcon className="w-4.5 h-4.5 stroke-[2.2]" />
            </button>
          </div>
          <h1 className="mt-2.5 text-[28px] font-extrabold text-[#0B2E1E] tracking-tight leading-none">
            Yolculuğum
          </h1>
        </header>

        {/* Tier Progress Card (Soft Gold/Cream Gradient matching Mockup 1) */}
        <button
          type="button"
          onClick={() => navigate('tiers')}
          className={`w-full text-left rounded-[22px] p-4 bg-gradient-to-br ${tierCardStyle.bg} border ${tierCardStyle.border} shadow-[0_8px_24px_rgba(180,130,25,0.10)] transition active:scale-[0.99]`}
        >
          <div className="flex items-center gap-3.5">
            <RibbonMedal
              tier={user.currentTier === 'baslangic' ? 'altin' : user.currentTier}
              size="md"
            />
            <div className="flex-1 min-w-0">
              <p className={`text-[21px] font-extrabold leading-tight ${tierCardStyle.title}`}>
                {tierTitle}
              </p>
              <p className="text-[15px] font-semibold text-[#1F2937] mt-0.5">
                {user.totalPoints.toLocaleString('tr-TR')} /{' '}
                {milestone.targetPoints.toLocaleString('tr-TR')} Puan
              </p>
            </div>
            <ChevronRight className="w-5 h-5 text-[#1F2937] shrink-0" />
          </div>

          <div className="mt-3.5 h-3 bg-black/8 rounded-full overflow-hidden">
            <div
              className={`h-full bg-gradient-to-r ${tierCardStyle.bar} rounded-full transition-all duration-500`}
              style={{ width: `${Math.max(8, milestone.progressPercent)}%` }}
            />
          </div>

          <p className="mt-2.5 text-[13px] text-[#374151] leading-snug">
            {milestone.nextTier ? (
              <>
                {milestone.nextTier.shortName} seviyesine ulaşmana{' '}
                <strong className="text-[#0E7A2F] font-extrabold">
                  {milestone.remainingPoints} puan
                </strong>{' '}
                kaldı!
              </>
            ) : (
              <strong className="text-[#0E7A2F] font-extrabold">
                En üst seviye olan Diamond ayrıcalıklarının tümü açık!
              </strong>
            )}
          </p>
        </button>

        {/* "Bir sonraki adımın hazır!" Mint Banner Card */}
        <button
          type="button"
          onClick={() => navigate('task_detail', { taskId: nextTask.id })}
          className="w-full text-left rounded-[22px] p-4 bg-gradient-to-r from-[#EEFBF0] via-[#E8F9EB] to-[#E2F7E6] border border-[#D1F2D8] flex items-center gap-3.5 transition active:scale-[0.99]"
        >
          <MockupShoppingBags className="w-18 h-18" />
          <div className="flex-1 min-w-0">
            <p className="text-[15.5px] font-extrabold text-[#0B3B1E] leading-snug">
              Bir sonraki adımın hazır!
            </p>
            <p className="text-[13px] text-[#374151] mt-1 leading-snug line-clamp-2">
              {nextTask.summary} ({nextTask.rewardLabel})
            </p>
            <span className="mt-2 inline-flex items-center gap-1.5 text-[13.5px] font-extrabold text-[#0E7A2F]">
              <span>Görevi incele</span>
              <ArrowRight className="w-4 h-4 stroke-[2.5]" />
            </span>
          </div>
        </button>

        {/* 2x2 Quick Navigation Grid matching Mockup 1 */}
        <div className="grid grid-cols-2 gap-3">
          {[
            { label: 'Görevlerim', icon: ListChecks, screen: 'tasks' as const },
            { label: 'Kampanyalarım', icon: TicketPercent, screen: 'campaigns' as const },
            { label: 'Ödüllerim', icon: Gift, screen: 'rewards' as const },
            { label: 'Seviyelerim', icon: Gem, screen: 'tiers' as const },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.label}
                type="button"
                onClick={() => navigate(item.screen)}
                className="bg-white rounded-[20px] p-4 border border-slate-100 shadow-[0_6px_22px_rgba(17,35,66,0.06)] hover:border-[#16A34A]/35 transition flex items-center justify-between gap-2 text-left active:scale-[0.99]"
              >
                <div className="flex flex-col gap-2.5 min-w-0">
                  <div className="w-11 h-11 rounded-full bg-[#E8F9EC] text-[#15803D] flex items-center justify-center shrink-0">
                    <Icon className="w-5.5 h-5.5 stroke-[2]" />
                  </div>
                  <span className="text-[14.5px] font-extrabold text-[#0B1F17] truncate">
                    {item.label}
                  </span>
                </div>
                <ChevronRight className="w-4.5 h-4.5 text-[#374151] shrink-0" />
              </button>
            );
          })}
        </div>

        {/* "Bugüne kadar kazandığın avantaj" Card */}
        <button
          type="button"
          onClick={() => navigate('rewards')}
          className="w-full text-left rounded-[22px] px-4 py-3.5 bg-gradient-to-r from-[#F3FCF4] via-[#EEFBF0] to-[#E5F7E8] border border-[#D4F2DA] flex items-center justify-between gap-3 transition active:scale-[0.99]"
        >
          <div>
            <p className="text-[13.5px] font-medium text-[#374151]">
              Bugüne kadar kazandığın avantaj
            </p>
            <p className="text-[30px] font-extrabold text-[#0E8A2D] leading-tight mt-0.5 tracking-tight">
              {totalBenefitTL.toLocaleString('tr-TR')} TL
            </p>
          </div>
          <MockupGiftBox className="w-18 h-16" />
        </button>

        <BottomGreenHills />
      </div>
    </Layout>
  );
};
