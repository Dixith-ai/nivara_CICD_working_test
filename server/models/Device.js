import mongoose from 'mongoose';

const deviceSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  deviceId: {
    type: String,
    required: true,
    uppercase: true
  },
  deviceType: {
    type: String,
    enum: ['NIVARA Pro', 'NIVARA Basic', 'NIVARA Plus'],
    default: 'NIVARA Pro'
  },
  serialNumber: {
    type: String,
    sparse: true
  },
  activationDate: {
    type: Date,
    default: Date.now
  },
  warranty: {
    startDate: {
      type: Date,
      default: Date.now
    },
    endDate: {
      type: Date,
      required: true
    },
    status: {
      type: String,
      enum: ['active', 'expired', 'void'],
      default: 'active'
    }
  },
  status: {
    type: String,
    enum: ['active', 'inactive', 'suspended', 'replaced'],
    default: 'active'
  },
  lastSync: {
    type: Date
  },
  firmwareVersion: String,
  location: {
    latitude: Number,
    longitude: Number,
    address: String
  },
  metadata: {
    purchaseDate: Date,
    purchaseOrderId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Order'
    },
    notes: String
  }
}, {
  timestamps: true
});

// Indexes
deviceSchema.index({ userId: 1, status: 1 });
deviceSchema.index({ deviceId: 1 });
deviceSchema.index({ serialNumber: 1 });
deviceSchema.index({ 'warranty.endDate': 1, 'warranty.status': 1 });
deviceSchema.index({ lastSync: -1 });

const Device = mongoose.model('Device', deviceSchema, 'devices');

export default Device;

