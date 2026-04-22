import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-sm">BB</span>
              </div>
              <span className="text-xl font-bold text-white">Blue Brick Realty</span>
            </div>
            <p className="text-sm text-gray-400 mb-4 max-w-sm">
              Your trusted partner for luxury farmhouse investments in Noida Sector 135. Premium properties, verified listings, and unmatched returns.
            </p>
            <div className="space-y-2 text-sm">
              <p>📍 Noida Sector 135, Uttar Pradesh, India</p>
              <p>
                📞{' '}
                <a href="tel:8448584471" className="hover:text-blue-400 transition">
                  8448584471
                </a>
              </p>
              <p>
                💬{' '}
                <a
                  href="https://wa.me/918448584471"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-green-400 transition"
                >
                  WhatsApp Us
                </a>
              </p>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              {[
                { href: '/', label: 'Home' },
                { href: '/listings', label: 'Listings' },
                { href: '/investment', label: 'Investment' },
                { href: '/about', label: 'About Us' },
                { href: '/contact', label: 'Contact' },
              ].map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="hover:text-blue-400 transition">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* CTA */}
          <div>
            <h4 className="text-white font-semibold mb-4">Book a Site Visit</h4>
            <p className="text-sm text-gray-400 mb-4">
              Interested in a property? Schedule a free visit today!
            </p>
            <a
              href="tel:8448584471"
              className="inline-block bg-blue-600 text-white px-5 py-2.5 rounded-lg text-sm font-semibold hover:bg-blue-700 transition mb-3 w-full text-center"
            >
              📞 Call Now
            </a>
            <a
              href="https://wa.me/918448584471?text=Hi%2C%20I%27m%20interested%20in%20a%20farmhouse%20in%20Noida%20Sector%20135.%20Please%20share%20details."
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block bg-green-600 text-white px-5 py-2.5 rounded-lg text-sm font-semibold hover:bg-green-700 transition w-full text-center"
            >
              💬 WhatsApp
            </a>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-10 pt-6 text-sm text-gray-500 flex flex-col md:flex-row justify-between items-center gap-4">
          <p>© {new Date().getFullYear()} Blue Brick Realty. All rights reserved.</p>
          <p>Keywords: Farmhouse in Noida Sector 135 | Luxury Farmhouse Noida | Farmhouse Investment Noida</p>
        </div>
      </div>
    </footer>
  );
}