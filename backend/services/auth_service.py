import bcrypt
from utils.jwt_utils import generate_token
from repositories import student_repository


def _hash_password(password: str) -> str:
    return bcrypt.hashpw(password.encode("utf-8"), bcrypt.gensalt()).decode("utf-8")


def _verify_password(password: str, hashed: str) -> bool:
    return bcrypt.checkpw(password.encode("utf-8"), hashed.encode("utf-8"))


def signup_student(name: str, email: str, password: str):
    password_hash = _hash_password(password)
    student = student_repository.create_student(name, email, password_hash)
    if not student:
        return None, "Student already exists"

    otp = "123456"  # mock OTP for identity verification simulation
    print(f"[Identity Verification] Mock OTP for {email}: {otp}")
    token = generate_token({"email": email, "role": "student"})
    return token, None


def signup_institution(name: str, email: str, accreditation_id: str, contact_info: dict):
    from services import institution_service
    
    institution, error = institution_service.register_institution(name, email, accreditation_id, contact_info)
    if error:
        return None, error
    
    token = generate_token({"email": email, "role": "institution"})
    return token, None


def signup_industry(name: str, email: str, company_size: str, industry_type: str, contact_info: dict):
    from services import industry_service
    
    company, error = industry_service.register_company(name, email, company_size, industry_type, contact_info)
    if error:
        return None, error
    
    token = generate_token({"email": email, "role": "industry"})
    return token, None


def login(email: str, password: str, role: str):
    from repositories import institution_repository, industry_repository
    
    role = role.lower()
    if role == "student":
        student = student_repository.find_student_by_email(email)
        if not student or not _verify_password(password, student.get("password_hash", "")):
            return None, "Invalid credentials"
        token = generate_token({"email": email, "role": "student"})
        return token, None

    if role == "institution":
        institution = institution_repository.find_institution_by_email(email)
        if institution:
            token = generate_token({"email": email, "role": "institution"})
            return token, None
        return None, "Institution not found"
    
    if role == "industry":
        industry = industry_repository.find_industry_by_email(email)
        if industry:
            token = generate_token({"email": email, "role": "industry"})
            return token, None
        return None, "Company not found"

    return None, "Unsupported role"
