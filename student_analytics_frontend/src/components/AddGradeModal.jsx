import React, { useState } from 'react';
import { X } from 'lucide-react';

function AddGradeModal({ onClose, refresh }) {
  const [formData, setFormData] = useState({
    studentName: '',
    subject: '',
    type: 'Test',
    score: '',
    maxScore: '100',
    notes: ''
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await fetch('http://localhost:8080/api/grades', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });
      refresh();
      onClose();
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="modal-overlay">
      <div className="modal-content" style={{borderTop: '4px solid var(--color-yellow)'}}>
        <div style={{display: 'flex', justifyContent: 'space-between', marginBottom: 24}}>
          <h2 style={{margin: 0}}>Add New Grade</h2>
          <X className="cursor-pointer text-muted" onClick={onClose} />
        </div>
        
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Student Name</label>
            <input className="form-control" placeholder="Enter student name" required value={formData.studentName} onChange={e => setFormData({...formData, studentName: e.target.value})} />
          </div>
          <div className="form-group">
            <label>Subject</label>
            <select className="form-control" required value={formData.subject} onChange={e => setFormData({...formData, subject: e.target.value})}>
              <option value="">Select subject</option>
              <option value="Mathematics">Mathematics</option>
              <option value="English">English</option>
              <option value="Science">Science</option>
              <option value="History">History</option>
              <option value="Geography">Geography</option>
              <option value="Art">Art</option>
            </select>
          </div>
          <div className="form-group">
            <label>Assessment Type</label>
            <select className="form-control" required value={formData.type} onChange={e => setFormData({...formData, type: e.target.value})}>
              <option value="Test">Test</option>
              <option value="Quiz">Quiz</option>
              <option value="Assignment">Assignment</option>
            </select>
          </div>
          <div style={{display: 'flex', gap: 16}}>
            <div className="form-group" style={{flex: 1}}>
              <label>Score</label>
              <input type="number" className="form-control" required value={formData.score} onChange={e => setFormData({...formData, score: e.target.value})} />
            </div>
            <div className="form-group" style={{flex: 1}}>
              <label>Max Score</label>
              <input type="number" className="form-control" required value={formData.maxScore} onChange={e => setFormData({...formData, maxScore: e.target.value})} />
            </div>
          </div>
          <div className="form-group">
            <label>Notes (Optional)</label>
            <textarea className="form-control" rows="3" placeholder="Any additional notes..." value={formData.notes} onChange={e => setFormData({...formData, notes: e.target.value})}></textarea>
          </div>
          <div style={{display: 'flex', gap: 16, marginTop: 32}}>
            <button type="button" className="btn-secondary" style={{flex: 1}} onClick={onClose}>Cancel</button>
            <button type="submit" className="btn-primary" style={{flex: 1}}>Add Grade</button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default AddGradeModal;
