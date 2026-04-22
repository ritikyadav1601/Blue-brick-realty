import Link from 'next/link';
import Image from 'next/image';

export default function PropertyCard({ property }) {
  return (
    <div className="bg-white rounded-2xl shadow-md hover:shadow-xl transition-shadow duration-300 overflow-hidden group">
      {/* Image */}
      <div className="relative h-52 overflow-hidden">
        <Image
          src={property.image}
          alt={property.title}
          fill
          className="object-cover group-hover:scale-105 transition-transform duration-500"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />
        {property.badge && (
          <span className="absolute top-3 left-3 bg-blue-600 text-white text-xs px-3 py-1 rounded-full font-semibold">
            {property.badge}
          </span>
        )}
        <span className="absolute top-3 right-3 bg-green-500 text-white text-xs px-3 py-1 rounded-full font-semibold">
          {property.roi}
        </span>
      </div>

      {/* Content */}
      <div className="p-5">
        <h3 className="text-lg font-bold text-gray-900 mb-1">{property.title}</h3>
        <p className="text-gray-500 text-sm mb-3">📍 {property.location}</p>

        <div className="flex items-center justify-between mb-3">
          <span className="text-2xl font-bold text-blue-600">{property.price}</span>
          <span className="text-sm text-green-600 font-semibold bg-green-50 px-2 py-1 rounded">
            {property.rentalIncome}
          </span>
        </div>

        {/* Stats */}
        <div className="flex gap-4 text-sm text-gray-600 mb-4">
          <span>🛏 {property.bedrooms} BHK</span>
          <span>🚿 {property.bathrooms} Bath</span>
          <span>📐 {property.area}</span>
        </div>

        {/* Features */}
        <div className="flex flex-wrap gap-1.5 mb-4">
          {property.features.slice(0, 3).map((feat) => (
            <span key={feat} className="text-xs bg-blue-50 text-blue-700 px-2 py-1 rounded-full">
              {feat}
            </span>
          ))}
          {property.features.length > 3 && (
            <span className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded-full">
              +{property.features.length - 3} more
            </span>
          )}
        </div>

        {/* CTA */}
        <div className="flex gap-2">
          <Link
            href={`/listings/${property.slug}`}
            className="flex-1 bg-blue-600 text-white text-center py-2.5 rounded-lg text-sm font-semibold hover:bg-blue-700 transition"
          >
            View Details
          </Link>
          <a
            href={`https://wa.me/918448584471?text=Hi%2C%20I%27m%20interested%20in%20${encodeURIComponent(property.title)}.%20Please%20share%20more%20details.`}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 bg-green-500 text-white text-center py-2.5 rounded-lg text-sm font-semibold hover:bg-green-600 transition"
          >
            WhatsApp
          </a>
        </div>
      </div>
    </div>
  );
}