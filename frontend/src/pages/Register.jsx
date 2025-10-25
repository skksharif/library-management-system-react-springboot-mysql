import React, { useState } from 'react';
import api from '../services/api';
import PublicHeader from '../Components/publicHeader';
import Footer from '../Components/Footer';
import './CSS/Register.css';

function Register() {
  const [form, setForm] = useState({
    username: '',
    password: '',
    confirmPassword: '',
  });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setError('');
    setSuccess('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (form.password !== form.confirmPassword) {
      setError('Passwords do not match.');
      return;
    }
    try {
      await api.post('/api/register', {
        username: form.username,
        password: form.password,
      });
      setSuccess('Registration successful! You can now log in.');
      setForm({ username: '', password: '', confirmPassword: '' });
    } catch (err) {
      setError(err.response?.data?.message || 'Registration failed User Already Exists. Try a different username.');
    }
  };

  return (
    <div className="register-root">
      <PublicHeader />
      <div className="register-page-wrapper">
        <form className="register-form" onSubmit={handleSubmit}>
          <h2>Register</h2>
          {error && <div className="register-error">{error}</div>}
          {success && <div className="register-success">{success}</div>}
          <input
            className="register-input"
            type="text"
            name="username"
            placeholder="Username"
            value={form.username}
            onChange={handleChange}
            required
          />
          <input
            className="register-input"
            type="password"
            name="password"
            placeholder="Password"
            value={form.password}
            onChange={handleChange}
            required
          />
          <input
            className="register-input"
            type="password"
            name="confirmPassword"
            placeholder="Confirm Password"
            value={form.confirmPassword}
            onChange={handleChange}
            required
          />
          <button className="register-btn" type="submit">Register</button>
        </form>
      </div>
      <Footer />
    </div>
  );
}

export default Register;