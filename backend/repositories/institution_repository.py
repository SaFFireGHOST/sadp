from utils.db import get_db
import datetime

db = get_db()


def create_institution(name, email, accreditation_id, contact_info):
    existing = db.institutions.find_one({"email": email})
    if existing:
        return None
    institution_doc = {
        "name": name,
        "email": email,
        "accreditation_id": accreditation_id,
        "contact_info": contact_info,
        "status": "pending_verification",
        "courses": [],
        "certificates_issued": [],
        "created_at": datetime.datetime.utcnow().isoformat() + "Z"
    }
    result = db.institutions.insert_one(institution_doc)
    return institution_doc


def find_institution_by_email(email):
    return db.institutions.find_one({"email": email})


def add_course(email, course_data):
    course_data["created_at"] = datetime.datetime.utcnow().isoformat() + "Z"
    result = db.institutions.update_one(
        {"email": email}, {"$push": {"courses": course_data}}
    )
    return result.modified_count > 0


def issue_certificate(email, certificate_data):
    certificate_data["issued_at"] = datetime.datetime.utcnow().isoformat() + "Z"
    certificate_data["verification_id"] = f"CERT-{datetime.datetime.now().strftime('%Y%m%d')}-{len(str(certificate_data))}"
    result = db.institutions.update_one(
        {"email": email}, {"$push": {"certificates_issued": certificate_data}}
    )
    return result.modified_count > 0, certificate_data.get("verification_id")


def verify_certificate(verification_id):
    institution = db.institutions.find_one(
        {"certificates_issued.verification_id": verification_id},
        {"certificates_issued.$": 1, "name": 1}
    )
    return institution


def get_institution_dashboard(email):
    return db.institutions.find_one({"email": email}, {"_id": 0})


def update_accreditation_status(email, status):
    result = db.institutions.update_one(
        {"email": email}, {"$set": {"status": status}}
    )
    return result.modified_count > 0