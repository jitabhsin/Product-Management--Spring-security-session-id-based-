// src/services/auth.service.js

import api from '../api'; 

class AuthService {
  
  login(username, password) {
    return api.post('/auth/login', { username, password })
      .then(response => {
        if (response.data && response.data.role) {
          localStorage.setItem('user', JSON.stringify(response.data));
        }
        return response.data;
      });
  }

  logout() {
    localStorage.removeItem('user');
    return api.post('/auth/logout');
  }

  register(username, password, role) {
    return api.post('/auth/register', { username, password, role });
  }

  getCurrentUserRole() {
    const user = JSON.parse(localStorage.getItem('user'));
    return user ? user.role : null;
  }

  // --- ADD THIS NEW FUNCTION ---
  // This will check if the user object exists and is valid
  isAuthenticated() {
    const user = localStorage.getItem('user');
    if (!user) {
      return false;
    }
    // You could add more checks here, like for an expired token
    return true; 
  }
  // ---------------------------
}

export default new AuthService();