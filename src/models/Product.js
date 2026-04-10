import mongoose from 'mongoose';

const ProductSchema = new mongoose.Schema({
  id: { type: String, required: true, unique: true },
  name: { type: String, required: true },
  category: { type: String, required: true },
  description: { type: String, required: true },
  image: { type: String }
}, { timestamps: true });

export default mongoose.models.Product || mongoose.model('Product', ProductSchema);
