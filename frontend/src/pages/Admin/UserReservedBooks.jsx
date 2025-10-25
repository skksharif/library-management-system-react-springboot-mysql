import React from 'react';
import { useLocation } from 'react-router-dom';
import PrivateHeader from '../../Components/PrivateHeader';
import FooterAfterLogin from '../../Components/FooterAfterLogin';

function UserReservedBooks() {
  const location = useLocation();
  const { username, reservedBooks } = location.state || {};

  return (
    <>
      <PrivateHeader userRole="ROLE_ADMIN" />
      <div style={{ padding: '32px', maxWidth: 800, margin: '0 auto' }}>
        <h2>Books Reserved by <span style={{ color: '#2563eb' }}>{username}</span></h2>
        {reservedBooks && reservedBooks.length > 0 ? (
          <table className="table table-bordered" style={{ marginTop: 24 }}>
            <thead>
              <tr>
                <th>Book ID</th>
                <th>Title</th>
                <th>Author</th>
                <th>Category</th>
                {/* Add more columns if needed */}
              </tr>
            </thead>
            <tbody>
              {reservedBooks.map(book => (
                <tr key={book.id}>
                  <td>{book.id}</td>
                  <td>{book.title}</td>
                  <td>{book.author}</td>
                  <td>{book.category}</td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : (
          <div style={{ marginTop: 24, color: '#888' }}>No books reserved by this user.</div>
        )}
      </div>
      <FooterAfterLogin />
    </>
  );
}

export default UserReservedBooks;