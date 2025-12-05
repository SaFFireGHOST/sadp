import React, { useEffect, useState } from 'react'
import api from '../api'

const CertificateUpload = ({ onCertificateUploaded }) => {
  const [formData, setFormData] = useState({
    certificate_name: '',
    issuer: '',
    issue_date: '',
    certificate_url: '',
    verification_id: ''
  })
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    try {
      await api.post('/student/certificates', formData)
      setFormData({ certificate_name: '', issuer: '', issue_date: '', certificate_url: '', verification_id: '' })
      onCertificateUploaded()
    } catch (err) {
      console.error('Error uploading certificate:', err)
    } finally {
      setLoading(false)
    }
  }

  return (
    <form onSubmit={handleSubmit}>
      <div className="form-group">
        <label className="form-label">Certificate Name</label>
        <input placeholder="e.g., AWS Cloud Practitioner" value={formData.certificate_name} onChange={(e) => setFormData({...formData, certificate_name: e.target.value})} required />
      </div>
      <div className="form-group">
        <label className="form-label">Issuing Organization</label>
        <input placeholder="e.g., Amazon Web Services" value={formData.issuer} onChange={(e) => setFormData({...formData, issuer: e.target.value})} required />
      </div>
      <div className="form-group">
        <label className="form-label">Issue Date</label>
        <input type="date" value={formData.issue_date} onChange={(e) => setFormData({...formData, issue_date: e.target.value})} required />
      </div>
      <div className="form-group">
        <label className="form-label">Certificate URL (Optional)</label>
        <input type="url" placeholder="Link to certificate" value={formData.certificate_url} onChange={(e) => setFormData({...formData, certificate_url: e.target.value})} />
      </div>
      <div className="form-group">
        <label className="form-label">Verification ID (Optional)</label>
        <input placeholder="Official verification code" value={formData.verification_id} onChange={(e) => setFormData({...formData, verification_id: e.target.value})} />
      </div>
      <button type="submit" disabled={loading}>{loading ? 'Uploading...' : 'Upload Certificate'}</button>
    </form>
  )
}

const JobPreferences = ({ profile, onPreferencesUpdated }) => {
  const [preferences, setPreferences] = useState({
    preferred_locations: profile?.job_preferences?.preferred_locations || [],
    preferred_roles: profile?.job_preferences?.preferred_roles || [],
    salary_expectation: profile?.job_preferences?.salary_expectation || { min: '', max: '', currency: 'USD' },
    employment_type: profile?.job_preferences?.employment_type || []
  })
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    try {
      await api.put('/student/job-preferences', preferences)
      onPreferencesUpdated()
    } catch (err) {
      console.error('Error updating preferences:', err)
    } finally {
      setLoading(false)
    }
  }

  return (
    <form onSubmit={handleSubmit}>
      <div className="form-group">
        <label className="form-label">Preferred Locations</label>
        <input placeholder="e.g., Remote, New York, London (comma-separated)" value={preferences.preferred_locations.join(', ')} onChange={(e) => setPreferences({...preferences, preferred_locations: e.target.value.split(',').map(s => s.trim())})} />
      </div>
      <div className="form-group">
        <label className="form-label">Preferred Roles</label>
        <input placeholder="e.g., Software Engineer, Data Analyst (comma-separated)" value={preferences.preferred_roles.join(', ')} onChange={(e) => setPreferences({...preferences, preferred_roles: e.target.value.split(',').map(s => s.trim())})} />
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
        <div className="form-group">
          <label className="form-label">Min Salary</label>
          <input type="number" placeholder="50000" value={preferences.salary_expectation.min} onChange={(e) => setPreferences({...preferences, salary_expectation: {...preferences.salary_expectation, min: e.target.value}})} />
        </div>
        <div className="form-group">
          <label className="form-label">Max Salary</label>
          <input type="number" placeholder="80000" value={preferences.salary_expectation.max} onChange={(e) => setPreferences({...preferences, salary_expectation: {...preferences.salary_expectation, max: e.target.value}})} />
        </div>
      </div>
      <button type="submit" disabled={loading}>{loading ? 'Updating...' : 'Update Preferences'}</button>
    </form>
  )
}

const JobRecommendations = () => {
  const [recommendations, setRecommendations] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchRecommendations = async () => {
      try {
        const res = await api.get('/student/job-recommendations')
        setRecommendations(res.data.recommendations)
      } catch (err) {
        console.error('Error fetching job recommendations:', err)
      } finally {
        setLoading(false)
      }
    }
    fetchRecommendations()
  }, [])

  if (loading) return <div>Loading recommendations...</div>

  return (
    <div>
      {recommendations.length === 0 ? (
        <p style={{ color: '#64748b' }}>No job recommendations available yet. Add more skills to get better matches!</p>
      ) : (
        recommendations.slice(0, 5).map((rec, index) => (
          <div key={index} className="skill-item">
            <div className="skill-name">{rec.job.title} at {rec.company}</div>
            <div className="skill-evidence">
              Match: {rec.match_score}% | Location: {rec.job.location} | Type: {rec.job.employment_type}
            </div>
          </div>
        ))
      )}
    </div>
  )
}

const TrainingRecommendations = () => {
  const [recommendations, setRecommendations] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchRecommendations = async () => {
      try {
        const res = await api.get('/student/training-recommendations')
        setRecommendations(res.data.recommendations)
      } catch (err) {
        console.error('Error fetching training recommendations:', err)
      } finally {
        setLoading(false)
      }
    }
    fetchRecommendations()
  }, [])

  if (loading) return <div>Loading training recommendations...</div>

  return (
    <div>
      {recommendations.length === 0 ? (
        <p style={{ color: '#64748b' }}>No training recommendations available.</p>
      ) : (
        recommendations.map((rec, index) => (
          <div key={index} className="skill-item">
            <div className="skill-name">{rec.skill} Course</div>
            <div className="skill-evidence">
              Provider: {rec.provider} | Duration: {rec.duration} | Level: {rec.level}
              {rec.certification && <span style={{ color: '#22c55e', marginLeft: '8px' }}>🎓 Certificate Available</span>}
            </div>
          </div>
        ))
      )}
    </div>
  )
}

const StudentDashboard = () => {
  const [profile, setProfile] = useState(null)
  const [loading, setLoading] = useState(true)
  const [skill, setSkill] = useState('')
  const [proficiency, setProficiency] = useState('Beginner')
  const [evidence, setEvidence] = useState('')
  const [message, setMessage] = useState('')
  const [privacySaving, setPrivacySaving] = useState(false)
  const [skillSaving, setSkillSaving] = useState(false)

  const fetchProfile = async () => {
    setLoading(true)
    try {
      const res = await api.get('/student/profile')
      setProfile(res.data)
    } catch (err) {
      setMessage(err.response?.data?.error || 'Unable to load profile')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchProfile()
  }, [])

  const addSkill = async (e) => {
    e.preventDefault()
    setSkillSaving(true)
    setMessage('')
    try {
      await api.post('/student/skills', { skill, proficiency, evidence })
      setSkill('')
      setEvidence('')
      await fetchProfile()
      setMessage('Skill added')
    } catch (err) {
      setMessage(err.response?.data?.error || 'Unable to add skill')
    } finally {
      setSkillSaving(false)
    }
  }

  const updatePrivacy = async (field) => {
    if (!profile) return
    setPrivacySaving(true)
    setMessage('')
    try {
      const updated = {
        share_with_industries: field === 'industries' ? !profile.privacy?.share_with_industries : profile.privacy?.share_with_industries,
        share_with_institutions: field === 'institutions' ? !profile.privacy?.share_with_institutions : profile.privacy?.share_with_institutions,
      }
      await api.put('/student/privacy', updated)
      await fetchProfile()
      setMessage('Privacy updated')
    } catch (err) {
      setMessage(err.response?.data?.error || 'Unable to update privacy')
    } finally {
      setPrivacySaving(false)
    }
  }

  if (loading) return <div className="container loading">Loading your profile...</div>
  if (!profile) return <div className="container"><div className="message error">Profile not found</div></div>

  return (
    <div className="container">
      <h1 className="page-title">Student Dashboard</h1>
      <p className="page-subtitle">Welcome back, {profile.name}! Manage your skills and privacy settings.</p>

      <div className="card">
        <h3>🎯 Add New Skill</h3>
        <form onSubmit={addSkill}>
          <div className="form-group">
            <label className="form-label">Skill Name</label>
            <input placeholder="e.g., Python, Data Analysis, Project Management" value={skill} onChange={(e) => setSkill(e.target.value)} required />
          </div>
          <div className="form-group">
            <label className="form-label">Proficiency Level</label>
            <select value={proficiency} onChange={(e) => setProficiency(e.target.value)}>
              <option>Beginner</option>
              <option>Intermediate</option>
              <option>Advanced</option>
            </select>
          </div>
          <div className="form-group">
            <label className="form-label">Evidence (Optional)</label>
            <textarea placeholder="Portfolio URL, certificate link, or project description" value={evidence} onChange={(e) => setEvidence(e.target.value)} rows="3" />
          </div>
          <button type="submit" disabled={skillSaving}>{skillSaving ? 'Adding Skill...' : 'Add Skill'}</button>
        </form>
      </div>

      <div className="card">
        <h3>📚 Your Skills Portfolio</h3>
        {profile.skills && profile.skills.length === 0 && (
          <p style={{ color: '#64748b', textAlign: 'center', padding: '20px' }}>No skills added yet. Start building your profile above!</p>
        )}
        {profile.skills && profile.skills.map((s) => (
          <div key={s.id} className="skill-item">
            <div className="skill-name">{s.skill}<span className="skill-proficiency">({s.proficiency})</span></div>
            <div className="skill-evidence">Evidence: {s.evidence || 'None provided'}</div>
          </div>
        ))}
      </div>

      <div className="card">
        <h3>📜 Upload Certificates</h3>
        <CertificateUpload onCertificateUploaded={fetchProfile} />
      </div>

      <div className="card">
        <h3>🎓 Your Certificates</h3>
        {profile.certificates && profile.certificates.length === 0 && (
          <p style={{ color: '#64748b', textAlign: 'center', padding: '20px' }}>No certificates uploaded yet.</p>
        )}
        {profile.certificates && profile.certificates.map((cert, index) => (
          <div key={index} className="skill-item">
            <div className="skill-name">{cert.name}</div>
            <div className="skill-evidence">
              Issued by: {cert.issuer} | Date: {cert.issue_date}
              {cert.verified && <span style={{ color: '#22c55e', marginLeft: '8px' }}>✓ Verified</span>}
            </div>
          </div>
        ))}
      </div>

      <div className="card">
        <h3>💼 Job Preferences</h3>
        <JobPreferences profile={profile} onPreferencesUpdated={fetchProfile} />
      </div>

      <div className="card">
        <h3>🎯 Job Recommendations</h3>
        <JobRecommendations />
      </div>

      <div className="card">
        <h3>📚 Training Recommendations</h3>
        <TrainingRecommendations />
      </div>

      <div className="card">
        <h3>🔒 Privacy Settings</h3>
        <p style={{ color: '#64748b', marginBottom: '16px' }}>Control who can view your skills profile</p>
        <div className="checkbox-group">
          <div className="checkbox-item">
            <input
              type="checkbox"
              checked={profile.privacy?.share_with_industries || false}
              onChange={() => updatePrivacy('industries')}
              disabled={privacySaving}
            />
            <div>
              <div style={{ fontWeight: '600' }}>Share with Industry Partners</div>
              <div style={{ fontSize: '14px', color: '#64748b' }}>Allow companies to view your skills for job matching</div>
            </div>
          </div>
          <div className="checkbox-item">
            <input
              type="checkbox"
              checked={profile.privacy?.share_with_institutions || false}
              onChange={() => updatePrivacy('institutions')}
              disabled={privacySaving}
            />
            <div>
              <div style={{ fontWeight: '600' }}>Share with Educational Institutions</div>
              <div style={{ fontSize: '14px', color: '#64748b' }}>Allow schools and training providers to view your profile</div>
            </div>
          </div>
        </div>
      </div>

      {message && <div className={`message ${message.includes('Error') || message.includes('Unable') ? 'error' : 'success'}`}>{message}</div>}
    </div>
  )
}

export default StudentDashboard
