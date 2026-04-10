import SEO from '../components/SEO';
import { useState } from 'react';
import ProductCard from '../components/ProductCard';
import CTASection from '../components/CTASection';

export default function Products({ initialProducts }) {
  const [filter, setFilter] = useState('All');
  
  const categories = ['All', ...new Set(initialProducts.map(p => p.category))];
  
  const filteredProducts = filter === 'All' 
    ? initialProducts 
    : initialProducts.filter(p => p.category === filter);

  return (
    <div className="bg-industrial-light min-h-screen">
      <SEO 
        title="Our Chemical Products | RFC Industries"
        description="Explore our comprehensive catalog of high-grade industrial chemicals, customized for diverse manufacturing needs."
      />

      <div className="bg-industrial-DEFAULT py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center fade-in">
          <h1 className="text-4xl font-extrabold text-white font-outfit">Product Catalog</h1>
          <p className="mt-4 text-xl text-gray-300 max-w-2xl mx-auto">
            Explore our comprehensive range of high-purity chemical derivatives.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Filter Section */}
        <div className="mb-10 flex flex-wrap gap-3 justify-center">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                filter === cat 
                  ? 'bg-industrial-accent text-white shadow-md' 
                  : 'bg-white text-gray-700 hover:bg-gray-100 border border-gray-200'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProducts.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
        
        {filteredProducts.length === 0 && (
          <div className="text-center py-20 text-gray-500">
            No products found for this category.
          </div>
        )}
      </div>

      <CTASection />
    </div>
  );
}

export async function getServerSideProps() {
  // Try fetching from internal API
  try {
    const res = await fetch(process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000/api/products');
    const json = await res.json();
    return {
      props: {
        initialProducts: json.data || []
      }
    };
  } catch (err) {
    // Fallback to static if SSR fetch fails
    const staticData = require('../data/products.json');
    return {
      props: {
        initialProducts: staticData
      }
    }
  }
}
