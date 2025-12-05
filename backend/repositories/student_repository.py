from utils.db import get_db

db = get_db()


def create_student(name, email, password_hash):
    existing = db.students.find_one({"email": email})
    if existing:
        return None
    student_doc = {
        "name": name,
        "email": email,
        "password_hash": password_hash,
        "skills": [],
        "privacy": {
            "share_with_industries": False,
            "share_with_institutions": False,
        },
    }
    db.students.insert_one(student_doc)
    return student_doc


def find_student_by_email(email):
    return db.students.find_one({"email": email})


def add_skill(email, skill_entry):
    result = db.students.update_one(
        {"email": email}, {"$push": {"skills": skill_entry}}
    )
    return result.modified_count > 0


def update_privacy(email, share_with_industries, share_with_institutions):
    result = db.students.update_one(
        {"email": email},
        {
            "$set": {
                "privacy.share_with_industries": share_with_industries,
                "privacy.share_with_institutions": share_with_institutions,
            }
        },
    )
    return result.modified_count > 0


def get_student_profile(email):
    return db.students.find_one({"email": email}, {"_id": 0, "password_hash": 0})


def add_certificate(email, certificate_data):
    result = db.students.update_one(
        {"email": email}, {"$push": {"certificates": certificate_data}}
    )
    return result.modified_count > 0


def update_job_preferences(email, preferences):
    result = db.students.update_one(
        {"email": email}, {"$set": {"job_preferences": preferences}}
    )
    return result.modified_count > 0


def get_students_for_matching(skills=None, location=None):
    query = {"privacy.share_with_industries": True}
    if skills:
        query["skills.skill"] = {"$in": skills}
    return list(db.students.find(query, {"_id": 0, "password_hash": 0}))
