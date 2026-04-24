const mongoose = require('mongoose');

const registrationSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  category: {
    type: String,
    enum: ['3K', '5K', '10K'],
    required: true
  },
  paymentStatus: {
    type: String,
    enum: ['pending', 'paid'],
    default: 'paid'
  },
  bibNumber: {
    type: String,
    unique: true,
    sparse: true
  },
  tshirtSize: {
    type: String,
    enum: ['S', 'M', 'L', 'XL'],
    default: 'M'
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('Registration', registrationSchema);
