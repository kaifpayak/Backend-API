import { doctors } from '../data/mockData.js';

export const getAllDoctors = (req, res) => {
  try {
    res.status(200).json({ success: true, data: doctors });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const getDoctorById = (req, res) => {
  try {
    const { id } = req.params;
    const doctor = doctors.find(doc => doc.id === id);
    
    if (!doctor) {
      return res.status(404).json({ success: false, message: 'Doctor not found' });
    }
    
    res.status(200).json({ success: true, data: doctor });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
