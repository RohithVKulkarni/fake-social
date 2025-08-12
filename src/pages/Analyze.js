import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import '../App.css';

function Analyze() {
  const [profile, setProfile] = useState({
    username: '',
    bio: '',
    followers: '',
  });
  const [result, setResult] = useState('');
  const navigate = useNavigate();

  const analyzeProfile = async () => {
    try {
      const response = await fetch('http://localhost:5001/predict', {

        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(profile),
      });

      const data = await response.json();

      if (data.error) {
        setResult('Error from server: ' + data.error);
        return;
      }

      setResult(`Profile is likely: ${data.verdict}`);

      navigate('/report', {
        state: {
          username: profile.username,
          verdict: data.verdict,
          explanation: data.explanation || 'No specific reason provided.',
          score: data.confidence,
        },
      });
    } catch (error) {
      console.error('Error analyzing profile:', error);
      setResult('Error contacting detection service.');
    }
  };

  return (
    <div className="analyze-wrapper">
      <div className="analyze-page">
        <div className="form-container">
          <h2>Analyze Social Profile</h2>

          <input
            type="text"
            placeholder="Enter Username"
            value={profile.username}
            onChange={(e) =>
              setProfile({ ...profile, username: e.target.value })
            }
          />

          <input
            type="text"
            placeholder="Enter Bio"
            value={profile.bio}
            onChange={(e) =>
              setProfile({ ...profile, bio: e.target.value })
            }
          />

          <input
            type="number"
            placeholder="Enter Follower Count"
            value={profile.followers}
            onChange={(e) =>
              setProfile({ ...profile, followers: e.target.value })
            }
          />

          <button onClick={analyzeProfile}>Analyze</button>

          {result && <p className="result fade-in visible">{result}</p>}
        </div>
      </div>
    </div>
  );
}

export default Analyze;
