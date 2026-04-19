import React from 'react';
import '../CSS/Navbar.css';

const Navbar = () => {
  return (
    <nav className="navbar">
      <div className="navbar-container">
            <div className="navbar-logo">Anonime</div>
            <a href="/" className="navbar-link">Home</a>
            <a href="/list" className="navbar-link">List anime</a>
            <div className="navbar-search">
                <input type="text" placeholder="Search anime or movie" className="search-input" />
            </div>
        </div>
    </nav>
  );
};

export default Navbar;