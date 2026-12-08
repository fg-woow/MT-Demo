import React, { createContext, useContext, useEffect, useState, useCallback } from 'react';
import type {
  Campaign,
  FocusId,
  InterestId,
  NavigationState,
  Reward,
  ScreenName,
  ShoppingSectorId,
  TierId,
  User,
  UserCampaign,
  UserTask,
} from '../types';
import { TASKS } from '../data/tasks';
import { CAMPAIGNS } from '../data/campaigns';
import { getTierFromPoints, isTierUnlocked } from '../data/tiers';
import { calculateBillPoints, MONTHLY_BILL_POINTS_CAP } from '../data/interests';

const STORAGE_KEY = 'garanti_yolculugum_demo_v1';

interface TaskCompletionFeedback {
  taskId: string;
  taskTitle: string;
  earnedPoints: number;
  newTotalPoints: number;
  showSurpriseBox: boolean;
  surpriseOpened?: boolean;
  surpriseRewardTitle?: string;
}

interface LevelUpFeedback {
  newTier: Exclude<TierId, 'baslangic'>;
  totalPoints: number;
}

interface PersistedState {
  isAuthenticated: boolean;
  user: User;
  userTasks: Record<string, UserTask>;
  userCampaigns: Record<string, UserCampaign>;
  rewards: Reward[];
  completedCountForSurprise: number;
}

function addDaysToIso(isoDate: string, days: number): string {
  const date = new Date(isoDate + 'T00:00:00');
  date.setDate(date.getDate() + days);
  return date.toISOString().split('T')[0];
}

function createInitialUserCampaigns(userId: string): Record<string, UserCampaign> {
  const map: Record<string, UserCampaign> = {};
  for (const camp of CAMPAIGNS) {
    map[camp.id] = {
      userId,
      campaignId: camp.id,
      status: 'available',
      postponementsRemaining: camp.maxPostponements,
      selectedDate: camp.validUntil,
    };
  }
  return map;
}

function createStarterState(mode: 'default_320' | 'fresh_zero'): PersistedState {
  const userId = 'demo-deniz-01';
  const baseTasks: Record<string, UserTask> = {};
  for (const task of TASKS) {
    baseTasks[task.id] = {
      userId,
      taskId: task.id,
      status: 'not_started',
      progress: 0,
      awardedPoints: 0,
      meta: task.interactionType === 'bill_payment' ? { monthlyBillPoints: 0, billHistory: [] } : undefined,
    };
  }

  if (mode === 'fresh_zero') {
    return {
      isAuthenticated: true,
      user: {
        id: userId,
        displayName: 'Deniz',
        interests: ['seyahat', 'dijital'],
        focus: 'biriktir',
        totalPoints: 0,
        currentTier: 'baslangic',
        onboardingCompleted: false,
        notifications: {
          taskReminders: true,
          campaignAlerts: true,
          tierUpdates: true,
        },
      },
      userTasks: baseTasks,
      userCampaigns: createInitialUserCampaigns(userId),
      rewards: [],
      completedCountForSurprise: 0,
    };
  }

  // Starter demo with 320 points matching the mockup (320 / 600 Puan),
  // leaving plenty of high-value tasks open so user can easily reach 600 -> 800 -> 1000!
  const today = new Date().toISOString().split('T')[0];
  baseTasks['seyahat-kampanya-goz-at'] = {
    userId,
    taskId: 'seyahat-kampanya-goz-at',
    status: 'completed',
    progress: 1,
    awardedPoints: 50,
    completedAt: today,
  };
  baseTasks['uygulamayi-kesfet'] = {
    userId,
    taskId: 'uygulamayi-kesfet',
    status: 'completed',
    progress: 1,
    awardedPoints: 50,
    completedAt: today,
  };
  baseTasks['para-transferi'] = {
    userId,
    taskId: 'para-transferi',
    status: 'completed',
    progress: 1,
    awardedPoints: 50,
    completedAt: today,
  };
  baseTasks['harcama-analizi'] = {
    userId,
    taskId: 'harcama-analizi',
    status: 'completed',
    progress: 1,
    awardedPoints: 60,
    completedAt: today,
  };
  baseTasks['egitim-firsatlari'] = {
    userId,
    taskId: 'egitim-firsatlari',
    status: 'completed',
    progress: 1,
    awardedPoints: 60,
    completedAt: today,
  };
  baseTasks['finansal-urun-tanima'] = {
    userId,
    taskId: 'finansal-urun-tanima',
    status: 'completed',
    progress: 1,
    awardedPoints: 50,
    completedAt: today,
  };

  return {
    isAuthenticated: true,
    user: {
      id: userId,
      displayName: 'Deniz',
      interests: ['seyahat', 'dijital'],
      focus: 'biriktir',
      totalPoints: 320,
      currentTier: 'baslangic',
      onboardingCompleted: false,
      notifications: {
        taskReminders: true,
        campaignAlerts: true,
        tierUpdates: true,
      },
    },
    userTasks: baseTasks,
    userCampaigns: createInitialUserCampaigns(userId),
    rewards: [
      {
        id: 'rew-welcome-coffee',
        userId,
        title: 'Hoş Geldin Kahve Kuponu',
        subtitle: 'Seçili kafelerde 1 adet ücretsiz kahve kodu',
        source: 'Yolculuğum Başlangıç Sürprizi',
        estimatedValueTL: 90,
        status: 'available',
        earnedAt: today,
        demoCode: 'YOLCU-KAHVE-2026',
        category: 'Restoran & Kafe',
      },
    ],
    completedCountForSurprise: 2,
  };
}

function loadState(): PersistedState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return createStarterState('default_320');
    const parsed = JSON.parse(raw) as PersistedState;
    if (!parsed || !parsed.user || !parsed.userTasks) {
      return createStarterState('default_320');
    }
    return parsed;
  } catch {
    return createStarterState('default_320');
  }
}

interface AppContextValue {
  state: PersistedState;
  nav: NavigationState;
  navHistory: NavigationState[];
  navigate: (screen: ScreenName, params?: Partial<NavigationState>) => void;
  goBack: () => void;
  updateInterests: (interests: InterestId[]) => void;
  updateFocus: (focus: FocusId) => void;
  completeOnboarding: () => void;
  updateNotifications: (notifications: User['notifications']) => void;
  completeTask: (
    taskId: string,
    options?: {
      pointsOverride?: number;
      selectedSector?: ShoppingSectorId;
      selectedBudgetTarget?: number;
      customLabel?: string;
    }
  ) => void;
  payDemoBill: (amount: number, provider: string) => { earned: number; capped: boolean };
  skipTask: (taskId: string) => void;
  restoreTask: (taskId: string) => void;
  startCampaign: (campaignId: string) => { ok: boolean; reason?: string };
  postponeCampaign: (campaignId: string, days: number) => { ok: boolean; reason?: string };
  useReward: (rewardId: string) => void;
  claimTierReward: (reward: { title: string; subtitle: string; estimatedValueTL: number; category: string }) => void;
  resetDemo: (mode: 'default_320' | 'fresh_zero') => void;
  taskFeedback: TaskCompletionFeedback | null;
  dismissTaskFeedback: () => void;
  openSurpriseBox: () => void;
  levelUpFeedback: LevelUpFeedback | null;
  dismissLevelUpFeedback: () => void;
  toastMessage: string | null;
  showToast: (msg: string) => void;
  wideMode: boolean;
  setWideMode: (wide: boolean) => void;
}

const AppContext = createContext<AppContextValue | null>(null);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [state, setState] = useState<PersistedState>(() => loadState());
  const [nav, setNav] = useState<NavigationState>({
    screen: 'home',
  });
  const [navHistory, setNavHistory] = useState<NavigationState[]>([]);
  const [taskFeedback, setTaskFeedback] = useState<TaskCompletionFeedback | null>(null);
  const [levelUpFeedback, setLevelUpFeedback] = useState<LevelUpFeedback | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [wideMode, setWideMode] = useState<boolean>(() =>
    typeof window !== 'undefined' ? window.innerWidth >= 1024 : true
  );

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota errors
    }
  }, [state]);

  const showToast = useCallback((msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage((prev) => (prev === msg ? null : prev));
    }, 3200);
  }, []);

  const navigate = useCallback((screen: ScreenName, params?: Partial<NavigationState>) => {
    setNav((current) => {
      setNavHistory((prev) => [...prev.slice(-15), current]);
      return { screen, ...params };
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const goBack = useCallback(() => {
    setNavHistory((prev) => {
      if (prev.length === 0) {
        setNav({ screen: 'home' });
        return [];
      }
      const last = prev[prev.length - 1];
      setNav(last);
      return prev.slice(0, -1);
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const updateInterests = useCallback((interests: InterestId[]) => {
    setState((prev) => ({
      ...prev,
      user: {
        ...prev.user,
        interests: interests.length > 0 ? interests : ['seyahat'],
      },
    }));
  }, []);

  const updateFocus = useCallback((focus: FocusId) => {
    setState((prev) => ({
      ...prev,
      user: { ...prev.user, focus },
    }));
  }, []);

  const completeOnboarding = useCallback(() => {
    setState((prev) => ({
      ...prev,
      user: { ...prev.user, onboardingCompleted: true },
    }));
    setNavHistory([{ screen: 'home' }]);
    setNav({ screen: 'journey' });
  }, []);

  const updateNotifications = useCallback((notifications: User['notifications']) => {
    setState((prev) => ({
      ...prev,
      user: { ...prev.user, notifications },
    }));
  }, []);

  const applyPointsAndCheckTier = (
    prev: PersistedState,
    addedPoints: number
  ): { nextTotal: number; nextTier: TierId; leveledUpTo: Exclude<TierId, 'baslangic'> | null } => {
    const prevTier = prev.user.currentTier;
    const nextTotal = prev.user.totalPoints + addedPoints;
    const nextTier = getTierFromPoints(nextTotal);
    let leveledUpTo: Exclude<TierId, 'baslangic'> | null = null;
    if (nextTier !== prevTier && nextTier !== 'baslangic') {
      leveledUpTo = nextTier;
    }
    return { nextTotal, nextTier, leveledUpTo };
  };

  const completeTask = useCallback(
    (
      taskId: string,
      options?: {
        pointsOverride?: number;
        selectedSector?: ShoppingSectorId;
        selectedBudgetTarget?: number;
        customLabel?: string;
      }
    ) => {
      const task = TASKS.find((t) => t.id === taskId);
      if (!task) return;

      setState((prev) => {
        const existing = prev.userTasks[taskId];
        // Prevent double-awarding points
        if (existing && existing.status === 'completed') {
          return prev;
        }

        const earned = options?.pointsOverride ?? task.maxPoints;
        const { nextTotal, nextTier, leveledUpTo } = applyPointsAndCheckTier(prev, earned);
        const nextCount = prev.completedCountForSurprise + 1;
        const showSurpriseBox = nextCount % 2 === 1; // Trigger surprise box on milestone completions

        const updatedUserTask: UserTask = {
          userId: prev.user.id,
          taskId,
          status: 'completed',
          progress: task.targetSteps,
          awardedPoints: earned,
          completedAt: new Date().toISOString().split('T')[0],
          meta: {
            ...existing?.meta,
            selectedSector: options?.selectedSector,
            selectedBudgetTarget: options?.selectedBudgetTarget,
            customLabel: options?.customLabel,
          },
        };

        setTaskFeedback({
          taskId,
          taskTitle: task.title,
          earnedPoints: earned,
          newTotalPoints: nextTotal,
          showSurpriseBox,
        });

        if (leveledUpTo) {
          setLevelUpFeedback({
            newTier: leveledUpTo,
            totalPoints: nextTotal,
          });
        }

        return {
          ...prev,
          user: {
            ...prev.user,
            totalPoints: nextTotal,
            currentTier: nextTier,
          },
          userTasks: {
            ...prev.userTasks,
            [taskId]: updatedUserTask,
          },
          completedCountForSurprise: nextCount,
        };
      });
    },
    []
  );

  const payDemoBill = useCallback(
    (amount: number, provider: string): { earned: number; capped: boolean } => {
      let result = { earned: 0, capped: false };
      setState((prev) => {
        const existing = prev.userTasks['fatura-ode'];
        const currentMonthly = existing?.meta?.monthlyBillPoints ?? 0;
        if (currentMonthly >= MONTHLY_BILL_POINTS_CAP) {
          result = { earned: 0, capped: true };
          return prev;
        }

        const rawPoints = calculateBillPoints(amount);
        const allowedPoints = Math.min(rawPoints, MONTHLY_BILL_POINTS_CAP - currentMonthly);
        const newMonthly = currentMonthly + allowedPoints;
        const capped = newMonthly >= MONTHLY_BILL_POINTS_CAP;
        result = { earned: allowedPoints, capped };

        if (allowedPoints <= 0) return prev;

        const { nextTotal, nextTier, leveledUpTo } = applyPointsAndCheckTier(prev, allowedPoints);
        const billRecord = {
          id: `bill-${Date.now()}`,
          amount,
          points: allowedPoints,
          date: new Date().toISOString().split('T')[0],
          provider,
        };

        const updatedTask: UserTask = {
          userId: prev.user.id,
          taskId: 'fatura-ode',
          status: capped ? 'completed' : 'in_progress',
          progress: newMonthly,
          awardedPoints: (existing?.awardedPoints ?? 0) + allowedPoints,
          completedAt: capped ? billRecord.date : undefined,
          meta: {
            ...existing?.meta,
            monthlyBillPoints: newMonthly,
            billHistory: [billRecord, ...(existing?.meta?.billHistory ?? [])],
          },
        };

        setTaskFeedback({
          taskId: 'fatura-ode',
          taskTitle: `${provider} Fatura Ödemesi`,
          earnedPoints: allowedPoints,
          newTotalPoints: nextTotal,
          showSurpriseBox: capped,
        });

        if (leveledUpTo) {
          setLevelUpFeedback({
            newTier: leveledUpTo,
            totalPoints: nextTotal,
          });
        }

        return {
          ...prev,
          user: {
            ...prev.user,
            totalPoints: nextTotal,
            currentTier: nextTier,
          },
          userTasks: {
            ...prev.userTasks,
            'fatura-ode': updatedTask,
          },
        };
      });
      return result;
    },
    []
  );

  const skipTask = useCallback(
    (taskId: string) => {
      setState((prev) => {
        const existing = prev.userTasks[taskId];
        if (!existing || existing.status === 'completed') return prev;
        return {
          ...prev,
          userTasks: {
            ...prev.userTasks,
            [taskId]: { ...existing, status: 'skipped' },
          },
        };
      });
      showToast('Görev atlandı. Dilediğin zaman "Tümü" sekmesinden tekrar seçebilirsin.');
    },
    [showToast]
  );

  const restoreTask = useCallback(
    (taskId: string) => {
      setState((prev) => {
        const existing = prev.userTasks[taskId];
        if (!existing || existing.status !== 'skipped') return prev;
        return {
          ...prev,
          userTasks: {
            ...prev.userTasks,
            [taskId]: { ...existing, status: 'not_started' },
          },
        };
      });
      showToast('Görev tekrar aktif listene eklendi.');
    },
    [showToast]
  );

  const startCampaign = useCallback(
    (campaignId: string): { ok: boolean; reason?: string } => {
      const camp: Campaign | undefined = CAMPAIGNS.find((c) => c.id === campaignId);
      if (!camp) return { ok: false, reason: 'Kampanya bulunamadı.' };

      if (!isTierUnlocked(state.user.currentTier, camp.minTier)) {
        return { ok: false, reason: 'Bu kampanya için gerekli sadakat seviyesine henüz ulaşmadın.' };
      }

      const existing = state.userCampaigns[campaignId];
      if (existing?.status === 'active') {
        return { ok: false, reason: 'Bu kampanya zaten aktif.' };
      }

      const today = new Date().toISOString().split('T')[0];
      const newReward: Reward = {
        id: `rew-${campaignId}-${Date.now()}`,
        userId: state.user.id,
        title: camp.title,
        subtitle: camp.shortBenefit,
        source: camp.brandExample,
        estimatedValueTL: camp.estimatedValueTL,
        status: 'available',
        earnedAt: today,
        demoCode: `YOLCU-${camp.id.slice(-4).toUpperCase()}-${Math.floor(1000 + Math.random() * 9000)}`,
        category: camp.category,
      };

      setState((prev) => ({
        ...prev,
        userCampaigns: {
          ...prev.userCampaigns,
          [campaignId]: {
            ...prev.userCampaigns[campaignId],
            status: 'active',
            startedAt: today,
          },
        },
        rewards: [newReward, ...prev.rewards],
      }));

      showToast('Kampanya başlatıldı ve ödülün Ödüllerim alanına eklendi!');
      return { ok: true };
    },
    [state.user.currentTier, state.user.id, state.userCampaigns, showToast]
  );

  const postponeCampaign = useCallback(
    (campaignId: string, days: number): { ok: boolean; reason?: string } => {
      const camp = CAMPAIGNS.find((c) => c.id === campaignId);
      const userCamp = state.userCampaigns[campaignId];
      if (!camp || !userCamp) return { ok: false, reason: 'Kampanya bulunamadı.' };
      if (!camp.postponable || userCamp.postponementsRemaining <= 0) {
        return { ok: false, reason: 'Bu kampanya için erteleme hakkın kalmadı.' };
      }

      const newDate = addDaysToIso(userCamp.selectedDate, days);
      setState((prev) => ({
        ...prev,
        userCampaigns: {
          ...prev.userCampaigns,
          [campaignId]: {
            ...prev.userCampaigns[campaignId],
            status: prev.userCampaigns[campaignId].status === 'active' ? 'active' : 'postponed',
            postponementsRemaining: Math.max(0, prev.userCampaigns[campaignId].postponementsRemaining - 1),
            selectedDate: newDate,
          },
        },
      }));

      showToast(`Kampanya ${days} gün ertelendi. Yeni son tarih: ${newDate.split('-').reverse().join('.')}`);
      return { ok: true };
    },
    [state.userCampaigns, showToast]
  );

  const useReward = useCallback(
    (rewardId: string) => {
      const today = new Date().toISOString().split('T')[0];
      setState((prev) => ({
        ...prev,
        rewards: prev.rewards.map((r) =>
          r.id === rewardId ? { ...r, status: 'used', usedAt: today } : r
        ),
      }));
      showToast('Ödül kullanıldı olarak işaretlendi.');
    },
    [showToast]
  );

  const claimTierReward = useCallback(
    (reward: { title: string; subtitle: string; estimatedValueTL: number; category: string }) => {
      const today = new Date().toISOString().split('T')[0];
      const newReward: Reward = {
        id: `rew-tier-${Date.now()}`,
        userId: state.user.id,
        title: reward.title,
        subtitle: reward.subtitle,
        source: 'Seviye Ödül Seçimi',
        estimatedValueTL: reward.estimatedValueTL,
        status: 'available',
        earnedAt: today,
        demoCode: `YOLCU-${Math.floor(1000 + Math.random() * 9000)}`,
        category: reward.category,
      };
      setState((prev) => ({
        ...prev,
        rewards: [newReward, ...prev.rewards],
      }));
      showToast(`"${reward.title}" ödülün seçildi ve Ödüllerim listene eklendi!`);
    },
    [state.user.id, showToast]
  );

  const openSurpriseBox = useCallback(() => {
    const surpriseTitle = 'Sürpriz Kahve & Atıştırmalık Kuponu';
    const today = new Date().toISOString().split('T')[0];
    setState((prev) => ({
      ...prev,
      rewards: [
        {
          id: `rew-surprise-${Date.now()}`,
          userId: prev.user.id,
          title: surpriseTitle,
          subtitle: 'Görev tamamlama sürpriz kutusundan çıkan 75 TL örnek avantaj',
          source: 'Yolculuğum Sürpriz Kutusu',
          estimatedValueTL: 75,
          status: 'available',
          earnedAt: today,
          demoCode: `SURPRIZ-${Math.floor(1000 + Math.random() * 9000)}`,
          category: 'Sürpriz Ödül',
        },
        ...prev.rewards,
      ],
    }));
    setTaskFeedback((prev) =>
      prev ? { ...prev, surpriseOpened: true, surpriseRewardTitle: surpriseTitle } : null
    );
  }, []);

  const resetDemo = useCallback(
    (mode: 'default_320' | 'fresh_zero') => {
      const fresh = createStarterState(mode);
      if (mode === 'default_320') {
        fresh.isAuthenticated = true;
        fresh.user.onboardingCompleted = true;
        setState(fresh);
        setNavHistory([]);
        setNav({ screen: 'journey' });
        showToast('Başlangıç durumuna (320 puan) sıfırlandı.');
      } else {
        setState(fresh);
        setNavHistory([]);
        setNav({ screen: 'home' });
        showToast('Hesap sıfırlandı.');
      }
      setTaskFeedback(null);
      setLevelUpFeedback(null);
    },
    [showToast]
  );

  return (
    <AppContext.Provider
      value={{
        state,
        nav,
        navHistory,
        navigate,
        goBack,
        updateInterests,
        updateFocus,
        completeOnboarding,
        updateNotifications,
        completeTask,
        payDemoBill,
        skipTask,
        restoreTask,
        startCampaign,
        postponeCampaign,
        useReward,
        claimTierReward,
        resetDemo,
        taskFeedback,
        dismissTaskFeedback: () => setTaskFeedback(null),
        openSurpriseBox,
        levelUpFeedback,
        dismissLevelUpFeedback: () => setLevelUpFeedback(null),
        toastMessage,
        showToast,
        wideMode,
        setWideMode,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export function useApp(): AppContextValue {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used inside AppProvider');
  return ctx;
}
