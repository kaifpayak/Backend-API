import {
  MOCK_APPOINTMENTS,
  getAppointmentsByDoctor,
  getAppointmentsByDoctorAndDate,
  getAppointmentsByDoctorAndDateRange,
  getAppointmentsByDate,
  getPatientById,
  getDoctorById
} from '../data/mockData.js';

export const getAllAppointments = (req, res) => {
  try {
    // Optionally add patient and doctor details to each appointment
    const appointmentsWithDetails = MOCK_APPOINTMENTS.map(apt => ({
      ...apt,
      patient: getPatientById(apt.patientId),
      doctor: getDoctorById(apt.doctorId)
    }));
    
    res.status(200).json({ 
      success: true, 
      count: appointmentsWithDetails.length,
      data: appointmentsWithDetails 
    });
  } catch (error) {
    console.error('Error fetching appointments:', error);
    res.status(500).json({ 
      success: false, 
      message: 'Internal server error while fetching appointments',
      error: process.env.NODE_ENV === 'development' ? error.message : undefined
    });
  }
};

export const getAppointmentsByDoctorController = (req, res) => {
  try {
    const { doctorId } = req.params;
    
    if (!doctorId) {
      return res.status(400).json({ 
        success: false, 
        message: 'Doctor ID is required' 
      });
    }
    
    // Verify doctor exists
    const doctor = getDoctorById(doctorId);
    if (!doctor) {
      return res.status(404).json({ 
        success: false, 
        message: `Doctor with ID '${doctorId}' not found` 
      });
    }
    
    const appointments = getAppointmentsByDoctor(doctorId).map(apt => ({
      ...apt,
      patient: getPatientById(apt.patientId),
      doctor: doctor
    }));
    
    res.status(200).json({ 
      success: true, 
      count: appointments.length,
      doctorId: doctorId,
      data: appointments 
    });
  } catch (error) {
    console.error('Error fetching appointments by doctor:', error);
    res.status(500).json({ 
      success: false, 
      message: 'Internal server error while fetching appointments',
      error: process.env.NODE_ENV === 'development' ? error.message : undefined
    });
  }
};

export const getAppointmentsByDoctorAndDateController = (req, res) => {
  try {
    const { doctorId, date } = req.params;
    
    if (!doctorId || !date) {
      return res.status(400).json({ 
        success: false, 
        message: 'Doctor ID and date are required' 
      });
    }
    
    // Validate date format
    const parsedDate = new Date(date);
    if (isNaN(parsedDate.getTime())) {
      return res.status(400).json({ 
        success: false, 
        message: 'Invalid date format. Use YYYY-MM-DD' 
      });
    }
    
    // Verify doctor exists
    const doctor = getDoctorById(doctorId);
    if (!doctor) {
      return res.status(404).json({ 
        success: false, 
        message: `Doctor with ID '${doctorId}' not found` 
      });
    }
    
    const appointments = getAppointmentsByDoctorAndDate(doctorId, date).map(apt => ({
      ...apt,
      patient: getPatientById(apt.patientId),
      doctor: doctor
    }));
    
    res.status(200).json({ 
      success: true, 
      count: appointments.length,
      doctorId: doctorId,
      date: date,
      data: appointments 
    });
  } catch (error) {
    console.error('Error fetching appointments by doctor and date:', error);
    res.status(500).json({ 
      success: false, 
      message: 'Internal server error while fetching appointments',
      error: process.env.NODE_ENV === 'development' ? error.message : undefined
    });
  }
};

export const getAppointmentsByDateController = (req, res) => {
  try {
    const { date } = req.params;
    
    if (!date) {
      return res.status(400).json({ 
        success: false, 
        message: 'Date is required' 
      });
    }
    
    // Validate date format
    const parsedDate = new Date(date);
    if (isNaN(parsedDate.getTime())) {
      return res.status(400).json({ 
        success: false, 
        message: 'Invalid date format. Use YYYY-MM-DD' 
      });
    }
    
    const appointments = getAppointmentsByDate(date).map(apt => ({
      ...apt,
      patient: getPatientById(apt.patientId),
      doctor: getDoctorById(apt.doctorId)
    }));
    
    res.status(200).json({ 
      success: true, 
      count: appointments.length,
      date: date,
      data: appointments 
    });
  } catch (error) {
    console.error('Error fetching appointments by date:', error);
    res.status(500).json({ 
      success: false, 
      message: 'Internal server error while fetching appointments',
      error: process.env.NODE_ENV === 'development' ? error.message : undefined
    });
  }
};

export const getAppointmentsByDoctorAndDateRangeController = (req, res) => {
  try {
    const { doctorId } = req.params;
    const { from, to } = req.query;
    
    if (!doctorId || !from || !to) {
      return res.status(400).json({ 
        success: false, 
        message: 'Doctor ID, from date, and to date are required' 
      });
    }
    
    // Validate dates
    const fromDate = new Date(from);
    const toDate = new Date(to);
    
    if (isNaN(fromDate.getTime()) || isNaN(toDate.getTime())) {
      return res.status(400).json({ 
        success: false, 
        message: 'Invalid date format. Use YYYY-MM-DD for both dates' 
      });
    }
    
    if (fromDate > toDate) {
      return res.status(400).json({ 
        success: false, 
        message: 'From date must be earlier than or equal to to date' 
      });
    }
    
    // Verify doctor exists
    const doctor = getDoctorById(doctorId);
    if (!doctor) {
      return res.status(404).json({ 
        success: false, 
        message: `Doctor with ID '${doctorId}' not found` 
      });
    }
    
    const appointments = getAppointmentsByDoctorAndDateRange(doctorId, fromDate, toDate).map(apt => ({
      ...apt,
      patient: getPatientById(apt.patientId),
      doctor: doctor
    }));
    
    res.status(200).json({ 
      success: true, 
      count: appointments.length,
      doctorId: doctorId,
      dateRange: { from, to },
      data: appointments 
    });
  } catch (error) {
    console.error('Error fetching appointments by doctor and date range:', error);
    res.status(500).json({ 
      success: false, 
      message: 'Internal server error while fetching appointments',
      error: process.env.NODE_ENV === 'development' ? error.message : undefined
    });
  }
};
