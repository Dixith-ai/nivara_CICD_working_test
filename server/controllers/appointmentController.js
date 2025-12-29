import Appointment from '../models/Appointment.js';
import Kiosk from '../models/Kiosk.js';
import Doctor from '../models/Doctor.js';

export const getAppointments = async (req, res) => {
  try {
    const appointments = await Appointment.find({ userId: req.user._id })
      .populate('kioskId', 'name type address')
      .populate('doctorId', 'name specialization location rating')
      .sort({ scheduledAt: 1 })
      .select('-__v');
    res.json(appointments);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const getAppointment = async (req, res) => {
  try {
    const appointment = await Appointment.findOne({
      _id: req.params.id,
      userId: req.user._id
    })
      .populate('kioskId', 'name type address contact hours')
      .populate('doctorId', 'name specialization location rating');

    if (!appointment) {
      return res.status(404).json({ error: 'Appointment not found' });
    }

    res.json(appointment);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const createAppointment = async (req, res) => {
  try {
    const { kioskId, doctorId, scheduledAt, duration, reason, type, scanId } = req.body;

    if (!scheduledAt) {
      return res.status(400).json({ error: 'Scheduled time is required' });
    }

    const appointmentData = {
      userId: req.user._id,
      type: type || 'kiosk',
      scheduledAt: new Date(scheduledAt),
      duration: duration || 30,
      reason: reason || 'General consultation',
      scanId: scanId || undefined,
      status: 'scheduled'
    };

    // Handle kiosk appointments
    if (type === 'kiosk' || !type) {
      if (!kioskId) {
        return res.status(400).json({ error: 'Kiosk ID is required for kiosk appointments' });
      }
      const kiosk = await Kiosk.findById(kioskId);
      if (!kiosk) {
        return res.status(404).json({ error: 'Kiosk not found' });
      }
      appointmentData.kioskId = kioskId;
    }

    // Handle doctor appointments
    if (type === 'dermatologist' || type === 'consultation') {
      if (!doctorId) {
        return res.status(400).json({ error: 'Doctor ID is required for doctor appointments' });
      }
      const doctor = await Doctor.findById(doctorId);
      if (!doctor) {
        return res.status(404).json({ error: 'Doctor not found' });
      }
      appointmentData.doctorId = doctorId;
    }

    const appointment = await Appointment.create(appointmentData);

    const populatedAppointment = await Appointment.findById(appointment._id)
      .populate('kioskId', 'name type address')
      .populate('doctorId', 'name specialization location rating');

    res.status(201).json(populatedAppointment);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

export const updateAppointment = async (req, res) => {
  try {
    const appointment = await Appointment.findOneAndUpdate(
      { _id: req.params.id, userId: req.user._id },
      req.body,
      { new: true, runValidators: true }
    )
      .populate('kioskId', 'name type address')
      .populate('doctorId', 'name specialization location rating');

    if (!appointment) {
      return res.status(404).json({ error: 'Appointment not found' });
    }

    res.json(appointment);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

export const cancelAppointment = async (req, res) => {
  try {
    const appointment = await Appointment.findOneAndUpdate(
      { _id: req.params.id, userId: req.user._id },
      {
        status: 'cancelled',
        cancellation: {
          cancelledAt: new Date(),
          cancelledBy: 'user',
          reason: req.body.reason || 'User cancelled'
        }
      },
      { new: true }
    )
      .populate('kioskId', 'name type address')
      .populate('doctorId', 'name specialization location rating');

    if (!appointment) {
      return res.status(404).json({ error: 'Appointment not found' });
    }

    res.json(appointment);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

