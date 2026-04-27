import React from 'react';
import { X, BarChart2, Star, Lightbulb } from 'lucide-react';

function ReportModal({ onClose, stats, grades }) {
  // Calculate top performers
  const studentTotals = {};
  grades.forEach(g => {
    if (!studentTotals[g.studentName]) studentTotals[g.studentName] = { score: 0, max: 0 };
    studentTotals[g.studentName].score += g.score;
    studentTotals[g.studentName].max += g.maxScore;
  });

  const rankings = Object.keys(studentTotals).map(name => {
    return { name, percentage: (studentTotals[name].score / studentTotals[name].max) * 100 };
  }).sort((a, b) => b.percentage - a.percentage);

  return (
    <div className="modal-overlay">
      <div className="modal-content" style={{maxWidth: 600}}>
        <div style={{display: 'flex', justifyContent: 'space-between', marginBottom: 24}}>
          <h2 style={{margin: 0}}>Performance Report</h2>
          <X className="cursor-pointer text-muted" onClick={onClose} />
        </div>

        <div className="bg-input" style={{padding: 24, borderRadius: 12, display: 'flex', justifyContent: 'space-between', marginBottom: 24, border: '1px solid var(--color-green)'}}>
           <div style={{textAlign: 'center'}}>
             <div style={{color: 'var(--color-green)', fontSize: 24, fontWeight: 'bold'}}>{stats.totalStudents}</div>
             <div className="text-muted" style={{fontSize: 12}}>Students</div>
           </div>
           <div style={{textAlign: 'center'}}>
             <div style={{color: 'var(--color-green)', fontSize: 24, fontWeight: 'bold'}}>{stats.assessments}</div>
             <div className="text-muted" style={{fontSize: 12}}>Assessments</div>
           </div>
           <div style={{textAlign: 'center'}}>
             <div style={{color: 'var(--color-green)', fontSize: 24, fontWeight: 'bold'}}>{stats.classAverage}%</div>
             <div className="text-muted" style={{fontSize: 12}}>Class Average</div>
           </div>
        </div>

        <h3 style={{fontSize: 16, display: 'flex', alignItems: 'center', gap: 8, marginBottom: 16}}>
          <Star size={18} className="text-yellow" /> Top Performers
        </h3>
        
        <div style={{display: 'flex', flexDirection: 'column', gap: 12, marginBottom: 24}}>
          {rankings.map((r, i) => (
             <div key={r.name} style={{display: 'flex', justifyContent: 'space-between', padding: '12px 16px', backgroundColor: 'var(--bg-input)', borderRadius: 8}}>
               <div><span className="text-green" style={{fontWeight: 'bold', marginRight: 8}}>#{i+1}</span> {r.name}</div>
               <div className="text-green" style={{fontWeight: 'bold'}}>{r.percentage.toFixed(1)}%</div>
             </div>
          ))}
        </div>

        <h3 style={{fontSize: 16, display: 'flex', alignItems: 'center', gap: 8, marginBottom: 16}}>
          <Lightbulb size={18} className="text-yellow" /> Recommendations
        </h3>
        <ul style={{color: 'var(--text-muted)', fontSize: 14, paddingLeft: 20, margin: 0, lineHeight: 1.6}}>
           <li>Consider peer tutoring from top performers.</li>
           <li>Continue regular assessments to track progress.</li>
           {stats.needSupport > 0 && <li style={{color: 'var(--color-pink)'}}>Schedule extra help sessions for {stats.needSupport} students falling behind.</li>}
        </ul>

      </div>
    </div>
  );
}

export default ReportModal;
