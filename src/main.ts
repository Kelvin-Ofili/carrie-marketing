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
      ${Hero()}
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
  
  // Update tab buttons
  document.querySelectorAll('.tab-button').forEach(button => {
    const btnTab = (button as HTMLElement).dataset.tab;
    if (btnTab === tab) {
      button.classList.add('text-indigo-600', 'border-b-2', 'border-indigo-600');
      button.classList.remove('text-gray-500');
    } else {
      button.classList.remove('text-indigo-600', 'border-b-2', 'border-indigo-600');
      button.classList.add('text-gray-500');
    }
  });

  // Update sections
  document.querySelectorAll('[data-section]').forEach(section => {
    const sectionTab = (section as HTMLElement).dataset.section;
    if (sectionTab === tab) {
      section.classList.remove('hidden');
    } else {
      section.classList.add('hidden');
    }
  });
}

// Initialize
render();
