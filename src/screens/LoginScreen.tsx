import React, { useState } from 'react';
import { Fingerprint, QrCode, Smartphone, User, Lock, Eye, EyeOff } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { BrandLogo } from '../components/BrandLogo';
import { Layout } from '../components/Layout';

export const LoginScreen: React.FC = () => {
  const { navigate, showToast } = useApp();
  const [tab, setTab] = useState<'password' | 'biometric'>('password');
  const [showPass, setShowPass] = useState(false);

  return (
    <Layout hideChrome>
      <div className="flex-1 flex flex-col px-6 pt-10 pb-7 bg-white relative overflow-hidden">
        {/* Soft mint-green curved glow top right (matches Mobile Login Screen-2.png) */}
        <div
          className="absolute -top-6 -right-10 w-52 h-56 rounded-full bg-gradient-to-bl from-[#B8F0CE]/55 via-[#D9F7E5]/40 to-transparent blur-xl pointer-events-none"
          aria-hidden="true"
        />

        {/* Brand & Title */}
        <div className="flex flex-col items-center text-center relative z-10">
          <BrandLogo />
          <h1 className="mt-6 text-[28px] font-extrabold text-[#111827] tracking-tight">
            Mobil&apos;e Giriş
          </h1>
          <span className="mt-1.5 inline-flex items-center px-3 py-0.5 rounded-full bg-[#E9FBF0] text-[#006B3D] text-[11px] font-semibold">
            Konsept Demo • Gerçek banka girişi değildir
          </span>
        </div>

        {/* Segmented Pill Toggle */}
        <div className="mt-7 p-1 bg-[#F2F4F7] rounded-2xl grid grid-cols-2 gap-1 relative z-10">
          <button
            type="button"
            onClick={() => setTab('password')}
            className={`min-h-[46px] rounded-xl text-sm font-bold transition ${
              tab === 'password'
                ? 'bg-[#007A3D] text-white shadow-xs'
                : 'text-[#667085] hover:text-[#112342]'
            }`}
          >
            Şifre ile Giriş
          </button>
          <button
            type="button"
            onClick={() => setTab('biometric')}
            className={`min-h-[46px] rounded-xl text-sm font-bold transition ${
              tab === 'biometric'
                ? 'bg-[#007A3D] text-white shadow-xs'
                : 'text-[#667085] hover:text-[#112342]'
            }`}
          >
            Biyometrik Giriş
          </button>
        </div>

        {tab === 'password' ? (
          <div className="mt-6 space-y-4 relative z-10">
            <div>
              <label htmlFor="demo-user" className="block text-sm font-semibold text-[#111827] mb-1.5">
                Müşteri / T.C. Kimlik Numarası <span className="text-xs font-normal text-[#667085]">(Demo)</span>
              </label>
              <div className="relative">
                <User className="w-5 h-5 text-[#008C50] absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  id="demo-user"
                  type="text"
                  readOnly
                  value="Deniz • Örnek Demo Profili"
                  className="w-full min-h-[54px] pl-11 pr-4 rounded-xl border border-[#D0D5DD] bg-white text-sm text-[#475467] font-medium focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label htmlFor="demo-pass" className="block text-sm font-semibold text-[#111827] mb-1.5">
                Şifre <span className="text-xs font-normal text-[#667085]">(Demo)</span>
              </label>
              <div className="relative">
                <Lock className="w-5 h-5 text-[#344054] absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  id="demo-pass"
                  type={showPass ? 'text' : 'password'}
                  readOnly
                  value="••••••"
                  className="w-full min-h-[54px] pl-11 pr-12 rounded-xl border border-[#D0D5DD] bg-white text-sm text-[#475467] focus:outline-none"
                />
                <button
                  type="button"
                  onClick={() => setShowPass((v) => !v)}
                  aria-label={showPass ? 'Şifreyi gizle' : 'Şifreyi göster'}
                  className="absolute right-2 top-1/2 -translate-y-1/2 min-w-[40px] min-h-[40px] inline-flex items-center justify-center text-[#344054]"
                >
                  {showPass ? <Eye className="w-5 h-5" /> : <EyeOff className="w-5 h-5" />}
                </button>
              </div>
            </div>

            <button
              type="button"
              onClick={() => navigate('pin')}
              className="w-full min-h-[54px] mt-2 rounded-2xl bg-[#007A3D] hover:bg-[#005A38] text-white font-bold text-base shadow-sm transition active:scale-[0.99]"
            >
              Giriş Yap
            </button>

            <div className="text-center pt-1">
              <button
                type="button"
                onClick={() =>
                  showToast('Konsept demo modunda gerçek şifre gerekmez. "Giriş Yap" ile devam edebilirsin.')
                }
                className="text-sm font-bold text-[#007A3D] hover:underline py-2 px-3"
              >
                Şifremi Unuttum
              </button>
            </div>
          </div>
        ) : (
          <div className="mt-7 flex flex-col items-center text-center py-7 px-5 rounded-2xl bg-[#F7F9FA] border border-slate-100">
            <div className="w-16 h-16 rounded-2xl bg-[#E9FBF0] text-[#007A3D] flex items-center justify-center mb-3">
              <Fingerprint className="w-9 h-9" />
            </div>
            <p className="text-base font-bold text-[#112342]">Biyometrik Demo Girişi</p>
            <p className="text-xs text-[#667085] mt-1 mb-5">
              Gerçek doğrulama yapılmadan demo akışına geçiş yapar.
            </p>
            <button
              type="button"
              onClick={() => navigate('pin')}
              className="w-full min-h-[50px] rounded-2xl bg-[#007A3D] hover:bg-[#005A38] text-white font-bold text-sm transition"
            >
              Demo Olarak Devam Et
            </button>
          </div>
        )}

        {/* Bottom 3 Light-Gray Tiles matching Mobile Login Screen-2.png */}
        <div className="mt-auto pt-8 grid grid-cols-3 gap-3">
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
                className="p-3.5 rounded-2xl bg-[#F7F8FA] border border-slate-100 hover:bg-[#E9FBF0]/70 transition flex flex-col items-center justify-center gap-2 text-center min-h-[96px]"
              >
                <Icon className="w-7 h-7 text-[#008C50]" strokeWidth={1.8} />
                <span className="text-xs font-semibold text-[#112342] leading-tight">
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
