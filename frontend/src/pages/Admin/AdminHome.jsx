import React, { useState, useEffect } from 'react';
import '../CSS/UserHome.css';
import api from '../../services/api';
import { Link, useNavigate} from 'react-router-dom';
import PrivateHeader from '../../Components/PrivateHeader';
import FooterAfterLogin from '../../Components/FooterAfterLogin';

function AdminHome() {
  const [users, setUsers] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
  const fetchAdminHome = async () => {
    try {
      const res = await api.get('api/admin/users');
      // If res.data is an array, use it directly; if it's an object, use res.data.users
      setUsers(Array.isArray(res.data) ? res.data : res.data.users || []);
    } catch (err) {
      console.error("Unauthorized or error", err);
      setUsers([]);
    }
  };
  fetchAdminHome();
}, []);

  // Filter out admin entries
  // const filteredUsers = users.filter(user => user.role !== 'ADMIN' && user.role !== 'ROLE_ADMIN');
 const filteredUsers = (users || []).filter(user => user.role !== 'ADMIN' && user.role !== 'ROLE_ADMIN');
  const handleUsernameClick = async (username) => {
    try {
      const res = await api.post(`/api/admin/user-books/${username}`);
      navigate('user-reserved-books',{
        state: {
          username,
          reservedBooks : res.data
        }
      });
      console.log("Books reserved by", username, ":", res.data);
    } catch (err) {
      console.error("Failed to fetch books for", username, ":", err);
    }
  };

  return (
    <>
      <PrivateHeader userRole="ROLE_ADMIN" />

      <div style={{ padding: '20px', textAlign: 'center' }}>
        <h2 style={{ fontWeight: 'bold', color: '#2d3a4b' }}>Welcome Admin 👋</h2>
        <p style={{ fontSize: '16px', color: '#555' }}>Manage your library users and monitor their reserved books.</p>
      </div>

      <div className='userhome-container' style={{ display: 'flex', gap: 16, marginBottom: 24, flexWrap: 'wrap', justifyContent: 'center' }}>
        <Link to="/admin/add-book" className='btn btn-success'>Add Book</Link>
        <Link to="/admin/update-book" className='btn btn-warning text-white'>Update Book</Link>
        <Link to="/admin/delete-book" className='btn btn-danger'>Delete Book</Link>
        <Link to="/admin/view-all-books" className='btn btn-success'>View All Books</Link>
      </div>

      <div style={{ width: '90%', margin: 'auto', marginTop: 20 }}>
        <h4 style={{ marginBottom: 12, textAlign: 'center', color: '#333' }}>Registered Users</h4>
        <table className="table table-striped table-bordered text-center">
          <thead className="table-dark">
            <tr>
              <th>ID</th>
              <th>Username</th>
              <th>Role</th>
            </tr>
          </thead>
          <tbody>
            {filteredUsers.length === 0 ? (
              <tr>
                <td colSpan="3">No users found.</td>
              </tr>
            ) : (
              filteredUsers.map((user) => (
                <tr key={user.id}>
                  <td>{user.id}</td>
                  <td style={{ cursor: 'pointer', color: '#007bff', textDecoration: 'underline' }}
                      onClick={() => handleUsernameClick(user.username)}>
                    {user.username}
                  </td>
                  <td>{user.role.replace('ROLE_', '')}</td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
      <FooterAfterLogin/>
    </>
  );
}


export default AdminHome;
