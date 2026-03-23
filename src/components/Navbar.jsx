import React from 'react';
import { ShoppingBag } from 'lucide-react';
import { Link } from 'react-router-dom';

const Navbar = () => {
  return (
    <nav className="navbar nav-glass">
      {/* Logo */}
      <Link to="/" className="nav-logo no-underline text-black hover:text-black" style={{ textDecoration: 'none' }}>
        <svg 
          xmlns="http://www.w3.org/2000/svg" 
          viewBox="0 0 24 24" 
          width="32" 
          height="32" 
          fill="none" 
          stroke="currentColor" 
          strokeWidth="1.5" 
          strokeLinecap="round" 
          strokeLinejoin="round"
        >
          <circle cx="12" cy="12" r="10" />
          <circle cx="12" cy="12" r="7" strokeDasharray="2 2" strokeWidth="1" />
          <path d="M8 7v3a1.5 1.5 0 0 0 3 0V7" />
          <line x1="9.5" y1="7" x2="9.5" y2="17" />
          <path d="M15 7c-1 0-1.5 .5-1.5 2C13.5 10 15 11.5 15 11.5S16.5 10 16.5 9C16.5 7.5 16 7 15 7z" />
          <line x1="15" y1="11.5" x2="15" y2="17" />
        </svg>
        <span className="logo-text">Dami Restaurant</span>
      </Link>

      {/* Navigation Links */}
      <div className="flex items-center gap-12">
        <Link to="/dishes" className="nav-item no-underline text-primary-active font-black tracking-widest text-lg" style={{ textDecoration: 'none' }}>
          MENU
        </Link>
        <ul className="nav-links">
          <li><Link to="/dishes" className="nav-item no-underline" style={{ textDecoration: 'none' }}>Breakfast</Link></li>
          <li><Link to="/dishes" className="nav-item no-underline" style={{ textDecoration: 'none' }}>Lunch</Link></li>
          <li><Link to="/dishes" className="nav-item no-underline" style={{ textDecoration: 'none' }}>Dinner</Link></li>
        </ul>
      </div>

    </nav>
  );
};

export default Navbar;
