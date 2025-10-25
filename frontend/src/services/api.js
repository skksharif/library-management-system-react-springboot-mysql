import axios from 'axios';

const api = axios.create({
  baseURL: 'http://localhost:2329', // Replace with your Spring Boot backend URL
  withCredentials: true,            // If using cookies for auth
  headers: {
    'Content-Type': 'application/x-www-form-urlencoded'
  }
});

export default api;
