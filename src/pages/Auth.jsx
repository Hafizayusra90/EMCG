import React, { useState } from 'react';
import { ShieldCheck, Mail, Lock, User, ArrowRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import './Auth.css';

const Auth = ({ setAuth }) => {
  const [isLogin, setIsLogin] = useState(true);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: ''
  });
  const navigate = useNavigate();

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Simulate authentication
    setTimeout(() => {
      // Set user as authenticated
      setAuth(true);
      // Redirect to home or scanner
      navigate('/');
    }, 1000);
  };

  return (
    <div className="auth-page">
      <div className="auth-container card animate-fade-in">
        
        <div className="auth-header text-center mb-8">
          <div className="flex-center mb-4">
            <ShieldCheck className="text-primary" size={48} />
          </div>
          <h2>{isLogin ? 'Welcome Back' : 'Create an Account'}</h2>
          <p className="text-muted mt-2">
            {isLogin 
              ? 'Login to access the Scanner and Directory.' 
              : 'Join the community of conscious consumers today.'}
          </p>
        </div>

        <form className="auth-form" onSubmit={handleSubmit}>
          
          {!isLogin && (
            <div className="input-group mb-4">
              <label className="input-label">Full Name</label>
              <div className="input-wrapper">
                <User className="input-icon" size={20} />
                <input 
                  type="text" 
                  name="name"
                  className="input-field with-icon" 
                  placeholder="John Doe"
                  value={formData.name}
                  onChange={handleInputChange}
                  required={!isLogin}
                />
              </div>
            </div>
          )}

          <div className="input-group mb-4">
            <label className="input-label">Email Address</label>
            <div className="input-wrapper">
              <Mail className="input-icon" size={20} />
              <input 
                type="email" 
                name="email"
                className="input-field with-icon" 
                placeholder="you@example.com"
                value={formData.email}
                onChange={handleInputChange}
                required
              />
            </div>
          </div>

          <div className="input-group mb-6">
            <label className="input-label">Password</label>
            <div className="input-wrapper">
              <Lock className="input-icon" size={20} />
              <input 
                type="password" 
                name="password"
                className="input-field with-icon" 
                placeholder="••••••••"
                value={formData.password}
                onChange={handleInputChange}
                required
              />
            </div>
          </div>

          <button type="submit" className="btn btn-primary btn-lg w-full mb-6">
            {isLogin ? 'Sign In' : 'Create Account'} <ArrowRight size={20} />
          </button>
        </form>

        <div className="auth-footer text-center">
          <p className="text-muted">
            {isLogin ? "Don't have an account?" : "Already have an account?"}
            <button 
              className="text-primary font-bold ml-2 switch-auth-btn"
              onClick={() => setIsLogin(!isLogin)}
            >
              {isLogin ? 'Register Here' : 'Login Here'}
            </button>
          </p>
        </div>

      </div>
    </div>
  );
};

export default Auth;
