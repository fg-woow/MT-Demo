import React, { useState } from 'react';
import {
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Copy,
  Check,
  Info,
  Receipt,
  SkipForward,
  Sparkles,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { Layout } from '../components/Layout';
import { DynamicIcon } from '../components/BrandLogo';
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
  const { state, nav, navigate, completeTask, payDemoBill, skipTask, showToast } = useApp();
  const task = TASKS.find((t) => t.id === nav.taskId) ?? TASKS[0];
  const userTask = state.userTasks[task.id];
  const isCompleted = userTask?.status === 'completed';

  const [termsOpen, setTermsOpen] = useState(true);

  // Shopping sector & budget state (Screen 10)
  const [selectedSector, setSelectedSector] = useState<ShoppingSectorId | undefined>(
    userTask?.meta?.selectedSector
  );
  const [selectedBudget, setSelectedBudget] = useState<number>(
    userTask?.meta?.selectedBudgetTarget ?? 1000
  );

  // Bill payment simulator state (Screen 11)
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

  const renderInteractiveSection = () => {
    if (task.interactionType === 'bill_payment') {
      return (
        <div className="space-y-4">
          {/* Bill Tiers Table — ONLY shown here per spec */}
          <div className="bg-white rounded-2xl p-5 border border-slate-200/70 shadow-xs">
            <h3 className="text-sm font-extrabold text-[#112342] mb-1">
              Fatura Tutarına Göre Puan Tablosu
            </h3>
            <p className="text-xs text-[#667085] mb-3">
              Aylık fatura puanı üst sınırı <strong>{MONTHLY_BILL_POINTS_CAP} puan</strong> (demo varsayımı).
            </p>
            <div className="overflow-hidden rounded-xl border border-slate-200">
              <table className="w-full text-sm">
                <thead className="bg-[#F4F5F9] text-[#667085] text-xs">
                  <tr>
                    <th className="py-2.5 px-3.5 text-left font-semibold">Tek Fatura Tutarı</th>
                    <th className="py-2.5 px-3.5 text-right font-semibold">Kazanılacak Puan</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {BILL_PAYMENT_TIERS.map((row) => (
                    <tr key={row.label} className="bg-white">
                      <td className="py-2.5 px-3.5 font-medium text-[#112342]">{row.label}</td>
                      <td className="py-2.5 px-3.5 text-right font-extrabold text-[#008C50]">
                        +{row.points} Puan
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Monthly Progress */}
            <div className="mt-4 p-3.5 rounded-xl bg-[#E6F4ED]/70">
              <div className="flex items-center justify-between text-xs font-bold text-[#005A38] mb-1.5">
                <span>Bu Ay Kazanılan Fatura Puanı</span>
                <span>
                  {monthlyBillPoints} / {MONTHLY_BILL_POINTS_CAP} Puan
                </span>
              </div>
              <div className="h-2.5 bg-white rounded-full overflow-hidden">
                <div
                  className="h-full bg-[#008C50] rounded-full transition-all duration-500"
                  style={{ width: `${Math.min(100, (monthlyBillPoints / MONTHLY_BILL_POINTS_CAP) * 100)}%` }}
                />
              </div>
            </div>
          </div>

          {/* Interactive Bill Payment Simulator */}
          <div className="bg-white rounded-2xl p-5 border border-slate-200/70 shadow-xs space-y-4">
            <div className="flex items-center gap-2">
              <Receipt className="w-5 h-5 text-[#008C50]" />
              <h3 className="text-sm font-extrabold text-[#112342]">Demo Fatura Ödeme Simülatörü</h3>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {['Elektrik (Demo)', 'Su (Demo)', 'İnternet (Demo)', 'Doğalgaz (Demo)'].map((prov) => (
                <button
                  key={prov}
                  type="button"
                  onClick={() => setBillProvider(prov)}
                  className={`min-h-[40px] px-2.5 rounded-xl text-xs font-bold border transition ${
                    billProvider === prov
                      ? 'border-[#008C50] bg-[#E6F4ED] text-[#005A38]'
                      : 'border-slate-200 bg-white text-[#667085]'
                  }`}
                >
                  {prov.replace(' (Demo)', '')}
                </button>
              ))}
            </div>

            <div>
              <label htmlFor="bill-amount" className="block text-xs font-semibold text-[#112342] mb-1.5">
                Örnek Fatura Tutarı (TL)
              </label>
              <input
                id="bill-amount"
                type="number"
                min={1}
                max={20000}
                value={billAmountInput}
                onChange={(e) => setBillAmountInput(e.target.value)}
                className="w-full min-h-[46px] px-3.5 rounded-xl border border-slate-300 text-base font-bold text-[#112342]"
              />
              <div className="mt-2 flex flex-wrap gap-2">
                {[350, 750, 1250, 1800].map((preset) => (
                  <button
                    key={preset}
                    type="button"
                    onClick={() => setBillAmountInput(String(preset))}
                    className="px-3 py-1.5 rounded-lg bg-[#F4F5F9] hover:bg-[#E6F4ED] text-xs font-semibold text-[#112342] transition"
                  >
                    {preset.toLocaleString('tr-TR')} TL (+{calculateBillPoints(preset)} Puan)
                  </button>
                ))}
              </div>
            </div>

            <div className="p-3.5 rounded-xl bg-[#F4F5F9] flex items-center justify-between text-sm">
              <span className="text-[#667085]">Bu işlemden kazanılacak puan</span>
              <span className="font-extrabold text-[#008C50]">
                {remainingBillCap <= 0 ? 'Aylık limit doldu (0 Puan)' : `+${effectiveBillPoints} Puan`}
              </span>
            </div>

            <button
              type="button"
              disabled={remainingBillCap <= 0 || parsedBillAmount <= 0}
              onClick={handleBillSubmit}
              className="w-full min-h-[50px] rounded-2xl bg-[#008C50] hover:bg-[#005A38] disabled:bg-slate-300 text-white font-bold text-sm transition"
            >
              {remainingBillCap <= 0
                ? 'Bu Ayki 120 Puan Üst Sınırına Ulaşıldı'
                : `Demo Fatura Öde (+${effectiveBillPoints} Puan)`}
            </button>

            {billHistory.length > 0 && (
              <div className="pt-2 border-t border-slate-100">
                <p className="text-xs font-bold text-[#667085] mb-2">Son Demo Fatura İşlemleri</p>
                <div className="space-y-1.5">
                  {billHistory.map((item) => (
                    <div
                      key={item.id}
                      className="flex items-center justify-between text-xs py-1.5 px-3 rounded-lg bg-slate-50"
                    >
                      <span className="font-semibold text-[#112342]">
                        {item.provider} • {item.amount.toLocaleString('tr-TR')} TL
                      </span>
                      <span className="font-bold text-[#008C50]">+{item.points} Puan</span>
                    </div>
                  ))}
                </div>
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
        <div className="bg-white rounded-2xl p-5 border border-slate-200/70 shadow-xs space-y-5">
          <div>
            <h3 className="text-sm font-extrabold text-[#112342]">
              1. Sektörünü Seç (İsteğe Bağlı)
            </h3>
            <p className="text-xs text-[#667085] mt-0.5">
              İstersen favori bir sektör belirleyebilir ya da tüm sektörlerde geçerli bırakabilirsin.
            </p>
            <div className="mt-3 grid grid-cols-2 sm:grid-cols-3 gap-2">
              {SHOPPING_SECTORS.map((sec) => {
                const active = selectedSector === sec.id;
                return (
                  <button
                    key={sec.id}
                    type="button"
                    disabled={isCompleted}
                    onClick={() => setSelectedSector(active ? undefined : sec.id)}
                    className={`p-3 rounded-xl border text-left flex items-center gap-2.5 transition ${
                      active
                        ? 'border-[#008C50] bg-[#E6F4ED] text-[#005A38]'
                        : 'border-slate-200 bg-white text-[#112342] hover:border-slate-300'
                    }`}
                  >
                    <div
                      className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0"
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
            <h3 className="text-sm font-extrabold text-[#112342]">
              2. Bütçene Uygun Hedefini Seç
            </h3>
            <div className="mt-2.5 grid grid-cols-1 sm:grid-cols-3 gap-2.5">
              {SHOPPING_BUDGET_TARGETS.map((opt) => {
                const active = selectedBudget === opt.amount;
                return (
                  <button
                    key={opt.amount}
                    type="button"
                    disabled={isCompleted}
                    onClick={() => setSelectedBudget(opt.amount)}
                    className={`p-3.5 rounded-2xl border-2 text-left transition ${
                      active
                        ? 'border-[#008C50] bg-[#E6F4ED]/70'
                        : 'border-slate-200 bg-white hover:border-slate-300'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-extrabold text-[#112342]">{opt.label}</span>
                      <span className="text-xs font-extrabold text-[#008C50]">+{opt.points} Puan</span>
                    </div>
                    <p className="text-[11px] text-[#667085] mt-1">{opt.note}</p>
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
              className="w-full min-h-[50px] rounded-2xl bg-[#008C50] hover:bg-[#005A38] text-white font-bold text-sm transition"
            >
              Demo Alışveriş Hedefini Tamamla (+{selectedTargetObj.points} Puan)
            </button>
          )}
        </div>
      );
    }

    if (task.interactionType === 'travel_plan') {
      return (
        <div className="bg-white rounded-2xl p-5 border border-slate-200/70 shadow-xs space-y-4">
          <h3 className="text-sm font-extrabold text-[#112342]">Demo Seyahat Planını Oluştur</h3>
          <div>
            <p className="text-xs font-semibold text-[#667085] mb-2">Rota Önerisi Seç</p>
            <div className="grid grid-cols-2 gap-2">
              {['İzmir & Ege Kıyıları', 'Kapadokya Hafta Sonu', 'Antalya Sahilleri', 'Avrupa Şehir Turu'].map(
                (dest) => (
                  <button
                    key={dest}
                    type="button"
                    disabled={isCompleted}
                    onClick={() => setTravelDest(dest)}
                    className={`min-h-[44px] px-3 rounded-xl border text-xs font-bold transition ${
                      travelDest === dest
                        ? 'border-[#008C50] bg-[#E6F4ED] text-[#005A38]'
                        : 'border-slate-200 text-[#112342]'
                    }`}
                  >
                    {dest}
                  </button>
                )
              )}
            </div>
          </div>
          <div>
            <p className="text-xs font-semibold text-[#667085] mb-2">Tahmini Dönem</p>
            <div className="grid grid-cols-3 gap-2">
              {['Bu Ay', 'Önümüzdeki 3 Ay', 'Yaz Tatili'].map((s) => (
                <button
                  key={s}
                  type="button"
                  disabled={isCompleted}
                  onClick={() => setTravelSeason(s)}
                  className={`min-h-[40px] px-2 rounded-xl border text-xs font-bold transition ${
                    travelSeason === s
                      ? 'border-[#008C50] bg-[#E6F4ED] text-[#005A38]'
                      : 'border-slate-200 text-[#112342]'
                  }`}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>
          {!isCompleted && (
            <button
              type="button"
              onClick={() =>
                completeTask(task.id, { customLabel: `${travelDest} (${travelSeason})` })
              }
              className="w-full min-h-[50px] rounded-2xl bg-[#008C50] hover:bg-[#005A38] text-white font-bold text-sm transition"
            >
              Planı Kaydet (Demo) • +{task.maxPoints} Puan
            </button>
          )}
        </div>
      );
    }

    if (task.interactionType === 'savings_goal') {
      return (
        <div className="bg-white rounded-2xl p-5 border border-slate-200/70 shadow-xs space-y-4">
          <h3 className="text-sm font-extrabold text-[#112342]">Demo Birikim Hedefi</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label htmlFor="goal-name" className="block text-xs font-semibold text-[#667085] mb-1">
                Hedef Adı
              </label>
              <input
                id="goal-name"
                type="text"
                disabled={isCompleted}
                value={goalName}
                onChange={(e) => setGoalName(e.target.value)}
                className="w-full min-h-[44px] px-3.5 rounded-xl border border-slate-300 text-sm font-semibold text-[#112342]"
              />
            </div>
            <div>
              <p className="text-xs font-semibold text-[#667085] mb-1">Aylık Örnek Hedef</p>
              <div className="grid grid-cols-3 gap-1.5">
                {['500 TL / Ay', '1.500 TL / Ay', '3.000 TL / Ay'].map((amt) => (
                  <button
                    key={amt}
                    type="button"
                    disabled={isCompleted}
                    onClick={() => setGoalMonthly(amt)}
                    className={`min-h-[44px] px-1.5 rounded-xl border text-[11px] font-bold transition ${
                      goalMonthly === amt
                        ? 'border-[#008C50] bg-[#E6F4ED] text-[#005A38]'
                        : 'border-slate-200 text-[#112342]'
                    }`}
                  >
                    {amt.replace(' / Ay', '')}
                  </button>
                ))}
              </div>
            </div>
          </div>
          {!isCompleted && (
            <button
              type="button"
              onClick={() => completeTask(task.id, { customLabel: `${goalName} (${goalMonthly})` })}
              className="w-full min-h-[50px] rounded-2xl bg-[#008C50] hover:bg-[#005A38] text-white font-bold text-sm transition"
            >
              Birikim Hedefini Oluştur (Demo) • +{task.maxPoints} Puan
            </button>
          )}
        </div>
      );
    }

    if (task.interactionType === 'money_transfer') {
      return (
        <div className="bg-white rounded-2xl p-5 border border-slate-200/70 shadow-xs space-y-4">
          <h3 className="text-sm font-extrabold text-[#112342]">Demo Para Transferi Akışı</h3>
          <p className="text-xs text-[#667085]">
            Gerçek IBAN veya hesap hareketi oluşmaz; hızlı transfer deneyimi simüle edilir.
          </p>
          <div className="grid grid-cols-2 gap-2">
            {['Ece Yılmaz (Demo Kişi)', 'Mert Kaya (Demo Kişi)'].map((person) => (
              <button
                key={person}
                type="button"
                disabled={isCompleted}
                onClick={() => setTransferRecipient(person)}
                className={`min-h-[44px] px-3 rounded-xl border text-xs font-bold transition ${
                  transferRecipient === person
                    ? 'border-[#008C50] bg-[#E6F4ED] text-[#005A38]'
                    : 'border-slate-200 text-[#112342]'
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
                className={`min-h-[40px] rounded-xl border text-xs font-bold transition ${
                  transferAmount === amt
                    ? 'border-[#008C50] bg-[#E6F4ED] text-[#005A38]'
                    : 'border-slate-200 text-[#112342]'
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
              className="w-full min-h-[50px] rounded-2xl bg-[#008C50] hover:bg-[#005A38] text-white font-bold text-sm transition"
            >
              Demo Transferi Onayla (+{task.maxPoints} Puan)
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
        <div className="bg-white rounded-2xl p-5 border border-slate-200/70 shadow-xs space-y-3">
          <h3 className="text-sm font-extrabold text-[#112342]">Keşif Kontrol Listesi</h3>
          {items.map((it) => {
            const checked = checkedFeatures.includes(it.id) || isCompleted;
            return (
              <button
                key={it.id}
                type="button"
                disabled={isCompleted}
                onClick={() => toggleItem(it.id)}
                className={`w-full p-3.5 rounded-xl border text-left flex items-center justify-between transition ${
                  checked ? 'border-[#008C50] bg-[#E6F4ED]/60' : 'border-slate-200'
                }`}
              >
                <div>
                  <p className="text-sm font-bold text-[#112342]">{it.id}</p>
                  <p className="text-xs text-[#667085]">{it.desc}</p>
                </div>
                <span
                  className={`w-6 h-6 rounded-full flex items-center justify-center ${
                    checked ? 'bg-[#008C50] text-white' : 'border-2 border-slate-300'
                  }`}
                >
                  {checked && <Check className="w-3.5 h-3.5" />}
                </span>
              </button>
            );
          })}
          {!isCompleted && (
            <button
              type="button"
              onClick={() => completeTask(task.id)}
              className="w-full min-h-[50px] rounded-2xl bg-[#008C50] hover:bg-[#005A38] text-white font-bold text-sm transition"
            >
              Keşfi Tamamla (+{task.maxPoints} Puan)
            </button>
          )}
        </div>
      );
    }

    if (task.interactionType === 'invite_friend') {
      const code = 'DENIZ-YOLCULUGUM-2026';
      return (
        <div className="bg-white rounded-2xl p-5 border border-slate-200/70 shadow-xs space-y-4">
          <h3 className="text-sm font-extrabold text-[#112342]">Sana Özel Demo Davet Kodun</h3>
          <div className="p-3.5 rounded-xl bg-[#F4F5F9] border border-dashed border-[#008C50]/50 flex items-center justify-between gap-2">
            <span className="font-mono font-bold text-sm text-[#005A38]">{code}</span>
            <button
              type="button"
              onClick={() => {
                navigator.clipboard?.writeText(code).catch(() => {});
                setCopiedCode(true);
                showToast('Demo davet kodu kopyalandı!');
              }}
              className="min-h-[38px] px-3 rounded-lg bg-white border border-slate-200 text-xs font-bold text-[#112342] inline-flex items-center gap-1.5"
            >
              {copiedCode ? <Check className="w-3.5 h-3.5 text-[#008C50]" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copiedCode ? 'Kopyalandı' : 'Kopyala'}</span>
            </button>
          </div>
          {!isCompleted && (
            <button
              type="button"
              onClick={() => completeTask(task.id)}
              className="w-full min-h-[50px] rounded-2xl bg-[#008C50] hover:bg-[#005A38] text-white font-bold text-sm transition"
            >
              Demo Daveti Tamamla (+{task.maxPoints} Puan)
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
        {
          title: 'Keşif Odaklı Finansal Kararlar',
          body: 'Herhangi bir bankacılık veya sigorta ürününe karar vermeden önce temel koşullarını ve ihtiyaçlarına uygunluğunu incelemek en sağlıklı adımdır.',
        },
      ];
      return (
        <div className="bg-white rounded-2xl p-5 border border-slate-200/70 shadow-xs space-y-3">
          <h3 className="text-sm font-extrabold text-[#112342]">Kısa Bilgilendirme Kartları</h3>
          {cards.map((card, idx) => {
            const opened = readCards.includes(idx) || isCompleted;
            return (
              <div
                key={card.title}
                onClick={() => setReadCards((prev) => (prev.includes(idx) ? prev : [...prev, idx]))}
                className={`p-4 rounded-xl border cursor-pointer transition ${
                  opened ? 'border-[#008C50]/40 bg-[#F8FDFB]' : 'border-slate-200 bg-white'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <p className="text-sm font-bold text-[#112342]">
                    {idx + 1}. {card.title}
                  </p>
                  {opened && <CheckCircle2 className="w-4 h-4 text-[#008C50] shrink-0" />}
                </div>
                <p className="text-xs text-[#667085] mt-1.5 leading-relaxed">{card.body}</p>
              </div>
            );
          })}
          {!isCompleted && (
            <button
              type="button"
              onClick={() => completeTask(task.id)}
              className="w-full min-h-[50px] rounded-2xl bg-[#008C50] hover:bg-[#005A38] text-white font-bold text-sm transition"
            >
              Bilgilendirmeyi Tamamla (+{task.maxPoints} Puan)
            </button>
          )}
        </div>
      );
    }

    // Default simple_action interactive card
    return (
      <div className="bg-white rounded-2xl p-5 border border-slate-200/70 shadow-xs space-y-4">
        <div className="flex items-center gap-2 text-[#005A38]">
          <Sparkles className="w-5 h-5 text-[#008C50]" />
          <h3 className="text-sm font-extrabold">Hızlı Demo Tamamlama</h3>
        </div>
        <p className="text-xs text-[#667085] leading-relaxed">
          Bu görev satın alma veya başvuru şartı olmadan keşif amaçlı tamamlanabilir. Demo butonuna
          dokunduğunda puanın hesabına eklenir.
        </p>
        {!isCompleted && (
          <button
            type="button"
            onClick={() => completeTask(task.id)}
            className="w-full min-h-[50px] rounded-2xl bg-[#008C50] hover:bg-[#005A38] text-white font-bold text-sm transition"
          >
            Görevi Demo Olarak Tamamla (+{task.maxPoints} Puan)
          </button>
        )}
      </div>
    );
  };

  return (
    <Layout title="Görev Detayı" showBack>
      <div className="max-w-3xl mx-auto space-y-4 animate-fade-in">
        {/* Hero Card */}
        <div className="bg-white rounded-3xl overflow-hidden border border-slate-200/70 shadow-xs">
          {task.image && (
            <div className="relative h-44 sm:h-52 w-full">
              <img src={task.image} alt={task.title} className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#112342]/75 via-[#112342]/20 to-transparent" />
              <div className="absolute bottom-4 left-5 right-5 flex items-end justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div className="w-11 h-11 rounded-2xl bg-white text-[#008C50] flex items-center justify-center shadow-sm">
                    <DynamicIcon name={task.iconName} className="w-6 h-6" />
                  </div>
                  <div className="text-white">
                    <span className="inline-block px-2.5 py-0.5 rounded-full bg-[#008C50] text-[11px] font-bold mb-1">
                      {isCompleted ? `Tamamlandı (+${userTask?.awardedPoints} Puan)` : task.rewardLabel}
                    </span>
                    <h2 className="text-lg sm:text-xl font-extrabold leading-tight">{task.title}</h2>
                  </div>
                </div>
              </div>
            </div>
          )}

          <div className="p-5 space-y-4">
            <p className="text-sm text-[#112342] leading-relaxed">{task.description}</p>

            {/* Ödül Kazanımı */}
            <div className="p-4 rounded-2xl bg-[#E6F4ED]/70 border border-[#008C50]/15">
              <p className="text-xs font-extrabold uppercase tracking-wider text-[#005A38] mb-1">
                Ödül Kazanımı
              </p>
              <p className="text-sm text-[#112342] font-medium">{task.rewardRule}</p>
            </div>

            {isCompleted && (
              <div className="p-4 rounded-2xl bg-[#008C50] text-white flex items-center justify-between gap-3">
                <div className="flex items-center gap-2.5">
                  <CheckCircle2 className="w-6 h-6 shrink-0" />
                  <div>
                    <p className="text-sm font-bold">Bu görevi tamamladın!</p>
                    <p className="text-xs text-emerald-100">
                      Toplam +{userTask?.awardedPoints} puan kazandın. Aynı görevden tekrar puan verilmez.
                    </p>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Interactive Demo Module */}
        {renderInteractiveSection()}

        {/* Nasıl Tamamlanır? */}
        <div className="bg-white rounded-2xl p-5 border border-slate-200/70 shadow-xs">
          <h3 className="text-sm font-extrabold text-[#112342] mb-3">Nasıl Tamamlanır?</h3>
          <ol className="space-y-2.5">
            {task.howToComplete.map((step, idx) => (
              <li key={idx} className="flex items-start gap-3 text-sm text-[#112342]">
                <span className="w-6 h-6 rounded-full bg-[#E6F4ED] text-[#005A38] text-xs font-extrabold flex items-center justify-center shrink-0 mt-0.5">
                  {idx + 1}
                </span>
                <span className="leading-relaxed">{step}</span>
              </li>
            ))}
          </ol>
        </div>

        {/* Collapsible Kampanya Şartları */}
        <div className="bg-white rounded-2xl border border-slate-200/70 shadow-xs overflow-hidden">
          <button
            type="button"
            onClick={() => setTermsOpen((v) => !v)}
            aria-expanded={termsOpen}
            className="w-full min-h-[52px] px-5 py-3.5 flex items-center justify-between text-left"
          >
            <span className="text-sm font-extrabold text-[#112342] inline-flex items-center gap-2">
              <Info className="w-4 h-4 text-[#008C50]" />
              Kampanya Şartları ve Demo Bilgilendirmesi
            </span>
            {termsOpen ? (
              <ChevronUp className="w-4 h-4 text-[#667085]" />
            ) : (
              <ChevronDown className="w-4 h-4 text-[#667085]" />
            )}
          </button>
          {termsOpen && (
            <div className="px-5 pb-4 pt-1 border-t border-slate-100">
              <ul className="space-y-2 text-xs text-[#667085] list-disc pl-4">
                {task.terms.map((term, idx) => (
                  <li key={idx} className="leading-relaxed">
                    {term}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        {/* Optional Skip Action */}
        {!isCompleted && (
          <div className="flex justify-center pt-1">
            <button
              type="button"
              onClick={() => {
                skipTask(task.id);
                navigate('tasks');
              }}
              className="min-h-[44px] px-4 rounded-xl text-xs font-semibold text-[#667085] hover:bg-slate-200/60 inline-flex items-center gap-1.5 transition"
            >
              <SkipForward className="w-4 h-4" />
              <span>Bu görevi şimdilik atla (İsteğe bağlı)</span>
            </button>
          </div>
        )}
      </div>
    </Layout>
  );
};
