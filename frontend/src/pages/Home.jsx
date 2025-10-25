import React from 'react';
import { Link } from 'react-router-dom';
import PublicHeader from '../Components/publicHeader';
import Footer from '../Components/Footer';

function Home() {
  return (
    <>
    <PublicHeader />
    <div style={{
      responsive: true,
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #e0eafc 0%, #cfdef3 100%)',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      fontFamily: 'Segoe UI, sans-serif'
    }}>
      <div style={{
        background: 'white',
        padding: '40px 60px',
        borderRadius: '16px',
        boxShadow: '0 8px 32px rgba(60, 60, 120, 0.15)',
        textAlign: 'center'
      }}>
        <img
          src="https://img.icons8.com/ios-filled/100/000000/books.png"
          alt="Library Logo"
          style={{ marginBottom: 24 }}
        />
        <h1 style={{ color: '#2d3a4b', marginBottom: 12 }}>
          📚 Welcome to the Library Management System
        </h1>
        <p style={{ color: '#4a5a6a', fontSize: 18, marginBottom: 32 }}>
          Manage your books, reservations, and explore a world of knowledge.<br />
          Please login or register to get started!
        </p>
        <div style={{ display: 'flex', gap: 20, justifyContent: 'center' }}>
          <Link to="/login">
            <button style={{
              padding: '12px 32px',
              background: '#4f8cff',
              color: 'white',
              border: 'none',
              borderRadius: 8,
              fontSize: 16,
              cursor: 'pointer',
              fontWeight: 'bold',
              transition: 'background 0.2s'
            }}>
              Login
            </button>
          </Link>
          <Link to="/register">
            <button style={{
              padding: '12px 32px',
              background: '#f7b731',
              color: 'white',
              border: 'none',
              borderRadius: 8,
              fontSize: 16,
              cursor: 'pointer',
              fontWeight: 'bold',
              transition: 'background 0.2s'
            }}>
              Register
            </button>
          </Link>
        </div>
      </div>
  
    </div>
    <Footer/>
    </>
  );
}
export default Home;
// This Home component serves as the landing page for the Library Management System.