import React from 'react';
import { Link } from 'react-router-dom';
import './Navbar.css';

function Navbar() {
  return (
    <nav className="navbar">
      <h2>TrustScan</h2> {/* Unique name */}
      <div>
        <Link to="/">Home</Link>
        <Link to="/analyze">Analyze</Link>
        <Link to="/about">About</Link>
        <Link to="/login">Login</Link>
      </div>
    </nav>
  );
}

export default Navbar;
