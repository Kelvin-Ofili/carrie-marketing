export function Navigation(): string {
  return `
    <nav class="fixed top-0 w-full bg-white/95 backdrop-blur-sm shadow-sm z-50">
      <div class="container mx-auto px-4 py-4">
        <div class="flex items-center justify-between">
          <div class="flex items-center space-x-8">
            <a href="#home" class="text-2xl font-bold text-indigo-600">Carrie</a>
            <div class="hidden md:flex space-x-6">
              <a href="#home" class="nav-link text-gray-700 hover:text-indigo-600 transition">Home</a>
              <a href="#buyers" class="nav-link text-gray-700 hover:text-indigo-600 transition">Buyers</a>
              <a href="#sellers" class="nav-link text-gray-700 hover:text-indigo-600 transition">Sellers</a>
              <a href="#contact" class="nav-link text-gray-700 hover:text-indigo-600 transition">Contact</a>
            </div>
          </div>
          <a href="https://car-genie-frontend.vercel.app/" target="_blank" rel="noopener noreferrer" class="bg-indigo-600 text-white px-6 py-2 rounded-lg hover:bg-indigo-700 transition font-medium">
            Try Carrie
          </a>
        </div>
      </div>
    </nav>
  `;
}
