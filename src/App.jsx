import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import Home from './pages/Home';
import Directory from './pages/Directory';
import IngredientsScanner from './pages/IngredientsScanner';
import Auth from './pages/Auth';
import './App.css';

const ProtectedRoute = ({ isAuth, children }) => {
  if (!isAuth) {
    return <Navigate to="/auth" replace />;
  }
  return children;
};

function App() {
  const [isAuth, setIsAuth] = useState(false); // Mock auth state

  return (
    <Router>
      <div className="app-layout">
        <Navbar isAuth={isAuth} setIsAuth={setIsAuth} />
        <main className="main-content">
          <Routes>
            <Route path="/" element={<Home isAuth={isAuth} />} />
            <Route path="/auth" element={<Auth setAuth={setIsAuth} />} />
            
            {/* Protected Routes */}
            <Route 
              path="/directory" 
              element={
                <ProtectedRoute isAuth={isAuth}>
                  <Directory />
                </ProtectedRoute>
              } 
            />
            <Route 
              path="/scanner" 
              element={
                <ProtectedRoute isAuth={isAuth}>
                  <IngredientsScanner />
                </ProtectedRoute>
              } 
            />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

export default App;
