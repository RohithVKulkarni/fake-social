// pages/Home.js
import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import '../App.css';

function Home() {
  const navigate = useNavigate();

  useEffect(() => {
    const sections = document.querySelectorAll(".fade-in");
    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
          }
        });
      },
      { threshold: 0.1 }
    );
    sections.forEach(section => observer.observe(section));
  }, []);

  return (
    <div className="background-wrapper">
      <div className="hero fade-in">
        <h1>Detect Fake Social Media Profiles</h1>
        <p>Analyze suspicious accounts with our AI-powered detection tools.</p>
        <button onClick={() => navigate('/analyze')}>Analyze Now</button>
      </div>

      <section className="features fade-in">
        <div className="feature-box">
          <h2>Advanced Detection</h2>
          <p>Utilizes machine learning algorithms to analyze account patterns, bios, and content for authenticity.</p>
        </div>
        <div className="feature-box">
          <h2>Real-Time Results</h2>
          <p>Get instant feedback on whether a profile seems suspicious or trustworthy based on multiple signals.</p>
        </div>
        <div className="feature-box">
          <h2>User Privacy</h2>
          <p>We never store your input data. All analysis is done securely and privately in your browser session.</p>
        </div>
        <div className="feature-box">
          <h2>Multi-Platform Support</h2>
          <p>Works with usernames and handles from major social media platforms like Instagram, Twitter, and more.</p>
        </div>
      </section>

      <section className="features fade-in">
        <div className="feature-box">
          <h2>Why Use Our Tool?</h2>
          <p>Fake profiles are a threat. We help you quickly verify accounts and avoid scams.</p>
        </div>
        <div className="feature-box">
          <h2>Built for Everyone</h2>
          <p>Simple, powerful, and intuitive — whether you're a creator, business, or individual.</p>
        </div>
      </section>

      <section className="features fade-in">
        <div className="feature-box">
          <h2>Trusted by Thousands</h2>
          <p>Over 10,000 profiles analyzed with a 92% accuracy rate in spotting fake accounts.</p>
        </div>
        <div className="feature-box">
          <h2>User Testimonials</h2>
          <p>"This tool helped me avoid a scam. It's fast, easy, and reliable!" – Anjali R.</p>
          <p>"A must-have for anyone on social media. I use it weekly!" – John D.</p>
        </div>
      </section>

      <section className="features fade-in">
        <div className="feature-box">
          <h2>FAQs</h2>
          <p><strong>Q:</strong> Is this tool free to use?<br/><strong>A:</strong> Yes, it is completely free for public use.</p>
          <p><strong>Q:</strong> How accurate is the analysis?<br/><strong>A:</strong> Our AI has shown 90%+ accuracy based on internal testing.</p>
          <p><strong>Q:</strong> Do you store any personal information?<br/><strong>A:</strong> No, all data is processed locally and not stored.</p>
        </div>
      </section>

      <section className="features fade-in">
        <div className="feature-box contact-box">
          <h2>Contact Us</h2>
          <p>Email: support@fakedetect.com</p>
          <p>Phone: +91-9876543210</p>
        </div>
      </section>

      <footer>
        &copy; {new Date().getFullYear()} FakeDetect. All rights reserved.
      </footer>
    </div>
  );
}

export default Home;
