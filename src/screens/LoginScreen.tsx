import React, { useState } from 'react';
import { Fingerprint, QrCode, Smartphone, User, Lock, Eye, EyeOff, Info } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { BrandLogo } from '../components/BrandLogo';
import { Layout } from '../components/Layout';

export const LoginScreen: React.FC = () => {
  const { navigate, showToast } = useApp();
  const [tab, setTab] = useState<'password' | 'biometric'>('password');
  const [showPass, setShowPass] = useState(false);

  return (
    <Layout hideChrome>
      <div className="flex-1 flex flex-col px-6 pt-8 pb-6 relative overflow-hidden">
        {/* Subtle top-right green aura matching mockup */}
        <div
          className="absolute -top-12 -right-12 w-48 h-48 rounded-full bg-[#008C50]/10 blur-2xl pointer-events-none"
          aria-hidden="true"
        />

        {/* Brand & Demo Badge */}
        <div className="flex flex-col items-center text-center relative z-10">
          <BrandLogo />
          <span className="mt-2 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#E6F4ED] text-[#005A38] text-xs font-semibold">
            <Info className="w-3.5 h-3.5" />
            Konsept Demo Uygulaması
          </span>
          <h1 className="mt-5 text-2xl font-extrabold text-[#112342]">Mobil&apos;e Giriş</h1>
          <p className="mt-1 text-xs text-[#667085] max-w-xs">
            Gerçek kimlik veya şifre bilgisi gerekmez. Demo deneyimine hemen geçebilirsin.
          </p>
        </div>

        {/* Toggle Tabs */}
        <div className="mt-6 p-1 bg-[#F4F5F9] rounded-xl grid grid-cols-2 gap-1">
          <button
            type="button"
            onClick={() => setTab('password')}
            className={`min-h-[44px] rounded-lg text-sm font-semibold transition ${
              tab === 'password'
                ? 'bg-[#008C50] text-white shadow-xs'
                : 'text-[#667085] hover:text-[#112342]'
            }`}
          >
            Şifre ile Giriş
          </button>
          <button
            type="button"
            onClick={() => setTab('biometric')}
            className={`min-h-[44px] rounded-lg text-sm font-semibold transition ${
              tab === 'biometric'
                ? 'bg-[#008C50] text-white shadow-xs'
                : 'text-[#667085] hover:text-[#112342]'
            }`}
          >
            Biyometrik Giriş
          </button>
        </div>

        {tab === 'password' ? (
          <div className="mt-5 space-y-4">
            <div>
              <label htmlFor="demo-user" className="block text-xs font-semibold text-[#112342] mb-1.5">
                Demo Kullanıcı Profili
              </label>
              <div className="relative">
                <User className="w-5 h-5 text-[#008C50] absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  id="demo-user"
                  type="text"
                  readOnly
                  value="Deniz (Örnek Demo Kullanıcısı)"
                  aria-describedby="demo-note"
                  className="w-full min-h-[48px] pl-11 pr-4 rounded-xl border border-slate-200 bg-slate-50/70 text-sm text-[#112342] font-medium focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label htmlFor="demo-pass" className="block text-xs font-semibold text-[#112342] mb-1.5">
                Demo Şifre
              </label>
              <div className="relative">
                <Lock className="w-5 h-5 text-[#667085] absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  id="demo-pass"
                  type={showPass ? 'text' : 'password'}
                  readOnly
                  value="••••••"
                  className="w-full min-h-[48px] pl-11 pr-12 rounded-xl border border-slate-200 bg-slate-50/70 text-sm text-[#112342] focus:outline-none"
                />
                <button
                  type="button"
                  onClick={() => setShowPass((v) => !v)}
                  aria-label={showPass ? 'Şifreyi gizle' : 'Şifreyi göster'}
                  className="absolute right-2 top-1/2 -translate-y-1/2 min-w-[40px] min-h-[40px] inline-flex items-center justify-center text-[#667085] hover:text-[#112342]"
                >
                  {showPass ? <Eye className="w-4 h-4" /> : <EyeOff className="w-4 h-4" />}
                </button>
              </div>
              <p id="demo-note" className="mt-1.5 text-[11px] text-[#667085]">
                Gerçek T.C. Kimlik veya banka şifresi toplanmaz.
              </p>
            </div>

            <button
              type="button"
              onClick={() => navigate('pin')}
              className="w-full min-h-[50px] rounded-xl bg-[#008C50] hover:bg-[#005A38] text-white font-bold text-base shadow-sm transition active:scale-[0.99]"
            >
              Giriş Yap
            </button>

            <div className="text-center">
              <button
                type="button"
                onClick={() =>
                  showToast('Demo modunda gerçek şifre gerekmez. "Giriş Yap" ile devam edebilirsin.')
                }
                className="text-sm font-semibold text-[#008C50] hover:underline py-2 px-3"
              >
                Şifremi Unuttum
              </button>
            </div>
          </div>
        ) : (
          <div className="mt-6 flex flex-col items-center text-center py-6 px-4 rounded-2xl bg-[#F4F5F9]">
            <div className="w-16 h-16 rounded-2xl bg-[#E6F4ED] text-[#008C50] flex items-center justify-center mb-3">
              <Fingerprint className="w-9 h-9" />
            </div>
            <p className="text-sm font-bold text-[#112342]">Biyometrik Demo Girişi</p>
            <p className="text-xs text-[#667085] mt-1 mb-4">
              Gerçek biyometrik doğrulama yapılmadan demo uygulamasına geçiş yapar.
            </p>
            <button
              type="button"
              onClick={() => navigate('pin')}
              className="w-full min-h-[48px] rounded-xl bg-[#008C50] hover:bg-[#005A38] text-white font-bold text-sm transition"
            >
              Demo Olarak Devam Et
            </button>
          </div>
        )}

        {/* Bottom 3 quick actions matching mockup */}
        <div className="mt-auto pt-6 grid grid-cols-3 gap-2.5">
          {[
            { icon: Fingerprint, label: 'Biyometrik ile Giriş', action: () => navigate('pin') },
            {
              icon: QrCode,
              label: 'QR ile Giriş',
              action: () => showToast('QR ile giriş bu konsept demoda temsili olarak yer alır.'),
            },
            {
              icon: Smartphone,
              label: 'Cihazını Yönet',
              action: () => showToast('Demo cihaz ayarları: Örnek Mobil Cihaz aktif.'),
            },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.label}
                type="button"
                onClick={item.action}
                className="p-3 rounded-2xl bg-[#F4F5F9] hover:bg-[#E6F4ED]/60 transition flex flex-col items-center justify-center gap-1.5 text-center min-h-[82px]"
              >
                <Icon className="w-6 h-6 text-[#008C50]" />
                <span className="text-[11px] font-semibold text-[#112342] leading-tight">
                  {item.label}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </Layout>
  );
};

