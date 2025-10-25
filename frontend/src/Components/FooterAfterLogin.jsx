import React from 'react';

function FooterAfterLogin() {
  return (
 <div>
       <footer
      style={{
        width: '100%',
        background: '#2d3a4b',
        color: 'white',
        textAlign: 'center',
        padding: '18px 0',
        fontSize: 15,
        letterSpacing: 1,
        boxShadow: '0 -2px 8px rgba(60, 60, 120, 0.08)',
        position: 'relative',
        bottom: 0,
        left: 0,
        zIndex: 10,
      }}
    >
      <div
        style={{
          maxWidth: 1200,
          margin: '0 auto',
          padding: '0 32px',
        }}
      >
        &copy; {new Date().getFullYear()} Library Management System. All rights reserved.
      </div>
    </footer>
 </div>
  );
}

export default FooterAfterLogin;