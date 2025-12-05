import React, { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import api from '../api'

const InstitutionSignup = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    accreditation_id: '',
    contact_info: {
      phone: '',
      address: '',
      website: ''
    }
  })
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const navigate = useNavigate()

  const handleChange = (e) => {
    const { name, value } = e.target
    if (name.startsWith('contact_')) {
      const field = name.replace('contact_', '')
      setFormData(prev => ({
        ...prev,
        contact_info: { ...prev.contact_info, [field]: value }
      }))
    } else {
      setFormData(prev => ({ ...prev, [name]: value }))
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setLoading(true)
    try {
      const res = await api.post('/auth/signup/institution', formData)
      localStorage.setItem('token', res.data.token)
      localStorage.setItem('role', 'institution')
      navigate('/institution')
    } catch (err) {
      setError(err.response?.data?.error || 'Registration failed')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="container">
      <h1 className="page-title">Institution Registration</h1>
      <p className="page-subtitle">Join as an accredited educational institution</p>
      
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label className="form-label">Institution Name</label>
          <input
            name="name"
            placeholder="Enter institution name"
            value={formData.name}
            onChange={handleChange}
            required
          />
        </div>
        
        <div className="form-group">
          <label className="form-label">Official Email</label>
          <input
            name="email"
            type="email"
            placeholder="institution@domain.edu"
            value={formData.email}
            onChange={handleChange}
            required
          />
        </div>
        
        <div className="form-group">
          <label className="form-label">Accreditation ID</label>
          <input
            name="accreditation_id"
            placeholder="Enter official accreditation identifier"
            value={formData.accreditation_id}
            onChange={handleChange}
            required
          />
        </div>
        
        <div className="form-group">
          <label className="form-label">Phone Number</label>
          <input
            name="contact_phone"
            type="tel"
            placeholder="Institution phone number"
            value={formData.contact_info.phone}
            onChange={handleChange}
          />
        </div>
        
        <div className="form-group">
          <label className="form-label">Address</label>
          <textarea
            name="contact_address"
            placeholder="Institution address"
            value={formData.contact_info.address}
            onChange={handleChange}
            rows="3"
          />
        </div>
        
        <div className="form-group">
          <label className="form-label">Website</label>
          <input
            name="contact_website"
            type="url"
            placeholder="https://institution-website.edu"
            value={formData.contact_info.website}
            onChange={handleChange}
          />
        </div>
        
        {error && <div className="message error">{error}</div>}
        <button type="submit" disabled={loading}>
          {loading ? 'Registering Institution...' : 'Register Institution'}
        </button>
      </form>
      
      <p style={{ textAlign: 'center', marginTop: '24px', color: '#64748b' }}>
        Already registered? <Link to="/login" style={{ color: '#3b82f6', fontWeight: '600' }}>Sign in</Link>
      </p>
    </div>
  )
}

export default InstitutionSignup