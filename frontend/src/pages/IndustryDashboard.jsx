import React, { useState, useEffect } from 'react'
import api from '../api'

const JobPostingForm = ({ onJobPosted }) => {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    required_skills: '',
    experience_level: '',
    location: '',
    employment_type: '',
    salary_range: { min: '', max: '', currency: 'USD' }
  })
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    try {
      await api.post('/industry/jobs', {
        ...formData,
        required_skills: formData.required_skills.split(',').map(s => s.trim())
      })
      setFormData({
        title: '', description: '', required_skills: '', experience_level: '',
        location: '', employment_type: '', salary_range: { min: '', max: '', currency: 'USD' }
      })
      onJobPosted()
    } catch (err) {
      console.error('Error posting job:', err)
    } finally {
      setLoading(false)
    }
  }

  return (
    <form onSubmit={handleSubmit}>
      <div className="form-group">
        <label className="form-label">Job Title</label>
        <input placeholder="e.g., Senior Software Engineer" value={formData.title} onChange={(e) => setFormData({...formData, title: e.target.value})} required />
      </div>
      <div className="form-group">
        <label className="form-label">Job Description</label>
        <textarea placeholder="Job responsibilities and requirements" value={formData.description} onChange={(e) => setFormData({...formData, description: e.target.value})} rows="4" required />
      </div>
      <div className="form-group">
        <label className="form-label">Required Skills</label>
        <input placeholder="Python, React, AWS (comma-separated)" value={formData.required_skills} onChange={(e) => setFormData({...formData, required_skills: e.target.value})} />
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
        <div className="form-group">
          <label className="form-label">Experience Level</label>
          <select value={formData.experience_level} onChange={(e) => setFormData({...formData, experience_level: e.target.value})} required>
            <option value="">Select level</option>
            <option value="Entry Level">Entry Level</option>
            <option value="Mid Level">Mid Level</option>
            <option value="Senior Level">Senior Level</option>
            <option value="Executive">Executive</option>
          </select>
        </div>
        <div className="form-group">
          <label className="form-label">Employment Type</label>
          <select value={formData.employment_type} onChange={(e) => setFormData({...formData, employment_type: e.target.value})} required>
            <option value="">Select type</option>
            <option value="Full-time">Full-time</option>
            <option value="Part-time">Part-time</option>
            <option value="Contract">Contract</option>
            <option value="Remote">Remote</option>
          </select>
        </div>
      </div>
      <div className="form-group">
        <label className="form-label">Location</label>
        <input placeholder="e.g., New York, NY or Remote" value={formData.location} onChange={(e) => setFormData({...formData, location: e.target.value})} required />
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
        <div className="form-group">
          <label className="form-label">Min Salary</label>
          <input type="number" placeholder="70000" value={formData.salary_range.min} onChange={(e) => setFormData({...formData, salary_range: {...formData.salary_range, min: e.target.value}})} />
        </div>
        <div className="form-group">
          <label className="form-label">Max Salary</label>
          <input type="number" placeholder="120000" value={formData.salary_range.max} onChange={(e) => setFormData({...formData, salary_range: {...formData.salary_range, max: e.target.value}})} />
        </div>
      </div>
      <button type="submit" disabled={loading}>{loading ? 'Posting...' : 'Post Job'}</button>
    </form>
  )
}

const JobPostingsList = ({ jobs }) => (
  <div>
    {jobs.length === 0 ? (
      <p style={{ color: '#64748b', textAlign: 'center', padding: '20px' }}>No job postings yet.</p>
    ) : (
      jobs.map((job, index) => (
        <div key={index} className="skill-item">
          <div className="skill-name">{job.title}</div>
          <div className="skill-evidence">
            {job.location} • {job.employment_type} • {job.experience_level}<br />
            Skills: {job.required_skills?.join(', ') || 'None specified'} • Status: <span style={{ color: job.status === 'active' ? '#22c55e' : '#64748b' }}>{job.status}</span>
          </div>
        </div>
      ))
    )}
  </div>
)

const CandidateSearch = () => {
  const [searchParams, setSearchParams] = useState({ skills: '', location: '' })
  const [recommendations, setRecommendations] = useState([])
  const [loading, setLoading] = useState(false)

  const handleSearch = async (e) => {
    e.preventDefault()
    setLoading(true)
    try {
      const params = new URLSearchParams()
      if (searchParams.skills) {
        searchParams.skills.split(',').forEach(skill => params.append('skills', skill.trim()))
      }
      if (searchParams.location) params.append('location', searchParams.location)
      
      const res = await api.get(`/industry/jobs/recommendations?${params}`)
      setRecommendations(res.data.recommendations)
    } catch (err) {
      console.error('Error searching candidates:', err)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div>
      <form onSubmit={handleSearch}>
        <div className="form-group">
          <label className="form-label">Required Skills</label>
          <input placeholder="Python, React (comma-separated)" value={searchParams.skills} onChange={(e) => setSearchParams({...searchParams, skills: e.target.value})} />
        </div>
        <div className="form-group">
          <label className="form-label">Location (Optional)</label>
          <input placeholder="New York, Remote" value={searchParams.location} onChange={(e) => setSearchParams({...searchParams, location: e.target.value})} />
        </div>
        <button type="submit" disabled={loading}>{loading ? 'Searching...' : 'Search Candidates'}</button>
      </form>
      
      {recommendations.length > 0 && (
        <div style={{ marginTop: '20px' }}>
          <h4>Matching Opportunities</h4>
          {recommendations.map((rec, index) => (
            <div key={index} className="skill-item">
              <div className="skill-name">{rec.job.title} at {rec.company}</div>
              <div className="skill-evidence">
                Match Score: {rec.match_score}% • Location: {rec.job.location} • Type: {rec.job.employment_type}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

const IndustryDashboard = () => {
  const [dashboard, setDashboard] = useState(null)
  const [analytics, setAnalytics] = useState(null)
  const [loading, setLoading] = useState(true)
  const [activeTab, setActiveTab] = useState('overview')

  const fetchDashboard = async () => {
    try {
      const [dashRes, analyticsRes] = await Promise.all([
        api.get('/industry/dashboard'),
        api.get('/industry/analytics')
      ])
      setDashboard(dashRes.data)
      setAnalytics(analyticsRes.data)
    } catch (err) {
      console.error('Error fetching dashboard:', err)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchDashboard()
  }, [])

  if (loading) return <div className="container loading">Loading industry dashboard...</div>
  if (!dashboard) return <div className="container"><div className="message error">Company not found</div></div>

  return (
    <div className="container">
      <h1 className="page-title">Industry Portal</h1>
      <p className="page-subtitle">Welcome, {dashboard.name}! {dashboard.company_size} • {dashboard.industry_type}</p>

      <div className="nav-tabs">
        <button className={activeTab === 'overview' ? 'active' : ''} onClick={() => setActiveTab('overview')}>Overview</button>
        <button className={activeTab === 'jobs' ? 'active' : ''} onClick={() => setActiveTab('jobs')}>Job Postings</button>
        <button className={activeTab === 'analytics' ? 'active' : ''} onClick={() => setActiveTab('analytics')}>Analytics</button>
        <button className={activeTab === 'candidates' ? 'active' : ''} onClick={() => setActiveTab('candidates')}>Candidate Matching</button>
      </div>

      {activeTab === 'overview' && analytics && (
        <div className="card">
          <h3>📊 Company Overview</h3>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '16px', marginTop: '16px' }}>
            <div className="stat-card">
              <div className="stat-number">{analytics.total_jobs}</div>
              <div className="stat-label">Total Jobs Posted</div>
            </div>
            <div className="stat-card">
              <div className="stat-number">{analytics.active_jobs}</div>
              <div className="stat-label">Active Openings</div>
            </div>
            <div className="stat-card">
              <div className="stat-number">{analytics.total_applications}</div>
              <div className="stat-label">Applications Received</div>
            </div>
            <div className="stat-card">
              <div className="stat-number">{Math.round(analytics.avg_applications_per_job)}</div>
              <div className="stat-label">Avg Applications/Job</div>
            </div>
          </div>
        </div>
      )}

      {activeTab === 'jobs' && (
        <div>
          <div className="card">
            <h3>➕ Post New Job</h3>
            <JobPostingForm onJobPosted={fetchDashboard} />
          </div>
          <div className="card">
            <h3>💼 Current Job Postings</h3>
            <JobPostingsList jobs={dashboard.job_postings || []} />
          </div>
        </div>
      )}

      {activeTab === 'analytics' && analytics && (
        <div className="card">
          <h3>📈 Recruitment Analytics</h3>
          <div style={{ marginBottom: '20px' }}>
            <h4>Top Skills in Demand</h4>
            {analytics.top_skills_demanded.length === 0 ? (
              <p style={{ color: '#64748b' }}>Post jobs to see skill analytics</p>
            ) : (
              analytics.top_skills_demanded.map(([skill, count], index) => (
                <div key={index} className="skill-item" style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span>{skill}</span>
                  <span style={{ fontWeight: '600', color: '#3b82f6' }}>{count} jobs</span>
                </div>
              ))
            )}
          </div>
        </div>
      )}

      {activeTab === 'candidates' && (
        <div className="card">
          <h3>🎯 Candidate Matching</h3>
          <p style={{ color: '#64748b', marginBottom: '16px' }}>Find candidates based on skills and location</p>
          <CandidateSearch />
        </div>
      )}
    </div>
  )
}

export default IndustryDashboard
