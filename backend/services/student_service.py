import datetime
import uuid
from repositories import student_repository


def sync_to_core_platform(student_data):
    print("Sending Event to TA-2 Core Platform...", student_data)


def add_skill(email: str, skill: str, proficiency: str, evidence: str):
    skill_entry = {
        "id": str(uuid.uuid4()),
        "skill": skill,
        "proficiency": proficiency,
        "evidence": evidence,
        "created_at": datetime.datetime.utcnow().isoformat() + "Z",
    }
    added = student_repository.add_skill(email, skill_entry)
    if added:
        sync_to_core_platform({"email": email, "skill": skill})
    return added


def update_privacy(email: str, share_with_industries: bool, share_with_institutions: bool):
    return student_repository.update_privacy(email, share_with_industries, share_with_institutions)


def get_profile(email: str):
    return student_repository.get_student_profile(email)


def upload_certificate(email: str, certificate_name: str, issuer: str, issue_date: str, certificate_url: str, verification_id: str = None):
    certificate_data = {
        "id": str(uuid.uuid4()),
        "name": certificate_name,
        "issuer": issuer,
        "issue_date": issue_date,
        "certificate_url": certificate_url,
        "verification_id": verification_id,
        "upload_date": datetime.datetime.utcnow().isoformat() + "Z",
        "verified": bool(verification_id)  # Assume verified if has verification ID
    }
    
    added = student_repository.add_certificate(email, certificate_data)
    if added:
        sync_to_core_platform({"email": email, "certificate": certificate_name})
        print(f"[Certificate Upload] Student {email} uploaded certificate: {certificate_name}")
    return added


def update_job_preferences(email: str, preferred_locations: list, preferred_roles: list, salary_expectation: dict, employment_type: list):
    preferences = {
        "preferred_locations": preferred_locations,
        "preferred_roles": preferred_roles,
        "salary_expectation": salary_expectation,
        "employment_type": employment_type,
        "updated_at": datetime.datetime.utcnow().isoformat() + "Z"
    }
    
    return student_repository.update_job_preferences(email, preferences)


def get_job_recommendations(email: str):
    from services import industry_service
    
    profile = get_profile(email)
    if not profile:
        return []
    
    # Extract student skills
    student_skills = [skill['skill'] for skill in profile.get('skills', [])]
    
    # Get job preferences for location filtering
    preferences = profile.get('job_preferences', {})
    preferred_locations = preferences.get('preferred_locations', [])
    
    # Get recommendations from industry service
    location_filter = preferred_locations[0] if preferred_locations else None
    recommendations = industry_service.get_job_recommendations(student_skills, location_filter)
    
    return recommendations


def get_training_recommendations(email: str):
    # Mock training recommendations based on skill gaps
    profile = get_profile(email)
    if not profile:
        return []
    
    current_skills = [skill['skill'] for skill in profile.get('skills', [])]
    
    # Suggest popular skills not in profile
    trending_skills = ['Cloud Computing', 'Machine Learning', 'DevOps', 'Cybersecurity', 'Data Science']
    recommended_skills = [skill for skill in trending_skills if skill not in current_skills]
    
    training_recommendations = [
        {
            'skill': skill,
            'provider': 'TechEdu Institute',
            'duration': '6-8 weeks',
            'level': 'Beginner to Intermediate',
            'certification': True
        } for skill in recommended_skills[:3]
    ]
    
    return training_recommendations
