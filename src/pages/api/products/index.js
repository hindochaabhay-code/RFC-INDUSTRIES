import dbConnect from '../../../utils/db';
import Product from '../../../models/Product';
import staticProducts from '../../../data/products.json';

/**
 * Handle API Requests for Products (/api/products)
 * 
 * This REST endpoint provides the list of all products.
 * It is built with resilience in mind: it tries to fetch real data from MongoDB,
 * but gracefully falls back to a static JSON file if the database is unreachable or empty.
 * 
 * @param {import('next').NextApiRequest} req - The Next.js API request object
 * @param {import('next').NextApiResponse} res - The Next.js API response object
 */
export default async function handler(req, res) {
  const { method } = req;

  // Let's try to connect to the DB, but fallback to static data if it fails
  let isDbConnected = false;
  try {
    await dbConnect();
    isDbConnected = true;
  } catch (err) {
    console.warn('Database connection failed, falling back to static data');
  }

  if (method === 'GET') {
    try {
      if (isDbConnected) {
        const products = await Product.find({});
        // If DB is empty, maybe return static data as a seed?
        if (products.length === 0) {
          return res.status(200).json({ success: true, data: staticProducts });
        }
        return res.status(200).json({ success: true, data: products });
      } else {
        return res.status(200).json({ success: true, data: staticProducts });
      }
    } catch (error) {
      res.status(400).json({ success: false, error: error.message });
    }
  } else {
    res.status(400).json({ success: false, message: 'Method not supported' });
  }
}
