import React from 'react';
import {
  ChevronRight,
  Wallet,
  CreditCard,
  Car,
  Home as HomeIcon,
  Users,
  Plane,
  Tv,
  Leaf,
  Sparkles,
  ArrowUpRight,
  Eye,
  EyeOff,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { Layout } from '../components/Layout';
import { TierMedal } from '../components/BrandLogo';
import { getNextMilestone, getTierLabel } from '../data/tiers';

export const HomeScreen: React.FC = () => {
  const { state, navigate, showToast } = useApp();
  const [hideBalances, setHideBalances] = React.useState(false);
  const milestone = getNextMilestone(state.user.totalPoints);

  const lifeModules = [
    {
      title: 'Aracım',
      subtitle: 'HGS & Yakıt özeti',
      icon: Car,
      bg: '#E6F4ED',
      color: '#008C50',
      action: () => showToast('Aracım (Temsili Demo): Yakıt harcamaları ve HGS özeti burada yer alır.'),
    },
    {
      title: 'Evim',
      subtitle: '2 kayıtlı fatura',
      icon: HomeIcon,
      bg: '#EFF6FF',
      color: '#2563EB',
      action: () => navigate('task_detail', { taskId: 'fatura-ode' }),
    },
    {
      title: 'Ailem',
      subtitle: 'Ortak hedefler',
      icon: Users,
      bg: '#FEF7E6',
      color: '#D9A441',
      action: () => showToast('Ailem (Temsili Demo): Aile içi bütçe ve paylaşım özeti burada yer alır.'),
    },
    {
      title: 'Seyahatim',
      subtitle: 'Plan & avantajlar',
      icon: Plane,
      bg: '#E0F2FE',
      color: '#0284C7',
      action: () => navigate('tasks', { initialTaskCategory: 'seyahat' }),
    },
    {
      title: 'Dijital Aboneliklerim',
      subtitle: '3 aktif platform',
      icon: Tv,
      bg: '#F3E8FF',
      color: '#7C3AED',
      action: () => navigate('task_detail', { taskId: 'dijital-abonelikler' }),
    },
    {
      title: 'Ekolojik Durumum',
      subtitle: 'Düşük karbon izi',
      icon: Leaf,
      bg: '#DCFCE7',
      color: '#15803D',
      action: () => showToast('Ekolojik Durumum (Temsili Demo): Dijital ekstre ile kağıt tasarrufu sağladın.'),
    },
  ];

  return (
    <Layout title="Ana Sayfa">
      <div className="space-y-5 animate-fade-in">
        {/* Top Welcome & Demo Notice */}
        <div className="flex items-center justify-between">
          <div>
            <p className="text-xs font-medium text-[#667085]">Hoş geldin,</p>
            <h2 className="text-xl font-extrabold text-[#112342]">{state.user.displayName}</h2>
          </div>
          <button
            type="button"
            onClick={() => setHideBalances((v) => !v)}
            className="min-h-[40px] px-3 rounded-xl bg-white border border-slate-200/80 text-xs font-semibold text-[#667085] hover:text-[#112342] inline-flex items-center gap-1.5"
          >
            {hideBalances ? <Eye className="w-4 h-4" /> : <EyeOff className="w-4 h-4" />}
            <span>{hideBalances ? 'Tutarları Göster' : 'Tutarları Gizle'}</span>
          </button>
        </div>

        {/* YOLCULUĞUM INVITATION OR LIVE PROGRESS CARD */}
        {!state.user.onboardingCompleted ? (
          <div className="rounded-3xl bg-gradient-to-br from-[#005A38] via-[#008C50] to-[#00A859] text-white p-5 sm:p-6 shadow-md relative overflow-hidden">
            <div className="relative z-10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="max-w-lg">
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/15 text-xs font-semibold mb-2.5">
                  <Sparkles className="w-3.5 h-3.5" />
                  Yeni Deneyim
                </span>
                <h3 className="text-xl sm:text-2xl font-extrabold leading-tight">
                  Yolculuğum ile Sana Özel Avantajları Keşfet
                </h3>
                <p className="text-sm text-white/90 mt-1.5 leading-relaxed">
                  İlgi alanlarını seç, isteğe bağlı görevlerle puan kazan, Altın, Platinum ve Diamond
                  ayrıcalıklarına ulaş.
                </p>
              </div>
              <button
                type="button"
                onClick={() => navigate('onboarding_welcome')}
                className="min-h-[48px] px-6 rounded-2xl bg-white text-[#005A38] hover:bg-emerald-50 font-bold text-sm inline-flex items-center justify-center gap-1.5 shrink-0 shadow-sm transition"
              >
                <span>Yolculuğa Başla</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        ) : (
          <button
            type="button"
            onClick={() => navigate('journey')}
            className="w-full text-left rounded-3xl bg-gradient-to-br from-[#005A38] to-[#008C50] text-white p-5 shadow-md hover:shadow-lg transition relative overflow-hidden"
          >
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-3.5">
                <TierMedal tier={state.user.currentTier} size="md" />
                <div>
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-emerald-100">
                    Yolculuğum
                  </span>
                  <h3 className="text-lg font-extrabold leading-tight">
                    {getTierLabel(state.user.currentTier)} • {state.user.totalPoints} Puan
                  </h3>
                  <p className="text-xs text-emerald-50 mt-0.5">
                    {milestone.nextTier
                      ? `${milestone.nextTier.displayName} hedefine ${milestone.remainingPoints} puan kaldı`
                      : 'Diamond seviyesine ulaştın! Tüm ayrıcalıklar açık.'}
                  </p>
                </div>
              </div>
              <span className="min-w-[40px] min-h-[40px] rounded-full bg-white/15 flex items-center justify-center shrink-0">
                <ChevronRight className="w-5 h-5" />
              </span>
            </div>
            <div className="mt-4 h-2 bg-white/20 rounded-full overflow-hidden">
              <div
                className="h-full bg-white rounded-full transition-all duration-500"
                style={{ width: `${milestone.progressPercent}%` }}
              />
            </div>
          </button>
        )}

        {/* Representative Banking Summary Cards (Net Varlığım / Hesaplar / Limit) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          <div className="bg-white rounded-2xl p-5 shadow-xs border border-slate-200/60">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-semibold text-[#667085] inline-flex items-center gap-1.5">
                <Wallet className="w-4 h-4 text-[#008C50]" />
                Vadesiz TL Hesabım
              </span>
              <span className="text-[10px] font-semibold text-[#667085] bg-slate-100 px-2 py-0.5 rounded-full">
                Temsili Veri
              </span>
            </div>
            <p className="text-2xl font-extrabold text-[#112342]">
              {hideBalances ? '•••••• TL' : '24.650,00 TL'}
            </p>
            <p className="text-xs text-[#667085] mt-1">Kadıköy Şubesi • Demo Hesap</p>
            <div className="mt-4 pt-3 border-t border-slate-100 flex gap-2">
              <button
                type="button"
                onClick={() => navigate('task_detail', { taskId: 'para-transferi' })}
                className="flex-1 min-h-[40px] rounded-xl bg-[#E6F4ED] text-[#005A38] hover:bg-[#d5eee1] text-xs font-bold transition"
              >
                Para Transferi (Demo)
              </button>
              <button
                type="button"
                onClick={() => navigate('task_detail', { taskId: 'fatura-ode' })}
                className="flex-1 min-h-[40px] rounded-xl bg-[#F4F5F9] text-[#112342] hover:bg-slate-200/70 text-xs font-bold transition"
              >
                Fatura Öde
              </button>
            </div>
          </div>

          <div className="bg-white rounded-2xl p-5 shadow-xs border border-slate-200/60">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-semibold text-[#667085] inline-flex items-center gap-1.5">
                <CreditCard className="w-4 h-4 text-[#008C50]" />
                Güncel Harcama & Limit
              </span>
              <span className="text-[10px] font-semibold text-[#667085] bg-slate-100 px-2 py-0.5 rounded-full">
                Temsili Veri
              </span>
            </div>
            <p className="text-2xl font-extrabold text-[#112342]">
              {hideBalances ? '•••••• TL' : '4.280,50 TL'}
            </p>
            <p className="text-xs text-[#667085] mt-1">
              Kullanılabilir Limit: {hideBalances ? '•••• TL' : '25.719,50 TL'}
            </p>
            <div className="mt-4 pt-3 border-t border-slate-100">
              <button
                type="button"
                onClick={() => navigate('task_detail', { taskId: 'alisveris-hedefi' })}
                className="w-full min-h-[40px] rounded-xl bg-[#F4F5F9] hover:bg-[#E6F4ED] text-[#112342] hover:text-[#005A38] text-xs font-bold inline-flex items-center justify-center gap-1 transition"
              >
                <span>Alışveriş Görevini İncele</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          <div className="bg-white rounded-2xl p-5 shadow-xs border border-slate-200/60 md:col-span-2 lg:col-span-1">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-semibold text-[#667085]">Net Varlığım</span>
              <span className="text-[10px] font-semibold text-[#008C50] bg-[#E6F4ED] px-2 py-0.5 rounded-full">
                +4,2% (Demo)
              </span>
            </div>
            <p className="text-2xl font-extrabold text-[#112342]">
              {hideBalances ? '•••••• TL' : '58.920,00 TL'}
            </p>
            <p className="text-xs text-[#667085] mt-1">Vadesiz + Birikim Hedefleri (Temsili)</p>
            <div className="mt-4 pt-3 border-t border-slate-100">
              <button
                type="button"
                onClick={() => navigate('task_detail', { taskId: 'birikim-hedefi' })}
                className="w-full min-h-[40px] rounded-xl bg-[#F4F5F9] hover:bg-[#E6F4ED] text-[#112342] hover:text-[#005A38] text-xs font-bold inline-flex items-center justify-center gap-1 transition"
              >
                <span>Birikim Hedefi Oluştur</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>

        {/* Life Modules (Aracım, Evim, Ailem, Seyahatim, Dijital Aboneliklerim, Ekolojik Durumum) */}
        <section aria-labelledby="durumum-heading">
          <div className="flex items-center justify-between mb-3">
            <h3 id="durumum-heading" className="text-base font-bold text-[#112342]">
              Durumum
            </h3>
            <span className="text-xs text-[#667085]">Temsili demo alanları</span>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
            {lifeModules.map((mod) => {
              const Icon = mod.icon;
              return (
                <button
                  key={mod.title}
                  type="button"
                  onClick={mod.action}
                  className="bg-white rounded-2xl p-4 shadow-xs border border-slate-200/60 hover:border-[#008C50]/40 hover:shadow-sm transition text-left flex flex-col justify-between min-h-[112px]"
                >
                  <div
                    className="w-10 h-10 rounded-xl flex items-center justify-center"
                    style={{ backgroundColor: mod.bg, color: mod.color }}
                  >
                    <Icon className="w-5 h-5" />
                  </div>
                  <div className="mt-3">
                    <p className="text-sm font-bold text-[#112342] leading-snug">{mod.title}</p>
                    <p className="text-[11px] text-[#667085] mt-0.5 leading-tight">{mod.subtitle}</p>
                  </div>
                </button>
              );
            })}
          </div>
        </section>
      </div>
    </Layout>
  );
};

