import express from 'express';
import { getDoctors, getDoctor, createDoctor, updateDoctor, deleteDoctor } from '../controllers/doctorController.js';
import { authenticate } from '../middleware/auth.js';

const router = express.Router();

// Public routes - anyone can view doctors
router.get('/', getDoctors);
router.get('/:id', getDoctor);

// Protected routes - require authentication (for admin operations)
router.use(authenticate);
router.post('/', createDoctor);
router.put('/:id', updateDoctor);
router.delete('/:id', deleteDoctor);

export default router;


