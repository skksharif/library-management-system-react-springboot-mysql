import React, { useEffect, useState } from 'react';
import { isAuthenticated, subscribe } from '../helper/auth';
import PublicHeader from '../Components/publicHeader';
import Footer from '../Components/Footer';
import PrivateHeader from '../Components/PrivateHeader';
import FooterAfterLogin from '../Components/FooterAfterLogin';



function About() {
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
            About Our Library Management System
          </h1>
          <p style={{ color: '#4a5a6a', fontSize: 18, marginBottom: 24 }}>
            Our Library Management System is a digital platform designed to help students and staff easily view the books available in the college library and reserve them for borrowing. 
            <br /><br />
            This application replaces traditional paper records, making it simple to check book availability and manage reservations. <b>No books are provided online through this platform; it only displays the books physically present in the library.</b>
          </p>
          <ul style={{ textAlign: 'left', color: '#2d3a4b', fontSize: 17, margin: '0 auto', maxWidth: 520, lineHeight: 1.7 }}>
            <li>📚 <b>View Available Books:</b> Instantly see which books are present in the college library.</li>
            <li>🔖 <b>Reserve Books:</b> Reserve your desired books online and collect them from the library.</li>
            <li>📝 <b>Paperless Records:</b> Say goodbye to manual registers and paperwork.</li>
            <li>👤 <b>User Profiles:</b> Track your reservations and borrowing history.</li>
            <li>🌐 <b>Accessible Platform:</b> Check book availability anytime, from anywhere on campus.</li>
          </ul>
          <p style={{ color: '#4a5a6a', fontSize: 16, marginTop: 28 }}>
            <b>Making library management simple, transparent, and efficient.</b>
          </p>
        </div>
      </div>
     {isLoggedIn ? <FooterAfterLogin /> : <Footer />}
    </>
  );
}

export default About;