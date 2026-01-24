import './style.css'
import type { AppState, TabType, ThemeType } from './types';
import { 
  Navigation, 
  Hero, 
  TabSwitcher, 
  BuyersSection, 
  SellersSection, 
  Footer 
} from './components';

// Initialize theme from localStorage or system preference
function getInitialTheme(): ThemeType {
  const saved = localStorage.getItem('theme') as ThemeType | null;
  if (saved) return saved;
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

// State management
const state: AppState = {
  currentTab: 'buyers',
  theme: getInitialTheme()
};

// Apply theme to document
function applyTheme(theme: ThemeType): void {
  if (theme === 'dark') {
    document.documentElement.classList.add('dark');
  } else {
    document.documentElement.classList.remove('dark');
  }
  localStorage.setItem('theme', theme);
}

// Main render function
function render(): void {
  applyTheme(state.theme);
  const app = document.querySelector<HTMLDivElement>('#app')!;
  app.innerHTML = `
    <div class="min-h-screen">
      ${Navigation()}
      ${Hero(state.currentTab)}
      ${TabSwitcher(state.currentTab)}
      ${BuyersSection(state.currentTab)}
      ${SellersSection(state.currentTab)}
      ${Footer()}
    </div>
  `;

  // Add event listeners
  setupEventListeners();
}

// Event listeners
function setupEventListeners(): void {
  // Tab switching
  const tabButtons = document.querySelectorAll('.tab-button');
  tabButtons.forEach(button => {
    button.addEventListener('click', (e) => {
      const target = e.currentTarget as HTMLButtonElement;
      const tab = target.dataset.tab as TabType;
      switchTab(tab);
    });
  });

  // Tab switching from hero and other buttons
  const tabSwitchButtons = document.querySelectorAll('.tab-switch-button');
  tabSwitchButtons.forEach(button => {
    button.addEventListener('click', (e) => {
      const target = e.currentTarget as HTMLButtonElement;
      const tab = target.dataset.tab as TabType;
      switchTab(tab);
    });
  });

  // Theme toggle
  const themeToggle = document.getElementById('theme-toggle');
  if (themeToggle) {
    themeToggle.addEventListener('click', toggleTheme);
  }

  // Smooth scrolling for navigation
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', (e) => {
      e.preventDefault();
      const href = (anchor as HTMLAnchorElement).getAttribute('href');
      if (href && href.startsWith('#') && href !== '#partner' && href !== '#list') {
        const target = document.querySelector(href);
        if (target) {
          target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }
    });
  });
}

// Tab switching logic
function switchTab(tab: TabType): void {
  state.currentTab = tab;
  render();
}

// Theme toggle logic
function toggleTheme(): void {
  state.theme = state.theme === 'light' ? 'dark' : 'light';
  applyTheme(state.theme);
}

// Initialize
render();
