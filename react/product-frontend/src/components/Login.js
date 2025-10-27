import React, { useState } from 'react';
import AuthService from '../services/auth.service';
import { useNavigate } from 'react-router-dom';

// We pass setIsLoggedIn as a prop from App.js
function Login({ setIsLoggedIn }) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState('');
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    setMessage('');

    AuthService.login(username, password).then(
      (response) => {
        // --- MODIFIED CHECK ---
        // Check for the "role" field instead of the message string
        if (response.role) { 
          setIsLoggedIn(true); // Update the state in App.js
          navigate('/products'); // Redirect to products page
        } else {
          // Show the error message from the backend (e.g., "Invalid credentials")
          setMessage(response.message || "Login failed.");
        }
      },
      (error) => {
        const resMessage =
          (error.response &&
            error.response.data &&
            error.response.data.message) ||
          "Invalid credentials" || 
          error.message ||
          error.toString();
          
        setMessage(resMessage);
        setIsLoggedIn(false);
      }
    );
  };

  return (
    <div className="form-container">
      <form onSubmit={handleLogin}>
        <h2>Login</h2>
        <div>
          <label htmlFor="username">Username</label>
          <input
            type="text"
            id="username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            required
          />
        </div>
        <div>
          <label htmlFor="password">Password</label>
          <input
            type="password"
            id="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </div>
        <button type="submit">Login</button>
        {message && <p className="message error">{message}</p>}
      </form>
    </div>
  );
}

export default Login;