import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import '../App.css';

function Report() {
  const location = useLocation();
  const navigate = useNavigate();

  const { username, verdict, explanation, score } = location.state || {};

  const handleReport = () => {
    alert("Suspicious profile reported. Thank you!");
  };

  const getVerdictClass = (verdict) => {
    if (verdict === 'Genuine') return 'verdict-genuine';
    if (verdict === 'Fake') return 'verdict-fake';
    return 'verdict-suspicious';
  };

  if (!username || !verdict) {
    return (
      <div className="report-page">
        <div className="report-card">
          <h2>Profile Analysis Report</h2>
          <p>No data to display. Please analyze a profile first.</p>
          <button className="back-btn" onClick={() => navigate('/analyze')}>
            Go Back
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="report-page">
      <div className="report-card">
        <h2>Profile Analysis Report</h2>
        <div className="report-details">
          <p><strong>Username:</strong> {username}</p>
          <p>
            <strong>Verdict:</strong>
            <span className={`verdict-badge ${getVerdictClass(verdict)}`}> {verdict}</span>
          </p>
          <p><strong>Confidence Score:</strong> {score}%</p>
          <p><strong>Reason:</strong> {explanation}</p>
        </div>

        {/* ✅ Show button only if verdict is Suspicious */}
        {verdict === 'Suspicious' && (
          <button className="report-btn" onClick={handleReport}>
            Report Suspicious Profile
          </button>
        )}

        <button className="back-btn" onClick={() => navigate('/analyze')}>
          Analyze Another
        </button>
      </div>
    </div>
  );
}

export default Report;
