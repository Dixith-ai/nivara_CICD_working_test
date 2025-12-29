import express from 'express';
import { getKiosks, getKiosk } from '../controllers/kioskController.js';

const router = express.Router();

// Public routes - no authentication required
router.get('/', getKiosks);
router.get('/:id', getKiosk);

export default router;


