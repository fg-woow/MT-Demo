export type InterestId =
  | 'seyahat'
  | 'alisveris'
  | 'birikim'
  | 'dijital'
  | 'egitim'
  | 'yasam_saglik';

export type FocusId =
  | 'biriktir'
  | 'seyahat_planla'
  | 'avantaj_kesfet'
  | 'finansal_farkindalik';

export type TierId = 'baslangic' | 'altin' | 'platinum' | 'diamond';

export type ShoppingSectorId =
  | 'market'
  | 'giyim'
  | 'akaryakit'
  | 'egitim'
  | 'restoran'
  | 'elektronik'
  | 'saglik_kozmetik'
  | 'seyahat_konaklama'
  | 'e_ticaret';

export interface User {
  id: string;
  displayName: string;
  interests: InterestId[];
  focus: FocusId | null;
  totalPoints: number;
  currentTier: TierId;
  onboardingCompleted: boolean;
  notifications: {
    taskReminders: boolean;
    campaignAlerts: boolean;
    tierUpdates: boolean;
  };
}

export type TaskStatus = 'not_started' | 'in_progress' | 'completed' | 'skipped';

export type TaskCategory = InterestId | 'temel';

export type TaskInteractionType =
  | 'bill_payment'
  | 'shopping_sector'
  | 'travel_plan'
  | 'savings_goal'
  | 'money_transfer'
  | 'explore_app'
  | 'invite_friend'
  | 'financial_literacy'
  | 'simple_action';

export interface Task {
  id: string;
  category: TaskCategory;
  title: string;
  summary: string;
  description: string;
  rewardLabel: string; // e.g. "+100 Puan", "40 puana kadar", "150 puana kadar"
  maxPoints: number;
  rewardRule: string;
  terms: string[];
  howToComplete: string[];
  progressMetric: string;
  targetSteps: number;
  ctaLabel: string;
  iconName: string;
  image?: string;
  interactionType: TaskInteractionType;
  focusBoost?: FocusId[];
}

export interface UserTask {
  userId: string;
  taskId: string;
  status: TaskStatus;
  progress: number;
  awardedPoints: number;
  completedAt?: string;
  meta?: {
    selectedSector?: ShoppingSectorId;
    selectedBudgetTarget?: number;
    monthlyBillPoints?: number;
    billHistory?: { id: string; amount: number; points: number; date: string; provider: string }[];
    customLabel?: string;
  };
}

export interface Tier {
  id: Exclude<TierId, 'baslangic'>;
  name: string;
  displayName: string; // e.g. "Altın (Gold)"
  shortName: string;
  targetPoints: number;
  color: string;
  bgSoft: string;
  borderColor: string;
  tagline: string;
  description: string;
  benefits: {
    title: string;
    detail: string;
    highlight?: boolean;
  }[];
  postponementBonus: number;
}

export type CampaignCategory =
  | 'market'
  | 'restoran'
  | 'dijital'
  | 'seyahat'
  | 'konser'
  | 'finansal'
  | 'saglik';

export interface Campaign {
  id: string;
  title: string;
  brandExample: string;
  category: CampaignCategory;
  relatedInterests: InterestId[];
  minTier: TierId;
  shortBenefit: string;
  valueLabel: string;
  estimatedValueTL: number;
  standardAdvantage?: string;
  specialAdvantage?: string;
  rewardEarning: string;
  eligibility: string;
  validUntil: string; // ISO date string YYYY-MM-DD
  terms: string[];
  postponable: boolean;
  maxPostponements: number;
  postponeOptions: number[]; // e.g. [7, 15, 30]
  image?: string;
  iconName: string;
}

export type CampaignStatus = 'available' | 'active' | 'postponed' | 'used';

export interface UserCampaign {
  userId: string;
  campaignId: string;
  status: CampaignStatus;
  postponementsRemaining: number;
  selectedDate: string; // current validUntil date
  startedAt?: string;
}

export type RewardStatus = 'available' | 'used';

export interface Reward {
  id: string;
  userId: string;
  title: string;
  subtitle: string;
  source: string;
  estimatedValueTL: number;
  status: RewardStatus;
  earnedAt: string;
  usedAt?: string;
  demoCode: string;
  category: string;
}

export type ScreenName =
  | 'login'
  | 'pin'
  | 'home'
  | 'onboarding_welcome'
  | 'onboarding_interests'
  | 'onboarding_focus'
  | 'journey'
  | 'tasks'
  | 'task_detail'
  | 'tiers'
  | 'tier_detail'
  | 'campaigns'
  | 'campaign_detail'
  | 'rewards'
  | 'progress'
  | 'preferences';

export interface NavigationState {
  screen: ScreenName;
  taskId?: string;
  tierId?: Exclude<TierId, 'baslangic'>;
  campaignId?: string;
  initialTaskCategory?: TaskCategory | 'all';
}

