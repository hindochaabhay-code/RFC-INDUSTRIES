import Head from 'next/head';
import Image from 'next/image';
import ContactForm from '../../components/ContactForm';
import Link from 'next/link';

export default function ProductDetail({ product }) {
  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <h1 className="text-2xl font-bold text-gray-700">Product not found.</h1>
        <Link href="/products" className="ml-4 text-industrial-accent underline">Return to products</Link>
      </div>
    );
  }

  return (
    <div className="bg-industrial-light min-h-screen py-12">
      <Head>
        <title>{product.name} | RFC Industries</title>
        <meta name="description" content={product.description} />
      </Head>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-xl shadow-lg overflow-hidden flex flex-col md:flex-row">
          <div className="md:w-1/2 bg-gray-100 p-12 flex items-center justify-center">
             <div className="w-full h-80 bg-gray-200 flex items-center justify-center text-gray-400 font-medium rounded shadow-inner">
               {product.name} Image
             </div>
          </div>
          <div className="md:w-1/2 p-8 md:p-12 border-l border-gray-100 flex flex-col justify-center">
            <span className="text-sm font-bold text-industrial-accent uppercase tracking-wider mb-2">
              {product.category}
            </span>
            <h1 className="text-4xl font-extrabold text-gray-900 mb-6 font-outfit">{product.name}</h1>
            <p className="text-lg text-gray-600 mb-8 leading-relaxed">
              {product.description}
            </p>
            <div className="border-t border-gray-200 pt-6">
              <h3 className="text-lg font-bold text-gray-900 mb-4">Product Specifications:</h3>
              <ul className="list-disc pl-5 space-y-2 text-gray-600">
                <li>Industrial Grade</li>
                <li>High Purity Levels</li>
                <li>Secure Packaging</li>
                <li>Global Shipping Available</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Inquiry Section */}
        <div className="mt-16 bg-white rounded-xl shadow-lg p-8 md:p-12 mb-12">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-8 font-outfit">Inquire About This Product</h2>
          <div className="max-w-3xl mx-auto">
             <ContactForm prefilledProduct={product.name} />
          </div>
        </div>
      </div>
    </div>
  );
}

export async function getServerSideProps(context) {
  const { id } = context.params;
  
  try {
    const res = await fetch(process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000/api/products');
    const json = await res.json();
    const product = json.data.find(p => p.id === id) || null;
    return { props: { product } };
  } catch (err) {
    const staticData = require('../../data/products.json');
    const product = staticData.find(p => p.id === id) || null;
    return { props: { product } };
  }
}
