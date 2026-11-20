import React, { useState } from 'react';
import { ArrowLeft, Check, Info } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { INTEREST_OPTIONS } from '../data/interests';
import type { InterestId } from '../types';
import { BrandLogo, DynamicIcon } from '../components/BrandLogo';
import { Layout } from '../components/Layout';

export const OnboardingInterestsScreen: React.FC = () => {
  const { state, updateInterests, navigate, goBack } = useApp();
  const [selected, setSelected] = useState<InterestId[]>(state.user.interests);

  const toggleInterest = (id: InterestId) => {
    setSelected((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleContinue = () => {
    updateInterests(selected.length > 0 ? selected : ['seyahat']);
    navigate('onboarding_focus');
  };

  return (
    <Layout hideChrome>
      <div className="flex-1 flex flex-col bg-white px-5 pt-5 pb-6">
        <div className="flex items-center justify-between">
          <BrandLogo compact />
          <span className="text-xs font-bold text-[#008C50]">1 / 2</span>
        </div>

        {/* Progress Bar */}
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
            <div className="h-1.5 rounded-full bg-slate-200" />
          </div>
        </div>

        <div className="mt-4">
          <h1 className="text-2xl font-extrabold text-[#005A38] leading-tight">
            Seni Daha Yakından Tanıyalım
          </h1>
          <p className="mt-1.5 text-sm text-[#667085]">
            İlgi alanlarını seç, sana özel görevler ve kampanyalar önerelim. Birden fazla seçebilirsin.
          </p>
        </div>

        {/* 6 Interest Cards Grid */}
        <div className="mt-5 grid grid-cols-2 gap-3">
          {INTEREST_OPTIONS.map((opt) => {
            const isSelected = selected.includes(opt.id);
            return (
              <button
                key={opt.id}
                type="button"
                onClick={() => toggleInterest(opt.id)}
                aria-pressed={isSelected}
                className={`relative p-4 rounded-2xl border-2 text-left transition flex flex-col items-center text-center min-h-[124px] justify-center ${
                  isSelected
                    ? 'border-[#008C50] bg-[#E6F4ED]/65 shadow-xs'
                    : 'border-slate-200/80 bg-white hover:border-slate-300'
                }`}
              >
                <span
                  className={`absolute top-3 right-3 w-6 h-6 rounded-full flex items-center justify-center transition ${
                    isSelected
                      ? 'bg-[#008C50] text-white'
                      : 'border-2 border-slate-300 bg-white'
                  }`}
                >
                  {isSelected && <Check className="w-3.5 h-3.5" strokeWidth={3} />}
                </span>

                <div
                  className="w-12 h-12 rounded-2xl flex items-center justify-center mb-2.5"
                  style={{ backgroundColor: opt.bgSoft, color: opt.color }}
                >
                  <DynamicIcon name={opt.iconName} className="w-6 h-6" />
                </div>
                <span className="text-sm font-bold text-[#112342]">{opt.label}</span>
                <span className="text-[11px] text-[#667085] mt-0.5 leading-tight">{opt.shortDesc}</span>
              </button>
            );
          })}
        </div>

        {/* Info Banner */}
        <div className="mt-5 p-3.5 rounded-2xl bg-[#F4F5F9] flex items-center gap-2.5 text-xs text-[#667085]">
          <Info className="w-4 h-4 text-[#008C50] shrink-0" />
          <span>Seçimlerine göre görevlerin ve kampanyaların şekillenir; dilediğin zaman değiştirebilirsin.</span>
        </div>

        <div className="mt-auto pt-5">
          <button
            type="button"
            onClick={handleContinue}
            disabled={selected.length === 0}
            className="w-full min-h-[50px] rounded-2xl bg-[#008C50] hover:bg-[#005A38] disabled:bg-slate-300 text-white font-bold text-base shadow-sm transition"
          >
            Devam Et ({selected.length} seçili)
          </button>
        </div>
      </div>
    </Layout>
  );
};
