import Link from 'next/link';
import InquiryForm from '@/components/InquiryForm';

export const metadata = {
  title: 'Farmhouse Investment in Noida | 15-20% ROI | Blue Brick Realty',
  description: 'Invest in luxury farmhouses in Noida Sector 135. Earn ₹1-2 Lakhs monthly rental income with 15-20% annual ROI. Limited inventory.',
};

const stats = [
  { label: 'Average ROI', value: '17%', icon: '📈' },
  { label: 'Monthly Rental', value: '₹1.2L', icon: '💰' },
  { label: 'Capital Appreciation', value: '12%/yr', icon: '🏗' },
  { label: 'Happy Investors', value: '200+', icon: '😊' },
];

export default function InvestmentPage() {
  return (
    <div className="min-h-screen">
      {/* Hero */}
      <div className="bg-gradient-to-br from-blue-800 to-blue-600 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="bg-yellow-400 text-blue-900 text-sm font-bold px-4 py-1.5 rounded-full">💎 Smart Investment</span>
          <h1 className="text-4xl md:text-5xl font-extrabold mt-6 mb-4">
            Why Farmhouse Investment<br />in Noida is Your Best Bet
          </h1>
          <p className="text-blue-100 text-xl max-w-2xl mx-auto mb-8">
            Earn consistent rental income of ₹1–2 Lakhs/month while your property appreciates 10–15% annually
          </p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto">
            {stats.map((s) => (
              <div key={s.label} className="bg-white/10 backdrop-blur rounded-2xl p-5">
                <div className="text-3xl mb-2">{s.icon}</div>
                <div className="text-2xl font-extrabold">{s.value}</div>
                <div className="text-blue-200 text-sm">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ROI Calculator (static) */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">Investment Return Breakdown</h2>
              <div className="space-y-4">
                {[
                  ['Investment Amount', '₹90 Lakhs', 'bg-blue-50'],
                  ['Annual Rental Income', '₹12–18 Lakhs', 'bg-green-50'],
                  ['Annual Appreciation', '₹9–11 Lakhs', 'bg-yellow-50'],
                  ['Total Annual Return', '₹21–29 Lakhs', 'bg-purple-50'],
                  ['Effective ROI', '23–32%', 'bg-red-50'],
                ].map(([label, value, bg]) => (
                  <div key={label} className={`flex justify-between items-center ${bg} rounded-xl p-4`}>
                    <span className="text-gray-700 font-medium">{label}</span>
                    <span className="font-extrabold text-gray-900 text-lg">{value}</span>
                  </div>
                ))}
              </div>
              <p className="text-xs text-gray-500 mt-4">*Returns are indicative based on market trends. Consult our experts for personalized projections.</p>
            </div>
            <div className="bg-blue-700 text-white rounded-2xl p-8">
              <h3 className="text-xl font-bold mb-2">Get Your Free ROI Report</h3>
              <p className="text-blue-200 text-sm mb-6">Our experts will create a personalized investment plan for you</p>
              <InquiryForm />
            </div>
          </div>
        </div>
      </section>

      {/* Reasons */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">Why Noida Sector 135?</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              { icon: '🛣', title: 'Excellent Connectivity', desc: 'Direct access to Noida Expressway, NH-24, and metro. 30 mins from Delhi.' },
              { icon: '🏙', title: 'Thriving Social Infrastructure', desc: 'Hospitals, malls, schools, and tech parks within 5km radius.' },
              { icon: '🌱', title: 'Upcoming Smart City', desc: 'Part of Noida\'s smart city expansion — rapid price appreciation expected.' },
              { icon: '💼', title: 'Corporate Hub Demand', desc: 'Thousands of IT professionals seek weekend farmhouse rentals near Noida.' },
              { icon: '📅', title: 'Event & Wedding Revenue', desc: 'High demand for farmhouse venues for weddings, parties, and corporate events.' },
              { icon: '🔒', title: 'Safe & Appreciating Asset', desc: 'Real estate in Sector 135 has never depreciated — consistent 10–12% yearly growth.' },
            ].map((r) => (
              <div key={r.title} className="bg-white rounded-2xl p-6 shadow-sm hover:shadow-md transition">
                <div className="text-3xl mb-3">{r.icon}</div>
                <h3 className="font-bold text-gray-900 mb-2">{r.title}</h3>
                <p className="text-gray-600 text-sm">{r.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-blue-700 text-white text-center">
        <div className="max-w-3xl mx-auto px-4">
          <h2 className="text-3xl font-extrabold mb-4">Ready to Invest in Your Dream Farmhouse?</h2>
          <p className="text-blue-100 mb-8">Prices are rising fast. Secure your property today with just a small booking amount.</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/listings" className="bg-white text-blue-800 px-8 py-3 rounded-xl font-bold hover:bg-gray-100 transition">
              🏡 View Listings
            </Link>
            <a href="tel:8448584471" className="bg-yellow-400 text-blue-900 px-8 py-3 rounded-xl font-bold hover:bg-yellow-300 transition">
              📞 Call: 8448584471
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}