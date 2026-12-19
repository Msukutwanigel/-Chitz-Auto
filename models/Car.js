const mongoose = require('mongoose');

const carSchema = new mongoose.Schema({
  make: { type: String, required: true },
  model: { type: String, required: true },
  year: { type: Number },
  rentPrice: { type: Number, required: true },
  salePrice: { type: Number },
  price: { type: Number }, // kept for backward compatibility with old cars
  description: { type: String },
  imageUrl: { type: String, default: "https://images.unsplash.com/photo-1494976388531-d1058494cdd8?q=80&w=1000&auto=format&fit=crop" },
  isAvailable: { type: Boolean, default: true },
  isForSale: { type: Boolean, default: false }
}, { timestamps: true });

module.exports = mongoose.model('Car', carSchema);