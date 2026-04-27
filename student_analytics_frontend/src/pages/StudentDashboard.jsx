import React, { useState, useEffect } from 'react';
import { LogOut, BookOpen, Star, Clock, Trophy } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { Bar } from 'react-chartjs-2';

function StudentDashboard({ user }) {
  const navigate = useNavigate();
  const [grades, setGrades] = useState([]);

  useEffect(() => {
    const fetchGrades = async () => {
      try {
        const res = await fetch(`http://localhost:8080/api/grades/student/${user.name}`);
        if(res.ok) setGrades(await res.json());
      } catch(e) {
        console.error(e);
      }
    };
    fetchGrades();
  }, [user]);

  const logout = () => navigate('/');

  const totalPossible = grades.reduce((s, g) => s + g.maxScore, 0);
  const totalEarned = grades.reduce((s, g) => s + g.score, 0);
  const overallPerc = totalPossible > 0 ? (totalEarned / totalPossible) * 100 : 0;

  const chartData = {
    labels: grades.map(g => g.subject),
    datasets: [{
      label: 'Score',
      data: grades.map(g => (g.score / g.maxScore) * 100),
      backgroundColor: '#20C997',
      borderRadius: 4
    }]
  };

  return (
    <div className="dashboard-layout">
      <header className="dashboard-header">
        <div className="header-left">
          <LogOut className="text-muted cursor-pointer" onClick={logout} />
          <div>
            <h2>Student Dashboard: {user.name}</h2>
            <p className="text-muted">View your academic progress and insights</p>
          </div>
        </div>
      </header>

      <div className="stats-grid">
        <div className="stat-card card">
          <div className="stat-header">
            <Trophy size={20} className="text-green" />
            <span className="text-muted">Overall Average</span>
          </div>
          <h3>{overallPerc.toFixed(1)}%</h3>
        </div>
        <div className="stat-card card">
          <div className="stat-header">
            <BookOpen size={20} className="text-purple" />
            <span className="text-muted">Total Assessments</span>
          </div>
          <h3>{grades.length}</h3>
        </div>
      </div>

      <div className="charts-section">
        <div className="chart-card card" style={{gridColumn: '1 / -1'}}>
          <h3 className="card-title">My Performance by Subject</h3>
          <div style={{ height: '300px' }}>
            {grades.length > 0 ? 
              <Bar data={chartData} options={{maintainAspectRatio: false}} /> : 
              <p className="text-muted text-center" style={{paddingTop: 100}}>No grades yet.</p>
            }
          </div>
        </div>
      </div>

      <div className="table-card card">
        <h3 className="card-title">My Grades</h3>
        <table className="grades-table">
          <thead>
            <tr>
              <th>Subject</th>
              <th>Type</th>
              <th>Score</th>
              <th>Date</th>
            </tr>
          </thead>
          <tbody>
            {grades.map(g => {
              const perc = ((g.score / g.maxScore) * 100).toFixed(0);
              const colorClass = perc >= 90 ? 'text-green' : perc >= 70 ? 'text-yellow' : 'text-pink';
              return (
                <tr key={g.id}>
                  <td style={{fontWeight: 600}}>{g.subject}</td>
                  <td><span className="badge">{g.type}</span></td>
                  <td className={colorClass}>{g.score}/{g.maxScore} ({perc}%)</td>
                  <td className="text-muted">{g.date}</td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default StudentDashboard;
