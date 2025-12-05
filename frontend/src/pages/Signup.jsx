import React, { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import api from '../api'

const Signup = () => {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const navigate = useNavigate()

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setLoading(true)
    try {
      const res = await api.post('/auth/signup', { name, email, password })
      localStorage.setItem('token', res.data.token)
      localStorage.setItem('role', 'student')
      navigate('/student')
    } catch (err) {
      setError(err.response?.data?.error || 'Signup failed')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="container">
      <h1 className="page-title">Student Registration</h1>
      <p className="page-subtitle">Join the National Skills Database</p>
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label className="form-label">Full Name</label>
          <input placeholder="Enter your full name" value={name} onChange={(e) => setName(e.target.value)} required />
        </div>
        <div className="form-group">
          <label className="form-label">Email Address</label>
          <input placeholder="Enter your email address" type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
        </div>
        <div className="form-group">
          <label className="form-label">Password</label>
          <input placeholder="Create a secure password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} required />
        </div>
        {error && <div className="message error">{error}</div>}
        <button type="submit" disabled={loading}>{loading ? 'Creating Account...' : 'Create Account'}</button>
      </form>
      <p style={{ textAlign: 'center', marginTop: '24px', color: '#64748b' }}>
        Already have an account? <Link to="/login" style={{ color: '#3b82f6', fontWeight: '600' }}>Sign in</Link>
      </p>
    </div>
  )
}

export default Signup
