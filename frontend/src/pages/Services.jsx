import React, { useEffect, useState } from 'react';
import { isAuthenticated, subscribe } from '../helper/auth';
import PublicHeader from '../Components/publicHeader';
import PrivateHeader from '../Components/PrivateHeader';
import Footer from '../Components/Footer';
import FooterAfterLogin from '../Components/FooterAfterLogin';

function Services() {
  const [isLoggedIn, setIsLoggedIn] = useState(isAuthenticated());
  const [userRole, setUserRole] = useState(localStorage.getItem('role') || 'ROLE_USER');

  useEffect(() => {
    const updateAuth = () => {
      setIsLoggedIn(isAuthenticated());
      setUserRole(localStorage.getItem('role') || 'ROLE_USER');
    };

    subscribe(updateAuth); // Listen for login/logout changes

    return () => {
      // optional: implement unsubscribe if your helper supports it
    };
  }, []);

  return (
    <>
      {isLoggedIn ? <PrivateHeader userRole={userRole} /> : <PublicHeader />}
      <div style={{
        minHeight: '80vh',
        background: 'linear-gradient(135deg, #e0eafc 0%, #cfdef3 100%)',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '40px 0'
      }}>
        <div style={{
          background: 'white',
          padding: '36px 32px',
          borderRadius: '16px',
          boxShadow: '0 8px 32px rgba(60, 60, 120, 0.12)',
          maxWidth: 700,
          width: '95%',
          textAlign: 'center'
        }}>
          <h1 style={{ color: '#2563eb', marginBottom: 16, fontWeight: 700 }}>
            Our Library Services
          </h1>
          <p style={{ color: '#4a5a6a', fontSize: 18, marginBottom: 24 }}>
            Our platform provides digital access to the college library’s catalog and reservation system. <b>We do not provide books online; we only display the books available in the library for reservation and borrowing.</b>
          </p>
          <ul style={{ textAlign: 'left', color: '#2d3a4b', fontSize: 17, margin: '0 auto', maxWidth: 520, lineHeight: 1.7 }}>
            <li>🔍 <b>Book Catalog:</b> Browse and search all books currently available in the college library.</li>
            <li>📖 <b>Online Reservation:</b> Reserve books online and pick them up at the library counter.</li>
            <li>⏳ <b>Reservation Tracking:</b> View and manage your reserved books.</li>
            <li>📝 <b>Paperless Management:</b> All records are maintained digitally, reducing manual work.</li>
            <li>👩‍💼 <b>Librarian Support:</b> Library staff can easily manage inventory and reservations.</li>
          </ul>
          <p style={{ color: '#4a5a6a', fontSize: 16, marginTop: 28 }}>
            <b>Note:</b> This application is for displaying and reserving physical books only. All borrowing and returns are handled in person at the library.
          </p>
        </div>
      </div>
      {isLoggedIn ? <FooterAfterLogin /> : <Footer />}
    </>
  );
}

export default Services;
