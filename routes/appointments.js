import express from 'express';
import {
  getAllAppointments,
  getAppointmentsByDoctor,
  getAppointmentsByDate,
  getAppointmentsByDoctorAndDate,
} from '../controllers/appointmentController.js';

const router = express.Router();

router.get('/', getAllAppointments);
router.get('/doctor/:doctorId', getAppointmentsByDoctor);
router.get('/date/:date', getAppointmentsByDate);
router.get('/doctor/:doctorId/date/:date', getAppointmentsByDoctorAndDate);

export default router;
