from utils.db import get_db
import datetime

db = get_db()


def create_industry_profile(name, email, company_size, industry_type, contact_info):
    existing = db.industries.find_one({"email": email})
    if existing:
        return None
    industry_doc = {
        "name": name,
        "email": email,
        "company_size": company_size,
        "industry_type": industry_type,
        "contact_info": contact_info,
        "job_postings": [],
        "created_at": datetime.datetime.utcnow().isoformat() + "Z"
    }
    result = db.industries.insert_one(industry_doc)
    return industry_doc


def find_industry_by_email(email):
    return db.industries.find_one({"email": email})


def create_job_posting(email, job_data):
    job_data["created_at"] = datetime.datetime.utcnow().isoformat() + "Z"
    job_data["status"] = "active"
    job_data["applications"] = []
    result = db.industries.update_one(
        {"email": email}, {"$push": {"job_postings": job_data}}
    )
    return result.modified_count > 0


def get_job_postings(email=None, skills=None, location=None):
    query = {}
    if email:
        query["email"] = email
    if skills:
        query["job_postings.required_skills"] = {"$in": skills}
    if location:
        query["job_postings.location"] = {"$regex": location, "$options": "i"}
    
    return list(db.industries.find(query, {"job_postings": 1, "name": 1, "_id": 0}))


def get_industry_dashboard(email):
    return db.industries.find_one({"email": email}, {"_id": 0})


def update_job_status(email, job_title, status):
    result = db.industries.update_one(
        {"email": email, "job_postings.title": job_title},
        {"$set": {"job_postings.$.status": status}}
    )
    return result.modified_count > 0