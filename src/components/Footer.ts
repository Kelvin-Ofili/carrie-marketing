export function Footer(): string {
  return `
    <footer id="contact" class="bg-gray-900 dark:bg-black text-white py-12 transition-colors">
      <div class="container mx-auto px-4">
        <div class="grid md:grid-cols-3 gap-8 mb-8">
          <div>
            <h3 class="text-2xl font-bold mb-4">Carrie</h3>
            <p class="text-gray-400 dark:text-gray-500">Your car-finding assistant</p>
          </div>
          <div>
            <h4 class="font-semibold mb-4">Company</h4>
            <ul class="space-y-2 text-gray-400 dark:text-gray-500">
              <li><a href="#about" class="hover:text-white transition">About</a></li>
              <li><a href="#contact" class="hover:text-white transition">Contact</a></li>
              <li><a href="#partner" class="hover:text-white transition">Partner</a></li>
            </ul>
          </div>
          <div>
            <h4 class="font-semibold mb-4">Legal</h4>
            <ul class="space-y-2 text-gray-400 dark:text-gray-500">
              <li><a href="#privacy" class="hover:text-white transition">Privacy</a></li>
              <li><a href="#terms" class="hover:text-white transition">Terms</a></li>
            </ul>
          </div>
        </div>
        <div class="border-t border-gray-800 dark:border-gray-900 pt-8 text-center text-gray-400 dark:text-gray-500">
          <p>&copy; ${new Date().getFullYear()} Carrie. Powered by Carrie for Dealerships.</p>
        </div>
      </div>
    </footer>
  `;
}
