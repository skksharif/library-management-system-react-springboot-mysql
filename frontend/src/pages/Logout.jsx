import React, { useEffect } from 'react';
import { notify } from '../helper/auth';
import { useNavigate } from 'react-router-dom';
import api from '../services/api';


function Logout() {
  const navigate = useNavigate();

  useEffect(() => {
    const doLogout = async () => {
      try {
        await api.post('/api/logout'); // Adjust endpoint if needed
        localStorage.removeItem('token'); // Clear token from local storage
        localStorage.removeItem('role'); // Clear role from local storage
        notify();
        alert('You have been logged out.'); 
      } catch (err) {
        console.error('Logout error:', err);
        alert('Logout failed.');
      } finally {
        navigate('/');
      }
    };
    doLogout();
  }, [navigate]);

  return (
    <div>
      <h2>Logging out...</h2>
    </div>
  );
}

export default Logout;