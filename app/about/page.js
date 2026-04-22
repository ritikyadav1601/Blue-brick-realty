export const metadata = {
    title: 'About Us | Blue Brick Realty - Farmhouse Experts Noida',
    description: 'Learn about Blue Brick Realty — your trusted partner for luxury farmhouse sales in Noida Sector 135 since 2018.',
  };
  
  export default function AboutPage() {
    return (
      <div className="min-h-screen">
        <div className="bg-blue-700 text-white py-16 text-center">
          <h1 className="text-4xl md:text-5xl font-extrabold mb-4">About Blue Brick Realty</h1>
          <p className="text-blue-100 text-lg max-w-2xl mx-auto">
            Noida's most trusted farmhouse consultancy — helping investors and families find their perfect property since 2018
          </p>
        </div>
  
        <section className="py-16 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="text-3xl font-bold text-gray-900 mb-6">Our Story</h2>
                <div className="space-y-4 text-gray-700">
                  <p>Blue Brick Realty was founded with a simple mission: to make luxury farmhouse ownership accessible, transparent, and rewarding for every investor.</p>
                  <p>Based in Noida Sector 135, we have deep local expertise and an exclusive portfolio of premium farmhouses that offer the perfect blend of luxury living and smart investment.</p>
                  <p>Our team of 15+ real estate experts, legal advisors, and property managers ensures a seamless buying experience from site visit to possession.</p>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                {[['200+', 'Properties Sold'], ['₹500Cr+', 'Total Transactions'], ['15+', 'Years Experience'], ['98%', 'Client Satisfaction']].map(([val, label]) => (
                  <div key={label} className="bg-blue-50 rounded-2xl p-6 text-center">
                    <p className="text-3xl font-extrabold text-blue-600">{val}</p>
                    <p className="text-gray-700 text-sm mt-1">{label}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
  
        <section className="py-16 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-3xl font-bold text-gray-900 mb-12">Our Values</h2>
            <div className="grid md:grid-cols-3 gap-6">
              {[
                { icon: '🤝', title: 'Transparency', desc: 'No hidden charges, no misleading claims — complete clarity at every step' },
                { icon: '⚖️', title: 'Legal Compliance', desc: 'All properties are legally verified with clear titles and RERA compliance' },
                { icon: '🎯', title: 'Client First', desc: 'Your investment goals are our priority — we recommend only what suits your needs' },
              ].map((v) => (
                <div key={v.title} className="bg-white rounded-2xl p-8 shadow-sm">
                  <div className="text-5xl mb-4">{v.icon}</div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3">{v.title}</h3>
                  <p className="text-gray-600">{v.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>
    );
  }