import Link from 'next/link';

export default function CTASection() {
  return (
    <section className="bg-industrial-DEFAULT py-16 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-r from-industrial-DEFAULT to-industrial-dark opacity-90 z-0"></div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
        <h2 className="text-3xl font-extrabold text-white sm:text-4xl mb-4">
          Ready to scale your industrial supply chain?
        </h2>
        <p className="text-xl text-gray-300 max-w-2xl mx-auto mb-8">
          Get in touch with our experts today to request a quote or discuss your specific chemical requirements.
        </p>
        <div className="flex justify-center space-x-4">
          <Link href="/contact" className="btn-primary">
            Request a Quote
          </Link>
          <Link href="/products" className="px-6 py-3 border border-gray-400 text-white hover:bg-white hover:text-industrial-dark font-semibold rounded shadow-sm transition-all duration-300">
            Browse Products
          </Link>
        </div>
      </div>
    </section>
  );
}
