export type TabType = 'buyers' | 'sellers';
export type ThemeType = 'light' | 'dark';
export type ViewType = 'home' | 'onboarding';
export type OnboardingPhase = 1 | 2 | 3;

export interface AppState {
  currentTab: TabType;
  theme: ThemeType;
  currentView: ViewType;
  onboardingPhase: OnboardingPhase;
}

export interface DealershipData {
  // Phase 2 data
  dealershipName: string;
  contactName: string;
  email: string;
  phone: string;
  locations?: string[];
  staffCapacity?: string;
  inventoryRange?: string;
  
  // Phase 3 data
  dbHost?: string;
  dbPort?: string;
  dbName?: string;
  dbUser?: string;
  dbPassword?: string;
}

