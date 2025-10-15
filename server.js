import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import doctorRoutes from './routes/doctors.js';
import appointmentRoutes from './routes/appointments.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Routes
app.get('/', (req, res) => {
  res.json({ 
    message: 'Hospital Scheduling System API - Running Successfully',
    version: '1.0.0',
    endpoints: {
      doctors: '/api/doctors',
      appointments: '/api/appointments'
    }
  });
});

app.use('/api/doctors', doctorRoutes);
app.use('/api/appointments', appointmentRoutes);

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ 
    success: false, 
    message: 'Something went wrong!',
    error: process.env.NODE_ENV === 'development' ? err.message : undefined
  });
});

// 404 handler - Handle all unmatched routes (FIXED)
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: `Route '${req.method} ${req.originalUrl}' not found`,
    availableEndpoints: {
      doctors: '/api/doctors',
      appointments: '/api/appointments'
    }
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`🚀 Hospital Scheduler API running on port ${PORT}`);
  console.log(`📋 API Documentation: http://localhost:${PORT}`);
});
