import SEO from '../components/SEO';
import CTASection from '../components/CTASection';

export default function Clients() {
  return (
    <div className="bg-white min-h-screen">
      <SEO 
        title="Our Global Clients & Partners | RFC Industries"
        description="Join our network of satisfied global clients who trust RFC Industries for reliable chemical supply."
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
        <h1 className="text-4xl md:text-5xl font-extrabold text-industrial-dark font-outfit mb-6">Trusted Worldwide</h1>
        <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed mb-16">
          We pride ourselves on building long-lasting relationships with clients across various industrial sectors globally including pharmaceuticals, oil & gas, and manufacturing.
        </p>

        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-8">
          {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((num) => (
            <div key={num} className="bg-gray-50 h-32 rounded-lg flex items-center justify-center border border-gray-100 filter grayscale hover:grayscale-0 transition-all duration-300">
              <span className="text-gray-400 font-bold tracking-widest uppercase">Client {num}</span>
            </div>
          ))}
        </div>
      </div>

      <CTASection />
    </div>
  );
}
