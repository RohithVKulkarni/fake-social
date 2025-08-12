import React, { useState } from 'react';
import './Login.css';

function Login() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [error, setError] = useState('');

  const handleLogin = () => {
    if (!username || !password) {
      setError('Please enter both username and password.');
      return;
    }

    setError('');
    alert(`Logging in ${username} (Remember Me: ${rememberMe})`);
  };

  const handleSocialLogin = (provider) => {
    alert(`Redirecting to ${provider} login...`);
    // Placeholder for real redirect (e.g., window.location.href = '/auth/google')
  };

  return (
    <div className="login-container">
      <div className="login-box">
        <h2 className="login-title">Login</h2>

        {error && <div className="login-error">{error}</div>}

        <input
          type="text"
          placeholder="Username"
          className="login-input"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        />

        <div className="password-wrapper">
          <input
            type={showPassword ? 'text' : 'password'}
            placeholder="Password"
            className="login-input"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          <button
            type="button"
            className="toggle-password"
            onClick={() => setShowPassword(!showPassword)}
          >
            {showPassword ? 'Hide' : 'Show'}
          </button>
        </div>

        <div className="login-options">
          <label>
            <input
              type="checkbox"
              checked={rememberMe}
              onChange={(e) => setRememberMe(e.target.checked)}
            />
            Remember Me
          </label>
          <a href="#" className="forgot-password">Forgot Password?</a>
        </div>

        <button className="login-button" onClick={handleLogin}>
          Login
        </button>

        <div className="divider">or login with</div>

        <div className="social-buttons">
          <button className="social-btn google" onClick={() => handleSocialLogin('Google')}>
            <i className="fab fa-google"></i> Google
          </button>
          <button className="social-btn github" onClick={() => handleSocialLogin('GitHub')}>
            <i className="fab fa-github"></i> GitHub
          </button>
        </div>
      </div>
    </div>
  );
}

export default Login;
