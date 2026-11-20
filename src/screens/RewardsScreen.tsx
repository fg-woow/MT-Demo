import React, { useState } from 'react';
import { Award, CheckCircle2, Copy, Gift, Sparkles } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { Layout } from '../components/Layout';

export const RewardsScreen: React.FC = () => {
  const { state, navigate, useReward, showToast } = useApp();
  const [filter, setFilter] = useState<'all' | 'available' | 'used'>('all');

  const totalBenefitTL = state.rewards.reduce((sum, r) => sum + r.estimatedValueTL, 0);
  const availableCount = state.rewards.filter((r) => r.status === 'available').length;
  const usedCount = state.rewards.filter((r) => r.status === 'used').length;

  const filteredRewards = state.rewards.filter((r) => {
    if (filter === 'all') return true;
    return r.status === filter;
  });

  return (
    <Layout title="Ödüllerim">
      <div className="space-y-5 animate-fade-in">
        {/* Summary Hero Card */}
        <div className="rounded-3xl bg-gradient-to-br from-[#005A38] to-[#008C50] text-white p-5 sm:p-6 shadow-md flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/15 text-xs font-semibold">
              <Sparkles className="w-3.5 h-3.5" />
              Toplam Elde Edilen Tahmini Fayda (Demo)
            </span>
            <p className="mt-2 text-3xl font-extrabold">{totalBenefitTL.toLocaleString('tr-TR')} TL</p>
            <p className="text-xs text-emerald-100 mt-1">
              {availableCount} kullanılabilir • {usedCount} kullanılmış demo ödül
            </p>
          </div>
          <button
            type="button"
            onClick={() => navigate('campaigns')}
            className="min-h-[46px] px-5 rounded-2xl bg-white text-[#005A38] hover:bg-emerald-50 font-bold text-sm shrink-0 transition"
          >
            Yeni Kampanya Keşfet
          </button>
        </div>

        {/* Filter Tabs */}
        <div className="bg-white rounded-2xl p-1.5 border border-slate-200/70 grid grid-cols-3 gap-1">
          {[
            { id: 'all' as const, label: `Tümü (${state.rewards.length})` },
            { id: 'available' as const, label: `Kullanılabilir (${availableCount})` },
            { id: 'used' as const, label: `Kullanılmış (${usedCount})` },
          ].map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setFilter(t.id)}
              className={`min-h-[42px] rounded-xl text-xs sm:text-sm font-bold transition ${
                filter === t.id
                  ? 'bg-[#008C50] text-white'
                  : 'text-[#667085] hover:bg-slate-50'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        {/* Rewards List */}
        {filteredRewards.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {filteredRewards.map((reward) => {
              const isUsed = reward.status === 'used';
              return (
                <div
                  key={reward.id}
                  className={`bg-white rounded-3xl p-5 border shadow-xs flex flex-col justify-between gap-4 ${
                    isUsed ? 'border-slate-200 opacity-75' : 'border-[#008C50]/25'
                  }`}
                >
                  <div>
                    <div className="flex items-start justify-between gap-2">
                      <div className="w-11 h-11 rounded-2xl bg-[#E6F4ED] text-[#008C50] flex items-center justify-center shrink-0">
                        <Gift className="w-5 h-5" />
                      </div>
                      <span
                        className={`px-2.5 py-1 rounded-full text-[11px] font-bold ${
                          isUsed
                            ? 'bg-slate-100 text-[#667085]'
                            : 'bg-[#E6F4ED] text-[#005A38]'
                        }`}
                      >
                        {isUsed ? 'Kullanıldı' : 'Kullanılabilir'}
                      </span>
                    </div>

                    <h3 className="mt-3 text-base font-extrabold text-[#112342]">{reward.title}</h3>
                    <p className="text-xs text-[#667085] mt-1 leading-relaxed">{reward.subtitle}</p>
                    <p className="text-[11px] font-semibold text-[#008C50] mt-2">
                      Tahmini Değer: ~{reward.estimatedValueTL} TL (Demo) • {reward.source}
                    </p>
                  </div>

                  <div className="space-y-2.5 pt-3 border-t border-slate-100">
                    <div className="px-3.5 py-2.5 rounded-xl bg-[#F4F5F9] flex items-center justify-between gap-2">
                      <span className="font-mono text-xs font-bold text-[#112342]">
                        {reward.demoCode}
                      </span>
                      <button
                        type="button"
                        onClick={() => {
                          navigator.clipboard?.writeText(reward.demoCode).catch(() => {});
                          showToast('Demo ödül kodu kopyalandı.');
                        }}
                        className="text-xs font-bold text-[#008C50] inline-flex items-center gap-1"
                      >
                        <Copy className="w-3.5 h-3.5" /> Kopyala
                      </button>
                    </div>

                    {!isUsed ? (
                      <button
                        type="button"
                        onClick={() => useReward(reward.id)}
                        className="w-full min-h-[44px] rounded-xl bg-[#008C50] hover:bg-[#005A38] text-white text-xs font-bold transition"
                      >
                        Kullanıldı Olarak İşaretle (Demo)
                      </button>
                    ) : (
                      <div className="text-xs text-[#667085] inline-flex items-center gap-1.5">
                        <CheckCircle2 className="w-4 h-4 text-[#008C50]" />
                        <span>Kullanım tarihi: {reward.usedAt?.split('-').reverse().join('.')}</span>
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="bg-white rounded-3xl p-8 text-center border border-slate-200/70">
            <Award className="w-10 h-10 text-[#667085] mx-auto mb-2" />
            <p className="text-base font-bold text-[#112342]">Bu sekmede henüz ödül yok</p>
            <p className="text-xs text-[#667085] mt-1">
              Görev tamamlayarak veya kampanya başlatarak demo ödüller kazanabilirsin.
            </p>
          </div>
        )}
      </div>
    </Layout>
  );
};

