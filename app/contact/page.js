import InquiryForm from '@/components/InquiryForm';

export const metadata = {
  title: 'Contact Us | Blue Brick Realty | Noida Sector 135',
  description: 'Contact Blue Brick Realty for luxury farmhouse inquiries in Noida Sector 135. Call 8448584471 or WhatsApp for instant response.',
};

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-blue-700 text-white py-16 text-center">
        <h1 className="text-4xl md:text-5xl font-extrabold mb-4">Get in Touch</h1>
        <p className="text-blue-100 text-lg">We respond within 30 minutes during business hours</p>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid md:grid-cols-2 gap-8 mb-12">
          {/* Contact Info */}
          <div className="space-y-6">
            <div className="bg-white rounded-2xl p-6 shadow-sm">
              <h2 className="text-xl font-bold text-gray-900 mb-4">Contact Information</h2>
              <div className="space-y-4">
                <div className="flex items-center gap-4">
                  <span className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center text-xl">📍</span>
                  <div>
                    <p className="font-medium text-gray-900">Office Address</p>
                    <p className="text-gray-600 text-sm">Noida Sector 135, Uttar Pradesh - 201304</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <span className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center text-xl">📞</span>
                  <div>
                    <p className="font-medium text-gray-900">Phone / WhatsApp</p>
                    <a href="tel:8448584471" className="text-blue-600 font-semibold hover:underline">8448584471</a>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <span className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center text-xl">🕐</span>
                  <div>
                    <p className="font-medium text-gray-900">Business Hours</p>
                    <p className="text-gray-600 text-sm">Mon–Sat: 9 AM – 7 PM | Sun: 10 AM – 5 PM</p>
                  </div>
                </div>
              </div>
              <div className="flex gap-3 mt-6">
                <a href="tel:8448584471" className="flex-1 bg-blue-600 text-white text-center py-3 rounded-xl font-semibold hover:bg-blue-700 transition text-sm">
                  📞 Call Now
                </a>
                <a
                  href="https://wa.me/918448584471"
                  target="_blank" rel="noopener noreferrer"
                  className="flex-1 bg-green-500 text-white text-center py-3 rounded-xl font-semibold hover:bg-green-600 transition text-sm"
                >
                  💬 WhatsApp
                </a>
              </div>
            </div>
          </div>

          {/* Inquiry Form */}
          <div className="bg-white rounded-2xl p-6 shadow-sm">
            <h2 className="text-xl font-bold text-gray-900 mb-4">Send Us a Message</h2>
            <InquiryForm />
          </div>
        </div>

        {/* Google Maps */}
        <div className="bg-white rounded-2xl overflow-hidden shadow-sm">
          <h2 className="text-xl font-bold text-gray-900 p-6 pb-4">Our Location — Noida Sector 135</h2>
          <div className="h-80 w-full">
            <iframe
              title="Blue Brick Realty Location"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3506.2547098234!2d77.39508831508!3d28.514437982456!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390ce7b7c6b5bcb7%3A0xb3a22c3f9b78e6e0!2sSector%20135%2C%20Noida%2C%20Uttar%20Pradesh!5e0!3m2!1sen!2sin!4v1650000000000!5m2!1sen!2sin"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </div>
    </div>
  );
}