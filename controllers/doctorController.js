import {
  MOCK_DOCTORS,
  getDoctorById as findDoctorById
} from '../data/mockData.js';

export const getAllDoctors = (req, res) => {
  try {
    res.status(200).json({ 
      success: true, 
      count: MOCK_DOCTORS.length,
      data: MOCK_DOCTORS 
    });
  } catch (error) {
    console.error('Error fetching doctors:', error);
    res.status(500).json({ 
      success: false, 
      message: 'Internal server error while fetching doctors',
      error: process.env.NODE_ENV === 'development' ? error.message : undefined
    });
  }
};

export const getDoctorById = (req, res) => {
  try {
    const { id } = req.params;
    
    if (!id) {
      return res.status(400).json({ 
        success: false, 
        message: 'Doctor ID is required' 
      });
    }
    
    const doctor = findDoctorById(id);
    
    if (!doctor) {
      return res.status(404).json({ 
        success: false, 
        message: `Doctor with ID '${id}' not found` 
      });
    }
    
    res.status(200).json({ 
      success: true, 
      data: doctor 
    });
  } catch (error) {
    console.error('Error fetching doctor by ID:', error);
    res.status(500).json({ 
      success: false, 
      message: 'Internal server error while fetching doctor',
      error: process.env.NODE_ENV === 'development' ? error.message : undefined
    });
  }
};
