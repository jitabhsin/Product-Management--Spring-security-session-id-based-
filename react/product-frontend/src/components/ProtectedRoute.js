import React from 'react';
import { Navigate } from 'react-router-dom';

// This component checks if the user is logged in
// If yes, it renders the 'children' (the component passed to it)
// If no, it redirects the user to the /login page
function ProtectedRoute({ isLoggedIn, children }) {
  if (!isLoggedIn) {
    return <Navigate to="/login" replace />;
  }

  return children;
}

export default ProtectedRoute;