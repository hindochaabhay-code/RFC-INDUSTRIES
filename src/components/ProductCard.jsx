import Link from 'next/link';

export default function ProductCard({ product }) {
  return (
    <div className="card fade-in flex flex-col h-full bg-white group">
      <div className="bg-gray-100 h-48 w-full flex items-center justify-center overflow-hidden">
        {/* Placeholder for actual image. You could use next/image here */}
        <div className="text-gray-400 font-medium bg-gray-200 w-full h-full flex items-center justify-center transform group-hover:scale-105 transition-transform duration-500">
          Industrial Grade Quality
        </div>
      </div>
      <div className="p-6 flex flex-col flex-grow">
        <span className="text-xs font-semibold text-industrial-accent uppercase tracking-wider mb-2">{product.category}</span>
        <h3 className="text-xl font-bold text-gray-900 mb-2">{product.name}</h3>
        <p className="text-gray-600 text-sm mb-6 flex-grow">{product.description}</p>
        <div className="flex space-x-3 mt-auto">
          <Link href={`/product/${product.id}`} className="text-sm font-medium text-industrial-accent hover:text-red-700 transition-colors">
            View Details &rarr;
          </Link>
          <Link href={`/contact?product=${product.id}`} className="text-sm font-medium text-gray-600 hover:text-industrial-dark transition-colors ml-auto">
            Send Inquiry
          </Link>
        </div>
      </div>
    </div>
  );
}
