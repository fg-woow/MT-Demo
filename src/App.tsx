import React from 'react';
import { AppProvider, useApp } from './context/AppContext';
import { GlobalModals } from './components/Modals';
import { LoginScreen } from './screens/LoginScreen';
import { PinScreen } from './screens/PinScreen';
import { HomeScreen } from './screens/HomeScreen';
import { OnboardingWelcomeScreen } from './screens/OnboardingWelcomeScreen';
import { OnboardingInterestsScreen } from './screens/OnboardingInterestsScreen';
import { OnboardingFocusScreen } from './screens/OnboardingFocusScreen';
import { JourneyDashboardScreen } from './screens/JourneyDashboardScreen';
import { TasksScreen } from './screens/TasksScreen';
import { TaskDetailScreen } from './screens/TaskDetailScreen';
import { TiersScreen, TierDetailScreen } from './screens/TiersScreen';
import { CampaignsScreen } from './screens/CampaignsScreen';
import { CampaignDetailScreen } from './screens/CampaignDetailScreen';
import { RewardsScreen } from './screens/RewardsScreen';
import { ProgressScreen } from './screens/ProgressScreen';
import { PreferencesScreen } from './screens/PreferencesScreen';

const ScreenRouter: React.FC = () => {
  const { nav } = useApp();

  const renderScreen = () => {
    switch (nav.screen) {
      case 'login':
        return <LoginScreen />;
      case 'pin':
        return <PinScreen />;
      case 'home':
        return <HomeScreen />;
      case 'onboarding_welcome':
        return <OnboardingWelcomeScreen />;
      case 'onboarding_interests':
        return <OnboardingInterestsScreen />;
      case 'onboarding_focus':
        return <OnboardingFocusScreen />;
      case 'journey':
        return <JourneyDashboardScreen />;
      case 'tasks':
        return <TasksScreen />;
      case 'task_detail':
        return <TaskDetailScreen />;
      case 'tiers':
        return <TiersScreen />;
      case 'tier_detail':
        return <TierDetailScreen />;
      case 'campaigns':
        return <CampaignsScreen />;
      case 'campaign_detail':
        return <CampaignDetailScreen />;
      case 'rewards':
        return <RewardsScreen />;
      case 'progress':
        return <ProgressScreen />;
      case 'preferences':
        return <PreferencesScreen />;
      default:
        return <HomeScreen />;
    }
  };

  return (
    <>
      {renderScreen()}
      <GlobalModals />
    </>
  );
};

export function App() {
  return (
    <AppProvider>
      <ScreenRouter />
    </AppProvider>
  );
}

export default App;
