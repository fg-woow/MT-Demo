import React from 'react';
import { Bell, Check, LogOut, RotateCcw, Info } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { Layout } from '../components/Layout';
import { DynamicIcon } from '../components/BrandLogo';
import { FOCUS_OPTIONS, INTEREST_OPTIONS } from '../data/interests';
import type { InterestId } from '../types';

export const PreferencesScreen: React.FC = () => {
  const {
    state,
    updateInterests,
    updateFocus,
    updateNotifications,
    resetDemo,
    logoutDemo,
    showToast,
  } = useApp();
  const { user } = state;

  const toggleInterest = (id: InterestId) => {
    const exists = user.interests.includes(id);
    if (exists && user.interests.length === 1) {
      showToast('En az 1 ilgi alanı seçili olmalıdır.');
      return;
    }
    const next = exists
      ? user.interests.filter((x) => x !== id)
      : [...user.interests, id];
    updateInterests(next);
    showToast('İlgi alanların güncellendi. Kazanılmış puanların korunur.');
  };

  return (
    <Layout title="Tercihlerim" showBack>
      <div className="max-w-3xl mx-auto space-y-5 animate-fade-in">
        {/* Info note that preferences do not erase points */}
        <div className="p-3.5 rounded-2xl bg-[#E6F4ED] border border-[#008C50]/20 text-xs text-[#005A38] flex items-start gap-2.5">
          <Info className="w-4 h-4 shrink-0 mt-0.5" />
          <span>
            İlgi alanlarını ve odağını dilediğin zaman değiştirebilirsin. Tercih değişiklikleri{' '}
            <strong>geçmiş puanlarını silmez</strong>, yalnızca &quot;Sana Özel&quot; görev ve kampanya
            sıralamasını günceller.
          </span>
        </div>

        {/* Interests Multi-Select */}
        <section className="bg-white rounded-3xl p-5 border border-slate-200/70 shadow-xs space-y-3">
          <div>
            <h2 className="text-base font-extrabold text-[#112342]">İlgi Alanlarım</h2>
            <p className="text-xs text-[#667085]">Sana Özel görev ve kampanyaları belirler.</p>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
            {INTEREST_OPTIONS.map((opt) => {
              const active = user.interests.includes(opt.id);
              return (
                <button
                  key={opt.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => toggleInterest(opt.id)}
                  className={`p-3.5 rounded-2xl border-2 text-left flex items-center justify-between gap-2 transition ${
                    active
                      ? 'border-[#008C50] bg-[#E6F4ED]/65'
                      : 'border-slate-200 bg-white hover:border-slate-300'
                  }`}
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <div
                      className="w-9 h-9 rounded-xl flex items-center justify-center shrink-0"
                      style={{ backgroundColor: opt.bgSoft, color: opt.color }}
                    >
                      <DynamicIcon name={opt.iconName} className="w-4 h-4" />
                    </div>
                    <span className="text-xs font-bold text-[#112342] truncate">{opt.label}</span>
                  </div>
                  <span
                    className={`w-5 h-5 rounded-full flex items-center justify-center shrink-0 ${
                      active ? 'bg-[#008C50] text-white' : 'border-2 border-slate-300'
                    }`}
                  >
                    {active && <Check className="w-3 h-3" strokeWidth={3} />}
                  </span>
                </button>
              );
            })}
          </div>
        </section>

        {/* Focus Single-Select */}
        <section className="bg-white rounded-3xl p-5 border border-slate-200/70 shadow-xs space-y-3">
          <div>
            <h2 className="text-base font-extrabold text-[#112342]">Yolculuk Odağım</h2>
            <p className="text-xs text-[#667085]">Öncelikli önerileri şekillendirir.</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {FOCUS_OPTIONS.map((opt) => {
              const active = user.focus === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => {
                    updateFocus(opt.id);
                    showToast('Yolculuk odağın güncellendi.');
                  }}
                  className={`p-3.5 rounded-2xl border-2 text-left flex items-center gap-3 transition ${
                    active
                      ? 'border-[#008C50] bg-[#E6F4ED]/65'
                      : 'border-slate-200 bg-white hover:border-slate-300'
                  }`}
                >
                  <div
                    className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0"
                    style={{ backgroundColor: opt.accentBg, color: opt.accentColor }}
                  >
                    <DynamicIcon name={opt.iconName} className="w-5 h-5" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-bold text-[#112342]">{opt.title}</p>
                    <p className="text-[11px] text-[#667085] leading-snug">{opt.description}</p>
                  </div>
                </button>
              );
            })}
          </div>
        </section>

        {/* Notification Preferences */}
        <section className="bg-white rounded-3xl p-5 border border-slate-200/70 shadow-xs space-y-3">
          <div className="flex items-center gap-2">
            <Bell className="w-5 h-5 text-[#008C50]" />
            <h2 className="text-base font-extrabold text-[#112342]">Bildirim Tercihleri (Demo)</h2>
          </div>
          {[
            {
              key: 'taskReminders' as const,
              title: 'Görev hatırlatmaları',
              desc: 'Yeni önerilen görevler için bilgilendirme',
            },
            {
              key: 'campaignAlerts' as const,
              title: 'Kampanya fırsatları',
              desc: 'Sana özel kampanya ve erteleme hatırlatmaları',
            },
            {
              key: 'tierUpdates' as const,
              title: 'Seviye ve puan güncellemeleri',
              desc: 'Altın, Platinum ve Diamond aşama geçiş bildirimleri',
            },
          ].map((item) => {
            const enabled = user.notifications[item.key];
            return (
              <div
                key={item.key}
                className="flex items-center justify-between gap-3 py-2 border-b last:border-b-0 border-slate-100"
              >
                <div>
                  <p className="text-sm font-bold text-[#112342]">{item.title}</p>
                  <p className="text-xs text-[#667085]">{item.desc}</p>
                </div>
                <button
                  type="button"
                  role="switch"
                  aria-checked={enabled}
                  onClick={() =>
                    updateNotifications({ ...user.notifications, [item.key]: !enabled })
                  }
                  className={`w-12 h-7 rounded-full p-0.5 transition shrink-0 ${
                    enabled ? 'bg-[#008C50]' : 'bg-slate-300'
                  }`}
                >
                  <span
                    className={`block w-6 h-6 rounded-full bg-white shadow-xs transition-transform ${
                      enabled ? 'translate-x-5' : 'translate-x-0'
                    }`}
                  />
                </button>
              </div>
            );
          })}
        </section>

        {/* Demo Controls & Reset */}
        <section className="bg-white rounded-3xl p-5 border border-slate-200/70 shadow-xs space-y-3">
          <h2 className="text-base font-extrabold text-[#112342]">Demo Kontrolleri</h2>
          <p className="text-xs text-[#667085]">
            Prototipi tekrar test etmek için demoyu başlangıç durumuna döndürebilir veya sıfırdan
            başlatabilirsin.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1">
            <button
              type="button"
              onClick={() => resetDemo('default_320')}
              className="min-h-[46px] px-4 rounded-xl bg-[#F4F5F9] hover:bg-slate-200/80 text-[#112342] text-xs font-bold inline-flex items-center justify-center gap-2 transition"
            >
              <RotateCcw className="w-4 h-4 text-[#008C50]" />
              <span>Demoyu Sıfırla (320 Puan)</span>
            </button>
            <button
              type="button"
              onClick={() => resetDemo('fresh_zero')}
              className="min-h-[46px] px-4 rounded-xl border border-rose-200 bg-rose-50/70 hover:bg-rose-100 text-rose-700 text-xs font-bold inline-flex items-center justify-center gap-2 transition"
            >
              <RotateCcw className="w-4 h-4" />
              <span>Sıfırdan Başlat (0 Puan & Giriş)</span>
            </button>
          </div>
          <button
            type="button"
            onClick={logoutDemo}
            className="w-full min-h-[44px] rounded-xl text-xs font-semibold text-[#667085] hover:bg-slate-100 inline-flex items-center justify-center gap-1.5 transition"
          >
            <LogOut className="w-4 h-4" />
            <span>Demo Giriş Ekranına Dön</span>
          </button>
        </section>
      </div>
    </Layout>
  );
};
