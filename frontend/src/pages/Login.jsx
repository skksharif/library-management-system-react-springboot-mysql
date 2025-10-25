import { useState } from 'react';
import api from '../services/api';
import './CSS/Login.css';
import PublicHeader from '../Components/publicHeader';
import Footer from '../Components/Footer';
import { notify } from '../helper/auth';

function Login() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await api.post('api/login', { username, password });
      res.data;
      console.log('Login successful:', res.data);
      console.log('The role is:', res.data.role);
      localStorage.setItem('token', 'true');
      localStorage.setItem('role', res.data.role);
      notify();
      alert('Login success');
      if (res.data.role === 'ROLE_USER') {
        window.location.href = 'user/UserHome';
      } else if (res.data.role === 'ROLE_ADMIN') {
        window.location.href = 'admin/adminHome';
      }
    } catch (err) {
      console.error(err);
      alert('Login failed');
    }
  };

  return (
    <div className="login-root">
      <PublicHeader />
      <div className='login-page-wrapper'>
        <form className="login-form" onSubmit={handleSubmit}>
          <h2>Login</h2>
          <h5 className='medium' style={{color: 'red'}}>Use user credentials if USER <br /> Admin credentials if ADMIN</h5>
          <input
            className="login-input"
            placeholder="Username"
            value={username}
            required
            onChange={(e) => setUsername(e.target.value)}
          />
          <input
            className="login-input"
            placeholder="Password"
            type="password"
            value={password}
            required
            onChange={(e) => setPassword(e.target.value)}
          />
          <button className="login-btn" type="submit">Login</button>
        </form>
      </div>
      <Footer />
    </div>
  );
}

export default Login;