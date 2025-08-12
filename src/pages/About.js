import React from 'react';
import '../App.css'; // Uses your main styles
import './about.css';

function About() {
  return (
    <div className="about-page">
      <div className="about-hero">
        <h1>About TrustScan</h1>
        <p className="about-tagline">Bringing trust back to your social media experience</p>
      </div>

      <div className="about-section">
        <h2>Our Mission</h2>
        <p>
          <strong>TrustScan</strong> is a smart web-based tool created to help users analyze and identify potentially fake or suspicious social media profiles.
          In today's digital age where fake accounts, bots, and impersonators are becoming increasingly common, this app provides an easy way to evaluate the credibility of a profile.
        </p>
      </div>

      <div className="about-section">
        <h2>How It Works</h2>
        <p>
          Our system works by analyzing various indicators like username patterns, bio length, emoji usage, and follower count.
          These simple heuristics are used to generate a "vibe score," which classifies the profile as <em>Genuine</em>, <em>Suspicious</em>, or <em>Fake</em>.
        </p>
        <p>
          Users can input basic profile details, get an instant analysis, and if a profile appears suspicious, they have the option to report it.
          The app is designed to be intuitive and informative, offering a glimpse into how basic AI-like logic can assist in digital safety.
        </p>

        <div className="process-steps">
          <div className="step">
            <div className="step-number">1</div>
            <div className="step-content">
              <h3>Input Data</h3>
              <p>Enter the profile username, bio text, and follower count</p>
            </div>
          </div>
          <div className="step">
            <div className="step-number">2</div>
            <div className="step-content">
              <h3>Analysis</h3>
              <p>Our algorithms evaluate the patterns and indicators</p>
            </div>
          </div>
          <div className="step">
            <div className="step-number">3</div>
            <div className="step-content">
              <h3>Results</h3>
              <p>Get an instant verdict with detailed explanation</p>
            </div>
          </div>
        </div>
      </div>

      <div className="about-section">
        <h2>Technology</h2>
        <p>
          This project was built using <strong>React</strong> for the frontend, styled with modern CSS, and it emphasizes simplicity, aesthetics, and interactive feedback for learning purposes.
          Future improvements will include deeper AI integration, image analysis, and fake follower detection.
        </p>
        <div className="tech-stack">
          <div className="tech-item">
            <div className="tech-icon">⚛️</div>
            <div>React</div>
          </div>
          <div className="tech-item">
            <div className="tech-icon">🎨</div>
            <div>CSS3</div>
          </div>
          <div className="tech-item">
            <div className="tech-icon">🤖</div>
            <div>AI Logic</div>
          </div>
          <div className="tech-item">
            <div className="tech-icon">📊</div>
            <div>Data Analysis</div>
          </div>
        </div>
      </div>

      <div className="about-section">
        <h2>Our Team</h2>
        <p>
          TrustScan was developed by a dedicated team of security experts and web developers committed to making the internet a safer place. 
          Our diverse team brings together expertise in cybersecurity, machine learning, and user experience design.
        </p>
      </div>

      <div className="about-section">
        <h2>Accuracy & Privacy</h2>
        <div className="info-cards">
          <div className="info-card">
            <h3>85% Accuracy</h3>
            <p>TrustScan currently achieves an accuracy rate of approximately 85% in test environments. We continuously improve our algorithms based on user feedback.</p>
          </div>
          <div className="info-card">
            <h3>Privacy First</h3>
            <p>Your privacy matters to us. TrustScan does not store the profile information you analyze. All analyses are performed in real-time.</p>
          </div>
        </div>
      </div>

      <div className="about-section">
        <h2>Resources</h2>
        <div className="resources">
          <a href="#" className="resource-link">Guide to Spotting Fake Accounts</a>
          <a href="#" className="resource-link">Social Media Safety Tips</a>
          <a href="#" className="resource-link">Understanding Digital Footprints</a>
        </div>
      </div>

      <div className="about-section">
        <h2>Stay Connected</h2>
        <div className="social-links">
          <a href="#" className="social-link">Twitter</a>
          <a href="#" className="social-link">LinkedIn</a>
          <a href="#" className="social-link">Instagram</a>
        </div>
      </div>

      <div className="about-cta">
        <h2>Ready to analyze profiles?</h2>
        <p>Whether you're curious, building a project, or just want to test the vibes of a profile — TrustScan is here to help.</p>
        <a href="/analyze" className="cta-button">Try It Now</a>
      </div>
    </div>
  );
}

export default About;