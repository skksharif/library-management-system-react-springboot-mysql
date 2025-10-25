import React, { useState } from 'react';
import api from '../../services/api';
import PrivateHeader from '../../Components/PrivateHeader';
import FooterAfterLogin from '../../Components/FooterAfterLogin';

function DeleteBook() {
  const [bookId, setBookId] = useState('');
  const [success, setSuccess] = useState('');
  const [error, setError] = useState('');

  const handleDelete = async (e) => {
    e.preventDefault();
    setSuccess('');
    setError('');
    if (!bookId) {
      setError('Please enter a Book ID.');
      return;
    }
    try {
      await api.delete(`/api/admin/books/${bookId}`);
      setSuccess('Book deleted successfully!');
      setBookId('');
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to delete book. The Book is still reserved');
        // setError(err);
    }
  };

  return (
    <div className="addbook-root" style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <PrivateHeader userRole="ROLE_ADMIN" />
      <div style={{
        flex: 1,
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        background: 'linear-gradient(135deg, #e0eafc 0%, #cfdef3 100%)'
      }}>
        <form
          onSubmit={handleDelete}
          style={{
            background: '#fff',
            padding: 32,
            borderRadius: 12,
            boxShadow: '0 4px 24px rgba(60, 60, 120, 0.10)',
            display: 'flex',
            flexDirection: 'column',
            gap: 18,
            minWidth: 320,
            maxWidth: 400,
            width: '100%'
          }}
        >
          <h2 style={{ textAlign: 'center', color: '#f44336', marginBottom: 8 }}>Delete Book</h2>
          {success && <div style={{ color: '#388e3c', background: '#eaffea', padding: 8, borderRadius: 6, textAlign: 'center' }}>{success}</div>}
          {error && <div style={{ color: '#f44336', background: '#ffeaea', padding: 8, borderRadius: 6, textAlign: 'center' }}>{error}</div>}
          <input
            type="text"
            name="bookId"
            placeholder="Book ID"
            value={bookId}
            onChange={e => setBookId(e.target.value)}
            required
            style={{ padding: 12, borderRadius: 6, border: '1px solid #b0c4de', fontSize: 16 }}
          />
          <button
            type="submit"
            style={{
              padding: 12,
              background: '#f44336',
              color: 'white',
              border: 'none',
              borderRadius: 6,
              fontSize: 16,
              fontWeight: 'bold',
              cursor: 'pointer',
              transition: 'background 0.2s'
            }}
          >
            Delete Book
          </button>
        </form>
      </div>
      <FooterAfterLogin />
    </div>
  );
}

export default DeleteBook;