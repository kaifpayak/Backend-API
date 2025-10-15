import { appointments } from '../data/mockData.js';

export const getAllAppointments = (req, res) => {
  try {
    res.status(200).json({ success: true, data: appointments });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const getAppointmentsByDoctor = (req, res) => {
  try {
    const { doctorId } = req.params;
    const doctorAppointments = appointments.filter(apt => apt.doctorId === doctorId);
    
    res.status(200).json({ success: true, data: doctorAppointments });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const getAppointmentsByDate = (req, res) => {
  try {
    const { date } = req.params;
    const dateAppointments = appointments.filter(apt => apt.date === date);
    
    res.status(200).json({ success: true, data: dateAppointments });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const getAppointmentsByDoctorAndDate = (req, res) => {
  try {
    const { doctorId, date } = req.params;
    const filteredAppointments = appointments.filter(
      apt => apt.doctorId === doctorId && apt.date === date
    );
    
    res.status(200).json({ success: true, data: filteredAppointments });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
