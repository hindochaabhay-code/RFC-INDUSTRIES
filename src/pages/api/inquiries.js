import dbConnect from '../../utils/db';
import Inquiry from '../../models/Inquiry';

export default async function handler(req, res) {
  const { method } = req;

  await dbConnect();

  if (method === 'POST') {
    try {
      const inquiry = await Inquiry.create(req.body);
      res.status(201).json({ success: true, data: inquiry });
    } catch (error) {
      res.status(400).json({ success: false, error: error.message });
    }
  } else {
    res.status(400).json({ success: false, message: 'Method not supported' });
  }
}
