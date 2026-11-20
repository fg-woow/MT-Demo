import React from 'react';
import {
  ChevronRight,
  Target,
  Gift,
  Award,
  Info,
  CheckCircle2,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { Layout } from '../components/Layout';
import { DynamicIcon, TierMedal } from '../components/BrandLogo';
import { GoldCoinsStack, GoldStarCoin, InterestIllustration } from '../components/RichIcons';
import { getNextMilestone, isTierUnlocked, TIERS } from '../data/tiers';
import { TASKS } from '../data/tasks';
import { INTEREST_OPTIONS } from '../data/interests';

export const JourneyDashboardScreen: React.FC = () => {
  const { state, navigate, showToast } = useApp();
  const { user, userTasks } = state;
  const milestone = getNextMilestone(user.totalPoints);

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

  const pastelTileStyles: Record<string, string> = {
    seyahat: 'bg-[#E9FBF1] border-[#C9F2DB]',
    alisveris: 'bg-[#F5EEFF] border-[#E4D4FC]',
    birikim: 'bg-[#FFF9E6] border-[#FBE9B2]',
    egitim: 'bg-[#EEF5FF] border-[#D4E4FC]',
    yasam_saglik: 'bg-[#FFF0F3] border-[#FCD5DE]',
    dijital: 'bg-[#ECFAF7] border-[#C8EFE7]',
  };

  return (
    <Layout darkHeader>
      <div className="space-y-4 animate-fade-in">
        {/* Deep Emerald Green Hero + Glowing Golden Gift Box + Overlapping Progress Card (matches App Dashboard-4.png) */}
        <section className="-mx-4 -mt-2 relative">
          <div className="bg-gradient-to-br from-[#004D2E] via-[#00663B] to-[#008C50] text-white px-5 pt-2 pb-16 relative overflow-hidden">
            {/* Glowing Gift Box Illustration on Right */}
            <img
              src="/images/gift-hero-dark.jpg"
              alt=""
              aria-hidden="true"
              className="absolute right-0 top-1 w-44 h-44 object-contain pointer-events-none select-none mix-blend-lighten opacity-95"
            />
            <div className="relative z-10 max-w-[62%]">
              <h1 className="text-[30px] font-extrabold tracking-tight leading-tight">
                Yolculuğum
              </h1>
              <p className="mt-1.5 text-[15px] font-bold text-white">
                Merhaba {user.displayName},
              </p>
              <p className="mt-1 text-xs text-emerald-50/90 leading-relaxed">
                Bankacılık deneyimini zenginleştir, görevlerini tamamlayarak ayrıcalıklara ulaş.
              </p>
            </div>

            {/* Curved soft light-green wave behind floating progress card */}
            <svg
              viewBox="0 0 430 44"
              preserveAspectRatio="none"
              className="absolute bottom-0 left-0 w-full h-10 pointer-events-none"
              aria-hidden="true"
            >
              <path
                d="M0,26 C130,2 300,38 430,8 L430,44 L0,44 Z"
                fill="#D5F4E2"
                fillOpacity="0.45"
              />
              <path
                d="M0,34 C140,14 290,42 430,20 L430,44 L0,44 Z"
                fill="#F7F9FB"
              />
            </svg>
          </div>

          {/* Floating White Progress Card */}
          <div className="px-4 -mt-12 relative z-10">
            <button
              type="button"
              onClick={() => navigate('tiers')}
              className="w-full text-left bg-white rounded-[24px] p-4 shadow-[0_10px_28px_rgba(17,35,66,0.09)] border border-slate-100 flex items-center gap-3.5 transition active:scale-[0.99]"
            >
              <GoldStarCoin className="w-13 h-13" />
              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between gap-2">
                  <p className="text-sm font-extrabold text-[#112342] leading-snug">
                    {milestone.nextTier
                      ? `${milestone.nextTier.shortName} Seviyeye ilerliyorsun`
                      : 'Diamond Seviyesine ulaştın!'}
                  </p>
                  <span
                    onClick={(e) => {
                      e.stopPropagation();
                      showToast(
                        'Puanlar kümülatif birikir ve ay değişince sıfırlanmaz. Seviyeler ödeme kartı türü değildir.'
                      );
                    }}
                    className="text-[#667085] hover:text-[#008C50] p-0.5"
                    title="Bilgi"
                  >
                    <Info className="w-4 h-4" />
                  </span>
                </div>
                <div className="mt-1 flex items-center justify-between">
                  <p className="text-[17px] font-extrabold text-[#008C50]">
                    {user.totalPoints}{' '}
                    <span className="text-sm font-semibold text-[#112342]">
                      / {milestone.targetPoints} Puan
                    </span>
                  </p>
                  <ChevronRight className="w-5 h-5 text-[#112342]" />
                </div>
                <div className="mt-2 h-2.5 bg-[#E6ECF0] rounded-full overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-[#008C50] to-[#22C55E] rounded-full transition-all duration-500"
                    style={{ width: `${milestone.progressPercent}%` }}
                  />
                </div>
              </div>
            </button>
          </div>
        </section>

        {/* 3 Connected Pastel Tier Cards (Gold 600, Platinum 800, Diamond 1.000 — matches App Dashboard-4.png) */}
        <section className="relative pt-1">
          <div
            className="absolute top-1/2 left-10 right-10 h-[3px] bg-slate-200/80 -translate-y-1/2 pointer-events-none"
            aria-hidden="true"
          />
          <div className="grid grid-cols-3 gap-2.5 relative z-10">
            {TIERS.map((tier) => {
              const unlocked = isTierUnlocked(user.currentTier, tier.id);
              const gradientBg =
                tier.id === 'altin'
                  ? 'from-[#FFFDF5] via-[#FFF6D6] to-[#FDEBB0]'
                  : tier.id === 'platinum'
                  ? 'from-[#FFFFFF] via-[#F4F7FA] to-[#E9EFF5]'
                  : 'from-[#F7FCFF] via-[#EBF7FE] to-[#DDF1FC]';

              return (
                <button
                  key={tier.id}
                  type="button"
                  onClick={() => navigate('tier_detail', { tierId: tier.id })}
                  className={`rounded-[22px] p-3.5 bg-gradient-to-b ${gradientBg} border border-white shadow-[0_6px_18px_rgba(17,35,66,0.06)] hover:shadow-md transition flex flex-col items-center text-center relative`}
                >
                  {unlocked && (
                    <span className="absolute top-2 right-2 text-[#008C50]">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                    </span>
                  )}
                  <TierMedal tier={tier.id} size="md" locked={!unlocked} />
                  <span className="mt-2 text-sm font-extrabold text-[#112342]">{tier.shortName}</span>
                  <span className="text-[11.5px] font-semibold text-[#475467]">
                    {tier.targetPoints.toLocaleString('tr-TR')} Puan
                  </span>
                </button>
              );
            })}
          </div>
        </section>

        {/* Soft Mint Toplam Puanım Bar with Gold Coin Stack */}
        <button
          type="button"
          onClick={() => navigate('progress')}
          className="w-full rounded-[20px] bg-[#E8F9EE] hover:bg-[#DCF4E5] px-4 py-3 flex items-center justify-between transition shadow-[0_4px_14px_rgba(0,140,80,0.06)]"
        >
          <div className="flex items-center gap-3">
            <GoldCoinsStack className="w-10 h-10" />
            <div className="text-left">
              <p className="text-xs font-semibold text-[#344054]">Toplam Puanım</p>
              <p className="text-lg font-extrabold text-[#005A38] leading-tight">
                {user.totalPoints} Puan
              </p>
            </div>
          </div>
          <ChevronRight className="w-5 h-5 text-[#112342]" />
        </button>

        {/* 3 White Elevated Shortcut Cards (Görevlerim, Kampanyalar, Ödüller) */}
        <div className="grid grid-cols-3 gap-2.5">
          {[
            { label: 'Görevlerim', icon: Target, screen: 'tasks' as const },
            { label: 'Kampanyalar', icon: Gift, screen: 'campaigns' as const },
            { label: 'Ödüller', icon: Award, screen: 'rewards' as const },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.label}
                type="button"
                onClick={() => navigate(item.screen)}
                className="bg-white rounded-[20px] py-4 px-2 shadow-[0_6px_18px_rgba(17,35,66,0.06)] border border-slate-100 hover:border-[#008C50]/30 transition flex flex-col items-center justify-center gap-2"
              >
                <Icon className="w-7 h-7 text-[#008C50] stroke-[2]" />
                <span className="text-xs font-extrabold text-[#112342]">{item.label}</span>
              </button>
            );
          })}
        </div>

        {/* Scenic Green Hills Banner ("Daha fazla puan, daha fazla ayrıcalık! [Görevleri Keşfet >]") */}
        <div
          onClick={() => navigate('tasks')}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') navigate('tasks');
          }}
          className="relative rounded-[24px] overflow-hidden min-h-[126px] flex items-center cursor-pointer shadow-[0_6px_18px_rgba(17,35,66,0.07)] group"
        >
          <img
            src="/images/hills-path-banner.jpg"
            alt="Yeşil tepelerde ilerleyen yol"
            className="absolute inset-0 w-full h-full object-cover object-right group-hover:scale-[1.02] transition duration-500"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#EEF9F2] via-[#EEF9F2]/90 to-transparent" />
          <div className="relative z-10 p-4 max-w-[66%]">
            <p className="text-[16px] font-extrabold text-[#005A38] leading-snug">
              Daha fazla puan,
              <br />
              daha fazla ayrıcalık!
            </p>
            <span className="mt-2.5 inline-flex items-center gap-1 px-4 py-1.5 rounded-full bg-white text-[#112342] text-xs font-extrabold shadow-xs">
              <span>Görevleri Keşfet</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </span>
          </div>
        </div>

        {/* Compact "Sana Özel Görevler" 3-card row (matches Ödüllü Yolculuk-2.png) */}
        <section>
          <div className="flex items-center justify-between mb-2.5">
            <h2 className="text-[15px] font-extrabold text-[#112342]">Sana Özel Görevler</h2>
            <button
              type="button"
              onClick={() => navigate('tasks')}
              className="text-xs font-bold text-[#008C50] inline-flex items-center gap-0.5"
            >
              <span>Tümünü Gör</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="grid grid-cols-3 gap-2.5">
            {recommendedTasks.map((task) => (
              <button
                key={task.id}
                type="button"
                onClick={() => navigate('task_detail', { taskId: task.id })}
                className="bg-white rounded-[18px] p-3 border border-slate-100 shadow-[0_4px_14px_rgba(17,35,66,0.05)] hover:border-[#008C50]/35 transition text-left flex flex-col justify-between min-h-[116px]"
              >
                <div className="w-9 h-9 rounded-xl bg-[#E9FBF0] text-[#008C50] flex items-center justify-center">
                  <DynamicIcon name={task.iconName} className="w-5 h-5" />
                </div>
                <div className="mt-2">
                  <p className="text-[11.5px] font-extrabold text-[#112342] leading-tight line-clamp-2">
                    {task.title}
                  </p>
                  <p className="text-[11.5px] font-extrabold text-[#008C50] mt-1">
                    {task.rewardLabel}
                  </p>
                </div>
              </button>
            ))}
          </div>
        </section>

        {/* 2x3 Colorful Pastel Interest Tiles (matches Ödüllü Yolculuk-2.png) */}
        <section>
          <div className="flex items-center justify-between mb-2.5">
            <h2 className="text-[15px] font-extrabold text-[#112342]">
              İlgi Alanlarına Göre Görevler
            </h2>
          </div>
          <div className="grid grid-cols-3 gap-2.5">
            {INTEREST_OPTIONS.map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => navigate('tasks', { initialTaskCategory: opt.id })}
                className={`rounded-[20px] p-3 border text-left flex flex-col justify-between min-h-[96px] transition hover:scale-[1.01] ${
                  pastelTileStyles[opt.id] ?? 'bg-white border-slate-100'
                }`}
              >
                <InterestIllustration id={opt.id} className="w-9 h-9" />
                <div className="mt-2 flex items-center justify-between gap-1">
                  <span className="text-[11.5px] font-extrabold text-[#112342] leading-tight">
                    {opt.label}
                  </span>
                  <ChevronRight className="w-3.5 h-3.5 text-[#475467] shrink-0" />
                </div>
              </button>
            ))}
          </div>
        </section>
      </div>
    </Layout>
  );
};
