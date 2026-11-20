import React, { useState } from 'react';
import { ArrowLeft, Delete } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { GarantiClover } from '../components/BrandLogo';
import { Layout } from '../components/Layout';

export const PinScreen: React.FC = () => {
  const { goBack, loginDemo, showToast } = useApp();
  const [pin, setPin] = useState<string>('••••'.slice(0, 0));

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
      <div className="flex-1 flex flex-col px-6 pt-5 pb-6 bg-gradient-to-b from-[#F0FBF5] via-white to-[#F0FBF5]/70">
        <div className="flex items-center justify-between">
          <button
            type="button"
            onClick={goBack}
            aria-label="Geri dön"
            className="min-w-[44px] min-h-[44px] -ml-2 inline-flex items-center justify-center rounded-full hover:bg-black/5 text-[#112342]"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <span className="px-2.5 py-1 rounded-full bg-[#E6F4ED] text-[#005A38] text-[11px] font-semibold">
            Demo Şifre Ekranı
          </span>
        </div>

        <div className="flex flex-col items-center text-center mt-2">
          <GarantiClover className="w-10 h-10" />
          <h1 className="mt-3 text-2xl font-extrabold text-[#112342]">Şifreni Gir</h1>
          <p className="mt-1 text-sm text-[#667085]">
            Gerçek PIN doğrulaması yoktur. Herhangi 6 rakam girebilir veya doğrudan devam edebilirsin.
          </p>

          {/* 6-digit PIN dots */}
          <div className="mt-6 flex items-center gap-2.5" aria-label={`6 haneli şifre, ${pin.length} hane girildi`}>
            {[0, 1, 2, 3, 4, 5].map((i) => {
              const filled = i < pin.length;
              return (
                <div
                  key={i}
                  className={`w-11 h-12 rounded-xl border-2 flex items-center justify-center transition ${
                    filled
                      ? 'border-[#008C50] bg-white shadow-xs'
                      : 'border-slate-200 bg-white/80'
                  }`}
                >
                  {filled && <span className="w-3 h-3 rounded-full bg-[#008C50]" />}
                </div>
              );
            })}
          </div>
        </div>

        {/* Numeric Keypad */}
        <div className="mt-7 max-w-[280px] w-full mx-auto grid grid-cols-3 gap-3.5">
          {['1', '2', '3', '4', '5', '6', '7', '8', '9'].map((digit) => (
            <button
              key={digit}
              type="button"
              onClick={() => handleDigit(digit)}
              className="w-16 h-16 mx-auto rounded-full bg-white shadow-sm border border-slate-100 hover:bg-[#E6F4ED] active:scale-95 text-2xl font-semibold text-[#112342] transition"
            >
              {digit}
            </button>
          ))}
          <div />
          <button
            type="button"
            onClick={() => handleDigit('0')}
            className="w-16 h-16 mx-auto rounded-full bg-white shadow-sm border border-slate-100 hover:bg-[#E6F4ED] active:scale-95 text-2xl font-semibold text-[#112342] transition"
          >
            0
          </button>
          <button
            type="button"
            onClick={handleDelete}
            aria-label="Sil"
            className="w-16 h-16 mx-auto rounded-full hover:bg-slate-100 active:scale-95 flex items-center justify-center text-[#112342] transition"
          >
            <Delete className="w-6 h-6" />
          </button>
        </div>

        <div className="mt-auto pt-5 flex flex-col items-center gap-3">
          <button
            type="button"
            onClick={() =>
              showToast('Demo modunda herhangi bir şifre girmeden devam edebilirsin.')
            }
            className="text-sm font-semibold text-[#008C50] underline underline-offset-4 py-1"
          >
            Şifremi Unuttum
          </button>
          <button
            type="button"
            onClick={loginDemo}
            className="w-full min-h-[50px] rounded-xl bg-[#008C50] hover:bg-[#005A38] text-white font-bold text-base shadow-sm transition"
          >
            Demo Olarak Devam Et
          </button>
        </div>
      </div>
    </Layout>
  );
};

