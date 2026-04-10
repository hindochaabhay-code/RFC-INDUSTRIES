import SEO from '../components/SEO';
import CTASection from '../components/CTASection';

export default function Infrastructure() {
  return (
    <div className="bg-white min-h-screen">
      <SEO 
        title="Our Infrastructure & Manufacturing Hub | RFC Industries"
        description="Discover our state-of-the-art chemical manufacturing infrastructure and automated facilities."
      />

      <div className="bg-industrial-DEFAULT py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center fade-in">
          <h1 className="text-4xl font-extrabold text-white font-outfit">Our Infrastructure</h1>
          <p className="mt-4 text-xl text-gray-300 max-w-2xl mx-auto">
            State-of-the-art manufacturing facilities to meet diverse global demands.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center mb-20">
          <div>
            <h2 className="text-3xl font-bold mb-6 font-outfit">Modern Manufacturing Units</h2>
            <p className="text-gray-600 text-lg leading-relaxed mb-6">
              Our advanced production plants are equipped with cutting-edge machinery and technology to ensure the highest yield and purity of chemical compounds. We adhere strictly to environmental and safety guidelines to maintain a zero-hazard work environment.
            </p>
            <ul className="space-y-3 text-gray-600 font-medium">
              <li className="flex items-center"><span className="text-industrial-accent mr-3">✓</span> Automated Processing Systems</li>
              <li className="flex items-center"><span className="text-industrial-accent mr-3">✓</span> High-capacity Reactors</li>
              <li className="flex items-center"><span className="text-industrial-accent mr-3">✓</span> Dedicated R&D Laboratory</li>
              <li className="flex items-center"><span className="text-industrial-accent mr-3">✓</span> Strict Quality Control Stations</li>
            </ul>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-gray-200 h-48 rounded-lg shadow flex items-center justify-center text-gray-500 font-medium hover:scale-105 transition-transform">Unit 1</div>
            <div className="bg-gray-200 h-48 rounded-lg shadow flex items-center justify-center text-gray-500 font-medium hover:scale-105 transition-transform mt-8">Unit 2</div>
            <div className="bg-gray-200 h-48 rounded-lg shadow flex items-center justify-center text-gray-500 font-medium hover:scale-105 transition-transform -mt-8">Lab</div>
            <div className="bg-gray-200 h-48 rounded-lg shadow flex items-center justify-center text-gray-500 font-medium hover:scale-105 transition-transform">Warehouse</div>
          </div>
        </div>
      </div>

      <CTASection />
    </div>
  );
}
