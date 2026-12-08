import React, { useState } from 'react';
import {
  CheckCircle2,
  Copy,
  Check,
  FileText,
  Receipt,
  SkipForward,
  Target,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { Layout } from '../components/Layout';
import { DynamicIcon } from '../components/BrandLogo';
import { MockupTitleRow, YolculugumBrandBar } from '../components/MockupArt';
import { TASKS } from '../data/tasks';
import {
  BILL_PAYMENT_TIERS,
  calculateBillPoints,
  MONTHLY_BILL_POINTS_CAP,
  SHOPPING_BUDGET_TARGETS,
  SHOPPING_SECTORS,
} from '../data/interests';
import type { ShoppingSectorId } from '../types';

export const TaskDetailScreen: React.FC = () => {
  const { state, nav, navigate, goBack, completeTask, payDemoBill, skipTask, showToast } = useApp();
  const task = TASKS.find((t) => t.id === nav.taskId) ?? TASKS[0];
  const userTask = state.userTasks[task.id];
  const isCompleted = userTask?.status === 'completed';

  // Shopping sector & budget state
  const [selectedSector, setSelectedSector] = useState<ShoppingSectorId | undefined>(
    userTask?.meta?.selectedSector
  );
  const [selectedBudget, setSelectedBudget] = useState<number>(
    userTask?.meta?.selectedBudgetTarget ?? 1000
  );

  // Bill payment simulator state
  const [billProvider, setBillProvider] = useState('Elektrik (Demo)');
  const [billAmountInput, setBillAmountInput] = useState<string>('750');
  const monthlyBillPoints = userTask?.meta?.monthlyBillPoints ?? 0;
  const billHistory = userTask?.meta?.billHistory ?? [];
  const parsedBillAmount = Math.max(0, Number(billAmountInput) || 0);
  const previewBillPoints = calculateBillPoints(parsedBillAmount);
  const remainingBillCap = Math.max(0, MONTHLY_BILL_POINTS_CAP - monthlyBillPoints);
  const effectiveBillPoints = Math.min(previewBillPoints, remainingBillCap);

  // Travel plan state
  const [travelDest, setTravelDest] = useState('İzmir & Ege Kıyıları');
  const [travelSeason, setTravelSeason] = useState('Önümüzdeki 3 Ay');

  // Savings goal state
  const [goalName, setGoalName] = useState('Tatil & Keşif Fonu');
  const [goalMonthly, setGoalMonthly] = useState('1.500 TL / Ay');

  // Money transfer state
  const [transferRecipient, setTransferRecipient] = useState('Ece Yılmaz (Demo Kişi)');
  const [transferAmount, setTransferAmount] = useState('250 TL');

  // Explore app checklist state
  const [checkedFeatures, setCheckedFeatures] = useState<string[]>(['Net Varlığım']);

  // Invite friend state
  const [copiedCode, setCopiedCode] = useState(false);

  // Financial literacy cards state
  const [readCards, setReadCards] = useState<number[]>([0]);

  const handleBillSubmit = () => {
    if (parsedBillAmount <= 0) {
      showToast('Lütfen 0 TL’den büyük bir demo tutar gir.');
      return;
    }
    if (remainingBillCap <= 0) {
      showToast('Bu ayki 120 puan fatura üst sınırına ulaştın.');
      return;
    }
    payDemoBill(parsedBillAmount, billProvider);
  };

  // Compute progress display matching Mockup 5 ("Görev ilerlemen")
  const isBill = task.interactionType === 'bill_payment';
  const progressCurrentLabel = isBill
    ? `${monthlyBillPoints} Puan`
    : isCompleted
    ? `${task.targetSteps} / ${task.targetSteps} Adım`
    : `0 / ${task.targetSteps} Adım`;
  const progressTargetLabel = isBill
    ? `${MONTHLY_BILL_POINTS_CAP} Puan`
    : `${task.targetSteps} Adım`;
  const progressPercent = isCompleted
    ? 100
    : isBill
    ? Math.min(100, Math.round((monthlyBillPoints / MONTHLY_BILL_POINTS_CAP) * 100))
    : 12;
  const remainingHint = isCompleted
    ? `Bu görevi tamamladın ve +${userTask?.awardedPoints ?? task.maxPoints} puan kazandın.`
    : isBill
    ? `Aylık üst sınıra ulaşmana ${remainingBillCap} puan kaldı.`
    : `Görevi tamamladığında ${task.rewardLabel} kazanacaksın.`;

  const renderInteractiveSection = () => {
    if (task.interactionType === 'bill_payment') {
      return (
        <div className="space-y-4">
          <div className="bg-[#F8FAF9] rounded-2xl p-4 border border-slate-100">
            <h3 className="text-sm font-extrabold text-[#0B1F17] mb-1">
              Fatura Tutarına Göre Puan Tablosu
            </h3>
            <p className="text-xs text-[#475467] mb-3">
              Aylık fatura puanı üst sınırı <strong>{MONTHLY_BILL_POINTS_CAP} puan</strong> (demo).
            </p>
            <div className="overflow-hidden rounded-xl border border-slate-200 bg-white">
              <table className="w-full text-xs">
                <thead className="bg-[#F4F6F8] text-[#475467]">
                  <tr>
                    <th className="py-2 px-3 text-left font-semibold">Tek Fatura Tutarı</th>
                    <th className="py-2 px-3 text-right font-semibold">Kazanılacak Puan</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {BILL_PAYMENT_TIERS.map((row) => (
                    <tr key={row.label}>
                      <td className="py-2 px-3 font-medium text-[#112342]">{row.label}</td>
                      <td className="py-2 px-3 text-right font-extrabold text-[#0E7A2F]">
                        +{row.points} Puan
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="bg-white rounded-2xl p-4 border border-slate-100 shadow-xs space-y-3.5">
            <div className="flex items-center gap-2">
              <Receipt className="w-4.5 h-4.5 text-[#0E7A2F]" />
              <h3 className="text-sm font-extrabold text-[#0B1F17]">Demo Fatura Ödeme Simülatörü</h3>
            </div>

            <div className="grid grid-cols-2 gap-2">
              {['Elektrik (Demo)', 'Su (Demo)', 'İnternet (Demo)', 'Doğalgaz (Demo)'].map((prov) => (
                <button
                  key={prov}
                  type="button"
                  onClick={() => setBillProvider(prov)}
                  className={`min-h-[38px] px-2.5 rounded-xl text-xs font-bold border transition ${
                    billProvider === prov
                      ? 'border-[#0E7A2F] bg-[#E8F9EC] text-[#0E7A2F]'
                      : 'border-slate-200 bg-white text-[#475467]'
                  }`}
                >
                  {prov.replace(' (Demo)', '')}
                </button>
              ))}
            </div>

            <div>
              <label htmlFor="bill-amount" className="block text-xs font-semibold text-[#112342] mb-1">
                Örnek Fatura Tutarı (TL)
              </label>
              <input
                id="bill-amount"
                type="number"
                min={1}
                max={20000}
                value={billAmountInput}
                onChange={(e) => setBillAmountInput(e.target.value)}
                className="w-full min-h-[44px] px-3.5 rounded-xl border border-slate-300 text-base font-bold text-[#112342]"
              />
              <div className="mt-2 flex flex-wrap gap-1.5">
                {[350, 750, 1250, 1800].map((preset) => (
                  <button
                    key={preset}
                    type="button"
                    onClick={() => setBillAmountInput(String(preset))}
                    className="px-2.5 py-1 rounded-lg bg-[#F4F6F8] hover:bg-[#E8F9EC] text-[11px] font-semibold text-[#112342] transition"
                  >
                    {preset.toLocaleString('tr-TR')} TL (+{calculateBillPoints(preset)} Puan)
                  </button>
                ))}
              </div>
            </div>

            <button
              type="button"
              disabled={remainingBillCap <= 0 || parsedBillAmount <= 0}
              onClick={handleBillSubmit}
              className="w-full min-h-[52px] rounded-full bg-[#0A7D28] hover:bg-[#086320] disabled:bg-slate-300 text-white font-bold text-sm shadow-md shadow-emerald-900/15 transition"
            >
              {remainingBillCap <= 0
                ? 'Aylık 120 Puan Üst Sınırına Ulaşıldı'
                : `Demo Fatura Öde (+${effectiveBillPoints} Puan)`}
            </button>

            {billHistory.length > 0 && (
              <div className="pt-2 border-t border-slate-100 space-y-1.5">
                <p className="text-xs font-bold text-[#667085]">Son Demo Fatura İşlemleri</p>
                {billHistory.map((item) => (
                  <div
                    key={item.id}
                    className="flex items-center justify-between text-xs py-1.5 px-3 rounded-lg bg-slate-50"
                  >
                    <span className="font-semibold text-[#112342]">
                      {item.provider} • {item.amount.toLocaleString('tr-TR')} TL
                    </span>
                    <span className="font-bold text-[#0E7A2F]">+{item.points} Puan</span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      );
    }

    if (task.interactionType === 'shopping_sector') {
      const selectedTargetObj =
        SHOPPING_BUDGET_TARGETS.find((b) => b.amount === selectedBudget) ?? SHOPPING_BUDGET_TARGETS[1];
      return (
        <div className="bg-[#F9FBFA] rounded-2xl p-4 border border-slate-100 space-y-4">
          <div>
            <h3 className="text-sm font-extrabold text-[#0B1F17]">
              1. Sektörünü Seç (İsteğe Bağlı)
            </h3>
            <div className="mt-2.5 grid grid-cols-2 gap-2">
              {SHOPPING_SECTORS.map((sec) => {
                const active = selectedSector === sec.id;
                return (
                  <button
                    key={sec.id}
                    type="button"
                    disabled={isCompleted}
                    onClick={() => setSelectedSector(active ? undefined : sec.id)}
                    className={`p-2.5 rounded-xl border text-left flex items-center gap-2 transition ${
                      active
                        ? 'border-[#0E7A2F] bg-[#E8F9EC] text-[#0E7A2F]'
                        : 'border-slate-200 bg-white text-[#112342]'
                    }`}
                  >
                    <div
                      className="w-7 h-7 rounded-lg flex items-center justify-center shrink-0"
                      style={{ backgroundColor: sec.bgSoft, color: sec.color }}
                    >
                      <DynamicIcon name={sec.iconName} className="w-4 h-4" />
                    </div>
                    <span className="text-xs font-bold leading-tight">{sec.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div>
            <h3 className="text-sm font-extrabold text-[#0B1F17]">2. Bütçe Hedefini Seç</h3>
            <div className="mt-2 space-y-2">
              {SHOPPING_BUDGET_TARGETS.map((opt) => {
                const active = selectedBudget === opt.amount;
                return (
                  <button
                    key={opt.amount}
                    type="button"
                    disabled={isCompleted}
                    onClick={() => setSelectedBudget(opt.amount)}
                    className={`w-full p-3 rounded-xl border text-left flex items-center justify-between transition ${
                      active
                        ? 'border-[#0E7A2F] bg-[#E8F9EC]'
                        : 'border-slate-200 bg-white'
                    }`}
                  >
                    <div>
                      <p className="text-sm font-extrabold text-[#0B1F17]">{opt.label}</p>
                      <p className="text-[11px] text-[#475467]">{opt.note}</p>
                    </div>
                    <span className="text-xs font-extrabold text-[#0E7A2F]">+{opt.points} Puan</span>
                  </button>
                );
              })}
            </div>
          </div>

          {!isCompleted && (
            <button
              type="button"
              onClick={() =>
                completeTask(task.id, {
                  pointsOverride: selectedTargetObj.points,
                  selectedSector,
                  selectedBudgetTarget: selectedTargetObj.amount,
                })
              }
              className="w-full min-h-[52px] rounded-full bg-[#0A7D28] hover:bg-[#086320] text-white font-bold text-base shadow-md shadow-emerald-900/15 transition"
            >
              Göreve Başla (+{selectedTargetObj.points} Puan)
            </button>
          )}
        </div>
      );
    }

    if (task.interactionType === 'travel_plan') {
      return (
        <div className="bg-[#F9FBFA] rounded-2xl p-4 border border-slate-100 space-y-3.5">
          <h3 className="text-sm font-extrabold text-[#0B1F17]">Demo Seyahat Planını Oluştur</h3>
          <div className="grid grid-cols-2 gap-2">
            {['İzmir & Ege Kıyıları', 'Kapadokya Hafta Sonu', 'Antalya Sahilleri', 'Avrupa Şehir Turu'].map(
              (dest) => (
                <button
                  key={dest}
                  type="button"
                  disabled={isCompleted}
                  onClick={() => setTravelDest(dest)}
                  className={`min-h-[42px] px-2.5 rounded-xl border text-xs font-bold transition ${
                    travelDest === dest
                      ? 'border-[#0E7A2F] bg-[#E8F9EC] text-[#0E7A2F]'
                      : 'border-slate-200 bg-white text-[#112342]'
                  }`}
                >
                  {dest}
                </button>
              )
            )}
          </div>
          <div className="grid grid-cols-3 gap-2">
            {['Bu Ay', 'Önümüzdeki 3 Ay', 'Yaz Tatili'].map((s) => (
              <button
                key={s}
                type="button"
                disabled={isCompleted}
                onClick={() => setTravelSeason(s)}
                className={`min-h-[38px] px-2 rounded-xl border text-xs font-bold transition ${
                  travelSeason === s
                    ? 'border-[#0E7A2F] bg-[#E8F9EC] text-[#0E7A2F]'
                    : 'border-slate-200 bg-white text-[#112342]'
                }`}
              >
                {s}
              </button>
            ))}
          </div>
          {!isCompleted && (
            <button
              type="button"
              onClick={() =>
                completeTask(task.id, { customLabel: `${travelDest} (${travelSeason})` })
              }
              className="w-full min-h-[52px] rounded-full bg-[#0A7D28] hover:bg-[#086320] text-white font-bold text-base shadow-md shadow-emerald-900/15 transition"
            >
              Göreve Başla (+{task.maxPoints} Puan)
            </button>
          )}
        </div>
      );
    }

    if (task.interactionType === 'savings_goal') {
      return (
        <div className="bg-[#F9FBFA] rounded-2xl p-4 border border-slate-100 space-y-3.5">
          <h3 className="text-sm font-extrabold text-[#0B1F17]">Demo Birikim Hedefi</h3>
          <div>
            <label htmlFor="goal-name" className="block text-xs font-semibold text-[#475467] mb-1">
              Hedef Adı
            </label>
            <input
              id="goal-name"
              type="text"
              disabled={isCompleted}
              value={goalName}
              onChange={(e) => setGoalName(e.target.value)}
              className="w-full min-h-[42px] px-3.5 rounded-xl border border-slate-300 bg-white text-sm font-semibold text-[#112342]"
            />
          </div>
          <div className="grid grid-cols-3 gap-2">
            {['500 TL / Ay', '1.500 TL / Ay', '3.000 TL / Ay'].map((amt) => (
              <button
                key={amt}
                type="button"
                disabled={isCompleted}
                onClick={() => setGoalMonthly(amt)}
                className={`min-h-[40px] px-1.5 rounded-xl border text-xs font-bold transition ${
                  goalMonthly === amt
                    ? 'border-[#0E7A2F] bg-[#E8F9EC] text-[#0E7A2F]'
                    : 'border-slate-200 bg-white text-[#112342]'
                }`}
              >
                {amt.replace(' / Ay', '')}
              </button>
            ))}
          </div>
          {!isCompleted && (
            <button
              type="button"
              onClick={() => completeTask(task.id, { customLabel: `${goalName} (${goalMonthly})` })}
              className="w-full min-h-[52px] rounded-full bg-[#0A7D28] hover:bg-[#086320] text-white font-bold text-base shadow-md shadow-emerald-900/15 transition"
            >
              Göreve Başla (+{task.maxPoints} Puan)
            </button>
          )}
        </div>
      );
    }

    if (task.interactionType === 'money_transfer') {
      return (
        <div className="bg-[#F9FBFA] rounded-2xl p-4 border border-slate-100 space-y-3.5">
          <h3 className="text-sm font-extrabold text-[#0B1F17]">Demo Para Transferi</h3>
          <div className="grid grid-cols-2 gap-2">
            {['Ece Yılmaz (Demo Kişi)', 'Mert Kaya (Demo Kişi)'].map((person) => (
              <button
                key={person}
                type="button"
                disabled={isCompleted}
                onClick={() => setTransferRecipient(person)}
                className={`min-h-[42px] px-2.5 rounded-xl border text-xs font-bold transition ${
                  transferRecipient === person
                    ? 'border-[#0E7A2F] bg-[#E8F9EC] text-[#0E7A2F]'
                    : 'border-slate-200 bg-white text-[#112342]'
                }`}
              >
                {person}
              </button>
            ))}
          </div>
          <div className="grid grid-cols-3 gap-2">
            {['100 TL', '250 TL', '500 TL'].map((amt) => (
              <button
                key={amt}
                type="button"
                disabled={isCompleted}
                onClick={() => setTransferAmount(amt)}
                className={`min-h-[38px] rounded-xl border text-xs font-bold transition ${
                  transferAmount === amt
                    ? 'border-[#0E7A2F] bg-[#E8F9EC] text-[#0E7A2F]'
                    : 'border-slate-200 bg-white text-[#112342]'
                }`}
              >
                {amt}
              </button>
            ))}
          </div>
          {!isCompleted && (
            <button
              type="button"
              onClick={() => completeTask(task.id, { customLabel: `${transferRecipient} • ${transferAmount}` })}
              className="w-full min-h-[52px] rounded-full bg-[#0A7D28] hover:bg-[#086320] text-white font-bold text-base shadow-md shadow-emerald-900/15 transition"
            >
              Göreve Başla (+{task.maxPoints} Puan)
            </button>
          )}
        </div>
      );
    }

    if (task.interactionType === 'explore_app') {
      const items = [
        { id: 'Net Varlığım', desc: 'Tüm varlıklarını tek bakışta takip et' },
        { id: 'Dijital Aboneliklerim', desc: 'Aylık platform ödemelerini kontrol et' },
        { id: 'Ekolojik Durumum', desc: 'Dijital bankacılıkla sürdürülebilir adımlar at' },
      ];
      const toggleItem = (id: string) => {
        setCheckedFeatures((prev) =>
          prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
        );
      };
      return (
        <div className="bg-[#F9FBFA] rounded-2xl p-4 border border-slate-100 space-y-2.5">
          <h3 className="text-sm font-extrabold text-[#0B1F17]">Keşif Kontrol Listesi</h3>
          {items.map((it) => {
            const checked = checkedFeatures.includes(it.id) || isCompleted;
            return (
              <button
                key={it.id}
                type="button"
                disabled={isCompleted}
                onClick={() => toggleItem(it.id)}
                className={`w-full p-3 rounded-xl border text-left flex items-center justify-between transition ${
                  checked ? 'border-[#0E7A2F] bg-[#E8F9EC]' : 'border-slate-200 bg-white'
                }`}
              >
                <div>
                  <p className="text-xs font-bold text-[#0B1F17]">{it.id}</p>
                  <p className="text-[11px] text-[#475467]">{it.desc}</p>
                </div>
                <span
                  className={`w-5.5 h-5.5 rounded-full flex items-center justify-center ${
                    checked ? 'bg-[#0E7A2F] text-white' : 'border-2 border-slate-300'
                  }`}
                >
                  {checked && <Check className="w-3 h-3" />}
                </span>
              </button>
            );
          })}
          {!isCompleted && (
            <button
              type="button"
              onClick={() => completeTask(task.id)}
              className="w-full min-h-[52px] rounded-full bg-[#0A7D28] hover:bg-[#086320] text-white font-bold text-base shadow-md shadow-emerald-900/15 transition"
            >
              Göreve Başla (+{task.maxPoints} Puan)
            </button>
          )}
        </div>
      );
    }

    if (task.interactionType === 'invite_friend') {
      const code = 'DENIZ-YOLCULUGUM-2026';
      return (
        <div className="bg-[#F9FBFA] rounded-2xl p-4 border border-slate-100 space-y-3.5">
          <h3 className="text-sm font-extrabold text-[#0B1F17]">Sana Özel Demo Davet Kodun</h3>
          <div className="p-3 rounded-xl bg-white border border-dashed border-[#0E7A2F]/50 flex items-center justify-between gap-2">
            <span className="font-mono font-bold text-xs text-[#0E7A2F]">{code}</span>
            <button
              type="button"
              onClick={() => {
                navigator.clipboard?.writeText(code).catch(() => {});
                setCopiedCode(true);
                showToast('Demo davet kodu kopyalandı!');
              }}
              className="min-h-[34px] px-3 rounded-lg bg-[#E8F9EC] text-xs font-bold text-[#0E7A2F] inline-flex items-center gap-1"
            >
              {copiedCode ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copiedCode ? 'Kopyalandı' : 'Kopyala'}</span>
            </button>
          </div>
          {!isCompleted && (
            <button
              type="button"
              onClick={() => completeTask(task.id)}
              className="w-full min-h-[52px] rounded-full bg-[#0A7D28] hover:bg-[#086320] text-white font-bold text-base shadow-md shadow-emerald-900/15 transition"
            >
              Göreve Başla (+{task.maxPoints} Puan)
            </button>
          )}
        </div>
      );
    }

    if (task.interactionType === 'financial_literacy') {
      const cards = [
        {
          title: '50 / 30 / 20 Bütçe Yaklaşımı',
          body: 'Gelirini temel ihtiyaçlar (%50), kişisel istekler (%30) ve düzenli birikim (%20) şeklinde dengelemek sürdürülebilir bir alışkanlık oluşturur.',
        },
        {
          title: 'Acil Durum Fonu Neden Önemli?',
          body: 'Beklenmedik harcamalara karşı birkaç aylık temel giderini ayrı bir birikim hedefinde tutmak finansal huzur sağlar.',
        },
      ];
      return (
        <div className="bg-[#F9FBFA] rounded-2xl p-4 border border-slate-100 space-y-2.5">
          <h3 className="text-sm font-extrabold text-[#0B1F17]">Kısa Bilgilendirme Kartları</h3>
          {cards.map((card, idx) => {
            const opened = readCards.includes(idx) || isCompleted;
            return (
              <div
                key={card.title}
                onClick={() => setReadCards((prev) => (prev.includes(idx) ? prev : [...prev, idx]))}
                className={`p-3.5 rounded-xl border cursor-pointer transition ${
                  opened ? 'border-[#0E7A2F]/40 bg-white' : 'border-slate-200 bg-white'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <p className="text-xs font-bold text-[#0B1F17]">
                    {idx + 1}. {card.title}
                  </p>
                  {opened && <CheckCircle2 className="w-4 h-4 text-[#0E7A2F] shrink-0" />}
                </div>
                <p className="text-[11.5px] text-[#475467] mt-1 leading-snug">{card.body}</p>
              </div>
            );
          })}
          {!isCompleted && (
            <button
              type="button"
              onClick={() => completeTask(task.id)}
              className="w-full min-h-[52px] rounded-full bg-[#0A7D28] hover:bg-[#086320] text-white font-bold text-base shadow-md shadow-emerald-900/15 transition"
            >
              Göreve Başla (+{task.maxPoints} Puan)
            </button>
          )}
        </div>
      );
    }

    // Default simple_action -> clean full-width dark green CTA matching Mockup 5
    return !isCompleted ? (
      <button
        type="button"
        onClick={() => completeTask(task.id)}
        className="w-full min-h-[54px] rounded-full bg-[#0A7D28] hover:bg-[#086320] text-white font-bold text-[16px] shadow-md shadow-emerald-900/15 transition active:scale-[0.99]"
      >
        Göreve Başla
      </button>
    ) : null;
  };

  return (
    <Layout hideTopBar whiteBg>
      <div className="space-y-4 animate-fade-in pb-2">
        {/* Garanti BBVA + 🌱 Yolculuğum pill matching Mockup 5 */}
        <YolculugumBrandBar variant="pill" />

        {/* ← Görev Detayı */}
        <MockupTitleRow title="Görev Detayı" onBack={goBack} align="center" />

        {/* Rounded Hero Image with Overlapping Circular Icon Badge (Mockup 5) */}
        <div className="relative pb-5">
          <div className="rounded-[22px] overflow-hidden h-44 w-full bg-[#EBF9EE] shadow-[0_6px_20px_rgba(17,35,66,0.08)]">
            {task.image ? (
              <img src={task.image} alt={task.title} className="w-full h-full object-cover" />
            ) : (
              <div className="w-full h-full flex items-center justify-center text-[#0E7A2F]">
                <DynamicIcon name={task.iconName} className="w-12 h-12" />
              </div>
            )}
          </div>
          <div className="absolute bottom-0 left-3.5 w-14 h-14 rounded-full bg-[#E8F9EC] border-[4px] border-white text-[#0E7A2F] flex items-center justify-center shadow-sm">
            <DynamicIcon name={task.iconName} className="w-6.5 h-6.5" strokeWidth={2} />
          </div>
        </div>

        {/* Title + Soft Green Points Pill + Description */}
        <div className="space-y-2.5">
          <h2 className="text-[22px] font-extrabold text-[#0B1F17] leading-tight tracking-tight">
            {task.title}
          </h2>
          <div>
            <span className="inline-flex items-center px-3.5 py-1 rounded-full bg-[#E4F8E9] text-[#0E7A2F] text-[15px] font-extrabold">
              {isCompleted ? `Tamamlandı (+${userTask?.awardedPoints} Puan)` : task.rewardLabel}
            </span>
          </div>
          <p className="text-[14px] text-[#374151] leading-relaxed">{task.description}</p>
        </div>

        <hr className="border-slate-100" />

        {/* "Görev ilerlemen" Section matching Mockup 5 */}
        <div className="space-y-2.5">
          <h3 className="text-[16px] font-extrabold text-[#0B1F17]">Görev ilerlemen</h3>
          <div className="flex items-baseline justify-between">
            <span className="text-[18px] font-extrabold text-[#0E7A2F]">{progressCurrentLabel}</span>
            <span className="text-[14px] font-bold text-[#667085]">{progressTargetLabel}</span>
          </div>
          <div className="h-2.5 bg-[#E9ECEF] rounded-full overflow-hidden">
            <div
              className="h-full bg-[#0E8A2D] rounded-full transition-all duration-500"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
          <div className="rounded-2xl bg-[#EEF9F0] px-3.5 py-2.5 flex items-center gap-2.5 text-[13px] text-[#1F2937]">
            <Target className="w-4.5 h-4.5 text-[#0E7A2F] shrink-0" />
            <span className="leading-snug font-medium">{remainingHint}</span>
          </div>
        </div>

        <hr className="border-slate-100" />

        {/* "Görev koşulları" Section matching Mockup 5 */}
        <div className="flex items-start gap-2.5">
          <FileText className="w-5 h-5 text-[#0E7A2F] shrink-0 mt-0.5" />
          <div className="space-y-1.5">
            <h3 className="text-[15px] font-extrabold text-[#0B1F17]">Görev koşulları</h3>
            <p className="text-[13px] text-[#475467] leading-relaxed">
              {task.terms.join(' ')}
            </p>
          </div>
        </div>

        {/* Interactive Demo Controls & Primary CTA */}
        <div className="pt-1">{renderInteractiveSection()}</div>

        {isCompleted && (
          <div className="p-3.5 rounded-2xl bg-[#E8F9EC] border border-[#BCE4C5] flex items-center gap-2.5 text-[#0E7A2F]">
            <CheckCircle2 className="w-5 h-5 shrink-0" />
            <p className="text-xs font-bold">
              Bu görevi tamamladın ve +{userTask?.awardedPoints} puan kazandın!
            </p>
          </div>
        )}

        {/* Optional Skip Action */}
        {!isCompleted && (
          <div className="flex justify-center">
            <button
              type="button"
              onClick={() => {
                skipTask(task.id);
                navigate('tasks');
              }}
              className="min-h-[38px] px-4 rounded-full text-xs font-semibold text-[#667085] hover:bg-slate-100 inline-flex items-center gap-1.5 transition"
            >
              <SkipForward className="w-3.5 h-3.5" />
              <span>Bu görevi şimdilik atla</span>
            </button>
          </div>
        )}
      </div>
    </Layout>
  );
};
