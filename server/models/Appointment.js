import mongoose from 'mongoose';

const appointmentSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  type: {
    type: String,
    enum: ['kiosk', 'dermatologist', 'consultation'],
    required: true
  },
  kioskId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Kiosk',
    required: function() {
      return this.type === 'kiosk';
    }
  },
  doctorId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Doctor',
    required: function() {
      return this.type === 'dermatologist' || this.type === 'consultation';
    }
  },
  scheduledAt: {
    type: Date,
    required: true
  },
  duration: {
    type: Number, // in minutes
    default: 30
  },
  status: {
    type: String,
    enum: ['scheduled', 'confirmed', 'in-progress', 'completed', 'cancelled', 'no-show'],
    default: 'scheduled'
  },
  reason: String,
  notes: String,
  scanId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Scan'
  },
  reminders: [{
    sentAt: Date,
    type: {
      type: String,
      enum: ['email', 'sms', 'push']
    }
  }],
  cancellation: {
    cancelledAt: Date,
    cancelledBy: {
      type: String,
      enum: ['user', 'admin', 'system']
    },
    reason: String
  }
}, {
  timestamps: true
});

// Indexes
appointmentSchema.index({ userId: 1, scheduledAt: -1 });
appointmentSchema.index({ kioskId: 1, scheduledAt: 1 });
appointmentSchema.index({ doctorId: 1, scheduledAt: 1 });
appointmentSchema.index({ status: 1, scheduledAt: 1 });
appointmentSchema.index({ scheduledAt: 1 });

const Appointment = mongoose.model('Appointment', appointmentSchema, 'appointments');

export default Appointment;


