import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="bg-industrial-dark text-gray-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="col-span-1 md:col-span-1">
            <span className="text-2xl font-black text-white tracking-tighter">RFC <span className="text-industrial-accent">Industries</span></span>
            <p className="mt-4 text-sm text-gray-400">
              Manufacturer, Exporter & Supplier of Industrial Chemicals, Bromides and Fluorides.
            </p>
          </div>
          <div>
            <h3 className="text-sm font-semibold text-white tracking-wider uppercase">Quick Links</h3>
            <ul className="mt-4 space-y-2">
              <li><Link href="/about" className="text-sm hover:text-white transition-colors">Company Profile</Link></li>
              <li><Link href="/products" className="text-sm hover:text-white transition-colors">Our Products</Link></li>
              <li><Link href="/quality" className="text-sm hover:text-white transition-colors">Quality Control</Link></li>
              <li><Link href="/contact" className="text-sm hover:text-white transition-colors">Contact Us</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="text-sm font-semibold text-white tracking-wider uppercase">Contact Info</h3>
            <ul className="mt-4 space-y-2 text-sm">
              <li>📍 Plot No. 830/18 & 19, Jhagadia, Bharuch - 393110, Gujarat, India</li>
              <li>📞 07971549356</li>
              <li>✉️ sales@rfcindustries.co.in</li>
            </ul>
          </div>
        </div>
        <div className="mt-8 border-t border-gray-700 pt-8 flex justify-between items-center text-sm text-gray-400">
          <p>&copy; {new Date().getFullYear()} RFC Industries. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
