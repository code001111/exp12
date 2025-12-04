import React, { useState, useEffect } from 'react';
import './App.css';

const API_URL = process.env.NODE_ENV === 'production' ? '/api' : 'http://localhost:5000/api';

function App() {
  const [activeTab, setActiveTab] = useState('attendance');
  const [students, setStudents] = useState([]);
  const [attendance, setAttendance] = useState([]);
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  
  // Student form state
  const [newStudent, setNewStudent] = useState({ name: '', email: '', studentId: '' });
  
  // Attendance form state
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);
  const [attendanceFilter, setAttendanceFilter] = useState('');

  useEffect(() => {
    fetchStudents();
    fetchAttendance();
    fetchStats();
  }, []);

  const fetchStudents = async () => {
    try {
      const response = await fetch(`${API_URL}/students`);
      const data = await response.json();
      setStudents(data);
    } catch (error) {
      console.error('Error fetching students:', error);
    }
  };

  const fetchAttendance = async () => {
    try {
      const response = await fetch(`${API_URL}/attendance`);
      const data = await response.json();
      setAttendance(data);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching attendance:', error);
      setLoading(false);
    }
  };

  const fetchStats = async () => {
    try {
      const response = await fetch(`${API_URL}/attendance/stats`);
      const data = await response.json();
      setStats(data);
    } catch (error) {
      console.error('Error fetching stats:', error);
    }
  };

  const addStudent = async (e) => {
    e.preventDefault();
    if (!newStudent.name.trim() || !newStudent.email.trim() || !newStudent.studentId.trim()) return;

    try {
      const response = await fetch(`${API_URL}/students`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(newStudent),
      });
      const student = await response.json();
      setStudents([...students, student]);
      setNewStudent({ name: '', email: '', studentId: '' });
    } catch (error) {
      console.error('Error adding student:', error);
    }
  };

  const deleteStudent = async (id) => {
    try {
      await fetch(`${API_URL}/students/${id}`, {
        method: 'DELETE',
      });
      setStudents(students.filter(s => s.id !== id));
      fetchAttendance(); // Refresh attendance as related records are deleted
    } catch (error) {
      console.error('Error deleting student:', error);
    }
  };

  const markAttendance = async (studentId, status) => {
    try {
      const timeIn = status === 'present' || status === 'late' ? 
        new Date().toLocaleTimeString('en-US', { hour12: false, hour: '2-digit', minute: '2-digit' }) : null;
      
      const response = await fetch(`${API_URL}/attendance`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          studentId,
          date: selectedDate,
          status,
          timeIn
        }),
      });
      
      if (response.ok) {
        fetchAttendance();
        fetchStats();
      } else {
        const error = await response.json();
        alert(error.message);
      }
    } catch (error) {
      console.error('Error marking attendance:', error);
    }
  };

  const updateAttendance = async (id, status) => {
    try {
      const response = await fetch(`${API_URL}/attendance/${id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ status }),
      });
      
      if (response.ok) {
        fetchAttendance();
        fetchStats();
      }
    } catch (error) {
      console.error('Error updating attendance:', error);
    }
  };

  const deleteAttendance = async (id) => {
    try {
      await fetch(`${API_URL}/attendance/${id}`, {
        method: 'DELETE',
      });
      fetchAttendance();
      fetchStats();
    } catch (error) {
      console.error('Error deleting attendance:', error);
    }
  };

  const filteredAttendance = attendanceFilter ? 
    attendance.filter(record => 
      record.studentName.toLowerCase().includes(attendanceFilter.toLowerCase()) ||
      record.date === attendanceFilter ||
      record.status.toLowerCase().includes(attendanceFilter.toLowerCase())
    ) : attendance;

  if (loading) {
    return <div className="App">Loading...</div>;
  }

  return (
    <div className="App">
      <header className="App-header">
        <h1>Attendance Management System</h1>
        <p>Track student attendance efficiently</p>
      </header>
      
      <nav className="tab-navigation">
        <button 
          className={`tab-button ${activeTab === 'attendance' ? 'active' : ''}`}
          onClick={() => setActiveTab('attendance')}
        >
          Mark Attendance
        </button>
        <button 
          className={`tab-button ${activeTab === 'records' ? 'active' : ''}`}
          onClick={() => setActiveTab('records')}
        >
          View Records
        </button>
        <button 
          className={`tab-button ${activeTab === 'students' ? 'active' : ''}`}
          onClick={() => setActiveTab('students')}
        >
          Manage Students
        </button>
        <button 
          className={`tab-button ${activeTab === 'reports' ? 'active' : ''}`}
          onClick={() => setActiveTab('reports')}
        >
          Reports
        </button>
      </nav>
      
      <main className="main-content">
        {activeTab === 'attendance' && (
          <div className="attendance-tab">
            <div className="date-selector">
              <label htmlFor="attendance-date">Select Date:</label>
              <input
                id="attendance-date"
                type="date"
                value={selectedDate}
                onChange={(e) => setSelectedDate(e.target.value)}
                className="date-input"
              />
            </div>
            
            <div className="students-grid">
              {students.map(student => {
                const todayAttendance = attendance.find(a => 
                  a.studentId === student.id && a.date === selectedDate
                );
                
                return (
                  <div key={student.id} className="student-card">
                    <div className="student-info">
                      <h3>{student.name}</h3>
                      <p>{student.studentId}</p>
                      <p className="email">{student.email}</p>
                    </div>
                    
                    {todayAttendance ? (
                      <div className="attendance-status">
                        <span className={`status-badge ${todayAttendance.status}`}>
                          {todayAttendance.status.toUpperCase()}
                        </span>
                        {todayAttendance.timeIn && (
                          <p className="time-info">In: {todayAttendance.timeIn}</p>
                        )}
                        <div className="attendance-actions">
                          <button 
                            onClick={() => updateAttendance(todayAttendance.id, 'present')}
                            className="btn-present"
                            disabled={todayAttendance.status === 'present'}
                          >
                            Present
                          </button>
                          <button 
                            onClick={() => updateAttendance(todayAttendance.id, 'absent')}
                            className="btn-absent"
                            disabled={todayAttendance.status === 'absent'}
                          >
                            Absent
                          </button>
                          <button 
                            onClick={() => updateAttendance(todayAttendance.id, 'late')}
                            className="btn-late"
                            disabled={todayAttendance.status === 'late'}
                          >
                            Late
                          </button>
                        </div>
                      </div>
                    ) : (
                      <div className="attendance-actions">
                        <button 
                          onClick={() => markAttendance(student.id, 'present')}
                          className="btn-present"
                        >
                          Mark Present
                        </button>
                        <button 
                          onClick={() => markAttendance(student.id, 'absent')}
                          className="btn-absent"
                        >
                          Mark Absent
                        </button>
                        <button 
                          onClick={() => markAttendance(student.id, 'late')}
                          className="btn-late"
                        >
                          Mark Late
                        </button>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {activeTab === 'records' && (
          <div className="records-tab">
            <div className="filter-section">
              <input
                type="text"
                placeholder="Search by name, date, or status..."
                value={attendanceFilter}
                onChange={(e) => setAttendanceFilter(e.target.value)}
                className="filter-input"
              />
            </div>
            
            <div className="records-table">
              <table>
                <thead>
                  <tr>
                    <th>Student</th>
                    <th>Date</th>
                    <th>Status</th>
                    <th>Time In</th>
                    <th>Time Out</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredAttendance.map(record => (
                    <tr key={record.id}>
                      <td>
                        <div>
                          <strong>{record.studentName}</strong>
                          <br />
                          <small>{record.studentEmail}</small>
                        </div>
                      </td>
                      <td>{record.date}</td>
                      <td>
                        <span className={`status-badge ${record.status}`}>
                          {record.status}
                        </span>
                      </td>
                      <td>{record.timeIn || '-'}</td>
                      <td>{record.timeOut || '-'}</td>
                      <td>
                        <button 
                          onClick={() => deleteAttendance(record.id)}
                          className="delete-btn"
                        >
                          Delete
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {activeTab === 'students' && (
          <div className="students-tab">
            <form onSubmit={addStudent} className="student-form">
              <h2>Add New Student</h2>
              <input
                type="text"
                placeholder="Student name..."
                value={newStudent.name}
                onChange={(e) => setNewStudent({ ...newStudent, name: e.target.value })}
                className="form-input"
                required
              />
              <input
                type="email"
                placeholder="Email address..."
                value={newStudent.email}
                onChange={(e) => setNewStudent({ ...newStudent, email: e.target.value })}
                className="form-input"
                required
              />
              <input
                type="text"
                placeholder="Student ID..."
                value={newStudent.studentId}
                onChange={(e) => setNewStudent({ ...newStudent, studentId: e.target.value })}
                className="form-input"
                required
              />
              <button type="submit" className="add-button">Add Student</button>
            </form>

            <div className="students-list">
              <h2>Students ({students.length})</h2>
              {students.map(student => (
                <div key={student.id} className="student-item">
                  <div className="student-details">
                    <h3>{student.name}</h3>
                    <p>ID: {student.studentId}</p>
                    <p>Email: {student.email}</p>
                  </div>
                  <button 
                    onClick={() => deleteStudent(student.id)}
                    className="delete-button"
                  >
                    Delete
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'reports' && (
          <div className="reports-tab">
            <h2>Attendance Statistics</h2>
            {stats && (
              <div className="stats-grid">
                <div className="stat-card">
                  <h3>Total Records</h3>
                  <p className="stat-number">{stats.total}</p>
                </div>
                <div className="stat-card">
                  <h3>Present</h3>
                  <p className="stat-number present">{stats.present}</p>
                </div>
                <div className="stat-card">
                  <h3>Absent</h3>
                  <p className="stat-number absent">{stats.absent}</p>
                </div>
                <div className="stat-card">
                  <h3>Late</h3>
                  <p className="stat-number late">{stats.late}</p>
                </div>
                <div className="stat-card">
                  <h3>Attendance Rate</h3>
                  <p className="stat-number rate">{stats.attendanceRate}%</p>
                </div>
              </div>
            )}
          </div>
        )}
      </main>
    </div>
  );
}

export default App;
