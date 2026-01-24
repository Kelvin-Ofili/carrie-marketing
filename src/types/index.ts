export type TabType = 'buyers' | 'sellers';
export type ThemeType = 'light' | 'dark';

export interface AppState {
  currentTab: TabType;
  theme: ThemeType;
}
