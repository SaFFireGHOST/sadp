import React, { useState, useEffect } from 'react'
import api from '../api'

const CourseForm = ({ onCourseAdded }) => {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    duration: '',
    skills_taught: '',
    certification_type: ''
  })
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    try {
      await api.post('/institution/courses', {
        ...formData,
        skills_taught: formData.skills_taught.split(',').map(s => s.trim())
      })
      setFormData({ title: '', description: '', duration: '', skills_taught: '', certification_type: '' })
      onCourseAdded()
    } catch (err) {
      console.error('Error adding course:', err)
    } finally {
      setLoading(false)
    }
  }

  return (
    <form onSubmit={handleSubmit}>
      <div className="form-group">
        <label className="form-label">Course Title</label>
        <input placeholder="e.g., Advanced Python Programming" value={formData.title} onChange={(e) => setFormData({...formData, title: e.target.value})} required />
      </div>
      <div className="form-group">
        <label className="form-label">Description</label>
        <textarea placeholder="Course description and objectives" value={formData.description} onChange={(e) => setFormData({...formData, description: e.target.value})} rows="3" required />
      </div>
      <div className="form-group">
        <label className="form-label">Duration</label>
        <input placeholder="e.g., 12 weeks, 40 hours" value={formData.duration} onChange={(e) => setFormData({...formData, duration: e.target.value})} required />
      </div>
      <div className="form-group">
        <label className="form-label">Skills Taught</label>
        <input placeholder="Python, Web Development, APIs (comma-separated)" value={formData.skills_taught} onChange={(e) => setFormData({...formData, skills_taught: e.target.value})} required />
      </div>
      <div className="form-group">
        <label className="form-label">Certification Type</label>
        <select value={formData.certification_type} onChange={(e) => setFormData({...formData, certification_type: e.target.value})} required>
          <option value="">Select certification type</option>
          <option value="Certificate of Completion">Certificate of Completion</option>
          <option value="Professional Certificate">Professional Certificate</option>
          <option value="Industry Certification">Industry Certification</option>
          <option value="Academic Credit">Academic Credit</option>
        </select>
      </div>
      <button type="submit" disabled={loading}>{loading ? 'Adding...' : 'Add Course'}</button>
    </form>
  )
}

const CourseList = ({ courses }) => (
  <div>
    {courses.length === 0 ? (
      <p style={{ color: '#64748b', textAlign: 'center', padding: '20px' }}>No courses in catalog yet.</p>
    ) : (
      courses.map((course, index) => (
        <div key={index} className="skill-item">
          <div className="skill-name">{course.title}</div>
          <div className="skill-evidence">
            Duration: {course.duration} | Skills: {course.skills_taught.join(', ')} | Type: {course.certification_type}
          </div>
        </div>
      ))
    )}
  </div>
)

const CertificateIssueForm = ({ onCertificateIssued }) => {
  const [formData, setFormData] = useState({
    student_email: '',
    course_title: '',
    completion_date: '',
    grade: '',
    skills_verified: ''
  })
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    try {
      await api.post('/institution/certificates/issue', {
        ...formData,
        skills_verified: formData.skills_verified.split(',').map(s => s.trim())
      })
      setFormData({ student_email: '', course_title: '', completion_date: '', grade: '', skills_verified: '' })
      onCertificateIssued()
    } catch (err) {
      console.error('Error issuing certificate:', err)
    } finally {
      setLoading(false)
    }
  }

  return (
    <form onSubmit={handleSubmit}>
      <div className="form-group">
        <label className="form-label">Student Email</label>
        <input type="email" placeholder="student@email.com" value={formData.student_email} onChange={(e) => setFormData({...formData, student_email: e.target.value})} required />
      </div>
      <div className="form-group">
        <label className="form-label">Course Title</label>
        <input placeholder="Course completed by student" value={formData.course_title} onChange={(e) => setFormData({...formData, course_title: e.target.value})} required />
      </div>
      <div className="form-group">
        <label className="form-label">Completion Date</label>
        <input type="date" value={formData.completion_date} onChange={(e) => setFormData({...formData, completion_date: e.target.value})} required />
      </div>
      <div className="form-group">
        <label className="form-label">Grade/Score</label>
        <input placeholder="A+, 95%, Pass, etc." value={formData.grade} onChange={(e) => setFormData({...formData, grade: e.target.value})} required />
      </div>
      <div className="form-group">
        <label className="form-label">Skills Verified</label>
        <input placeholder="Python, Data Analysis (comma-separated)" value={formData.skills_verified} onChange={(e) => setFormData({...formData, skills_verified: e.target.value})} />
      </div>
      <button type="submit" disabled={loading}>{loading ? 'Issuing...' : 'Issue Certificate'}</button>
    </form>
  )
}

const CertificateList = ({ certificates }) => (
  <div>
    {certificates.length === 0 ? (
      <p style={{ color: '#64748b', textAlign: 'center', padding: '20px' }}>No certificates issued yet.</p>
    ) : (
      certificates.map((cert, index) => (
        <div key={index} className="skill-item">
          <div className="skill-name">{cert.course_title}</div>
          <div className="skill-evidence">
            Student: {cert.student_email} | Grade: {cert.grade} | Issued: {cert.issued_at?.split('T')[0]}
            {cert.verification_id && <span style={{ color: '#3b82f6', marginLeft: '8px' }}>ID: {cert.verification_id}</span>}
          </div>
        </div>
      ))
    )}
  </div>
)

const CertificateVerification = () => {
  const [verificationId, setVerificationId] = useState('')
  const [result, setResult] = useState(null)
  const [loading, setLoading] = useState(false)

  const handleVerify = async (e) => {
    e.preventDefault()
    if (!verificationId.trim()) return
    
    setLoading(true)
    try {
      const res = await api.get(`/institution/certificates/verify/${verificationId}`)
      setResult(res.data)
    } catch (err) {
      setResult({ valid: false, error: 'Certificate not found or invalid' })
    } finally {
      setLoading(false)
    }
  }

  return (
    <div>
      <form onSubmit={handleVerify}>
        <div className="form-group">
          <label className="form-label">Verification ID</label>
          <input placeholder="Enter certificate verification ID" value={verificationId} onChange={(e) => setVerificationId(e.target.value)} />
        </div>
        <button type="submit" disabled={loading}>{loading ? 'Verifying...' : 'Verify Certificate'}</button>
      </form>
      
      {result && (
        <div style={{ marginTop: '16px' }}>
          {result.valid ? (
            <div className="message success">
              ✅ Valid Certificate<br />
              Institution: {result.certificate?.name}<br />
              Certificate Details: {JSON.stringify(result.certificate?.certificates_issued?.[0] || {}, null, 2)}
            </div>
          ) : (
            <div className="message error">❌ {result.error || 'Invalid Certificate'}</div>
          )}
        </div>
      )}
    </div>
  )
}

const InstitutionDashboard = () => {
  const [dashboard, setDashboard] = useState(null)
  const [loading, setLoading] = useState(true)
  const [activeTab, setActiveTab] = useState('overview')

  const fetchDashboard = async () => {
    try {
      const res = await api.get('/institution/dashboard')
      setDashboard(res.data)
    } catch (err) {
      console.error('Error fetching dashboard:', err)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchDashboard()
  }, [])

  if (loading) return <div className="container loading">Loading institution dashboard...</div>
  if (!dashboard) return <div className="container"><div className="message error">Institution not found</div></div>

  return (
    <div className="container">
      <h1 className="page-title">Institution Portal</h1>
      <p className="page-subtitle">Welcome, {dashboard.name}! Status: {dashboard.status}</p>

      <div className="nav-tabs">
        <button className={activeTab === 'overview' ? 'active' : ''} onClick={() => setActiveTab('overview')}>Overview</button>
        <button className={activeTab === 'courses' ? 'active' : ''} onClick={() => setActiveTab('courses')}>Course Catalog</button>
        <button className={activeTab === 'certificates' ? 'active' : ''} onClick={() => setActiveTab('certificates')}>Certificates</button>
        <button className={activeTab === 'verification' ? 'active' : ''} onClick={() => setActiveTab('verification')}>Verification</button>
      </div>

      {activeTab === 'overview' && (
        <div className="card">
          <h3>📊 Institution Overview</h3>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '16px', marginTop: '16px' }}>
            <div className="stat-card">
              <div className="stat-number">{dashboard.courses?.length || 0}</div>
              <div className="stat-label">Courses</div>
            </div>
            <div className="stat-card">
              <div className="stat-number">{dashboard.certificates_issued?.length || 0}</div>
              <div className="stat-label">Certificates Issued</div>
            </div>
            <div className="stat-card">
              <div className="stat-number">{dashboard.status === 'verified' ? 'Verified' : 'Pending'}</div>
              <div className="stat-label">Accreditation Status</div>
            </div>
          </div>
        </div>
      )}

      {activeTab === 'courses' && (
        <div>
          <div className="card">
            <h3>➕ Add New Course</h3>
            <CourseForm onCourseAdded={fetchDashboard} />
          </div>
          <div className="card">
            <h3>📚 Course Catalog</h3>
            <CourseList courses={dashboard.courses || []} />
          </div>
        </div>
      )}

      {activeTab === 'certificates' && (
        <div>
          <div className="card">
            <h3>🏆 Issue Certificate</h3>
            <CertificateIssueForm onCertificateIssued={fetchDashboard} />
          </div>
          <div className="card">
            <h3>📜 Issued Certificates</h3>
            <CertificateList certificates={dashboard.certificates_issued || []} />
          </div>
        </div>
      )}

      {activeTab === 'verification' && (
        <div className="card">
          <h3>🔍 Certificate Verification</h3>
          <CertificateVerification />
        </div>
      )}
    </div>
  )
}

export default InstitutionDashboard
