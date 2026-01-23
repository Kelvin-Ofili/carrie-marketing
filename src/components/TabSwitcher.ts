import type { TabType } from '../types';

export function TabSwitcher(currentTab: TabType): string {
  return `
    <div class="bg-white border-b border-gray-200 sticky top-[72px] z-40">
      <div class="container mx-auto px-4">
        <div class="flex justify-center space-x-1">
          <button 
            data-tab="buyers" 
            class="tab-button px-8 py-4 font-semibold transition ${currentTab === 'buyers' ? 'text-indigo-600 border-b-2 border-indigo-600' : 'text-gray-500 hover:text-gray-700'}"
          >
            For Buyers
          </button>
          <button 
            data-tab="sellers" 
            class="tab-button px-8 py-4 font-semibold transition ${currentTab === 'sellers' ? 'text-indigo-600 border-b-2 border-indigo-600' : 'text-gray-500 hover:text-gray-700'}"
          >
            For Sellers
          </button>
        </div>
      </div>
    </div>
  `;
}
