import PropertyCard from '@/components/PropertyCard';
import { properties } from '@/data/properties';

export const metadata = {
  title: 'Farmhouse Listings in Noida Sector 135 | Blue Brick Realty',
  description: 'Browse luxury farmhouse listings in Noida Sector 135. Starting ₹90 Lakhs with private pool, party space & high rental income.',
};

export default function ListingsPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-blue-700 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-extrabold mb-4">Farmhouse Listings</h1>
          <p className="text-blue-100 text-lg">Noida Sector 135 | Starting ₹90 Lakhs | Verified Properties</p>
        </div>
      </div>

      {/* Listings Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <p className="text-gray-600 mb-8">{properties.length} properties found in Noida Sector 135</p>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {properties.map((p) => <PropertyCard key={p.id} property={p} />)}
        </div>
      </div>

      {/* CTA */}
      <div className="bg-blue-600 text-white py-12 text-center">
        <h2 className="text-2xl font-bold mb-4">Can't find what you're looking for?</h2>
        <p className="text-blue-100 mb-6">Tell us your requirements and we'll find the perfect farmhouse for you.</p>
        <a href="tel:8448584471" className="bg-white text-blue-800 px-8 py-3 rounded-xl font-bold hover:bg-gray-100 transition">
          📞 Call Our Experts
        </a>
      </div>
    </div>
  );
}