import React from 'react'
import { Routes, Route, Link, Navigate } from 'react-router-dom'
import Login from './pages/Login'
import Register from './pages/Register'
import Dashboard from './pages/Dashboard'
import Jobs from './pages/Jobs'

function App(){
  const loggedIn = !!localStorage.getItem('token')
  return (
    <div className="app">
      <nav className="nav">
        <Link to="/">Home</Link>
        {loggedIn ? <Link to="/jobs">Jobs</Link> : <Link to="/login">Login</Link>}
        {loggedIn && <button onClick={()=>{localStorage.removeItem('token'); window.location='/';}}>Logout</button>}
      </nav>

      <Routes>
        <Route path='/' element={loggedIn ? <Navigate to="/dashboard" /> : <Navigate to="/login" />} />
        <Route path='/login' element={<Login/>} />
        <Route path='/register' element={<Register/>} />
        <Route path='/dashboard' element={<Dashboard/>} />
        <Route path='/jobs' element={<Jobs/>} />
      </Routes>
    </div>
  )
}
export default App
