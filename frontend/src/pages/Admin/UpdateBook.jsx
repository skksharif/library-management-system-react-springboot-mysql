import React, { useState } from 'react';
import api from '../../services/api';
import PrivateHeader from '../../Components/PrivateHeader';
import FooterAfterLogin from '../../Components/FooterAfterLogin';

function UpdateBook() {
  const [bookId, setBookId] = useState('');
  const [form, setForm] = useState({
    title: '',
    author: '',
    category: '',
    totalCopies: '',
    availableCopies: '',
  });
  const [success, setSuccess] = useState('');
  const [error, setError] = useState('');

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setSuccess('');
    setError('');
  };

  const handleBookIdChange = (e) => {
    setBookId(e.target.value);
    setSuccess('');
    setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSuccess('');
    setError('');
    if (
      !bookId ||
      !form.title ||
      !form.author ||
      !form.category ||
      !form.totalCopies ||
      !form.availableCopies
    ) {
      setError('Please fill in all fields.');
      return;
    }
    try {
      await api.put(`/api/admin/updateBook/${bookId}`, {
        ...form,
        totalCopies: parseInt(form.totalCopies, 10),
        availableCopies: parseInt(form.availableCopies, 10),
      });
      setSuccess('Book updated successfully!');
      setBookId('');
      setForm({
        title: '',
        author: '',
        category: '',
        totalCopies: '',
        availableCopies: '',
      });
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to update book.');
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
          onSubmit={handleSubmit}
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
          <h2 className='medium'style={{ textAlign: 'center', color: '#2563eb', marginBottom: 8 }}>Update Book </h2>
          <h3 className='medium'style={{ textAlign: 'center', color: 'red', marginBottom: 8 }}>Please note the Book Id before updating the Book </h3>
          {success && <div style={{ color: '#388e3c', background: '#eaffea', padding: 8, borderRadius: 6, textAlign: 'center' }}>{success}</div>}
          {error && <div style={{ color: '#f44336', background: '#ffeaea', padding: 8, borderRadius: 6, textAlign: 'center' }}>{error}</div>}
          <input
            type="text"
            name="bookId"
            placeholder="Book ID"
            value={bookId}
            onChange={handleBookIdChange}
            required
            style={{ padding: 12, borderRadius: 6, border: '1px solid #b0c4de', fontSize: 16 }}
          />
          <input
            type="text"
            name="title"
            placeholder="Title"
            value={form.title}
            onChange={handleChange}
            required
            style={{ padding: 12, borderRadius: 6, border: '1px solid #b0c4de', fontSize: 16 }}
          />
          <input
            type="text"
            name="author"
            placeholder="Author"
            value={form.author}
            onChange={handleChange}
            required
            style={{ padding: 12, borderRadius: 6, border: '1px solid #b0c4de', fontSize: 16 }}
          />
          <select
            name="category"
            value={form.category}
            onChange={handleChange}
            required
            style={{ padding: 12, borderRadius: 6, border: '1px solid #b0c4de', fontSize: 16 }}
          >
            <option value="">Select Category (Year)</option>
            <option value="1st Year">1st Year</option>
            <option value="2nd Year">2nd Year</option>
            <option value="3rd Year">3rd Year</option>
            <option value="4th Year">4th Year</option>
          </select>
          <input
            type="number"
            name="totalCopies"
            placeholder="Total Copies"
            value={form.totalCopies}
            onChange={handleChange}
            min="1"
            required
            style={{ padding: 12, borderRadius: 6, border: '1px solid #b0c4de', fontSize: 16 }}
          />
          <input
            type="number"
            name="availableCopies"
            placeholder="Available Copies"
            value={form.availableCopies}
            onChange={handleChange}
            min="0"
            required
            style={{ padding: 12, borderRadius: 6, border: '1px solid #b0c4de', fontSize: 16 }}
          />
          <button
            type="submit"
            style={{
              padding: 12,
              background: '#4f8cff',
              color: 'white',
              border: 'none',
              borderRadius: 6,
              fontSize: 16,
              fontWeight: 'bold',
              cursor: 'pointer',
              transition: 'background 0.2s'
            }}
          >
            Update Book
          </button>
        </form>
      </div>
      <FooterAfterLogin />
    </div>
  );
}

export default UpdateBook;