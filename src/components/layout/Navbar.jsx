import React from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Search, Heart, ShieldCheck, Menu, User, LogOut } from 'lucide-react';
import './Navbar.css';

const Navbar = ({ isAuth, setIsAuth }) => {
  const location = useLocation();
  const navigate = useNavigate();
  
  const isActive = (path) => {
    return location.pathname === path ? 'active' : '';
  };

  const handleLogout = () => {
    setIsAuth(false);
    navigate('/auth');
  };

  return (
    <header className="navbar-container">
      <div className="container navbar">
        <div className="navbar-logo">
          <Link to="/" className="logo-link">
            <ShieldCheck className="logo-icon" size={28} />
            <div className="logo-text">
              <span className="logo-title">The Ethical Muslim</span>
              <span className="logo-subtitle">Consumer Guide</span>
            </div>
          </Link>
        </div>
        
        <nav className="navbar-links">
          <Link to="/" className={`nav-link ${isActive('/')}`}>Home</Link>
          <Link to="/directory" className={`nav-link ${isActive('/directory')}`}>Product Directory</Link>
          <Link to="/scanner" className={`nav-link ${isActive('/scanner')}`}>Ingredient Scanner</Link>
        </nav>
        
        <div className="navbar-actions">
          {isAuth ? (
            <>
              <Link to="/directory" className="nav-icon-link" title="Search">
                <Search size={22} />
              </Link>
              <button 
                onClick={handleLogout} 
                className="nav-icon-link text-primary" 
                title="Logout"
                style={{ border: 'none', background: 'transparent', cursor: 'pointer' }}
              >
                <LogOut size={22} />
              </button>
            </>
          ) : (
            <Link to="/auth" className="btn btn-primary" style={{ padding: '0.5rem 1rem', fontSize: '0.9rem' }}>
              <User size={16} /> Login / Register
            </Link>
          )}
          
          <button className="mobile-menu-btn" style={{ border: 'none', background: 'transparent' }}>
            <Menu size={26} />
          </button>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
