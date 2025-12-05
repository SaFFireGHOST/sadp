import datetime
import uuid
from repositories import industry_repository, student_repository


def register_company(name, email, company_size, industry_type, contact_info):
    company = industry_repository.create_industry_profile(name, email, company_size, industry_type, contact_info)
    if not company:
        return None, "Company already exists"
    
    print(f"[Industry Registration] New company registered: {name} ({industry_type})")
    return company, None


def create_job_posting(email, title, description, required_skills, experience_level, location, salary_range, employment_type):
    job_data = {
        "id": str(uuid.uuid4()),
        "title": title,
        "description": description,
        "required_skills": required_skills,
        "experience_level": experience_level,
        "location": location,
        "salary_range": salary_range,
        "employment_type": employment_type
    }
    
    posted = industry_repository.create_job_posting(email, job_data)
    if posted:
        print(f"[Job Posting] New job posted: {title} by {email}")
        # Trigger candidate matching
        _match_candidates(required_skills, location)
    return posted


def _match_candidates(required_skills, location):
    matched_students = student_repository.get_students_for_matching(skills=required_skills, location=location)
    if matched_students:
        print(f"[Candidate Matching] Found {len(matched_students)} potential candidates")
        for student in matched_students[:3]:  # Top 3 matches
            print(f"  - Candidate: {student.get('email')} (Skills: {len(student.get('skills', []))})")


def get_job_recommendations(student_skills, location=None):
    all_jobs = industry_repository.get_job_postings(skills=student_skills, location=location)
    recommendations = []
    
    for company in all_jobs:
        for job in company.get('job_postings', []):
            if job.get('status') == 'active':
                # Calculate match score
                job_skills = job.get('required_skills', [])
                match_score = len(set(student_skills) & set(job_skills)) / len(job_skills) if job_skills else 0
                
                if match_score > 0.3:  # 30% skill match threshold
                    recommendations.append({
                        'company': company.get('name'),
                        'job': job,
                        'match_score': round(match_score * 100)
                    })
    
    # Sort by match score
    recommendations.sort(key=lambda x: x['match_score'], reverse=True)
    return recommendations[:10]  # Top 10 recommendations


def get_dashboard_data(email):
    return industry_repository.get_industry_dashboard(email)


def get_analytics(email):
    dashboard = get_dashboard_data(email)
    if not dashboard:
        return None
        
    job_postings = dashboard.get('job_postings', [])
    active_jobs = [job for job in job_postings if job.get('status') == 'active']
    
    analytics = {
        'total_jobs': len(job_postings),
        'active_jobs': len(active_jobs),
        'total_applications': sum(len(job.get('applications', [])) for job in job_postings),
        'avg_applications_per_job': 0,
        'top_skills_demanded': []
    }
    
    if job_postings:
        analytics['avg_applications_per_job'] = analytics['total_applications'] / len(job_postings)
        
        # Calculate top skills
        skills_count = {}
        for job in job_postings:
            for skill in job.get('required_skills', []):
                skills_count[skill] = skills_count.get(skill, 0) + 1
        
        analytics['top_skills_demanded'] = sorted(skills_count.items(), key=lambda x: x[1], reverse=True)[:5]
    
    return analytics