# Attendance Management System

A comprehensive attendance management system built with React.js frontend and Node.js Express backend. This application allows institutions to efficiently track and manage student attendance with real-time updates and detailed reporting.

## Features

- 👥 **Student Management**: Add, edit, and remove students with detailed information
- ✅ **Attendance Tracking**: Mark students as present, absent, or late with timestamps
- 📊 **Real-time Dashboard**: View attendance statistics and trends
- 📅 **Date-based Records**: Track attendance by specific dates
- 🔍 **Search & Filter**: Find specific attendance records quickly
- 📈 **Attendance Reports**: Generate comprehensive attendance statistics
- 📱 **Responsive Design**: Works seamlessly on desktop and mobile devices
- 🎨 **Modern UI**: Clean, intuitive interface with smooth animations

## Tech Stack

**Frontend:**
- React.js
- CSS3 with modern styling
- Fetch API for HTTP requests

**Backend:**
- Node.js
- Express.js
- CORS middleware
- Body-parser for JSON parsing

**Database:**
- In-memory storage with students and attendance records (for demo purposes)
- Can be easily replaced with MongoDB, PostgreSQL, MySQL, etc.

## Project Structure

```
attendance-management-system/
├── client/                 # React frontend
│   ├── public/
│   ├── src/
│   │   ├── App.js         # Main attendance management component
│   │   ├── App.css        # Comprehensive styling for all components
│   │   └── ...
│   └── package.json
├── server.js              # Express backend with attendance APIs
├── package.json           # Backend dependencies
└── README.md
```

## Application Tabs

The application features four main tabs:

1. **Mark Attendance**: Daily attendance marking interface
2. **View Records**: Comprehensive attendance records with search/filter
3. **Manage Students**: Add, edit, and remove student information
4. **Reports**: Attendance statistics and analytics

## Getting Started

### Prerequisites

- Node.js (version 14 or higher)
- npm (Node Package Manager)

### Installation

1. **Install backend dependencies:**
   ```bash
   npm install
   ```

2. **Install frontend dependencies:**
   ```bash
   npm run install-client
   ```

3. **Start the development servers:**
   ```bash
   npm run dev
   ```

This command starts both the backend server (port 5000) and frontend development server (port 3000) concurrently.

### Alternative: Start servers separately

1. **Start the backend server:**
   ```bash
   npm run server
   ```
   Backend will be available at `http://localhost:5000`

2. **Start the frontend (in another terminal):**
   ```bash
   npm run client
   ```
   Frontend will be available at `http://localhost:3000`

## API Endpoints

### Student Management
- `GET /api/students` - Get all students
- `GET /api/students/:id` - Get a specific student
- `POST /api/students` - Create a new student
- `PUT /api/students/:id` - Update a student
- `DELETE /api/students/:id` - Delete a student

### Attendance Management
- `GET /api/attendance` - Get all attendance records (supports date and studentId filters)
- `POST /api/attendance` - Create a new attendance record
- `PUT /api/attendance/:id` - Update an attendance record
- `DELETE /api/attendance/:id` - Delete an attendance record
- `GET /api/attendance/stats` - Get attendance statistics

### Example API Usage

**Add a new student:**
```javascript
POST /api/students
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john.doe@example.com",
  "studentId": "STU001"
}
```

**Mark attendance:**
```javascript
POST /api/attendance
Content-Type: application/json

{
  "studentId": 1,
  "date": "2025-12-04",
  "status": "present",
  "timeIn": "09:00"
}
```

**Get attendance for a specific date:**
```javascript
GET /api/attendance?date=2025-12-04
```

**Get attendance statistics:**
```javascript
GET /api/attendance/stats
```

## Scripts

- `npm run dev` - Start both frontend and backend in development mode
- `npm run server` - Start only the backend server
- `npm run client` - Start only the frontend development server
- `npm run build` - Build the React app for production
- `npm start` - Start the production server
- `npm run setup` - Install all dependencies (backend + frontend)

## Production Deployment

1. **Build the React app:**
   ```bash
   npm run build
   ```

2. **Set environment variable:**
   ```bash
   export NODE_ENV=production
   ```

3. **Start the production server:**
   ```bash
   npm start
   ```

The Express server will serve the built React app from the `client/build` directory.

## Customization

### Adding a Real Database

To replace the in-memory storage with a real database:

1. **For MongoDB:**
   ```bash
   npm install mongoose
   ```
   Create models for Student and Attendance collections.

2. **For PostgreSQL:**
   ```bash
   npm install pg sequelize
   ```
   Set up tables for students and attendance records.

3. **For MySQL:**
   ```bash
   npm install mysql2 sequelize
   ```

4. Update the `server.js` file to connect to your database and replace the in-memory `students` and `attendance` arrays with database operations.

### Adding Authentication

To add user authentication for teachers/administrators:

1. Install required packages:
   ```bash
   npm install jsonwebtoken bcryptjs
   ```

2. Add authentication middleware to protect attendance routes
3. Create user registration/login endpoints for teachers
4. Update the React frontend to handle authentication flows
5. Add role-based access control (teacher vs admin permissions)

### Enhanced Features

Additional features you can implement:

- **Export Reports**: Generate PDF or Excel reports of attendance data
- **Email Notifications**: Send attendance summaries to parents/guardians
- **Bulk Operations**: Import students from CSV files
- **Time Tracking**: Track exact check-in/check-out times
- **QR Code Scanning**: Quick attendance marking via QR codes
- **Mobile App**: React Native companion app for mobile attendance

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## Usage Instructions

1. **Managing Students**: 
   - Navigate to "Manage Students" tab
   - Add students with name, email, and student ID
   - Edit or delete existing students as needed

2. **Marking Attendance**:
   - Go to "Mark Attendance" tab
   - Select the desired date
   - Click appropriate buttons to mark students as Present, Absent, or Late
   - Updates are reflected immediately

3. **Viewing Records**:
   - Use "View Records" tab to see all attendance data
   - Filter by student name, date, or status
   - Delete incorrect records if needed

4. **Generating Reports**:
   - Check the "Reports" tab for attendance statistics
   - View overall attendance rates and breakdowns
   - Monitor attendance trends over time

## Acknowledgments

- React team for the amazing frontend framework
- Express.js team for the lightweight backend framework  
- Educational institutions for inspiration on attendance management needs
- VS Code for providing excellent development tools