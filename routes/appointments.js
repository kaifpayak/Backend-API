import express from 'express';
import {
  getAllAppointments,
  getAppointmentsByDoctorController,
  getAppointmentsByDoctorAndDateController,
  getAppointmentsByDateController,
  getAppointmentsByDoctorAndDateRangeController,
} from '../controllers/appointmentController.js';

const router = express.Router();

// GET /api/appointments - Get all appointments
router.get('/', getAllAppointments);

// GET /api/appointments/doctor/:doctorId - Get appointments by doctor
router.get('/doctor/:doctorId', getAppointmentsByDoctorController);

// GET /api/appointments/date/:date - Get appointments by date
router.get('/date/:date', getAppointmentsByDateController);

// GET /api/appointments/doctor/:doctorId/date/:date - Get appointments by doctor and specific date
router.get('/doctor/:doctorId/date/:date', getAppointmentsByDoctorAndDateController);

// GET /api/appointments/doctor/:doctorId/range?from=YYYY-MM-DD&to=YYYY-MM-DD - Get appointments by doctor and date range
router.get('/doctor/:doctorId/range', getAppointmentsByDoctorAndDateRangeController);

export default router;
