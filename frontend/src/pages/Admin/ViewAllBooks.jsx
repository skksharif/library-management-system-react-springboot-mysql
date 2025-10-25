import React, { useEffect, useState } from 'react';
import api from '../../services/api';
import PrivateHeader from '../../Components/PrivateHeader';
import FooterAfterLogin from '../../Components/FooterAfterLogin';

function ViewAllBooks() {
  const [books, setBooks] = useState([]);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchBooks = async () => {
      try {
        const res = await api.get('/api/admin/books');
        setBooks(res.data);
      } catch (err) {
        setError('Failed to fetch books : ',err);
      }
    };
    fetchBooks();
  }, []);

  return (
    <div className="viewallbooks-root" style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <PrivateHeader userRole="ROLE_ADMIN" />
      <div style={{ flex: 1, padding: '40px 0', background: 'linear-gradient(135deg, #e0eafc 0%, #cfdef3 100%)' }}>
        <div style={{
          maxWidth: 1100,
          margin: '0 auto',
          background: '#fff',
          borderRadius: 16,
          boxShadow: '0 6px 32px rgba(60, 60, 120, 0.10)',
          padding: 32,
        }}>
          <h2 style={{ color: '#2563eb', marginBottom: 24, textAlign: 'center' }}>All Books in Library</h2>
          {error && <div style={{ color: '#f44336', marginBottom: 16 }}>{error}</div>}
          {books.length === 0 ? (
            <div style={{ textAlign: 'center', color: '#888', fontSize: 18 }}>No books found.</div>
          ) : (
            <table style={{ width: '100%', borderCollapse: 'collapse', background: '#fff', borderRadius: 10, overflow: 'hidden', boxShadow: '0 2px 12px rgba(60, 60, 120, 0.07)' }}>
              <thead>
                <tr style={{ background: '#4f8cff', color: '#fff' }}>
                  <th style={{ padding: '14px 10px' }}>Book ID</th>
                  <th style={{ padding: '14px 10px' }}>Title</th>
                  <th style={{ padding: '14px 10px' }}>Author</th>
                  <th style={{ padding: '14px 10px' }}>Category</th>
                  <th style={{ padding: '14px 10px' }}>Total Copies</th>
                  <th style={{ padding: '14px 10px' }}>Available Copies</th>
                </tr>
              </thead>
              <tbody className='table-striped' >
                {books.map(book => (
                  <tr key={book.id} style={{ background: '#f0f6ff' }}>
                    <td style={{ padding: '10px' }}>{book.id}</td>
                    <td style={{ padding: '10px' }}>{book.title}</td>
                    <td style={{ padding: '10px' }}>{book.author}</td>
                    <td style={{ padding: '10px' }}>{book.category}</td>
                    <td style={{ padding: '10px' }}>{book.totalCopies}</td>
                    <td style={{ padding: '10px' }}>{book.availableCopies}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>
      <FooterAfterLogin />
    </div>
  );
}

export default ViewAllBooks;