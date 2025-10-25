import React, { useState, useEffect } from 'react';
import api from '../services/api';
import PrivateHeader from '../Components/PrivateHeader';
import Footer from '../Components/Footer';
import FooterAfterLogin from '../Components/FooterAfterLogin';

function Profile() {
  const [reserved, setReserved] = useState([]);

  useEffect(() => {
    const fetchUserHome = async () => {
      try {
        const res = await api.get('/api/user/home');
        setReserved(res.data.reservedBooks);
      } catch (err) {
        console.error("Unauthorized or error", err);
      }
    };

    fetchUserHome();
  }, []);

  return (
    <>
      <PrivateHeader userRole="ROLE_USER" />
      <div>
        <h2 className="userhome-section-title">📖 Reserved Books</h2>
        {reserved.length === 0 ? (
          <div style={{ textAlign: 'center', color: '#888', fontSize: '1.1rem', margin: '32px 0' }}>
            <h3 className="userhome-section-title">📖 You Don't Reserved any Books Till NOW</h3>
          </div>
        ) : (
          <table className="userhome-table">
            <thead>
              <tr>
                <th>Book ID</th>
                <th>Title</th>
                <th>Author</th>
                <th>Category</th>
              </tr>
            </thead>
            <tbody>
              {reserved.map((book) => (
                <tr key={book.id}>
                  <td>{book.id}</td>
                  <td>{book.title}</td>
                  <td>{book.author}</td>
                  <td>{book.category}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
      <FooterAfterLogin/>
      
    </>
  );
}

export default Profile;