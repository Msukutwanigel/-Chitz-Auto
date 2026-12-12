const mongoose = require('mongoose');

const requestSchema = new mongoose.Schema({
  carId: String,
  carName: String,
  userId: String,
  userName: String,
  action: String,
  credentials: {
    idNumber: String,
    licenseNumber: String,
    address: String,
    phone: String,
    date: String
  },
  status: { type: String, default: 'Pending' }
}, { timestamps: true });

module.exports = mongoose.model('Request', requestSchema);