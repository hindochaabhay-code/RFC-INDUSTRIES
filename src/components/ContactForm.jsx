import { useState, useEffect } from 'react';

export default function ContactForm({ prefilledProduct = '' }) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: '',
    productId: prefilledProduct
  });

  const [status, setStatus] = useState({ type: '', message: '' });

  useEffect(() => {
    if (prefilledProduct) {
      setFormData(prev => ({ ...prev, productId: prefilledProduct }));
    }
  }, [prefilledProduct]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus({ type: 'loading', message: 'Sending inquiry...' });
    
    try {
      const res = await fetch('/api/inquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });
      const data = await res.json();
      if (data.success) {
        setStatus({ type: 'success', message: 'Thank you! Your inquiry has been sent successfully.' });
        setFormData({ name: '', email: '', phone: '', message: '', productId: '' });
      } else {
        setStatus({ type: 'error', message: data.error || 'Something went wrong.' });
      }
    } catch (err) {
      setStatus({ type: 'error', message: 'Failed to send inquiry. Please try again later.' });
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6 bg-white p-8 shadow-lg rounded-lg border border-gray-100 fade-in">
      {status.message && (
        <div className={`p-4 rounded-md ${status.type === 'success' ? 'bg-green-50 text-green-800' : status.type === 'error' ? 'bg-red-50 text-red-800' : 'bg-blue-50 text-blue-800'}`}>
          {status.message}
        </div>
      )}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label htmlFor="name" className="block text-sm font-medium text-gray-700">Full Name</label>
          <input type="text" name="name" id="name" required value={formData.name} onChange={handleChange} className="mt-1 block w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-md focus:ring-industrial-accent focus:border-industrial-accent sm:text-sm transition-colors" placeholder="John Doe" />
        </div>
        <div>
          <label htmlFor="email" className="block text-sm font-medium text-gray-700">Email Address</label>
          <input type="email" name="email" id="email" required value={formData.email} onChange={handleChange} className="mt-1 block w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-md focus:ring-industrial-accent focus:border-industrial-accent sm:text-sm transition-colors" placeholder="john@example.com" />
        </div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label htmlFor="phone" className="block text-sm font-medium text-gray-700">Phone Number</label>
          <input type="tel" name="phone" id="phone" required value={formData.phone} onChange={handleChange} className="mt-1 block w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-md focus:ring-industrial-accent focus:border-industrial-accent sm:text-sm transition-colors" placeholder="+1 (555) 000-0000" />
        </div>
        <div>
          <label htmlFor="productId" className="block text-sm font-medium text-gray-700">Subject / Product</label>
          <input type="text" name="productId" id="productId" value={formData.productId} onChange={handleChange} className="mt-1 block w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-md focus:ring-industrial-accent focus:border-industrial-accent sm:text-sm transition-colors" placeholder="General Inquiry" />
        </div>
      </div>
      <div>
        <label htmlFor="message" className="block text-sm font-medium text-gray-700">Message</label>
        <textarea name="message" id="message" rows="4" required value={formData.message} onChange={handleChange} className="mt-1 block w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-md focus:ring-industrial-accent focus:border-industrial-accent sm:text-sm transition-colors" placeholder="How can we help you?"></textarea>
      </div>
      <div>
        <button type="submit" disabled={status.type === 'loading'} className="w-full flex justify-center py-3 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-industrial-accent hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-industrial-accent transition-all duration-300 disabled:bg-red-400">
          {status.type === 'loading' ? 'Sending...' : 'Send Message'}
        </button>
      </div>
    </form>
  );
}
