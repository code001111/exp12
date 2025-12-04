const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// In-memory storage (replace with database in production)
let students = [
  { id: 1, name: 'John Doe', email: 'john.doe@example.com', studentId: 'STU001' },
  { id: 2, name: 'Jane Smith', email: 'jane.smith@example.com', studentId: 'STU002' },
  { id: 3, name: 'Mike Johnson', email: 'mike.johnson@example.com', studentId: 'STU003' }
];

let attendance = [
  { id: 1, studentId: 1, date: '2025-12-04', status: 'present', timeIn: '09:00', timeOut: '17:00' },
  { id: 2, studentId: 2, date: '2025-12-04', status: 'present', timeIn: '09:15', timeOut: '16:45' },
  { id: 3, studentId: 3, date: '2025-12-04', status: 'absent', timeIn: null, timeOut: null },
  { id: 4, studentId: 1, date: '2025-12-03', status: 'present', timeIn: '08:45', timeOut: '17:15' },
  { id: 5, studentId: 2, date: '2025-12-03', status: 'late', timeIn: '10:30', timeOut: '17:00' }
];

let nextStudentId = 4;
let nextAttendanceId = 6;

// Student Management API Routes
app.get('/api/students', (req, res) => {
  res.json(students);
});

app.get('/api/students/:id', (req, res) => {
  const student = students.find(s => s.id === parseInt(req.params.id));
  if (!student) {
    return res.status(404).json({ message: 'Student not found' });
  }
  res.json(student);
});

app.post('/api/students', (req, res) => {
  const { name, email, studentId } = req.body;
  if (!name || !email || !studentId) {
    return res.status(400).json({ message: 'Name, email, and student ID are required' });
  }
  
  const newStudent = {
    id: nextStudentId++,
    name,
    email,
    studentId
  };
  
  students.push(newStudent);
  res.status(201).json(newStudent);
});

app.put('/api/students/:id', (req, res) => {
  const studentIndex = students.findIndex(s => s.id === parseInt(req.params.id));
  if (studentIndex === -1) {
    return res.status(404).json({ message: 'Student not found' });
  }
  
  const { name, email, studentId } = req.body;
  students[studentIndex] = {
    ...students[studentIndex],
    ...(name !== undefined && { name }),
    ...(email !== undefined && { email }),
    ...(studentId !== undefined && { studentId })
  };
  
  res.json(students[studentIndex]);
});

app.delete('/api/students/:id', (req, res) => {
  const studentIndex = students.findIndex(s => s.id === parseInt(req.params.id));
  if (studentIndex === -1) {
    return res.status(404).json({ message: 'Student not found' });
  }
  
  // Also remove related attendance records
  attendance = attendance.filter(a => a.studentId !== parseInt(req.params.id));
  students.splice(studentIndex, 1);
  res.status(204).send();
});

// Attendance API Routes
app.get('/api/attendance', (req, res) => {
  const { date, studentId } = req.query;
  let filteredAttendance = attendance;
  
  if (date) {
    filteredAttendance = filteredAttendance.filter(a => a.date === date);
  }
  
  if (studentId) {
    filteredAttendance = filteredAttendance.filter(a => a.studentId === parseInt(studentId));
  }
  
  // Include student information
  const attendanceWithStudents = filteredAttendance.map(record => {
    const student = students.find(s => s.id === record.studentId);
    return {
      ...record,
      studentName: student ? student.name : 'Unknown',
      studentEmail: student ? student.email : 'Unknown'
    };
  });
  
  res.json(attendanceWithStudents);
});

app.post('/api/attendance', (req, res) => {
  const { studentId, date, status, timeIn, timeOut } = req.body;
  if (!studentId || !date || !status) {
    return res.status(400).json({ message: 'Student ID, date, and status are required' });
  }
  
  // Check if attendance already exists for this student and date
  const existingRecord = attendance.find(a => a.studentId === studentId && a.date === date);
  if (existingRecord) {
    return res.status(400).json({ message: 'Attendance record already exists for this date' });
  }
  
  const newAttendance = {
    id: nextAttendanceId++,
    studentId: parseInt(studentId),
    date,
    status,
    timeIn: timeIn || null,
    timeOut: timeOut || null
  };
  
  attendance.push(newAttendance);
  
  // Include student information in response
  const student = students.find(s => s.id === parseInt(studentId));
  const response = {
    ...newAttendance,
    studentName: student ? student.name : 'Unknown',
    studentEmail: student ? student.email : 'Unknown'
  };
  
  res.status(201).json(response);
});

app.put('/api/attendance/:id', (req, res) => {
  const attendanceIndex = attendance.findIndex(a => a.id === parseInt(req.params.id));
  if (attendanceIndex === -1) {
    return res.status(404).json({ message: 'Attendance record not found' });
  }
  
  const { status, timeIn, timeOut } = req.body;
  attendance[attendanceIndex] = {
    ...attendance[attendanceIndex],
    ...(status !== undefined && { status }),
    ...(timeIn !== undefined && { timeIn }),
    ...(timeOut !== undefined && { timeOut })
  };
  
  // Include student information in response
  const student = students.find(s => s.id === attendance[attendanceIndex].studentId);
  const response = {
    ...attendance[attendanceIndex],
    studentName: student ? student.name : 'Unknown',
    studentEmail: student ? student.email : 'Unknown'
  };
  
  res.json(response);
});

app.delete('/api/attendance/:id', (req, res) => {
  const attendanceIndex = attendance.findIndex(a => a.id === parseInt(req.params.id));
  if (attendanceIndex === -1) {
    return res.status(404).json({ message: 'Attendance record not found' });
  }
  
  attendance.splice(attendanceIndex, 1);
  res.status(204).send();
});

// Attendance Statistics API
app.get('/api/attendance/stats', (req, res) => {
  const { studentId, startDate, endDate } = req.query;
  let filteredAttendance = attendance;
  
  if (studentId) {
    filteredAttendance = filteredAttendance.filter(a => a.studentId === parseInt(studentId));
  }
  
  if (startDate && endDate) {
    filteredAttendance = filteredAttendance.filter(a => a.date >= startDate && a.date <= endDate);
  }
  
  const stats = {
    total: filteredAttendance.length,
    present: filteredAttendance.filter(a => a.status === 'present').length,
    absent: filteredAttendance.filter(a => a.status === 'absent').length,
    late: filteredAttendance.filter(a => a.status === 'late').length,
    attendanceRate: filteredAttendance.length > 0 ? 
      Math.round((filteredAttendance.filter(a => a.status === 'present' || a.status === 'late').length / filteredAttendance.length) * 100) : 0
  };
  
  res.json(stats);
});

// Serve static files from React app in production
if (process.env.NODE_ENV === 'production') {
  app.use(express.static(path.join(__dirname, 'client/build')));
  
  app.get('*', (req, res) => {
    res.sendFile(path.join(__dirname, 'client/build', 'index.html'));
  });
}

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});