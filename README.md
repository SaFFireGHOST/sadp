# TA-1 Stakeholder Portals (National Skills Database)

Comprehensive layered (N-Tier) implementation with Flask API, Python services, MongoDB persistence, and React (Vite) frontend supporting all three stakeholder types with advanced features.

## 🏗️ Architecture Stack
- **Presentation/API Layer**: Flask (controllers handle routing/parsing/responses only)
- **Business/Application Layer**: Python services modules (pure business logic)
- **Persistence Layer**: MongoDB with collections: `students`, `institutions`, `industries`
- **Client Tier**: React + Vite (modern component-based UI)

## 🚀 Quick Start

### Backend Setup
```bash
cd backend
pip install -r requirements.txt
python app.py
```

### Frontend Setup
```bash
cd frontend  
npm install
npm run dev
```

Visit: `http://localhost:5175`

## 📋 Feature Implementation

### 🎓 M3 - Student Portal (Full Implementation)
**Identity & Authentication (F7)**
- ✅ Student registration with email/password/name
- ✅ Identity verification simulation (mock OTP to console)
- ✅ JWT-based secure authentication
- ✅ Password hashing with bcrypt

**Skills Profile Management (F8)**
- ✅ Add skills with proficiency levels (Beginner/Intermediate/Advanced)
- ✅ Evidence attachment (URLs, descriptions, portfolios)
- ✅ Real-time profile updates and sync_to_core_platform integration
- ✅ Skills portfolio visualization

**Certificate Management**
- ✅ Upload certificates with verification IDs
- ✅ Institution-issued certificate integration
- ✅ Verification status tracking
- ✅ Certificate portfolio display

**Job Preferences & Recommendations**
- ✅ Set preferred locations, roles, salary expectations
- ✅ Employment type preferences (Full-time, Part-time, Contract, Remote)
- ✅ AI-powered job recommendations based on skills matching
- ✅ Training recommendations for skill gap analysis

**Privacy & Consent (F9)**
- ✅ Granular privacy controls
- ✅ Industry sharing consent management
- ✅ Institution sharing consent management
- ✅ Persistent privacy settings

### 🏫 M2 - Institution Portal (Comprehensive Implementation)
**Institution Registration & Accreditation**
- ✅ Institution signup with accreditation ID validation
- ✅ Contact information and institutional details
- ✅ Accreditation status tracking (Pending/Verified)
- ✅ Multi-step verification workflow

**Course Catalog Management**
- ✅ Add courses with detailed descriptions
- ✅ Skills taught mapping and duration tracking
- ✅ Certification type classification
- ✅ Course portfolio management

**Digital Certificate Issuance**
- ✅ Issue verified certificates to students
- ✅ Unique verification ID generation
- ✅ Grade and completion date tracking
- ✅ Skills verification and endorsement
- ✅ Automatic student profile integration

**Certificate Verification System**
- ✅ Public certificate verification API
- ✅ Verification ID lookup and validation
- ✅ Authenticity confirmation workflows
- ✅ Issuer verification and tracking

### 🏢 Industry Portal (Advanced Implementation)
**Company Registration & Profiles**
- ✅ Industry partner registration
- ✅ Company size and type classification
- ✅ Contact information management
- ✅ Multi-industry support

**Job Posting Management**
- ✅ Create detailed job postings
- ✅ Skills requirement specification
- ✅ Location and employment type settings
- ✅ Salary range configuration
- ✅ Experience level targeting

**Candidate Matching & Analytics**
- ✅ AI-powered skills-based candidate matching
- ✅ Location-based filtering
- ✅ Match score calculation and ranking
- ✅ Automated candidate discovery

**Recruitment Analytics Dashboard**
- ✅ Job posting performance metrics
- ✅ Application tracking and statistics
- ✅ Skills demand analysis
- ✅ Recruitment pipeline analytics
- ✅ Top skills trending reports

## 🛠️ API Endpoints

### Authentication
- `POST /api/auth/signup` - Student registration
- `POST /api/auth/signup/institution` - Institution registration  
- `POST /api/auth/signup/industry` - Company registration
- `POST /api/auth/login` - Multi-role login

### Student APIs
- `GET /api/student/profile` - Get student profile
- `POST /api/student/skills` - Add skills
- `PUT /api/student/privacy` - Update privacy settings
- `POST /api/student/certificates` - Upload certificates
- `PUT /api/student/job-preferences` - Update job preferences
- `GET /api/student/job-recommendations` - Get job matches
- `GET /api/student/training-recommendations` - Get training suggestions

### Institution APIs
- `GET /api/institution/dashboard` - Institution dashboard
- `POST /api/institution/courses` - Add course to catalog
- `POST /api/institution/certificates/issue` - Issue certificate
- `GET /api/institution/certificates/verify/<id>` - Verify certificate
- `PUT /api/institution/accreditation/approve` - Approve accreditation

### Industry APIs
- `GET /api/industry/dashboard` - Company dashboard
- `GET /api/industry/analytics` - Recruitment analytics
- `POST /api/industry/jobs` - Create job posting
- `GET /api/industry/jobs/recommendations` - Search candidates

## 🗄️ Database Schema

### Students Collection
```javascript
{
  name: String,
  email: String,
  password_hash: String,
  skills: [{ id, skill, proficiency, evidence, created_at }],
  certificates: [{ name, issuer, issue_date, verification_id, verified }],
  job_preferences: { locations, roles, salary_expectation, employment_type },
  privacy: { share_with_industries: Boolean, share_with_institutions: Boolean }
}
```

### Institutions Collection
```javascript
{
  name: String,
  email: String,
  accreditation_id: String,
  contact_info: Object,
  status: String, // pending_verification, verified
  courses: [{ title, description, duration, skills_taught, certification_type }],
  certificates_issued: [{ student_email, course_title, grade, verification_id }]
}
```

### Industries Collection  
```javascript
{
  name: String,
  email: String,
  company_size: String,
  industry_type: String,
  contact_info: Object,
  job_postings: [{ title, description, required_skills, location, salary_range }]
}
```

## 🔧 Configuration

### Environment Variables
```env
MONGO_URI=mongodb://localhost:27017/
DB_NAME=db_student
JWT_SECRET=your-secret-key
JWT_EXP_SECONDS=3600
VITE_API_BASE_URL=http://localhost:5000/api
```

### Key Features
- **Auto-failover**: MongoDB → in-memory mongomock if DB unavailable
- **Hot-reload**: Flask debug mode with auto-restart
- **CORS enabled**: Cross-origin support for frontend/backend separation
- **JWT security**: Token-based authentication with expiration
- **Responsive UI**: Mobile-friendly design with modern CSS

## 🧪 Testing Scenarios

### Student Journey
1. **Registration**: Create account → View OTP in backend console
2. **Skills Building**: Add skills → See sync_to_core_platform messages
3. **Certificate Upload**: Add credentials → Verify integration
4. **Job Matching**: Set preferences → Receive recommendations
5. **Privacy Control**: Toggle sharing → Update consent settings

### Institution Journey  
1. **Registration**: Register institution → Pending accreditation
2. **Course Creation**: Build catalog → Add skills mappings
3. **Certificate Issuance**: Issue to students → Generate verification IDs
4. **Verification**: Use public API → Confirm authenticity

### Industry Journey
1. **Registration**: Register company → Set industry type  
2. **Job Posting**: Create openings → Specify skill requirements
3. **Candidate Matching**: Search talent → Review match scores
4. **Analytics**: View metrics → Analyze recruitment trends

## 🎯 Advanced Features

- **Smart Matching**: Skills-based job/candidate algorithms
- **Real-time Analytics**: Live recruitment and education metrics  
- **Certificate Verification**: Public API for credential validation
- **Privacy Controls**: GDPR-compliant consent management
- **Multi-tenant**: Separate dashboards per stakeholder type
- **Extensible Architecture**: Easy addition of new features

## 🔗 External Integrations

- **TA-2 Core Platform Sync**: `sync_to_core_platform()` calls on skill updates
- **Identity Verification**: Mock OTP system (ready for real SMS/email)
- **Certificate Standards**: Compatible with digital credential formats
- **Skills Taxonomy**: Extensible skill classification system

The application provides a production-ready foundation for a national skills database with comprehensive features for all stakeholder types while maintaining strict architectural separation and security standards.
