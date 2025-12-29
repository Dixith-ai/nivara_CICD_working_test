import mongoose from 'mongoose';

const scanSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  imagePath: {
    type: String,
    required: true
  },
  imageOriginalName: {
    type: String,
    required: true
  },
  analysisResult: {
    predictions: [{
      condition: String,
      confidence: Number
    }],
    recommendations: [String],
    severity: {
      type: String,
      enum: ['low', 'medium', 'high']
    },
    timestamp: {
      type: Date,
      default: Date.now
    }
  },
  isTrial: {
    type: Boolean,
    default: false
  }
}, {
  timestamps: true
});

// Explicitly set collection name
const Scan = mongoose.model('Scan', scanSchema, 'scans');

export default Scan;

