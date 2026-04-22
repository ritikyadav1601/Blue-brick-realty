import Image from 'next/image';
import Link from 'next/link';
import { properties } from '@/data/properties';
import InquiryForm from '@/components/InquiryForm';
import { notFound } from 'next/navigation';

export async function generateStaticParams() {
  return properties.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }) {
  const property = properties.find((p) => p.slug === params.slug);
  if (!property) return {};
  return {
    title: `${property.title} - ${property.price} | Blue Brick Realty`,
    description: property.description,
    openGraph: {
      images: [{ url: property.image }],
    },
  };
}

export default function PropertyDetailPage({ params }) {
  const property = properties.find((p) => p.slug === params.slug);
  if (!property) notFound();

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'RealEstateListing',
    name: property.title,
    description: property.description,
    url: `https://bluebrickrealty.in/listings/${property.slug}`,
    image: property.image,
    offers: {
      '@type': 'Offer',
      price: property.priceNum,
      priceCurrency: 'INR',
    },
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Noida',
      addressRegion: 'Uttar Pradesh',
      streetAddress: 'Sector 135',
    },
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      {/* Back */}
      <div className="bg-white border-b px-4 py-3">
        <div className="max-w-7xl mx-auto">
          <Link href="/listings" className="text-blue-600 text-sm font-medium hover:underline">← Back to Listings</Link>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Left: Images + Details */}
          <div className="lg:col-span-2 space-y-6">
            {/* Main Image */}
            <div className="relative h-72 md:h-96 rounded-2xl overflow-hidden">
              <Image src={property.image} alt={property.title} fill className="object-cover" priority />
              {property.badge && (
                <span className="absolute top-4 left-4 bg-blue-600 text-white px-4 py-1.5 rounded-full text-sm font-bold">
                  {property.badge}
                </span>
              )}
            </div>

            {/* Gallery */}
            {property.gallery.length > 1 && (
              <div className="grid grid-cols-3 gap-3">
                {property.gallery.map((img, i) => (
                  <div key={i} className="relative h-28 rounded-xl overflow-hidden">
                    <Image src={img} alt={`${property.title} ${i + 1}`} fill className="object-cover hover:scale-105 transition" />
                  </div>
                ))}
              </div>
            )}

            {/* Details */}
            <div className="bg-white rounded-2xl p-6 shadow-sm">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h1 className="text-2xl md:text-3xl font-extrabold text-gray-900">{property.title}</h1>
                  <p className="text-gray-500 mt-1">📍 {property.location}</p>
                </div>
                <div className="text-right">
                  <p className="text-3xl font-extrabold text-blue-600">{property.price}</p>
                  <p className="text-green-600 font-semibold text-sm">{property.roi}</p>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-4 py-4 border-y border-gray-100 mb-6">
                <div className="text-center"><p className="text-2xl font-bold text-gray-900">{property.bedrooms}</p><p className="text-gray-500 text-sm">Bedrooms</p></div>
                <div className="text-center"><p className="text-2xl font-bold text-gray-900">{property.bathrooms}</p><p className="text-gray-500 text-sm">Bathrooms</p></div>
                <div className="text-center"><p className="text-sm font-bold text-gray-900">{property.area}</p><p className="text-gray-500 text-sm">Area</p></div>
              </div>

              <div className="bg-green-50 border border-green-200 rounded-xl p-4 mb-6 flex items-center gap-4">
                <span className="text-3xl">💰</span>
                <div>
                  <p className="font-bold text-green-800">Rental Income Potential</p>
                  <p className="text-2xl font-extrabold text-green-700">{property.rentalIncome}</p>
                </div>
              </div>

              <h2 className="font-bold text-gray-900 mb-3">About This Property</h2>
              <p className="text-gray-700 leading-relaxed mb-6">{property.description}</p>

              <h2 className="font-bold text-gray-900 mb-3">Features & Amenities</h2>
              <div className="grid grid-cols-2 gap-2">
                {property.features.map((feat) => (
                  <div key={feat} className="flex items-center gap-2 text-sm text-gray-700">
                    <span className="w-2 h-2 bg-blue-600 rounded-full" />
                    {feat}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right: Inquiry */}
          <div className="space-y-6">
            <div className="bg-white rounded-2xl p-6 shadow-sm sticky top-20">
              <h3 className="text-xl font-bold text-gray-900 mb-2">Interested in This Property?</h3>
              <p className="text-gray-500 text-sm mb-6">Fill the form or call us directly for instant response</p>
              <InquiryForm propertyTitle={property.title} />
              <div className="mt-4 space-y-3">
                <a href="tel:8448584471" className="flex items-center justify-center gap-2 w-full bg-blue-600 text-white py-3 rounded-xl font-semibold hover:bg-blue-700 transition">
                  📞 Call: 8448584471
                </a>
                <a
                  href={`https://wa.me/918448584471?text=Hi%2C%20I%27m%20interested%20in%20${encodeURIComponent(property.title)}%20at%20${encodeURIComponent(property.price)}.%20Please%20contact%20me.`}
                  target="_blank" rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 w-full bg-green-500 text-white py-3 rounded-xl font-semibold hover:bg-green-600 transition"
                >
                  💬 WhatsApp Now
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}