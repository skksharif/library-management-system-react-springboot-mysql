import React from 'react';
import { Link } from 'react-router-dom';

function PublicHeader() {
  return (
    <>
   

<style>
{`
  @media (max-width: 700px) {
    .header-nav {
      flex-direction: column !important;
      align-items: flex-start !important;
      padding: 0 16px !important;
    }
    .header-links {
      flex-direction: column !important;
      gap: 12px !important;
      width: 100%;
      margin-top: 12px;
    }
  }
`}
</style>

    <header  style={{
     responsive: true,
      width: '100%',
      background: '#4f8cff',
      padding: '16px 0',
      boxShadow: '0 2px 8px rgba(60, 60, 120, 0.08)'
    }}>
      <nav className="header-nav" style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        maxWidth: 1200,
        margin: '0 auto',
        padding: '0 32px'
      }}>
        <div className="header-links" style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <img src="https://img.icons8.com/ios-filled/40/ffffff/books.png" alt="Logo" />
          <span style={{ color: 'white', fontSize: 24, fontWeight: 'bold', letterSpacing: 1 }}>
            Library System
          </span>
        </div>
        <div className="header-links" style={{ display: 'flex', gap: 24 }}>
          <Link to="/" style={{ color: 'white', textDecoration: 'none', fontWeight: 500 }}>Home</Link>
          <Link to="/about" style={{ color: 'white', textDecoration: 'none', fontWeight: 500 }}>About</Link>
          <Link to="/services" style={{ color: 'white', textDecoration: 'none', fontWeight: 500 }}>Services</Link>
          <Link to="/login" style={{ color: 'white', textDecoration: 'none', fontWeight: 500 }}>Login</Link>
          <Link to="/register" style={{ color: 'white', textDecoration: 'none', fontWeight: 500 }}>Register</Link>
          
        </div>
      </nav>
    </header>
    </>
  );
}

export default PublicHeader;