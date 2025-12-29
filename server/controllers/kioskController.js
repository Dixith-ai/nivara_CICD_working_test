import Kiosk from '../models/Kiosk.js';

export const getKiosks = async (req, res) => {
  try {
    const { search, type, city, state } = req.query;
    const query = { isActive: true };

    // Search filter
    if (search) {
      query.$or = [
        { name: { $regex: search, $options: 'i' } },
        { 'address.street': { $regex: search, $options: 'i' } },
        { 'address.city': { $regex: search, $options: 'i' } }
      ];
    }

    // Type filter
    if (type) {
      query.type = type;
    }

    // Location filters
    if (city) {
      query['address.city'] = { $regex: city, $options: 'i' };
    }
    if (state) {
      query['address.state'] = state;
    }

    const kiosks = await Kiosk.find(query).sort({ name: 1 });
    res.json(kiosks);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const getKiosk = async (req, res) => {
  try {
    const kiosk = await Kiosk.findById(req.params.id);
    if (!kiosk) {
      return res.status(404).json({ error: 'Kiosk not found' });
    }
    res.json(kiosk);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};


