import mongoose from 'mongoose';

const doctorSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },
  email: {
    type: String,
    required: true,
    unique: true
  },
  phone: {
    type: String,
    required: true
  },
  specialization: {
    type: String,
    required: true,
    enum: ['Dermatology', 'General Dermatology', 'Pediatric Dermatology', 'Cosmetic Dermatology', 'Dermatopathology', 'Mohs Surgery']
  },
  qualifications: [{
    degree: String,
    institution: String,
    year: Number
  }],
  experience: {
    type: Number, // years of experience
    default: 0
  },
  bio: String,
  languages: [String],
  consultationFee: {
    type: Number,
    default: 0
  },
  availability: {
    monday: { available: Boolean, startTime: String, endTime: String },
    tuesday: { available: Boolean, startTime: String, endTime: String },
    wednesday: { available: Boolean, startTime: String, endTime: String },
    thursday: { available: Boolean, startTime: String, endTime: String },
    friday: { available: Boolean, startTime: String, endTime: String },
    saturday: { available: Boolean, startTime: String, endTime: String },
    sunday: { available: Boolean, startTime: String, endTime: String }
  },
  location: {
    clinic: String,
    address: {
      street: String,
      city: String,
      state: String,
      zipCode: String,
      country: String
    },
    coordinates: {
      latitude: Number,
      longitude: Number
    }
  },
  rating: {
    average: { type: Number, default: 0, min: 0, max: 5 },
    count: { type: Number, default: 0 }
  },
  isActive: {
    type: Boolean,
    default: true
  },
  profileImage: String,
  verified: {
    type: Boolean,
    default: false
  }
}, {
  timestamps: true
});

// Indexes
doctorSchema.index({ specialization: 1 });
doctorSchema.index({ isActive: 1 });
doctorSchema.index({ 'location.city': 1 });
doctorSchema.index({ rating: -1 });
doctorSchema.index({ name: 'text', specialization: 'text' }); // Text search

const Doctor = mongoose.model('Doctor', doctorSchema, 'doctors');

export default Doctor;


