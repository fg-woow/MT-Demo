import React, { useState } from 'react';
import { ChevronLeft, Delete } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { GarantiClover } from '../components/BrandLogo';
import { Layout } from '../components/Layout';

export const PinScreen: React.FC = () => {
  const { goBack, loginDemo, showToast } = useApp();
  const [pin, setPin] = useState<string>('');

  const handleDigit = (digit: string) => {
    if (pin.length >= 6) return;
    const next = pin + digit;
    setPin(next);
    if (next.length === 6) {
      setTimeout(() => {
        loginDemo();
      }, 220);
    }
  };

  const handleDelete = () => {
    setPin((prev) => prev.slice(0, -1));
  };

  return (
    <Layout hideChrome>
      <div className="flex-1 flex flex-col px-6 pt-6 pb-7 bg-gradient-to-b from-[#F1FBF5] via-[#FAFEFC] to-[#EEF9F2] relative overflow-hidden">
        {/* Soft decorative mint arcs matching Minimalist Turkish Banking PIN Screen-1.png */}
        <div
          className="absolute -top-8 -right-12 w-56 h-56 rounded-full bg-[#B9F0CE]/40 blur-2xl pointer-events-none"
          aria-hidden="true"
        />
        <div
          className="absolute bottom-12 -left-12 w-48 h-48 rounded-full bg-[#C7F4D8]/35 blur-2xl pointer-events-none"
          aria-hidden="true"
        />

        <div className="flex items-center justify-between relative z-10">
          <button
            type="button"
            onClick={goBack}
            aria-label="Geri dön"
            className="min-w-[44px] min-h-[44px] -ml-2 inline-flex items-center justify-center rounded-full hover:bg-black/5 text-[#111827]"
          >
            <ChevronLeft className="w-7 h-7" />
          </button>
          <span className="px-2.5 py-0.5 rounded-full bg-white/80 border border-emerald-100 text-[#006B3D] text-[11px] font-semibold">
            Demo Şifre Ekranı
          </span>
        </div>

        <div className="flex flex-col items-center text-center mt-1 relative z-10">
          <GarantiClover className="w-11 h-11" />
          <h1 className="mt-3 text-[28px] font-extrabold text-[#111827] tracking-tight">
            Şifreni Gir
          </h1>
          <p className="mt-1 text-sm text-[#475467]">
            Devam etmek için şifreni gir.
          </p>

          {/* 6 rounded-square PIN boxes matching mockup */}
          <div
            className="mt-6 flex items-center gap-2.5"
            aria-label={`6 haneli demo şifre, ${pin.length} hane girildi`}
          >
            {[0, 1, 2, 3, 4, 5].map((i) => {
              const filled = i < pin.length;
              return (
                <div
                  key={i}
                  className={`w-11 h-12 rounded-2xl border flex items-center justify-center transition bg-white/95 ${
                    filled ? 'border-[#A7DFBE] shadow-xs' : 'border-slate-200/90'
                  }`}
                >
                  {filled && <span className="w-3 h-3 rounded-full bg-[#007A3D]" />}
                </div>
              );
            })}
          </div>
        </div>

        {/* Clean White Circular Keypad matching mockup */}
        <div className="mt-8 max-w-[276px] w-full mx-auto grid grid-cols-3 gap-y-4 gap-x-5 relative z-10">
          {['1', '2', '3', '4', '5', '6', '7', '8', '9'].map((digit) => (
            <button
              key={digit}
              type="button"
              onClick={() => handleDigit(digit)}
              className="w-[68px] h-[68px] mx-auto rounded-full bg-white shadow-[0_6px_18px_rgba(17,35,66,0.06)] hover:bg-[#E9FBF0] active:scale-95 text-[26px] font-medium text-[#111827] transition"
            >
              {digit}
            </button>
          ))}
          <div />
          <button
            type="button"
            onClick={() => handleDigit('0')}
            className="w-[68px] h-[68px] mx-auto rounded-full bg-white shadow-[0_6px_18px_rgba(17,35,66,0.06)] hover:bg-[#E9FBF0] active:scale-95 text-[26px] font-medium text-[#111827] transition"
          >
            0
          </button>
          <button
            type="button"
            onClick={handleDelete}
            aria-label="Sil"
            className="w-[68px] h-[68px] mx-auto rounded-full hover:bg-black/5 active:scale-95 flex items-center justify-center text-[#111827] transition"
          >
            <Delete className="w-7 h-7 stroke-[1.7]" />
          </button>
        </div>

        <div className="mt-auto pt-6 flex flex-col items-center gap-3.5 relative z-10">
          <button
            type="button"
            onClick={() =>
              showToast('Demo modunda gerçek PIN doğrulaması yoktur. "Devam Et" ile geçebilirsin.')
            }
            className="text-sm font-bold text-[#007A3D] underline underline-offset-4 py-1"
          >
            Şifremi Unuttum
          </button>
          <button
            type="button"
            onClick={loginDemo}
            className="w-full min-h-[54px] rounded-2xl bg-[#007A3D] hover:bg-[#005A38] text-white font-bold text-base shadow-sm transition"
          >
            Demo Olarak Devam Et
          </button>
        </div>
      </div>
    </Layout>
  );
};
