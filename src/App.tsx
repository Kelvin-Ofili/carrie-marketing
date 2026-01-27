import { useState, useEffect } from 'react';
import type { AppState, TabType, ThemeType, ViewType, OnboardingPhase, DealershipData } from './types';
import HomePage from './pages';
import OnboardingPage from './pages';

function App() {
  const [state, setState] = useState<AppState>({
    currentTab: 'buyers',
    theme: getInitialTheme(),
    currentView: 'home',
    onboardingPhase: 1
  });

  const [dealershipData, setDealershipData] = useState<Partial<DealershipData>>({});

  // Apply theme on mount and when it changes
  useEffect(() => {
    applyTheme(state.theme);
  }, [state.theme]);

  function getInitialTheme(): ThemeType {
    const saved = localStorage.getItem('theme') as ThemeType | null;
    if (saved) return saved;
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  }

  function applyTheme(theme: ThemeType): void {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
    localStorage.setItem('theme', theme);
  }

  const handleTabChange = (tab: TabType) => {
    setState(prev => ({ ...prev, currentTab: tab }));
  };

  const handleThemeToggle = () => {
    setState(prev => ({ ...prev, theme: prev.theme === 'light' ? 'dark' : 'light' }));
  };

  const handleViewChange = (view: ViewType) => {
    setState(prev => ({ ...prev, currentView: view }));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handlePhaseChange = (phase: OnboardingPhase) => {
    setState(prev => ({ ...prev, onboardingPhase: phase }));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleDealershipDataUpdate = (data: Partial<DealershipData>) => {
    setDealershipData(prev => ({ ...prev, ...data }));
  };

  return (
    <>
      {state.currentView === 'home' ? (
        <HomePage
          currentTab={state.currentTab}
          onTabChange={handleTabChange}
          onThemeToggle={handleThemeToggle}
          onStartOnboarding={() => {
            handleViewChange('onboarding');
            handlePhaseChange(1);
          }}
        />
      ) : (
        <OnboardingPage
          phase={state.onboardingPhase}
          dealershipData={dealershipData}
          onPhaseChange={handlePhaseChange}
          onDataUpdate={handleDealershipDataUpdate}
          onGoHome={() => {
            handleViewChange('home');
            handlePhaseChange(1);
          }}
        />
      )}
    </>
  );
}

export default App;
