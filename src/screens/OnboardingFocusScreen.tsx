import React, { useState } from 'react';
import { ArrowLeft, Check } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { FOCUS_OPTIONS } from '../data/interests';
import type { FocusId } from '../types';
import { BrandLogo, DynamicIcon } from '../components/BrandLogo';
import { Layout } from '../components/Layout';

export const OnboardingFocusScreen: React.FC = () => {
  const { state, updateFocus, completeOnboarding, goBack } = useApp();
  const [selected, setSelected] = useState<FocusId>(state.user.focus ?? 'biriktir');

  const handleFinish = () => {
    updateFocus(selected);
    completeOnboarding();
  };

  return (
    <Layout hideChrome>
      <div className="flex-1 flex flex-col bg-white px-5 pt-5 pb-6">
        <div className="flex items-center justify-between">
          <BrandLogo compact />
          <span className="text-xs font-bold text-[#008C50]">2 / 2</span>
        </div>

        <div className="mt-4 flex items-center gap-3">
          <button
            type="button"
            onClick={goBack}
            aria-label="Geri dön"
            className="min-w-[40px] min-h-[40px] -ml-2 inline-flex items-center justify-center rounded-full hover:bg-slate-100 text-[#112342]"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div className="flex-1 grid grid-cols-2 gap-2">
            <div className="h-1.5 rounded-full bg-[#008C50]" />
            <div className="h-1.5 rounded-full bg-[#008C50]" />
          </div>
        </div>

        <div className="mt-4">
          <h1 className="text-2xl font-extrabold text-[#005A38] leading-tight">
            Yolculuğunun Odağını Seç
          </h1>
          <p className="mt-1.5 text-sm text-[#667085]">
            Bu dönemde önceliğin ne olsun? Sana uygun görevleri ve ödülleri buna göre öne çıkaralım.
          </p>
        </div>

        {/* 4 Single-select Focus Cards */}
        <div className="mt-5 space-y-3" role="radiogroup" aria-label="Yolculuk odağı">
          {FOCUS_OPTIONS.map((opt) => {
            const isSelected = selected === opt.id;
            return (
              <button
                key={opt.id}
                type="button"
                role="radio"
                aria-checked={isSelected}
                onClick={() => setSelected(opt.id)}
                className={`w-full p-4 rounded-2xl border-2 text-left transition flex items-center gap-3.5 ${
                  isSelected
                    ? 'border-[#008C50] bg-[#E6F4ED]/65 shadow-xs'
                    : 'border-slate-200/80 bg-white hover:border-slate-300'
                }`}
              >
                <div
                  className="w-12 h-12 rounded-2xl flex items-center justify-center shrink-0"
                  style={{ backgroundColor: opt.accentBg, color: opt.accentColor }}
                >
                  <DynamicIcon name={opt.iconName} className="w-6 h-6" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-bold text-[#112342]">{opt.title}</p>
                  <p className="text-xs text-[#667085] mt-0.5 leading-relaxed">{opt.description}</p>
                </div>
                <span
                  className={`w-6 h-6 rounded-full flex items-center justify-center shrink-0 transition ${
                    isSelected
                      ? 'bg-[#008C50] text-white'
                      : 'border-2 border-slate-300 bg-white'
                  }`}
                >
                  {isSelected && <Check className="w-3.5 h-3.5" strokeWidth={3} />}
                </span>
              </button>
            );
          })}
        </div>

        <div className="mt-auto pt-6">
          <button
            type="button"
            onClick={handleFinish}
            className="w-full min-h-[50px] rounded-2xl bg-[#008C50] hover:bg-[#005A38] text-white font-bold text-base shadow-sm transition"
          >
            Yolculuğumu Başlat
          </button>
        </div>
      </div>
    </Layout>
  );
};
