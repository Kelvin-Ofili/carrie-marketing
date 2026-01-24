import type { TabType } from '../types';

export function SellersSection(currentTab: TabType): string {
  return `
    <section id="sellers" class="py-20 bg-gray-50 dark:bg-gray-800 transition-colors ${currentTab === 'sellers' ? '' : 'hidden'}" data-section="sellers">
      <div class="container mx-auto px-4">
        <div class="max-w-5xl mx-auto">
          <div class="text-center mb-16">
            <h2 class="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-6">
              Meet buyers who are already searching.
            </h2>
            <p class="text-xl text-gray-600 dark:text-gray-300 leading-relaxed max-w-3xl mx-auto">
              Carrie connects your inventory to real buyer questions — helping the right cars reach the right people faster.
            </p>
          </div>

          <div class="bg-white dark:bg-gray-900 rounded-2xl shadow-xl p-12 mb-12 transition-colors">
            <h3 class="text-2xl font-bold text-gray-900 dark:text-white mb-8">Benefits for dealerships</h3>
            <div class="space-y-6">
              <div class="flex items-start">
                <div class="flex-shrink-0 w-8 h-8 bg-indigo-100 dark:bg-indigo-900 rounded-full flex items-center justify-center mt-1">
                  <svg class="w-5 h-5 text-indigo-600 dark:text-indigo-400" fill="currentColor" viewBox="0 0 20 20">
                    <path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd"></path>
                  </svg>
                </div>
                <div class="ml-4">
                  <h4 class="text-lg font-semibold text-gray-900 dark:text-white mb-1">Higher-intent leads</h4>
                  <p class="text-gray-600 dark:text-gray-300">Connect with buyers who know what they want and are ready to make decisions.</p>
                </div>
              </div>

              <div class="flex items-start">
                <div class="flex-shrink-0 w-8 h-8 bg-indigo-100 dark:bg-indigo-900 rounded-full flex items-center justify-center mt-1">
                  <svg class="w-5 h-5 text-indigo-600 dark:text-indigo-400" fill="currentColor" viewBox="0 0 20 20">
                    <path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd"></path>
                  </svg>
                </div>
                <div class="ml-4">
                  <h4 class="text-lg font-semibold text-gray-900 dark:text-white mb-1">Less manual follow-up</h4>
                  <p class="text-gray-600 dark:text-gray-300">Let Carrie handle initial questions and qualification, so your team focuses on closing deals.</p>
                </div>
              </div>

              <div class="flex items-start">
                <div class="flex-shrink-0 w-8 h-8 bg-indigo-100 dark:bg-indigo-900 rounded-full flex items-center justify-center mt-1">
                  <svg class="w-5 h-5 text-indigo-600 dark:text-indigo-400" fill="currentColor" viewBox="0 0 20 20">
                    <path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd"></path>
                  </svg>
                </div>
                <div class="ml-4">
                  <h4 class="text-lg font-semibold text-gray-900 dark:text-white mb-1">Inventory stays searchable and up-to-date</h4>
                  <p class="text-gray-600 dark:text-gray-300">Your cars are always discoverable when buyers are looking for exactly what you have.</p>
                </div>
              </div>
            </div>
          </div>

          <div class="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="#partner" class="text-center bg-indigo-600 text-white px-10 py-4 rounded-lg hover:bg-indigo-700 transition font-semibold text-lg shadow-lg hover:shadow-xl">
              Partner with us
            </a>
            <a href="#list" class="text-center bg-white text-indigo-600 px-10 py-4 rounded-lg hover:bg-gray-50 transition font-semibold text-lg border-2 border-indigo-600">
              List your inventory
            </a>
          </div>
        </div>
      </div>
    </section>
  `;
}
