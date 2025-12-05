import React, { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import api from '../api'

const IndustrySignup = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company_size: '',
    industry_type: '',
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
      const res = await api.post('/auth/signup/industry', formData)
      localStorage.setItem('token', res.data.token)
      localStorage.setItem('role', 'industry')
      navigate('/industry')
    } catch (err) {
      setError(err.response?.data?.error || 'Registration failed')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="container">
      <h1 className="page-title">Company Registration</h1>
      <p className="page-subtitle">Join as an industry partner for talent acquisition</p>
      
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label className="form-label">Company Name</label>
          <input
            name="name"
            placeholder="Enter company name"
            value={formData.name}
            onChange={handleChange}
            required
          />
        </div>
        
        <div className="form-group">
          <label className="form-label">Business Email</label>
          <input
            name="email"
            type="email"
            placeholder="hr@company.com"
            value={formData.email}
            onChange={handleChange}
            required
          />
        </div>
        
        <div className="form-group">
          <label className="form-label">Company Size</label>
          <select
            name="company_size"
            value={formData.company_size}
            onChange={handleChange}
            required
          >
            <option value="">Select company size</option>
            <option value="1-10">1-10 employees</option>
            <option value="11-50">11-50 employees</option>
            <option value="51-200">51-200 employees</option>
            <option value="201-1000">201-1000 employees</option>
            <option value="1000+">1000+ employees</option>
          </select>
        </div>
        
        <div className="form-group">
          <label className="form-label">Industry Type</label>
          <select
            name="industry_type"
            value={formData.industry_type}
            onChange={handleChange}
            required
          >
            <option value="">Select industry</option>
            <option value="Technology">Technology</option>
            <option value="Healthcare">Healthcare</option>
            <option value="Finance">Finance</option>
            <option value="Manufacturing">Manufacturing</option>
            <option value="Retail">Retail</option>
            <option value="Education">Education</option>
            <option value="Other">Other</option>
          </select>
        </div>
        
        <div className="form-group">
          <label className="form-label">Phone Number</label>
          <input
            name="contact_phone"
            type="tel"
            placeholder="Company phone number"
            value={formData.contact_info.phone}
            onChange={handleChange}
          />
        </div>
        
        <div className="form-group">
          <label className="form-label">Address</label>
          <textarea
            name="contact_address"
            placeholder="Company headquarters address"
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
            placeholder="https://company-website.com"
            value={formData.contact_info.website}
            onChange={handleChange}
          />
        </div>
        
        {error && <div className="message error">{error}</div>}
        <button type="submit" disabled={loading}>
          {loading ? 'Registering Company...' : 'Register Company'}
        </button>
      </form>
      
      <p style={{ textAlign: 'center', marginTop: '24px', color: '#64748b' }}>
        Already registered? <Link to="/login" style={{ color: '#3b82f6', fontWeight: '600' }}>Sign in</Link>
      </p>
    </div>
  )
}

export default IndustrySignup