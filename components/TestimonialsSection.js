const testimonials = [
    {
      name: 'Rajesh Sharma',
      role: 'Investor, Delhi NCR',
      text: 'I purchased a farmhouse through Blue Brick Realty and it has been generating ₹1.2L/month in rental income. Best investment decision of my life!',
      rating: 5,
      avatar: 'RS',
    },
    {
      name: 'Priya Mehta',
      role: 'Homeowner, Noida',
      text: 'The team was extremely professional and helped us find the perfect weekend retreat. The property has exceeded all our expectations.',
      rating: 5,
      avatar: 'PM',
    },
    {
      name: 'Vikram Singh',
      role: 'NRI Investor',
      text: 'Blue Brick Realty made my NRI investment seamless. Verified properties, transparent dealings, and excellent ROI. Highly recommended!',
      rating: 5,
      avatar: 'VS',
    },
  ];
  
  export default function TestimonialsSection() {
    return (
      <section className="py-16 bg-blue-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">What Our Clients Say</h2>
            <p className="text-gray-600 max-w-xl mx-auto">
              Trusted by 200+ investors and homeowners across India
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map((t) => (
              <div key={t.name} className="bg-white rounded-2xl p-6 shadow-sm hover:shadow-md transition">
                <div className="flex text-yellow-400 mb-4">
                  {'★'.repeat(t.rating)}
                </div>
                <p className="text-gray-700 text-sm mb-6 leading-relaxed">"{t.text}"</p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center text-white font-bold text-sm">
                    {t.avatar}
                  </div>
                  <div>
                    <p className="font-semibold text-gray-900 text-sm">{t.name}</p>
                    <p className="text-gray-500 text-xs">{t.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }