import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { LogIn, ArrowLeft } from 'lucide-react';
import './Login.css';

function Login({ setUser }) {
  const { role } = useParams();
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const response = await fetch('http://localhost:8080/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password, role })
      });
      
      if (response.ok) {
        const userData = await response.json();
        setUser(userData);
        navigate(`/${role}-dashboard`);
      } else {
        alert('Invalid credentials');
      }
    } catch (error) {
      alert('Error connecting to server. Is Spring Boot running on port 8080?');
    }
    setLoading(false);
  };

  return (
    <div className="login-container">
      <button className="back-btn btn-secondary" onClick={() => navigate('/')}>
        <ArrowLeft size={16} /> Back to Home
      </button>

      <div className="login-card card">
        <div className="login-header">
          <div className={`login-icon bg-${role === 'teacher' ? 'purple' : 'green'}`}>
            <LogIn size={24} color="white" />
          </div>
          <h2>{role === 'teacher' ? 'Teacher Login' : 'Student Login'}</h2>
          <p>Welcome back! Please enter your details.</p>
        </div>
        
        <form onSubmit={handleLogin}>
          <div className="form-group">
            <label>Email</label>
            <input 
              type="email" 
              className="form-control" 
              placeholder="Enter your email" 
              value={email}
              onChange={e => setEmail(e.target.value)}
              required 
            />
          </div>
          <div className="form-group">
            <label>Password</label>
            <input 
              type="password" 
              className="form-control" 
              placeholder="Enter your password"
              value={password}
              onChange={e => setPassword(e.target.value)}
              required 
            />
          </div>
          <button type="submit" className={`btn-primary w-full bg-${role === 'teacher' ? 'purple' : 'green'}`} disabled={loading}>
            {loading ? 'Signing in...' : 'Sign In'}
          </button>
        </form>
      </div>
    </div>
  );
}

export default Login;
