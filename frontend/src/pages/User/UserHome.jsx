import React, { useEffect, useState } from 'react';
import api from '../../services/api';
import '../CSS/UserHome.css';
import PrivateHeader from '../../Components/PrivateHeader';
import BooksTable from '../../Components/BooksTable';
import {Link} from 'react-router-dom'

const YEARS = ['1st Year', '2nd Year', '3rd Year', '4th Year'];

function UserHome() {
  const [books, setBooks] = useState([]);
  const [selectedYear, setSelectedYear] = useState(YEARS[0]);

  useEffect(() => {
    const fetchUserHome = async () => {
      try {
        const res = await api.get('/api/user/home');
        setBooks(res.data.books);
        console.log("Books fetched successfully:", res.data.books); 
      } catch (err) {
        console.error("Unauthorized or error", err);
      }
    };

    fetchUserHome();
  }, []);

  // Assuming each book has a 'year' property like '1st Year', '2nd Year', etc.
  const filteredBooks = books.filter(book => book.category === selectedYear);

  return (
    <>
      <PrivateHeader />
      <div className="userhome-container">
        <h1 className="userhome-title">📚 Books by Year</h1>
        <div style={{ display: 'flex', gap: 16, marginBottom: 24, flexWrap: 'wrap', justifyContent: 'center' }}>
          {YEARS.map(year => (
            <button
              key={year}
              onClick={() => setSelectedYear(year)}
              style={{
                padding: '10px 22px',
                borderRadius: 8,
                border: selectedYear === year ? '2px solid #2563eb' : '1px solid #b0c4de',
                background: selectedYear === year ? '#2563eb' : '#f7fafd',
                color: selectedYear === year ? '#fff' : '#2563eb',
                fontWeight: selectedYear === year ? 'bold' : 'normal',
                cursor: 'pointer',
                fontSize: 16,
                transition: 'all 0.2s'
              }}
            >
              {year}
            </button>
          ))}
        </div>
        <div style={{ 
          background: '#eaf4ff', 
          color: '#2563eb', 
          padding: '12px 18px', 
          borderRadius: 8, 
          marginBottom: 18, 
          fontWeight: 500, 
          textAlign: 'center' 
        }}>
          Note: You need to note the <b>Book ID</b> to reserve the book.
          <div>
            <button className="btn btn-primary"><Link to="/user/registerBook" style={{ color: 'Black', textDecoration: 'none', fontWeight: 500 }}>Register Book</Link></button>
          </div>
        </div>
        <BooksTable books={filteredBooks} />
        <div style={{ marginTop: 32 }}>
        
        </div>
      </div>
      <div className="userhome-footer">
        🏠 This is the Home Page of Library Management System
      </div>
    </>
  );
}

export default UserHome;