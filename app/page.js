import Link from 'next/link';
import Image from 'next/image';
import PropertyCard from '@/components/PropertyCard';
import TestimonialsSection from '@/components/TestimonialsSection';
import InquiryForm from '@/components/InquiryForm';
import { properties } from '@/data/properties';

export const metadata = {
  title: 'Luxury Farmhouses in Noida Sector 135 Starting ₹90L+ | Blue Brick Realty',
  description:
    'Buy luxury farmhouses in Noida Sector 135 with private pool, party space & lush lawn. Starting ₹90 Lakhs. Earn ₹1L+ rental income. Call 8448584471.',
};

// Structured Data (JSON-LD)
const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'RealEstateAgent',
  name: 'Blue Brick Realty',
  url: 'https://bluebrickrealty.in',
  telephone: '+918448584471',
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Noida',
    addressRegion: 'Uttar Pradesh',
    addressCountry: 'IN',
    streetAddress: 'Sector 135',
  },
  geo: { '@type': 'GeoCoordinates', latitude: '28.5144', longitude: '77.3951' },
  priceRange: '₹90L - ₹1.5Cr',
};

const highlights = [
  { icon: '🏊', title: 'Private Pool', desc: 'Luxury swimming pools in every property' },
  { icon: '🌿', title: 'Lush Green Lawn', desc: 'Sprawling gardens & manicured lawns' },
  { icon: '🎉', title: 'Party Space', desc: 'Dedicated event & entertainment areas' },
  { icon: '💰', title: 'High Rental Income', desc: 'Earn ₹1 Lakh+ per month in rental' },
];

const whyUs = [
  { icon: '✅', title: 'Verified Properties', desc: 'All listings are legally verified with clear titles' },
  { icon: '💸', title: 'Best Pricing', desc: 'Directly from developers, no hidden charges' },
  { icon: '📍', title: 'Prime Location', desc: 'Noida Sector 135 — excellent connectivity to Delhi NCR' },
  { icon: '🔒', title: 'Secure Investment', desc: 'Tangible asset with 15–20% annual appreciation' },
];

export default function HomePage() {
  const featured = properties.slice(0, 3);

  return (
    <>
      {/* JSON-LD */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      {/* HERO */}
      <section className="relative min-h-[90vh] flex items-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Image
            src="https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=1600&q=80"
            alt="Luxury Farmhouse Noida Sector 135"
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/70 to-black/30" />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="max-w-2xl text-white">
            <span className="inline-block bg-blue-600 text-white text-xs px-4 py-1.5 rounded-full font-semibold mb-6 uppercase tracking-wide">
              🏡 Noida's #1 Farmhouse Destination
            </span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold leading-tight mb-6">
              Luxury Farmhouses in<br />
              <span className="text-blue-400">Noida Sector 135</span><br />
              Starting <span className="text-yellow-400">₹90L+</span>
            </h1>
            <p className="text-lg md:text-xl text-gray-200 mb-8 leading-relaxed">
              Own a premium farmhouse with private pool, lush lawns & party space. Earn ₹1 Lakh+ monthly rental income. Your dream investment awaits.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                href="/contact"
                className="bg-blue-600 text-white px-8 py-4 rounded-xl font-bold text-lg hover:bg-blue-700 transition text-center"
              >
                🏠 Book Site Visit
              </Link>
              <a
                href="tel:8448584471"
                className="bg-white text-blue-900 px-8 py-4 rounded-xl font-bold text-lg hover:bg-gray-100 transition text-center"
              >
                📞 Call Now: 8448584471
              </a>
            </div>
            <div className="flex gap-6 mt-8 text-sm text-gray-300">
              <span>✅ 200+ Happy Investors</span>
              <span>✅ RERA Verified</span>
              <span>✅ 15–20% ROI</span>
            </div>
          </div>
        </div>
      </section>

      {/* HIGHLIGHTS */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Why Farmhouses in Noida Sector 135?</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">Premium lifestyle meets high-return investment in one of Noida's most sought-after addresses</p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {highlights.map((h) => (
              <div key={h.title} className="text-center p-6 bg-blue-50 rounded-2xl hover:shadow-md transition">
                <div className="text-4xl mb-3">{h.icon}</div>
                <h3 className="font-bold text-gray-900 mb-2">{h.title}</h3>
                <p className="text-sm text-gray-600">{h.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FEATURED PROPERTIES */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="text-blue-600 font-semibold text-sm uppercase tracking-wide">Featured Listings</span>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mt-2 mb-4">Handpicked Farmhouses For You</h2>
            <p className="text-gray-600">All properties verified, best pricing guaranteed</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
            {featured.map((p) => <PropertyCard key={p.id} property={p} />)}
          </div>
          <div className="text-center">
            <Link
              href="/listings"
              className="inline-block bg-blue-600 text-white px-8 py-3 rounded-xl font-semibold hover:bg-blue-700 transition"
            >
              View All Listings →
            </Link>
          </div>
        </div>
      </section>

      {/* INVESTMENT SECTION */}
      <section className="py-16 bg-blue-700 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <span className="bg-blue-500 text-white text-xs px-3 py-1 rounded-full font-semibold uppercase tracking-wide">Investment Opportunity</span>
              <h2 className="text-3xl md:text-4xl font-bold mt-4 mb-6">
                Turn Your Investment Into<br />
                <span className="text-yellow-300">₹1 Lakh+ Monthly Income</span>
              </h2>
              <div className="space-y-4 mb-8">
                {[
                  ['💰', 'Starting Investment', '₹90 Lakhs'],
                  ['📈', 'Expected Annual ROI', '15–20%'],
                  ['🏡', 'Monthly Rental Income', '₹1 – 2 Lakhs'],
                  ['📊', 'Capital Appreciation', '10–12% per year'],
                ].map(([icon, label, value]) => (
                  <div key={label} className="flex items-center gap-4 bg-blue-600 rounded-xl p-4">
                    <span className="text-2xl">{icon}</span>
                    <div>
                      <p className="text-blue-200 text-sm">{label}</p>
                      <p className="font-bold text-lg">{value}</p>
                    </div>
                  </div>
                ))}
              </div>
              <Link
                href="/investment"
                className="inline-block bg-yellow-400 text-blue-900 px-8 py-3 rounded-xl font-bold hover:bg-yellow-300 transition"
              >
                Learn More About ROI →
              </Link>
            </div>
            <div className="bg-blue-600 rounded-2xl p-8">
              <h3 className="text-xl font-bold mb-6">Get Free Investment Consultation</h3>
              <InquiryForm />
            </div>
          </div>
        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Why Choose Blue Brick Realty?</h2>
            <p className="text-gray-600">We've helped 200+ investors and homeowners find their perfect property</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {whyUs.map((w) => (
              <div key={w.title} className="text-center p-6 border border-gray-100 rounded-2xl hover:border-blue-200 hover:shadow-md transition">
                <div className="text-4xl mb-3">{w.icon}</div>
                <h3 className="font-bold text-gray-900 mb-2">{w.title}</h3>
                <p className="text-sm text-gray-600">{w.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <TestimonialsSection />

      {/* CTA BANNER */}
      <section className="py-16 bg-gradient-to-r from-blue-800 to-blue-600 text-white text-center">
        <div className="max-w-3xl mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-extrabold mb-4">
            Schedule Your Site Visit Today!
          </h2>
          <p className="text-blue-100 text-lg mb-8">
            Limited properties available. Book your free site visit now before prices go up.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
           <a 
              href="tel:8448584471"
              className="bg-white text-blue-800 px-8 py-4 rounded-xl font-bold text-lg hover:bg-gray-100 transition"
            >
              📞 Call: 8448584471
            </a>
            <a
              href="https://wa.me/918448584471?text=Hi%2C%20I%27d%20like%20to%20schedule%20a%20site%20visit%20for%20a%20farmhouse%20in%20Noida%20Sector%20135."
              target="_blank"
              rel="noopener noreferrer"
              className="bg-green-500 text-white px-8 py-4 rounded-xl font-bold text-lg hover:bg-green-600 transition"
            >
              💬 WhatsApp Us
            </a>
          </div>
        </div>
      </section>
    </>
  );
}