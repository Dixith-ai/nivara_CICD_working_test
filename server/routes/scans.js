import express from 'express';
import { createScan, getScans, getScan, getTrialCount, getImage } from '../controllers/scanController.js';
import { authenticate } from '../middleware/auth.js';
import { upload } from '../middleware/upload.js';

const router = express.Router();

router.use(authenticate); // All scan routes require authentication

router.post('/', upload.single('image'), createScan);
router.get('/', getScans);
router.get('/trials', getTrialCount);
router.get('/:id', getScan);
router.get('/image/:path(*)', getImage);

export default router;

