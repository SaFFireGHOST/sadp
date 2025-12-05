import React, { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import api from '../api'

const Login = () => {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [role, setRole] = useState('student')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const navigate = useNavigate()

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setError('')
    try {
      const res = await api.post('/auth/login', { email, password, role })
      localStorage.setItem('token', res.data.token)
      localStorage.setItem('role', res.data.role)
      if (role === 'student') navigate('/student')
      if (role === 'institution') navigate('/institution')
      if (role === 'industry') navigate('/industry')
    } catch (err) {
      setError(err.response?.data?.error || 'Login failed')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="container">
      <h1 className="page-title">Portal Login</h1>
      <p className="page-subtitle">Access your stakeholder dashboard</p>
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label className="form-label">Email Address</label>
          <input placeholder="Enter your email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
        </div>
        <div className="form-group">
          <label className="form-label">Password</label>
          <input placeholder="Enter your password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} disabled={role !== 'student'} required={role === 'student'} />
          {role !== 'student' && <small style={{ color: '#64748b' }}>Password not required for {role} demo access</small>}
        </div>
        <div className="form-group">
          <label className="form-label">Role</label>
          <select value={role} onChange={(e) => setRole(e.target.value)}>
            <option value="student">Student</option>
            <option value="institution">Institution</option>
            <option value="industry">Industry</option>
          </select>
        </div>
        {error && <div className="message error">{error}</div>}
        <button type="submit" disabled={loading}>{loading ? 'Signing in...' : 'Sign In'}</button>
      </form>
      <p style={{ textAlign: 'center', marginTop: '24px', color: '#64748b' }}>
        New student? <Link to="/signup" style={{ color: '#3b82f6', fontWeight: '600' }}>Create account</Link>
      </p>
    </div>
  )
}

export default Login
