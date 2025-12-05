import React from 'react'
import { Routes, Route, Link, useNavigate } from 'react-router-dom'
import Login from './pages/Login'
import Signup from './pages/Signup'
import InstitutionSignup from './pages/InstitutionSignup'
import IndustrySignup from './pages/IndustrySignup'
import StudentDashboard from './pages/StudentDashboard'
import IndustryDashboard from './pages/IndustryDashboard'
import InstitutionDashboard from './pages/InstitutionDashboard'
import ProtectedRoute from './components/ProtectedRoute'

const Home = () => (
  <div className="container">
    <h1 className="page-title">TA-1 Stakeholder Portals</h1>
    <p className="page-subtitle">National Skills Database - Comprehensive platform for students, institutions, and industry partners</p>
    
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '24px', margin: '32px 0' }}>
      <div className="feature-card">
        <h3>🎓 Students</h3>
        <p>Build your skills portfolio, upload certificates, and get matched with opportunities</p>
        <Link to="/signup" className="feature-link">Register as Student</Link>
      </div>
      <div className="feature-card">
        <h3>🏢 Institutions</h3>
        <p>Manage course catalogs, issue verified certificates, and track student progress</p>
        <Link to="/signup/institution" className="feature-link">Register Institution</Link>
      </div>
      <div className="feature-card">
        <h3>🏢 Industry Partners</h3>
        <p>Post job openings, find qualified candidates, and access talent analytics</p>
        <Link to="/signup/industry" className="feature-link">Register Company</Link>
      </div>
    </div>
    
    <div className="home-actions">
      <Link to="/login">Already Registered? Login</Link>
    </div>
  </div>
)

const Layout = ({ children }) => {
  const navigate = useNavigate()
  const role = localStorage.getItem('role')
  const handleLogout = () => {
    localStorage.removeItem('token')
    localStorage.removeItem('role')
    navigate('/login')
  }

  return (
    <>
      <nav className="navbar">
        <div className="brand"><Link to="/">TA-1</Link></div>
        <div className="nav-links">
          <Link to="/student">Student Portal</Link>
          <Link to="/institution">Institution Portal</Link>
          <Link to="/industry">Industry Portal</Link>
        </div>
        <div>
          {role ? (
            <button onClick={handleLogout} className="btn-secondary">Logout ({role})</button>
          ) : (
            <Link to="/login">Login</Link>
          )}
        </div>
      </nav>
      {children}
    </>
  )
}

const App = () => (
  <Layout>
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/login" element={<Login />} />
      <Route path="/signup" element={<Signup />} />
      <Route path="/signup/institution" element={<InstitutionSignup />} />
      <Route path="/signup/industry" element={<IndustrySignup />} />
      <Route
        path="/student"
        element={
          <ProtectedRoute allowedRoles={['student']}>
            <StudentDashboard />
          </ProtectedRoute>
        }
      />
      <Route
        path="/institution"
        element={
          <ProtectedRoute allowedRoles={['institution']}>
            <InstitutionDashboard />
          </ProtectedRoute>
        }
      />
      <Route
        path="/industry"
        element={
          <ProtectedRoute allowedRoles={['industry']}>
            <IndustryDashboard />
          </ProtectedRoute>
        }
      />
    </Routes>
  </Layout>
)

export default App
