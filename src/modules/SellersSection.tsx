import type { TabType } from '../types';

interface SellersSectionProps {
  currentTab: TabType;
  onStartOnboarding: () => void;
}

function SellersSection({ currentTab, onStartOnboarding }: SellersSectionProps) {
  return (
    <section
      id="sellers"
      className={`py-20 bg-gray-50 dark:bg-gray-800 transition-colors ${currentTab === 'sellers' ? '' : 'hidden'}`}
    >
      <div className="container mx-auto px-4">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-6">
              Meet buyers who are already searching.
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-300 leading-relaxed max-w-3xl mx-auto">
              Carrie connects your inventory to real buyer questions — helping the right cars reach the right people faster.
            </p>
          </div>

          <div className="bg-white dark:bg-gray-900 rounded-2xl shadow-xl p-12 mb-12 transition-colors">
            <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-8">Benefits for dealerships</h3>
            <div className="space-y-6">
              <div className="flex items-start">
                <div className="flex-shrink-0 w-8 h-8 bg-indigo-100 dark:bg-indigo-900 rounded-full flex items-center justify-center mt-1">
                  <svg className="w-5 h-5 text-indigo-600 dark:text-indigo-400" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd"></path>
                  </svg>
                </div>
                <div className="ml-4">
                  <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-1">Higher-intent leads</h4>
                  <p className="text-gray-600 dark:text-gray-300">Connect with buyers who know what they want and are ready to make decisions.</p>
                </div>
              </div>

              <div className="flex items-start">
                <div className="flex-shrink-0 w-8 h-8 bg-indigo-100 dark:bg-indigo-900 rounded-full flex items-center justify-center mt-1">
                  <svg className="w-5 h-5 text-indigo-600 dark:text-indigo-400" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd"></path>
                  </svg>
                </div>
                <div className="ml-4">
                  <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-1">Less manual follow-up</h4>
                  <p className="text-gray-600 dark:text-gray-300">Let Carrie handle initial questions and qualification, so your team focuses on closing deals.</p>
                </div>
              </div>

              <div className="flex items-start">
                <div className="flex-shrink-0 w-8 h-8 bg-indigo-100 dark:bg-indigo-900 rounded-full flex items-center justify-center mt-1">
                  <svg className="w-5 h-5 text-indigo-600 dark:text-indigo-400" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd"></path>
                  </svg>
                </div>
                <div className="ml-4">
                  <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-1">Inventory stays searchable and up-to-date</h4>
                  <p className="text-gray-600 dark:text-gray-300">Your cars are always discoverable when buyers are looking for exactly what you have.</p>
                </div>
              </div>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={onStartOnboarding}
              className="text-center bg-indigo-600 text-white px-10 py-4 rounded-lg hover:bg-indigo-700 transition font-semibold text-lg shadow-lg hover:shadow-xl cursor-pointer"
            >
              Partner with us
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

export default SellersSection;
