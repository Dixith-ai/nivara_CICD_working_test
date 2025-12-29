import express from 'express';
import { getAppointments, getAppointment, createAppointment, updateAppointment, cancelAppointment } from '../controllers/appointmentController.js';
import { authenticate } from '../middleware/auth.js';

const router = express.Router();

router.use(authenticate); // All appointment routes require authentication

router.get('/', getAppointments);
router.get('/:id', getAppointment);
router.post('/', createAppointment);
router.put('/:id', updateAppointment);
router.post('/:id/cancel', cancelAppointment);

export default router;


