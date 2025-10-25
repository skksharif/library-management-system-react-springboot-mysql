import React from 'react';
import { Link, useNavigate } from 'react-router-dom';

function PrivateHeader({ userRole }) {
  const navigate = useNavigate();
  const role = userRole || localStorage.getItem('role')

  const handleLogout = () => {
    navigate('/logout');
  };

  return (
    <header style={{
      width: '100%',
      background: '#2d3a4b',
      padding: '16px 0',
      boxShadow: '0 2px 8px rgba(60, 60, 120, 0.08)'
    }}>
      <nav style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        maxWidth: 1200,
        margin: '0 auto',
        padding: '0 32px'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <img src="https://img.icons8.com/ios-filled/40/ffffff/books.png" alt="Logo" />
          <span style={{ color: 'white', fontSize: 24, fontWeight: 'bold', letterSpacing: 1 }}>
            Library System
          </span>
        </div>
        <div style={{ display: 'flex', gap: 24 }}>
      
           {role == 'ROLE_ADMIN' && (
            <Link to="/admin/adminHome" style={{ color: 'white', textDecoration: 'none', fontWeight: 500 }}>Dashboard</Link>
          )}
          
           {role == 'ROLE_USER' && (
            <Link to="/user/userHome" style={{ color: 'white', textDecoration: 'none', fontWeight: 500 }}>Dashboard</Link>
          )}

          <Link to="/about" style={{ color: 'white', textDecoration: 'none', fontWeight: 500 }}>About</Link>
          <Link to="/services" style={{ color: 'white', textDecoration: 'none', fontWeight: 500 }}>Services</Link>

          {role == 'ROLE_USER' && (
            <Link to="/profile" style={{ color: 'white', textDecoration: 'none', fontWeight: 500 }}>Profile</Link>
          )}

          <button
            onClick={handleLogout}
            style={{
              background: '#f44336',
              color: 'white',
              border: 'none',
              borderRadius: 6,
              padding: '8px 20px',
              fontWeight: 500,
              cursor: 'pointer'
            }}
          >
            Logout
          </button>
        </div>
      </nav>
    </header>
  );
}

export default PrivateHeader;