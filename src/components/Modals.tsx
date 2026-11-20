import React, { useState } from 'react';
import { CheckCircle2, Gift, Sparkles, X, Calendar, ArrowRight } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { getNextMilestone, TIERS } from '../data/tiers';
import { TierMedal } from './BrandLogo';
import type { Campaign } from '../types';

export const GlobalModals: React.FC = () => {
  const {
    taskFeedback,
    dismissTaskFeedback,
    openSurpriseBox,
    levelUpFeedback,
    dismissLevelUpFeedback,
    navigate,
    toastMessage,
  } = useApp();

  const milestone = taskFeedback ? getNextMilestone(taskFeedback.newTotalPoints) : null;
  const leveledTierObj = levelUpFeedback
    ? TIERS.find((t) => t.id === levelUpFeedback.newTier)
    : null;

  return (
    <>
      {/* Toast Notification */}
      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed top-18 left-1/2 -translate-x-1/2 z-50 w-[calc(100%-2rem)] max-w-md bg-[#112342] text-white px-4 py-3 rounded-2xl shadow-xl flex items-center gap-2.5 text-sm animate-fade-in"
        >
          <CheckCircle2 className="w-4 h-4 text-[#4ADE80] shrink-0" />
          <span className="leading-snug">{toastMessage}</span>
        </div>
      )}

      {/* Task Completed Modal (Screen 13) */}
      {taskFeedback && !levelUpFeedback && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="task-done-title"
          className="fixed inset-0 z-50 bg-[#112342]/55 backdrop-blur-xs flex items-center justify-center p-4"
        >
          <div className="w-full max-w-md bg-white rounded-3xl p-6 shadow-2xl animate-pop-in relative">
            <button
              onClick={dismissTaskFeedback}
              aria-label="Kapat"
              className="absolute top-4 right-4 min-w-[44px] min-h-[44px] inline-flex items-center justify-center rounded-full text-[#667085] hover:bg-slate-100"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="text-center">
              <div className="w-16 h-16 rounded-full bg-[#E6F4ED] text-[#008C50] flex items-center justify-center mx-auto mb-3">
                <CheckCircle2 className="w-9 h-9" />
              </div>
              <span className="inline-block px-3 py-1 rounded-full bg-[#E6F4ED] text-[#005A38] text-xs font-bold mb-2">
                +{taskFeedback.earnedPoints} Puan Kazandın!
              </span>
              <h2 id="task-done-title" className="text-xl font-extrabold text-[#112342]">
                Görev Tamamlandı
              </h2>
              <p className="text-sm text-[#667085] mt-1">{taskFeedback.taskTitle}</p>
            </div>

            {milestone && (
              <div className="mt-5 p-4 rounded-2xl bg-[#F4F5F9]">
                <div className="flex items-center justify-between text-xs font-semibold mb-1.5">
                  <span className="text-[#112342]">Güncel Puanın: {taskFeedback.newTotalPoints} Puan</span>
                  <span className="text-[#008C50]">
                    {milestone.nextTier
                      ? `${milestone.nextTier.displayName}: ${milestone.targetPoints} Puan`
                      : 'Diamond Tamamlandı'}
                  </span>
                </div>
                <div className="h-2.5 bg-slate-200 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-[#008C50] rounded-full transition-all duration-500"
                    style={{ width: `${milestone.progressPercent}%` }}
                  />
                </div>
                {milestone.nextTier && (
                  <p className="text-xs text-[#667085] mt-2">
                    <strong>{milestone.nextTier.displayName}</strong> rozetine sadece{' '}
                    <strong>{milestone.remainingPoints} puan</strong> kaldı.
                  </p>
                )}
              </div>
            )}

            {/* Surprise Gift Box */}
            {taskFeedback.showSurpriseBox && (
              <div className="mt-4 p-4 rounded-2xl border border-[#F3D48B] bg-[#FEF7E6] text-center">
                {!taskFeedback.surpriseOpened ? (
                  <>
                    <div className="w-12 h-12 rounded-2xl bg-[#D9A441] text-white flex items-center justify-center mx-auto mb-2 animate-pulse-soft">
                      <Gift className="w-6 h-6" />
                    </div>
                    <p className="text-sm font-bold text-[#112342]">Sürpriz Hediye Kutusu Kazandın!</p>
                    <p className="text-xs text-[#667085] mt-0.5">
                      Başarı anına özel demo hediyeni açmak için dokun.
                    </p>
                    <button
                      onClick={openSurpriseBox}
                      className="mt-3 w-full min-h-[44px] rounded-xl bg-[#D9A441] hover:bg-[#C28A20] text-white font-semibold text-sm transition"
                    >
                      Sürpriz Kutuyu Aç
                    </button>
                  </>
                ) : (
                  <div className="animate-fade-in">
                    <Sparkles className="w-6 h-6 text-[#D9A441] mx-auto mb-1" />
                    <p className="text-sm font-bold text-[#112342]">{taskFeedback.surpriseRewardTitle}</p>
                    <p className="text-xs text-[#667085] mt-1">
                      Demo ödülün <strong>Ödüllerim</strong> ekranına eklendi.
                    </p>
                  </div>
                )}
              </div>
            )}

            <div className="mt-5 flex flex-col sm:flex-row gap-2.5">
              <button
                onClick={() => {
                  dismissTaskFeedback();
                  navigate('tasks');
                }}
                className="flex-1 min-h-[46px] rounded-xl bg-[#008C50] hover:bg-[#005A38] text-white font-semibold text-sm transition"
              >
                Diğer Görevler
              </button>
              <button
                onClick={dismissTaskFeedback}
                className="min-h-[46px] px-5 rounded-xl bg-slate-100 hover:bg-slate-200 text-[#112342] font-semibold text-sm transition"
              >
                Kapat
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Level Up Celebration Modal (Screen 20) */}
      {levelUpFeedback && leveledTierObj && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="levelup-title"
          className="fixed inset-0 z-50 bg-[#112342]/65 backdrop-blur-sm flex items-center justify-center p-4"
        >
          <div className="w-full max-w-md bg-white rounded-3xl p-6 shadow-2xl animate-pop-in text-center relative overflow-hidden">
            <div
              className="absolute inset-x-0 top-0 h-28 opacity-20 pointer-events-none"
              style={{
                background: `linear-gradient(180deg, ${leveledTierObj.color} 0%, transparent 100%)`,
              }}
            />
            <div className="relative">
              <div className="flex justify-center mb-3">
                <TierMedal tier={leveledTierObj.id} size="xl" />
              </div>
              <span
                className="inline-block px-3 py-1 rounded-full text-xs font-bold mb-2"
                style={{ backgroundColor: leveledTierObj.bgSoft, color: leveledTierObj.color }}
              >
                Yeni Sadakat Seviyesi Açıldı!
              </span>
              <h2 id="levelup-title" className="text-2xl font-extrabold text-[#112342]">
                Tebrikler, {leveledTierObj.displayName}!
              </h2>
              <p className="text-sm text-[#667085] mt-1.5">
                {levelUpFeedback.totalPoints} toplam puana ulaşarak {leveledTierObj.displayName} rozetini ve
                yeni ayrıcalıkları açtın.
              </p>

              <div className="mt-4 text-left bg-[#F4F5F9] rounded-2xl p-4 space-y-2">
                <p className="text-xs font-bold uppercase tracking-wider text-[#667085]">
                  Açılan Avantajlar
                </p>
                {leveledTierObj.benefits.slice(0, 3).map((b, idx) => (
                  <div key={idx} className="flex items-start gap-2 text-sm text-[#112342]">
                    <CheckCircle2 className="w-4 h-4 text-[#008C50] shrink-0 mt-0.5" />
                    <span>{b.title}</span>
                  </div>
                ))}
              </div>

              <div className="mt-5 flex flex-col gap-2.5">
                <button
                  onClick={() => {
                    const targetId = leveledTierObj.id;
                    dismissLevelUpFeedback();
                    dismissTaskFeedback();
                    navigate('tier_detail', { tierId: targetId });
                  }}
                  className="w-full min-h-[48px] rounded-xl bg-[#008C50] hover:bg-[#005A38] text-white font-semibold text-sm flex items-center justify-center gap-2 transition"
                >
                  <span>Avantajları Keşfet</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  onClick={() => {
                    dismissLevelUpFeedback();
                    dismissTaskFeedback();
                  }}
                  className="w-full min-h-[44px] rounded-xl text-[#667085] hover:bg-slate-100 font-medium text-sm transition"
                >
                  Devam Et
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

interface PostponeModalProps {
  campaign: Campaign;
  currentDate: string;
  remainingRights: number;
  onClose: () => void;
  onConfirm: (days: number) => void;
}

export const PostponeCampaignModal: React.FC<PostponeModalProps> = ({
  campaign,
  currentDate,
  remainingRights,
  onClose,
  onConfirm,
}) => {
  const [selectedDays, setSelectedDays] = useState<number>(campaign.postponeOptions[0] ?? 7);

  const computeNewDate = (iso: string, days: number) => {
    const d = new Date(iso + 'T00:00:00');
    d.setDate(d.getDate() + days);
    return d.toISOString().split('T')[0].split('-').reverse().join('.');
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="postpone-title"
      className="fixed inset-0 z-50 bg-[#112342]/55 backdrop-blur-xs flex items-end sm:items-center justify-center p-0 sm:p-4"
    >
      <div className="w-full sm:max-w-md bg-white rounded-t-3xl sm:rounded-3xl p-6 shadow-2xl animate-pop-in">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-xl bg-[#FEF7E6] text-[#D18B24] flex items-center justify-center">
              <Calendar className="w-5 h-5" />
            </div>
            <div>
              <h2 id="postpone-title" className="text-lg font-bold text-[#112342]">
                Kampanyayı Ertele
              </h2>
              <p className="text-xs text-[#667085]">
                {remainingRights > 0
                  ? `${remainingRights} erteleme hakkın kaldı`
                  : '0 erteleme hakkın kaldı'}
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            aria-label="Kapat"
            className="min-w-[44px] min-h-[44px] inline-flex items-center justify-center rounded-full hover:bg-slate-100 text-[#667085]"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <p className="text-sm text-[#667085] mb-4">
          <strong>{campaign.title}</strong> kampanyasının son geçerlilik tarihini uzatarak daha sonra
          kullanabilirsin.
        </p>

        {remainingRights > 0 ? (
          <>
            <div className="grid grid-cols-3 gap-2.5 mb-4">
              {campaign.postponeOptions.map((days) => (
                <button
                  key={days}
                  onClick={() => setSelectedDays(days)}
                  className={`min-h-[56px] rounded-2xl border-2 font-bold text-sm transition flex flex-col items-center justify-center ${
                    selectedDays === days
                      ? 'border-[#008C50] bg-[#E6F4ED] text-[#005A38]'
                      : 'border-slate-200 bg-white text-[#112342] hover:border-slate-300'
                  }`}
                >
                  <span>+{days} Gün</span>
                </button>
              ))}
            </div>

            <div className="p-4 rounded-2xl bg-[#F4F5F9] space-y-1.5 text-sm mb-5">
              <div className="flex justify-between">
                <span className="text-[#667085]">Mevcut son tarih</span>
                <span className="font-semibold text-[#112342]">
                  {currentDate.split('-').reverse().join('.')}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#667085]">Yeni son tarih</span>
                <span className="font-bold text-[#008C50]">{computeNewDate(currentDate, selectedDays)}</span>
              </div>
              <div className="flex justify-between text-xs pt-1 border-t border-slate-200/80">
                <span className="text-[#667085]">İşlem sonrası kalan hak</span>
                <span className="font-semibold text-[#112342]">{remainingRights - 1}</span>
              </div>
            </div>

            <div className="flex gap-2.5">
              <button
                onClick={onClose}
                className="flex-1 min-h-[48px] rounded-xl bg-slate-100 hover:bg-slate-200 text-[#112342] font-semibold text-sm transition"
              >
                Vazgeç
              </button>
              <button
                onClick={() => onConfirm(selectedDays)}
                className="flex-1 min-h-[48px] rounded-xl bg-[#008C50] hover:bg-[#005A38] text-white font-semibold text-sm transition"
              >
                Ertelemeyi Onayla
              </button>
            </div>
          </>
        ) : (
          <div className="p-4 rounded-2xl bg-slate-100 text-sm text-[#667085] mb-4">
            Bu kampanya için erteleme hakkını kullandın (0/{campaign.maxPostponements}). Kampanyayı mevcut
            geçerlilik tarihi içinde başlatabilirsin.
          </div>
        )}
      </div>
    </div>
  );
};
