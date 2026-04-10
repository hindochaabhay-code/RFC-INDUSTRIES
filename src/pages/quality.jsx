import SEO from '../components/SEO';
import CTASection from '../components/CTASection';

export default function Quality() {
  return (
    <div className="bg-industrial-light min-h-screen">
      <SEO 
        title="Quality Assurance & Testing | RFC Industries"
        description="We adhere to strict quality control standards. Learn about our testing laboratories and compliance processes."
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
        <span className="text-industrial-accent font-semibold tracking-wider uppercase mb-2 block">Our Commitment</span>
        <h1 className="text-4xl md:text-5xl font-extrabold text-industrial-dark font-outfit mb-8">Uncompromising Quality</h1>
        <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed mb-16">
          Quality is not just a parameter but the core foundation of our manufacturing process. From raw material sourcing to final packaging, every batch undergoes rigorous testing.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-white p-10 rounded-xl shadow border-t-4 border-industrial-accent">
            <h3 className="text-2xl font-bold mb-4 font-outfit">ISO Certified</h3>
            <p className="text-gray-600">Our facilities operate under strict ISO 9001 guidelines to ensure global compliance and customer satisfaction.</p>
          </div>
          <div className="bg-white p-10 rounded-xl shadow border-t-4 border-blue-500">
            <h3 className="text-2xl font-bold mb-4 font-outfit">Lab Testing</h3>
            <p className="text-gray-600">Equipped with specialized instruments like GC, HPLC, and spectrophotometers for precision analysis.</p>
          </div>
          <div className="bg-white p-10 rounded-xl shadow border-t-4 border-green-500">
            <h3 className="text-2xl font-bold mb-4 font-outfit">Safety Std.</h3>
            <p className="text-gray-600">Strict adherence to environmental safety and occupational health standards in every production cycle.</p>
          </div>
        </div>
      </div>
      
      <CTASection />
    </div>
  );
}
