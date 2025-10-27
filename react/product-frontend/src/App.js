// src/App.js

import React, { useState } from 'react';
import { BrowserRouter, Routes, Route, Link, Navigate, useNavigate } from 'react-router-dom';
import Login from './components/Login';
import Register from './components/Register';
import ProductList from './components/ProductList';
import ProtectedRoute from './components/ProtectedRoute';
import AuthService from './services/auth.service'; // <-- Already imported
import './App.css';

function AppContent() {
  
  // --- CHANGE THIS LINE ---
  // Check localStorage for an existing user on initial load
  const [isLoggedIn, setIsLoggedIn] = useState(AuthService.isAuthenticated());
  // ------------------------

  const navigate = useNavigate(); 

  const handleLogout = () => {
    AuthService.logout().then(
      () => {
        setIsLoggedIn(false);
        navigate('/login'); 
      },
      (error) => {
        console.error("Logout failed:", error);
        // Still force logout on frontend even if backend call fails
        setIsLoggedIn(false);
        navigate('/login');
      }
    );
  };

  return (
    <>
      {/* Navigation Bar */}
      <nav className="navbar">
        <div className="nav-brand">Product App</div>
        <ul className="nav-links">
          {!isLoggedIn ? (
            <>
              <li>
                <Link to="/login">Login</Link>
              </li>
              <li>
                <Link to="/register">Register</Link>
              </li>
            </>
          ) : (
            <>
              <li>
                <Link to="/products">Products</Link>
              </li>
              <li>
                <a href="#" onClick={(e) => { e.preventDefault(); handleLogout(); }}>
                  Logout
                </a>
              </li>
            </>
          )}
        </ul>
      </nav>

      {/* Page Content */}
      <div className="container">
        <Routes>
          <Route path="/" element={<Navigate to={isLoggedIn ? "/products" : "/login"} />} />
          <Route
            path="/login"
            element={<Login setIsLoggedIn={setIsLoggedIn} />}
          />
          <Route path="/register" element={<Register />} />
          <Route
            path="/products"
            element={
              <ProtectedRoute isLoggedIn={isLoggedIn}>
                <ProductList />
              </ProtectedRoute>
            }
          />
        </Routes>
      </div>
    </>
  );
}

// Wrap AppContent in BrowserRouter
function App() {
  return (
    <BrowserRouter>
      <AppContent />
    </BrowserRouter>
  );
}

export default App;