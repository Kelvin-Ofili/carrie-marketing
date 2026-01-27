import type { TabType } from '../types';

interface TabSwitcherProps {
  currentTab: TabType;
  onTabChange: (tab: TabType) => void;
}

function TabSwitcher({ currentTab, onTabChange }: TabSwitcherProps) {
  return (
    <div className="bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-700 sticky top-[72px] z-40 transition-colors">
      <div className="container mx-auto px-4">
        <div className="flex justify-center space-x-1">
          <button
            onClick={() => onTabChange('buyers')}
            className={`px-8 py-4 font-semibold transition ${
              currentTab === 'buyers'
                ? 'text-indigo-600 dark:text-indigo-400 border-b-2 border-indigo-600 dark:border-indigo-400'
                : 'text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300'
            }`}
          >
            For Buyers
          </button>
          <button
            onClick={() => onTabChange('sellers')}
            className={`px-8 py-4 font-semibold transition ${
              currentTab === 'sellers'
                ? 'text-indigo-600 dark:text-indigo-400 border-b-2 border-indigo-600 dark:border-indigo-400'
                : 'text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300'
            }`}
          >
            For Sellers
          </button>
        </div>
      </div>
    </div>
  );
}

export default TabSwitcher;
