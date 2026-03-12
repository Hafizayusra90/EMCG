import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Search, ScanLine, ShieldCheck, ArrowRight, Star, UserPlus } from 'lucide-react';
import './Home.css';

const Home = ({ isAuth }) => {
  const navigate = useNavigate();

  return (
    <div className="home-page">
      {/* Hero Section */}
      <section className="hero-section">
        <div className="container hero-content">
          <div className="hero-text animate-fade-in">
            <span className="hero-badge">Bismillah</span>
            <h1 className="hero-title">
              Navigate the Market with <span className="text-secondary">Certainty</span>
            </h1>
            <p className="hero-subtitle">
              Your modern, reliable source for verifying Halal ingredients, ethical products, and Shariah-compliant goods. Shop with confidence.
            </p>
            <div className="hero-actions">
              {isAuth ? (
                <>
                  <Link to="/directory" className="btn btn-primary btn-lg">
                    <Search size={20} />
                    Search Directory
                  </Link>
                  <Link to="/scanner" className="btn btn-secondary btn-lg">
                    <ScanLine size={20} />
                    AI Scanner
                  </Link>
                </>
              ) : (
                <Link to="/auth" className="btn btn-primary btn-lg">
                  <UserPlus size={20} />
                  Register to Start
                </Link>
              )}
            </div>
          </div>
          
          <div className="hero-image-wrapper animate-fade-in animate-delay-200">
            <div className="hero-graphic">
               <div className="floating-card db-card">
                  <ShieldCheck className="text-primary" size={24} />
                  <div>
                    <strong>Halal Certified</strong>
                    <span>Product verified</span>
                  </div>
               </div>
               <div className="floating-card ai-card">
                  <ScanLine className="text-secondary" size={24} />
                  <div>
                    <strong>AI Analysis</strong>
                    <span>No Haram ingredients detected</span>
                  </div>
               </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="features-section section-padding">
        <div className="container">
          <div className="section-header text-center mb-12">
            <h2>Premium Tools for the Conscious Consumer</h2>
            <p className="text-muted">Designed for clarity, built with Islamic principles at heart. Register for free to unlock all tools.</p>
          </div>
          
          <div className="features-grid">
            <div className="feature-card card">
              <div className="feature-icon bg-primary-light">
                <Search className="text-primary" size={28} />
              </div>
              <h3>Extensive Directory</h3>
              <p className="text-muted">
                Search thousands of consumer products instantly. Filter by category, halal status, and ethical brand ratings.
              </p>
              <Link to={isAuth ? "/directory" : "/auth"} className="feature-link">
                Browse Directory <ArrowRight size={16} />
              </Link>
            </div>
            
            <div className="feature-card card">
              <div className="feature-icon bg-secondary-light">
                <ScanLine className="text-secondary-dark" size={28} />
              </div>
              <h3>AI Ingredient Scanner</h3>
              <p className="text-muted">
                Upload images of ingredient lists from any product packaging. Our AI detects 'Haram' and 'Mashbooh' items automatically.
              </p>
              <Link to={isAuth ? "/scanner" : "/auth"} className="feature-link">
                Try Scanner <ArrowRight size={16} />
              </Link>
            </div>
            
            <div className="feature-card card">
              <div className="feature-icon bg-success-light">
                <Star className="text-success" size={28} />
              </div>
              <h3>Ethical Ratings</h3>
              <p className="text-muted">
                Beyond Halal, we rate products on their ethical practices, cruelty-free status, and community impact.
              </p>
              <Link to={isAuth ? "/directory" : "/auth"} className="feature-link">
                View Ratings <ArrowRight size={16} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section section-padding">
        <div className="container">
          <div className="cta-box card">
            <div className="cta-content">
              <h2>Join Our Community of Conscious Consumers</h2>
              <p>Together, we can encourage wider availability of pure, ethical, and Halal products globally.</p>
              {!isAuth ? (
                <button 
                  onClick={() => navigate('/auth')} 
                  className="btn btn-secondary btn-lg mt-4"
                >
                  Create Your Free Account Now
                </button>
              ) : (
                <form className="newsletter-form mt-6">
                  <input type="email" placeholder="Subscribe to our newsletter" className="input-field" required />
                  <button type="submit" className="btn btn-secondary text-primary-dark">Subscribe</button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
