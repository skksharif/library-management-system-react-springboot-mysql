import React, { useState } from 'react';
import api from '../../services/api';
import PrivateHeader from '../../Components/PrivateHeader';
import FooterAfterLogin from '../../Components/FooterAfterLogin';
import '../CSS/BookRegestration.css';

function BookRegister() {
  const [bookId, setBookId] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  const handleReserve = async (e) => {
    e.preventDefault();
    setMessage('');
    setError('');
    if (!bookId.trim()) {
      setError('Please enter a valid Book ID.');
      return;
    }
    try {
      await api.post(`/api/user/reserve/${bookId}`);
      setMessage('Book reserved successfully!');
      setBookId('');
    } catch (err) {
      setError(
        err.response?.data?.message ||
        'Failed to reserve the book. You Already Reserved this Book '
      );
    }
  };

  return (
    <div className="bookregister-root">
      <PrivateHeader userRole={localStorage.getItem('role') || 'ROLE_USER'} />
      <div className="bookregister-wrapper">
        <form className="bookregister-form" onSubmit={handleReserve}>
          <h2>Reserve a Book</h2>
          {message && <div className="bookregister-success">{message}</div>}
          {error && <div className="bookregister-error">{error}</div>}
          <input
            className="bookregister-input"
            type="text"
            placeholder="Enter Book ID"
            value={bookId}
            onChange={(e) => setBookId(e.target.value)}
            required
          />
          <button className="bookregister-btn" type="submit">
            Reserve Book
          </button>
        </form>
      </div>
      <FooterAfterLogin />
    </div>
  );
}

export default BookRegister;