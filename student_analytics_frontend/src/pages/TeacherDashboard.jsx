import React, { useState, useEffect } from 'react';
import { LogOut, Plus, FileText, Users, FileSignature, TrendingUp, AlertTriangle, Trash2 } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import AddGradeModal from '../components/AddGradeModal';
import ReportModal from '../components/ReportModal';
import { Bar } from 'react-chartjs-2';
import { Chart as ChartJS, CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend } from 'chart.js';
import './TeacherDashboard.css';

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

function TeacherDashboard({ user }) {
  const navigate = useNavigate();
  const [stats, setStats] = useState({ totalStudents: 0, assessments: 0, classAverage: 0, needSupport: 0 });
  const [grades, setGrades] = useState([]);
  const [showAddGrade, setShowAddGrade] = useState(false);
  const [showReport, setShowReport] = useState(false);

  const fetchData = async () => {
    try {
      const statsRes = await fetch('http://localhost:8080/api/grades/dashboard-stats');
      if (statsRes.ok) setStats(await statsRes.json());
      
      const gradesRes = await fetch('http://localhost:8080/api/grades');
      if (gradesRes.ok) setGrades(await gradesRes.json());
    } catch (error) {
      console.error('Error fetching data', error);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleDelete = async (id) => {
    try {
      await fetch(`http://localhost:8080/api/grades/${id}`, { method: 'DELETE' });
      fetchData();
    } catch (error) {
      console.error('Error deleting', error);
    }
  };

  const logout = () => {
    navigate('/');
  };

  // Chart Data preparation
  const subjects = [...new Set(grades.map(g => g.subject))];
  const subjectAverages = subjects.map(sub => {
    const subGrades = grades.filter(g => g.subject === sub);
    const avg = subGrades.reduce((sum, g) => sum + (g.score / g.maxScore) * 100, 0) / subGrades.length;
    return avg;
  });

  const chartData = {
    labels: subjects.length ? subjects : ['Math', 'English', 'Science'],
    datasets: [
      {
        label: 'Average Score (%)',
        data: subjectAverages.length ? subjectAverages : [85, 90, 78],
        backgroundColor: ['#20C997', '#9F7AEA', '#ECC94B', '#ED64A6'],
        borderRadius: 8,
      }
    ]
  };

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: { legend: { display: false } },
    scales: {
      y: { beginAtZero: true, max: 100, grid: { color: '#2D3748' }, ticks: { color: '#A0AEC0' } },
      x: { grid: { display: false }, ticks: { color: '#A0AEC0' } }
    }
  };

  return (
    <div className="dashboard-layout">
      <header className="dashboard-header">
        <div className="header-left">
          <LogOut className="text-muted cursor-pointer" onClick={logout} />
          <div>
            <h2>Teacher Dashboard</h2>
            <p className="text-muted">Manage and analyze student performance</p>
          </div>
        </div>
        <div className="header-actions">
          <button className="btn-primary" onClick={() => setShowAddGrade(true)}>
            <Plus size={16} style={{marginRight: 6, verticalAlign: 'text-bottom'}} /> Add Grade
          </button>
          <button className="btn-secondary" onClick={() => setShowReport(true)}>
            <FileText size={16} style={{marginRight: 6, verticalAlign: 'text-bottom'}} /> Generate Report
          </button>
        </div>
      </header>

      <div className="stats-grid">
        <div className="stat-card card">
          <div className="stat-header">
            <Users size={20} className="text-green" />
            <span className="text-muted">Total Students</span>
          </div>
          <h3>{stats.totalStudents || 0}</h3>
        </div>
        <div className="stat-card card">
          <div className="stat-header">
            <FileSignature size={20} className="text-purple" />
            <span className="text-muted">Assessments</span>
          </div>
          <h3>{stats.assessments || 0}</h3>
        </div>
        <div className="stat-card card">
          <div className="stat-header">
            <TrendingUp size={20} className="text-yellow" />
            <span className="text-muted">Class Average</span>
          </div>
          <h3>{stats.classAverage || '0'}%</h3>
        </div>
        <div className="stat-card card">
          <div className="stat-header">
            <AlertTriangle size={20} className="text-pink" />
            <span className="text-muted">Need Support</span>
          </div>
          <h3>{stats.needSupport || 0}</h3>
        </div>
      </div>

      <div className="charts-section">
        <div className="chart-card card">
          <h3 className="card-title">Subject Performance Overview</h3>
          <div style={{ height: '300px' }}>
            <Bar data={chartData} options={chartOptions} />
          </div>
        </div>
        <div className="distribution-card card">
          <h3 className="card-title">Grade Distribution</h3>
          {/* Simple mock distribution */}
          <div className="dist-item"><span className="text-green">A</span> <div className="bar"><div className="fill bg-green" style={{width: '60%'}}></div></div> <span>5</span></div>
          <div className="dist-item"><span className="text-purple">B</span> <div className="bar"><div className="fill bg-purple" style={{width: '30%'}}></div></div> <span>2</span></div>
          <div className="dist-item"><span className="text-yellow">C</span> <div className="bar"><div className="fill bg-yellow" style={{width: '10%'}}></div></div> <span>1</span></div>
          <div className="dist-item"><span className="text-pink">D</span> <div className="bar"><div className="fill bg-pink" style={{width: '0%'}}></div></div> <span>0</span></div>
          <div className="dist-item"><span style={{color: '#E53E3E'}}>F</span> <div className="bar"><div className="fill" style={{width: '0%', backgroundColor: '#E53E3E'}}></div></div> <span>0</span></div>
        </div>
      </div>

      <div className="table-card card">
        <h3 className="card-title">Recent Grades</h3>
        <table className="grades-table">
          <thead>
            <tr>
              <th>Student</th>
              <th>Subject</th>
              <th>Type</th>
              <th>Score</th>
              <th>Date</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {grades.map(g => {
              const perc = ((g.score / g.maxScore) * 100).toFixed(0);
              const colorClass = perc >= 90 ? 'text-green' : perc >= 70 ? 'text-yellow' : 'text-pink';
              return (
                <tr key={g.id}>
                  <td style={{fontWeight: 600}}>{g.studentName}</td>
                  <td>{g.subject}</td>
                  <td><span className="badge">{g.type}</span></td>
                  <td className={colorClass}>{g.score}/{g.maxScore} ({perc}%)</td>
                  <td className="text-muted">{g.date}</td>
                  <td>
                    <Trash2 size={16} className="text-pink cursor-pointer" onClick={() => handleDelete(g.id)} />
                  </td>
                </tr>
              )
            })}
            {grades.length === 0 && (
              <tr><td colSpan="6" className="text-center text-muted py-4">No grades found. Add some!</td></tr>
            )}
          </tbody>
        </table>
      </div>

      {showAddGrade && <AddGradeModal onClose={() => setShowAddGrade(false)} refresh={fetchData} />}
      {showReport && <ReportModal onClose={() => setShowReport(false)} stats={stats} grades={grades} />}
    </div>
  );
}

export default TeacherDashboard;
