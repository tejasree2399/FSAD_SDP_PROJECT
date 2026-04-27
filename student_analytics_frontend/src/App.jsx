import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Home from './pages/Home';
import Login from './pages/Login';
import TeacherDashboard from './pages/TeacherDashboard';
import StudentDashboard from './pages/StudentDashboard';

function App() {
  const [user, setUser] = useState(null);

  return (
    <div className="app-container">
      <Router>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login/:role" element={<Login setUser={setUser} />} />
          <Route path="/teacher-dashboard" element={user?.role === 'TEACHER' ? <TeacherDashboard user={user} /> : <Navigate to="/" />} />
          <Route path="/student-dashboard" element={user?.role === 'STUDENT' ? <StudentDashboard user={user} /> : <Navigate to="/" />} />
        </Routes>
      </Router>
    </div>
  );
}

export default App;
