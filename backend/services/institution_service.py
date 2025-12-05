import datetime
import uuid
from repositories import institution_repository, student_repository


def register_institution(name, email, accreditation_id, contact_info):
    institution = institution_repository.create_institution(name, email, accreditation_id, contact_info)
    if not institution:
        return None, "Institution already exists"
    
    # Simulate accreditation validation
    print(f"[Accreditation Validation] Verifying institution: {name} with ID: {accreditation_id}")
    return institution, None


def add_course_catalog(email, title, description, duration, skills_taught, certification_type):
    course_data = {
        "id": str(uuid.uuid4()),
        "title": title,
        "description": description,
        "duration": duration,
        "skills_taught": skills_taught,
        "certification_type": certification_type,
        "enrollments": 0
    }
    added = institution_repository.add_course(email, course_data)
    if added:
        print(f"[Course Catalog] New course added: {title} by {email}")
    return added


def issue_certificate(email, student_email, course_title, completion_date, grade, skills_verified):
    certificate_data = {
        "id": str(uuid.uuid4()),
        "student_email": student_email,
        "course_title": course_title,
        "completion_date": completion_date,
        "grade": grade,
        "skills_verified": skills_verified,
        "issuer_email": email
    }
    
    issued, verification_id = institution_repository.issue_certificate(email, certificate_data)
    
    if issued:
        # Add certificate to student profile
        student_cert = {
            **certificate_data,
            "verification_id": verification_id,
            "issuer_type": "institution"
        }
        student_repository.add_certificate(student_email, student_cert)
        print(f"[Certificate Issued] Certificate {verification_id} issued to {student_email}")
        
    return issued, verification_id


def verify_certificate_authenticity(verification_id):
    verification_result = institution_repository.verify_certificate(verification_id)
    if verification_result:
        print(f"[Certificate Verification] Valid certificate: {verification_id}")
        return True, verification_result
    return False, None


def get_dashboard_data(email):
    return institution_repository.get_institution_dashboard(email)


def approve_accreditation(email):
    updated = institution_repository.update_accreditation_status(email, "verified")
    if updated:
        print(f"[Accreditation] Institution {email} approved for certification issuance")
    return updated