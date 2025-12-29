import Device from '../models/Device.js';
import Order from '../models/Order.js';

export const getDevices = async (req, res) => {
  try {
    const devices = await Device.find({ userId: req.user._id })
      .sort({ activationDate: -1 })
      .select('-__v');
    res.json(devices);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const getDevice = async (req, res) => {
  try {
    const device = await Device.findOne({
      _id: req.params.id,
      userId: req.user._id
    });

    if (!device) {
      return res.status(404).json({ error: 'Device not found' });
    }

    res.json(device);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const linkDevice = async (req, res) => {
  try {
    const { deviceId, serialNumber } = req.body;

    if (!deviceId) {
      return res.status(400).json({ error: 'Device ID is required' });
    }

    // Check if device already linked
    const existingDevice = await Device.findOne({ deviceId: deviceId.toUpperCase() });
    if (existingDevice) {
      return res.status(400).json({ error: 'Device already linked to another account' });
    }

    // Check if user already has this device
    const userDevice = await Device.findOne({
      userId: req.user._id,
      deviceId: deviceId.toUpperCase()
    });
    if (userDevice) {
      return res.status(400).json({ error: 'Device already linked to your account' });
    }

    // Create device
    const device = await Device.create({
      userId: req.user._id,
      deviceId: deviceId.toUpperCase(),
      serialNumber: serialNumber || undefined,
      deviceType: 'NIVARA Pro', // Default, can be updated
      warranty: {
        startDate: new Date(),
        endDate: new Date(Date.now() + 365 * 24 * 60 * 60 * 1000), // 1 year
        status: 'active'
      },
      status: 'active',
      activationDate: new Date()
    });

    res.status(201).json(device);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

export const updateDevice = async (req, res) => {
  try {
    const device = await Device.findOneAndUpdate(
      { _id: req.params.id, userId: req.user._id },
      req.body,
      { new: true, runValidators: true }
    );

    if (!device) {
      return res.status(404).json({ error: 'Device not found' });
    }

    res.json(device);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};


