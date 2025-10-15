import express from 'express';
import { 
  getAllDoctors, 
  getDoctorById 
} from '../controllers/doctorController.js';

const router = express.Router();

// GET /api/doctors - Get all doctors
router.get('/', getAllDoctors);

// GET /api/doctors/:id - Get doctor by ID
router.get('/:id', getDoctorById);

export default router;
