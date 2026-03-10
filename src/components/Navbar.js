import React from 'react';
import { Link } from 'react-router-dom';

const Navbar = () => (
  <nav className="navbar">
    <Link to="/" className="logo">Voyara</Link>
    <ul className="nav-links">
      <li><Link to="/">Home</Link></li>
      <li><Link to="/dashboard">Dashboard</Link></li>
      <li><Link to="/planner">Trip Planner</Link></li>
      <li><Link to="/budget">Budget</Link></li>
      <li><Link to="/about">About</Link></li>
      <li><Link to="/learn-more">Learn More</Link></li>
      <li><Link to="/contact">Contact</Link></li>
    </ul>
    <div className="auth">
      {/* Wrap buttons in Link tags to enable navigation */}
      <Link to="/login">
        <button className="btn-l">Log In</button>
      </Link>
      <Link to="/signup">
        <button className="btn-s">Sign Up</button>
      </Link>
    </div>
  </nav>
);

export default Navbar;