import express from 'express';
import { getDevices, getDevice, linkDevice, updateDevice } from '../controllers/deviceController.js';
import { authenticate } from '../middleware/auth.js';

const router = express.Router();

router.use(authenticate); // All device routes require authentication

router.get('/', getDevices);
router.get('/:id', getDevice);
router.post('/', linkDevice);
router.put('/:id', updateDevice);

export default router;


