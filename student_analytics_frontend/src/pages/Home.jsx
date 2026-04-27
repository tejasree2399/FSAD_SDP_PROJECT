import React from 'react';
import { useNavigate } from 'react-router-dom';
import { BarChart3, Building2, BookOpen } from 'lucide-react';
import './Home.css';

function Home() {
  const navigate = useNavigate();

  return (
    <div className="home-container">
      <div className="hero-section">
        <div className="logo-icon bg-green">
          <BarChart3 size={32} color="white" />
        </div>
        <h1 className="hero-title">Student Performance Analytics</h1>
        <p className="hero-subtitle">Track progress, identify strengths, and unlock potential</p>
      </div>

      <div className="cards-container">
        <div className="portal-card" onClick={() => navigate('/login/teacher')}>
          <div className="card-icon bg-purple">
            <Building2 size={24} color="white" />
          </div>
          <h3>Teacher Dashboard</h3>
          <p>Input grades, analyze data, and generate comprehensive reports</p>
        </div>

        <div className="portal-card" onClick={() => navigate('/login/student')}>
          <div className="card-icon bg-green">
            <BookOpen size={24} color="white" />
          </div>
          <h3>Student Portal</h3>
          <p>View your progress, track achievements, and get personalized insights</p>
        </div>
      </div>
    </div>
  );
}

export default Home;
