import SEO from '../components/SEO';
import CTASection from '../components/CTASection';

export default function About() {
  return (
    <div className="bg-white">
      <SEO 
        title="About Us | RFC Industries - Chemical Experts"
        description="Learn about RFC Industries, our history, mission, and commitment to delivering the highest quality industrial chemicals globally."
      />

      <div className="bg-industrial-DEFAULT py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center fade-in">
          <h1 className="text-4xl font-extrabold text-white font-outfit">Company Profile</h1>
          <p className="mt-4 text-xl text-gray-300 max-w-2xl mx-auto">
            A trusted name in Industrial Chemicals manufacturing and distribution.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="lg:grid lg:grid-cols-2 lg:gap-16 items-center">
          <div className="mb-10 lg:mb-0">
            <div className="bg-gray-200 rounded-lg h-96 w-full flex items-center justify-center text-gray-400 font-medium hover:scale-[1.02] transform transition-transform duration-500 shadow-xl">
              Factory & Office Image
            </div>
          </div>
          <div className="space-y-6 text-gray-600 text-lg">
            <h2 className="text-3xl font-extrabold text-gray-900 font-outfit mb-4">About RFC Industries</h2>
            <p>
              We have captured a wide share in the market as a trusted manufacturer, exporter, importer, and supplier of a wide range of Industrial Chemicals. 
            </p>
            <p>
              Our <strong>SPECIALITY CHEMICALS</strong> include Acids, Solvents, Organics, Inorganics, and Fine Chemicals that meet specific requirements of our clients in diverse industrial sectors. 
            </p>
            <p>
              Including Potassium Bromide, Sodium Bromide, Calcium Bromide, Zinc Bromide, Hydrogen Bromide, Ammonium Bromide, Potassium Fluoride, Sodium Fluoride, Calcium Fluoride, and many more, our product range finds numerous applications globally.
            </p>
            
            <div className="pt-6 border-t border-gray-200 mt-8">
              <h3 className="text-xl font-bold text-gray-900 mb-4">Our Mission</h3>
              <p>To provide high-quality chemical solutions consistently while ensuring environmental safety and customer satisfaction.</p>
            </div>
          </div>
        </div>
      </div>

      <CTASection />
    </div>
  );
}
