export const doctors = [
  { id: "1", name: "Dr. Sarah Chen", specialty: "Cardiology", workingHours: "8 AM - 4 PM" },
  { id: "2", name: "Dr. Raj Patel", specialty: "Dermatology", workingHours: "10 AM - 6 PM" },
  { id: "3", name: "Dr. Emily Wong", specialty: "Neurology", workingHours: "9 AM - 5 PM" },
];

export const appointments = [
  { id: "a1", doctorId: "1", patientName: "John Doe", type: "Checkup", date: "2025-10-14", startTime: "08:30", duration: 30 },
  { id: "a2", doctorId: "1", patientName: "Jane Smith", type: "Consultation", date: "2025-10-14", startTime: "10:00", duration: 60 },
  { id: "a3", doctorId: "2", patientName: "Michael Lee", type: "Follow-up", date: "2025-10-15", startTime: "09:00", duration: 30 },
  { id: "a4", doctorId: "1", patientName: "Maria Garcia", type: "Procedure", date: "2025-10-15", startTime: "09:00", duration: 90 },
  { id: "a5", doctorId: "1", patientName: "David Lee", type: "Checkup", date: "2025-10-15", startTime: "13:00", duration: 30 },
  { id: "a6", doctorId: "2", patientName: "Emily Davis", type: "Consultation", date: "2025-10-14", startTime: "11:30", duration: 60 },
  { id: "a7", doctorId: "3", patientName: "Matthew Clark", type: "Consultation", date: "2025-10-14", startTime: "09:00", duration: 60 },
  { id: "a8", doctorId: "3", patientName: "Amanda Lewis", type: "Checkup", date: "2025-10-14", startTime: "11:00", duration: 30 },
];
