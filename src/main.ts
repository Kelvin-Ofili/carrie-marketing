import './style.css'
import type { AppState, TabType } from './types';
import { 
  Navigation, 
  Hero, 
  TabSwitcher, 
  BuyersSection, 
  SellersSection, 
  Footer 
} from './components';

// State management
const state: AppState = {
  currentTab: 'buyers'
};

// Main render function
function render(): void {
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
      switchTab(tab, true);
    });
  });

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
function switchTab(tab: TabType, scrollToSection: boolean = false): void {
  state.currentTab = tab;
  
  // Re-render the entire page to update hero
  render();
  
  // Scroll to the appropriate section if needed
  if (scrollToSection) {
    const targetSection = document.querySelector(`[data-section="${tab}"]`);
    if (targetSection) {
      setTimeout(() => {
        targetSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 100);
    }
  }
}

// Initialize
render();
