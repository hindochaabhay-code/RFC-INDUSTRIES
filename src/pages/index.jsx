import SEO from '../components/SEO';
import Link from 'next/link';
import CTASection from '../components/CTASection';
import staticProducts from '../data/products.json';

/**
 * Default Home Page Route (/)
 * 
 * This page serves as the entry point for the application.
 * It features a hero section, company highlights, and a product preview matrix.
 * 
 * @param {Object} props
 * @param {Array} props.topProducts - Array of product objects retrieved via getStaticProps
 */
export default function Home({ topProducts }) {
  return (
    <div>
      <SEO 
        title="RFC Industries | Leading Industrial Chemicals Manufacturer & Exporter"
        description="Top-tier manufacturer, supplier, and exporter of industrial chemicals based in India. Get high-quality chemical products for various industrial applications."
        structuredData={{
          "@context": "https://schema.org",
          "@type": "ChemicalBusiness",
          "name": "RFC Industries",
          "url": "https://rfc-industries-demo.vercel.app",
          "description": "Top-tier manufacturer, supplier, and exporter of industrial chemicals based in India."
        }}
      />

      {/* Hero Section */}
      <div className="relative bg-industrial-dark overflow-hidden min-h-[600px] flex items-center">
        <div className="absolute inset-0 bg-gradient-to-br from-industrial-DEFAULT to-industrial-dark"></div>
        {/* Abstract shapes or overlay would go here for dynamic design */}
        <div className="absolute inset-y-0 right-0 w-1/2 bg-[url('/images/placeholder.jpg')] bg-cover opacity-20 hidden lg:block"></div>
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 z-10 fade-in">
          <div className="lg:w-2/3">
            <h1 className="text-4xl tracking-tight font-extrabold text-white sm:text-5xl md:text-6xl font-outfit">
              <span className="block mb-2">Premium Quality</span>
              <span className="block text-industrial-accent">Industrial Chemicals</span>
            </h1>
            <p className="mt-6 text-xl text-gray-300 max-w-3xl">
              Trusted manufacturer, exporter, and supplier of Sodium Bromide, Calcium Bromide, and a wide array of specialized chemical derivatives for global industries.
            </p>
            <div className="mt-10 sm:flex sm:justify-start">
              <div className="rounded-md shadow">
                <Link href="/products" className="w-full flex items-center justify-center px-8 py-3 border border-transparent text-base font-medium rounded-md text-white bg-industrial-accent hover:bg-red-600 md:py-4 md:text-lg md:px-10 transition-colors">
                  Explore Products
                </Link>
              </div>
              <div className="mt-3 sm:mt-0 sm:ml-3">
                <Link href="/contact" className="w-full flex items-center justify-center px-8 py-3 border border-transparent text-base font-medium rounded-md text-industrial-dark bg-white hover:bg-gray-50 md:py-4 md:text-lg md:px-10 transition-colors">
                  Contact Sales
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Company Highlights */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="text-base text-industrial-accent font-semibold tracking-wide uppercase">Why Choose Us</h2>
            <p className="mt-2 text-3xl leading-8 font-extrabold tracking-tight text-gray-900 sm:text-4xl">
              Industry Leading Chemical Solutions
            </p>
          </div>

          <div className="mt-16">
            <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
              <div className="card p-8 border border-gray-100 hover:border-industrial-accent/30 text-center flex flex-col items-center">
                <div className="bg-red-100 p-4 rounded-full inline-block mb-4">
                  <span className="text-3xl">🔬</span>
                </div>
                <h3 className="text-xl font-bold mb-2">Pure Grade Chemicals</h3>
                <p className="text-gray-600">Manufacturing organic and inorganic compounds with the highest purity standards.</p>
              </div>
              <div className="card p-8 border border-gray-100 hover:border-industrial-accent/30 text-center flex flex-col items-center">
                <div className="bg-blue-100 p-4 rounded-full inline-block mb-4">
                  <span className="text-3xl">🌍</span>
                </div>
                <h3 className="text-xl font-bold mb-2">Global Export</h3>
                <p className="text-gray-600">Reliable logistics supplying our premium derivatives to clients worldwide.</p>
              </div>
              <div className="card p-8 border border-gray-100 hover:border-industrial-accent/30 text-center flex flex-col items-center">
                <div className="bg-green-100 p-4 rounded-full inline-block mb-4">
                  <span className="text-3xl">🏆</span>
                </div>
                <h3 className="text-xl font-bold mb-2">Certified Quality</h3>
                <p className="text-gray-600">ISO certified infrastructure guaranteeing consistency and safety.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Popular Products Preview */}
      <section className="py-20 bg-industrial-light">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-end mb-10">
            <div>
              <h2 className="text-3xl font-extrabold text-gray-900 font-outfit">Featured Products</h2>
              <p className="mt-2 text-gray-600">Discover our top industrial chemical compounds.</p>
            </div>
            <Link href="/products" className="text-industrial-accent hover:text-red-700 font-medium pb-1 hidden sm:block">
              View All Products &rarr;
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {topProducts.slice(0, 4).map(product => (
              <div key={product.id} className="bg-white rounded-lg shadow border border-gray-100 overflow-hidden hover:shadow-lg transition-transform hover:-translate-y-1">
                <div className="h-32 bg-gray-200 flex items-center justify-center text-gray-400 font-medium">Image</div>
                <div className="p-5">
                  <h3 className="font-bold text-lg mb-1">{product.name}</h3>
                  <p className="text-xs text-gray-500 uppercase tracking-wider mb-4">{product.category}</p>
                  <Link href={`/product/${product.id}`} className="text-sm font-medium text-industrial-accent hover:underline">
                    View Product
                  </Link>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-8 text-center sm:hidden">
            <Link href="/products" className="btn-outline inline-block">
              View All Products
            </Link>
          </div>
        </div>
      </section>

      <CTASection />

    </div>
  );
}

export async function getStaticProps() {
  // Using static JSON data for initial render speed
  return {
    props: {
      topProducts: staticProducts
    }
  }
}
