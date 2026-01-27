interface Phase1Props {
  onNext: () => void;
  onGoHome: () => void;
}

const Phase1 = ({ onNext, onGoHome }: Phase1Props) => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-purple-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 transition-colors py-20">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto">
          {/* Header */}
          <div className="text-center mb-12">
            <a href="#home" className="inline-block mb-8">
              <h1 className="text-3xl font-bold text-indigo-600 dark:text-indigo-400">Carrie</h1>
            </a>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
              Partner with Carrie
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-300">
              Join our network of forward-thinking dealerships
            </p>
          </div>

          {/* Main Content Card */}
          <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-8 md:p-12 transition-colors">
            <div className="mb-8">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-indigo-100 dark:bg-indigo-900 rounded-full mb-6">
                <svg className="w-8 h-8 text-indigo-600 dark:text-indigo-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z"></path>
                </svg>
              </div>
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
                What You're Getting Into
              </h3>
              <p className="text-lg text-gray-600 dark:text-gray-300 mb-6">
                By partnering with Carrie, you'll connect your inventory with qualified buyers who are actively searching for vehicles that match their needs.
              </p>
            </div>

            {/* Benefits List */}
            <div className="space-y-4 mb-8">
              <div className="flex items-start">
                <svg className="w-6 h-6 text-green-500 mr-3 flex-shrink-0 mt-1" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd"></path>
                </svg>
                <div>
                  <h4 className="font-semibold text-gray-900 dark:text-white">Higher-Intent Leads</h4>
                  <p className="text-gray-600 dark:text-gray-300">Connect with buyers who know what they want</p>
                </div>
              </div>

              <div className="flex items-start">
                <svg className="w-6 h-6 text-green-500 mr-3 flex-shrink-0 mt-1" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd"></path>
                </svg>
                <div>
                  <h4 className="font-semibold text-gray-900 dark:text-white">Real-Time Inventory Sync</h4>
                  <p className="text-gray-600 dark:text-gray-300">Your cars are always up-to-date and searchable</p>
                </div>
              </div>

              <div className="flex items-start">
                <svg className="w-6 h-6 text-green-500 mr-3 flex-shrink-0 mt-1" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd"></path>
                </svg>
                <div>
                  <h4 className="font-semibold text-gray-900 dark:text-white">Less Manual Work</h4>
                  <p className="text-gray-600 dark:text-gray-300">AI handles initial qualification and questions</p>
                </div>
              </div>
            </div>

            {/* Important Notice */}
            <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg p-6 mb-8">
              <div className="flex items-start">
                <svg className="w-6 h-6 text-blue-600 dark:text-blue-400 mr-3 flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd"></path>
                </svg>
                <div>
                  <h4 className="font-semibold text-blue-900 dark:text-blue-300 mb-2">Database Access Required</h4>
                  <p className="text-blue-800 dark:text-blue-200">
                    To keep your inventory synchronized, we'll need <strong>read-only access</strong> to your database. 
                    This ensures Carrie can provide buyers with accurate, real-time information about your vehicles. 
                    Your data remains secure and we never modify your inventory.
                  </p>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <button 
                onClick={onNext}
                className="flex-1 bg-indigo-600 dark:bg-indigo-500 text-white px-8 py-4 rounded-lg hover:bg-indigo-700 dark:hover:bg-indigo-600 transition font-semibold text-lg shadow-lg hover:shadow-xl"
              >
                Get Started
                <svg className="inline-block w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 7l5 5m0 0l-5 5m5-5H6"></path>
                </svg>
              </button>
              <button 
                onClick={onGoHome}
                className="flex-1 bg-white dark:bg-gray-700 text-gray-700 dark:text-gray-200 px-8 py-4 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-600 transition font-semibold text-lg border-2 border-gray-300 dark:border-gray-600"
              >
                Back to Home
              </button>
            </div>
          </div>

          {/* Progress Indicator */}
          <div className="mt-8 flex justify-center items-center space-x-2">
            <div className="w-3 h-3 bg-indigo-600 dark:bg-indigo-400 rounded-full"></div>
            <div className="w-3 h-3 bg-gray-300 dark:bg-gray-600 rounded-full"></div>
            <div className="w-3 h-3 bg-gray-300 dark:bg-gray-600 rounded-full"></div>
          </div>
        </div>
      </div>
    </div>
  );
}

export { Phase1 };
