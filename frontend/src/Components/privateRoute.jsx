import React from 'react'
import { Navigate, Outlet } from 'react-router-dom';


function privateRoute() {
    
    const token = !!localStorage.getItem('token');
    return(token ? <Outlet /> : <Navigate to="/login" replace />)

}

export default privateRoute
