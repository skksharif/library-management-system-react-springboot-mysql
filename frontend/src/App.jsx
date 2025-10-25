import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import Login from './pages/Login';
import UserHome from './pages/User/UserHome';
import Logout from './pages/logout';
import About from './pages/About';
import Service from './pages/Services';
import Profile from './pages/Profile';
import PrivateRoute from './Components/privateRoute';
import Register from './pages/Register';
import BookRegister from './pages/User/BookRegister';
import AdminHome from './pages/Admin/adminHome';
import UserReservedBooks from './pages/Admin/UserReservedBooks';
import AddBook from './pages/Admin/addbook';
import ViewAllBooks from './pages/Admin/ViewAllBooks';
import UpdateBook from './pages/Admin/UpdateBook';
import DeleteBook from './pages/Admin/DeleteBook';


function App() {
 

  return (

     <Router>
      <Routes>

        {/* public routes  */}
        < Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/logout" element={<Logout />} />
        <Route path="/about" element={<About />} />
        <Route path= "/services" element= {<Service/>} />
         <Route path= "/profile" element= {<Profile/>} />
        <Route path= "/register" element= {<Register/>} />

         {/* private routes for user  */}
         <Route path="/user" element={<PrivateRoute/>} >
            <Route path="userhome" element={<UserHome />} />
            <Route path="registerBook" element={<BookRegister />} />

        </Route>

            {/* private routes for admin  */}
         <Route path="/admin" element={<PrivateRoute/>} >
            <Route path="adminHome" element={<AdminHome />} />
            <Route path="add-book" element={<AddBook />} />
            <Route path="view-all-books" element={<ViewAllBooks />} />
            <Route path="update-book" element={<UpdateBook />} />
             <Route path="delete-book" element={<DeleteBook />} />
            <Route path="adminHome/user-reserved-books" element={<UserReservedBooks />} />

            

        </Route>
        {/* Add register, profile, reserve book etc. */}
      </Routes>
    </Router>
  );
}

export default App
