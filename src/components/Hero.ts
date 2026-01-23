export function Hero(): string {
  return `
    <section id="home" class="pt-32 pb-20 bg-gradient-to-br from-indigo-50 via-white to-purple-50">
      <div class="container mx-auto px-4">
        <div class="max-w-4xl mx-auto text-center">
          <h1 class="text-5xl md:text-6xl font-bold text-gray-900 mb-6 leading-tight">
            Find the right car — without endless searching.
          </h1>
          <p class="text-xl md:text-2xl text-gray-600 mb-12 leading-relaxed">
            Carrie helps you discover cars that match your budget, lifestyle, and preferences by simply asking questions.
          </p>
          <div class="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <a href="https://car-genie-frontend.vercel.app/" target="_blank" rel="noopener noreferrer" class="w-full sm:w-auto bg-indigo-600 text-white px-8 py-4 rounded-lg hover:bg-indigo-700 transition font-semibold text-lg shadow-lg hover:shadow-xl">
              Try Carrie
            </a>
            <a href="#sellers" class="w-full sm:w-auto bg-white text-indigo-600 px-8 py-4 rounded-lg hover:bg-gray-50 transition font-semibold text-lg border-2 border-indigo-600">
              For Sellers
            </a>
          </div>
          <p class="mt-6 text-sm text-gray-500">No sign-up required</p>
        </div>
      </div>
    </section>
  `;
}
