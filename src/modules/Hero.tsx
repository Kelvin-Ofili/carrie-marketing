import type { TabType } from '../types';

interface HeroProps {
  currentTab: TabType;
  onTabChange: (tab: TabType) => void;
}

function Hero({ currentTab, onTabChange }: HeroProps) {
  if (currentTab === 'sellers') {
    return (
      <section id="home" className="pt-32 pb-20 bg-gradient-to-br from-purple-50 via-white to-indigo-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 transition-colors">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-5xl md:text-6xl font-bold text-gray-900 dark:text-white mb-6 leading-tight">
              Connect with buyers who know what they want.
            </h1>
            <p className="text-xl md:text-2xl text-gray-600 dark:text-gray-300 mb-12 leading-relaxed">
              Carrie brings qualified buyers directly to your inventory — no wasted time, just better leads.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <a
                href="#partner"
                className="w-full sm:w-auto bg-indigo-600 text-white px-8 py-4 rounded-lg hover:bg-indigo-700 transition font-semibold text-lg shadow-lg hover:shadow-xl"
              >
                Partner with us
              </a>
              <button
                onClick={() => onTabChange('buyers')}
                className="w-full sm:w-auto bg-white text-indigo-600 px-8 py-4 rounded-lg hover:bg-gray-50 transition font-semibold text-lg border-2 border-indigo-600"
              >
                For Buyers
              </button>
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="home" className="pt-32 pb-20 bg-gradient-to-br from-indigo-50 via-white to-purple-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 transition-colors">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-5xl md:text-6xl font-bold text-gray-900 dark:text-white mb-6 leading-tight">
            Find the right car — without endless searching.
          </h1>
          <p className="text-xl md:text-2xl text-gray-600 dark:text-gray-300 mb-12 leading-relaxed">
            Carrie helps you discover cars that match your budget, lifestyle, and preferences by simply asking questions.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <a
              href="https://car-genie-frontend.vercel.app/"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto bg-indigo-600 text-white px-8 py-4 rounded-lg hover:bg-indigo-700 transition font-semibold text-lg shadow-lg hover:shadow-xl"
            >
              Try Carrie
            </a>
            <button
              onClick={() => onTabChange('sellers')}
              className="w-full sm:w-auto bg-white text-indigo-600 px-8 py-4 rounded-lg hover:bg-gray-50 transition font-semibold text-lg border-2 border-indigo-600"
            >
              For Sellers
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
