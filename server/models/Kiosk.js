import mongoose from 'mongoose';

const kioskSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },
  type: {
    type: String,
    enum: ['Government Hospital', 'Private Hospital', 'Dermatology Clinic', 'Community Center', 'Pharmacy', 'Other'],
    required: true
  },
  address: {
    street: {
      type: String,
      required: true
    },
    city: {
      type: String,
      required: true
    },
    state: {
      type: String,
      required: true
    },
    zipCode: {
      type: String,
      required: true
    },
    country: {
      type: String,
      default: 'USA'
    },
    coordinates: {
      latitude: Number,
      longitude: Number
    }
  },
  contact: {
    phone: String,
    email: String,
    website: String
  },
  hours: {
    monday: { open: String, close: String, closed: { type: Boolean, default: false } },
    tuesday: { open: String, close: String, closed: { type: Boolean, default: false } },
    wednesday: { open: String, close: String, closed: { type: Boolean, default: false } },
    thursday: { open: String, close: String, closed: { type: Boolean, default: false } },
    friday: { open: String, close: String, closed: { type: Boolean, default: false } },
    saturday: { open: String, close: String, closed: { type: Boolean, default: false } },
    sunday: { open: String, close: String, closed: { type: Boolean, default: false } }
  },
  services: [{
    type: String
  }],
  isActive: {
    type: Boolean,
    default: true
  },
  description: String,
  images: [String]
}, {
  timestamps: true
});

// Indexes
kioskSchema.index({ 'address.city': 1, 'address.state': 1 });
kioskSchema.index({ 'address.coordinates.latitude': 1, 'address.coordinates.longitude': 1 });
kioskSchema.index({ type: 1, isActive: 1 });
kioskSchema.index({ name: 'text', 'address.street': 'text', 'address.city': 'text' });

const Kiosk = mongoose.model('Kiosk', kioskSchema, 'kiosks');

export default Kiosk;


