import SEO from '../components/SEO';
import ContactForm from '../components/ContactForm';

export default function Contact() {
  return (
    <div className="bg-industrial-light min-h-screen">
      <SEO 
        title="Contact Us | Request a Quote - RFC Industries"
        description="Get in touch with RFC Industries for chemical product inquiries, bulk orders, and business partnerships."
      />

      <div className="bg-industrial-DEFAULT py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center fade-in">
          <h1 className="text-4xl font-extrabold text-white font-outfit">Get In Touch</h1>
          <p className="mt-4 text-xl text-gray-300 max-w-2xl mx-auto">
            Our team is here to answer any questions about our chemical solutions and pricing.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          
          {/* Contact Details */}
          <div className="lg:col-span-1 space-y-8">
            <div className="bg-white p-8 rounded-xl shadow-sm border border-gray-100">
              <h3 className="text-xl font-bold text-gray-900 mb-6 flex items-center font-outfit">
                <span className="text-2xl mr-3">📍</span> Location
              </h3>
              <p className="text-gray-600 leading-relaxed">
                Plot No. 830/18 & 19, Road No. 7, GIDC Estate,<br/>
                Jhagai Megha Industrial Estate, Jhagadia,<br/>
                Bharuch - 393110, Gujarat, India
              </p>
            </div>

            <div className="bg-white p-8 rounded-xl shadow-sm border border-gray-100">
              <h3 className="text-xl font-bold text-gray-900 mb-6 flex items-center font-outfit">
                <span className="text-2xl mr-3">📞</span> Contact Info
              </h3>
              <div className="space-y-4 text-gray-600">
                <p><strong>CEO (Mr. Lalit Bhatt):</strong> <br/><a href="tel:07971549356" className="text-industrial-accent hover:underline">07971549356</a></p>
                <p><strong>COO (Mr. Bhavin Patel):</strong> <br/><a href="tel:07971549356" className="text-industrial-accent hover:underline">07971549356</a></p>
                <p><strong>Email:</strong> <br/><a href="mailto:sales@rfcindustries.co.in" className="text-industrial-accent hover:underline">sales@rfcindustries.co.in</a></p>
              </div>
            </div>
          </div>

          {/* Form */}
          <div className="lg:col-span-2">
            <ContactForm />
          </div>

        </div>
        
        {/* Map Embed Placeholder */}
        <div className="mt-16 bg-gray-200 h-96 w-full rounded-xl flex items-center justify-center shadow-inner overflow-hidden relative">
          <div className="absolute inset-0 bg-[url('https://maps.googleapis.com/maps/api/staticmap?center=Jhagadia+GIDC&zoom=13&size=1200x400&sensor=false')] bg-cover bg-center opacity-50 mix-blend-multiply"></div>
          <p className="text-gray-500 font-bold z-10 bg-white px-6 py-3 rounded-full opacity-90 shadow-md">Google Maps Embed Location</p>
        </div>
      </div>
    </div>
  );
}
