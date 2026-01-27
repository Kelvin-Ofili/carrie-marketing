function Footer() {
  return (
    <footer id="contact" className="bg-gray-900 dark:bg-black text-white py-12 transition-colors">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          <div>
            <h3 className="text-2xl font-bold mb-4">Carrie</h3>
            <p className="text-gray-400 dark:text-gray-500">Your car-finding assistant</p>
          </div>
          <div>
            <h4 className="font-semibold mb-4">Company</h4>
            <ul className="space-y-2 text-gray-400 dark:text-gray-500">
              <li><a href="#about" className="hover:text-white transition">About</a></li>
              <li><a href="#contact" className="hover:text-white transition">Contact</a></li>
              <li><a href="#partner" className="hover:text-white transition">Partner</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-4">Legal</h4>
            <ul className="space-y-2 text-gray-400 dark:text-gray-500">
              <li><a href="#privacy" className="hover:text-white transition">Privacy</a></li>
              <li><a href="#terms" className="hover:text-white transition">Terms</a></li>
            </ul>
          </div>
        </div>
        <div className="border-t border-gray-800 dark:border-gray-900 pt-8 text-center text-gray-400 dark:text-gray-500">
          <p>&copy; {new Date().getFullYear()} Carrie. Powered by Carrie for Dealerships.</p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
