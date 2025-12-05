from flask import Blueprint, request, jsonify
from services import auth_service

auth_bp = Blueprint("auth", __name__, url_prefix="/api/auth")


@auth_bp.post("/signup")
def signup():
    data = request.get_json() or {}
    name = data.get("name")
    email = data.get("email")
    password = data.get("password")
    if not all([name, email, password]):
        return jsonify({"error": "Missing fields"}), 400

    token, error = auth_service.signup_student(name, email, password)
    if error:
        return jsonify({"error": error}), 400
    return jsonify({"token": token, "role": "student"}), 201


@auth_bp.post("/signup/institution")
def signup_institution():
    data = request.get_json() or {}
    name = data.get("name")
    email = data.get("email")
    accreditation_id = data.get("accreditation_id")
    contact_info = data.get("contact_info", {})
    
    if not all([name, email, accreditation_id]):
        return jsonify({"error": "Missing required fields"}), 400

    token, error = auth_service.signup_institution(name, email, accreditation_id, contact_info)
    if error:
        return jsonify({"error": error}), 400
    return jsonify({"token": token, "role": "institution"}), 201


@auth_bp.post("/signup/industry")
def signup_industry():
    data = request.get_json() or {}
    name = data.get("name")
    email = data.get("email")
    company_size = data.get("company_size")
    industry_type = data.get("industry_type")
    contact_info = data.get("contact_info", {})
    
    if not all([name, email, company_size, industry_type]):
        return jsonify({"error": "Missing required fields"}), 400

    token, error = auth_service.signup_industry(name, email, company_size, industry_type, contact_info)
    if error:
        return jsonify({"error": error}), 400
    return jsonify({"token": token, "role": "industry"}), 201


@auth_bp.post("/login")
def login():
    data = request.get_json() or {}
    email = data.get("email")
    password = data.get("password", "")
    role = data.get("role", "").lower()
    if not email or not role:
        return jsonify({"error": "Email and role are required"}), 400

    token, error = auth_service.login(email, password, role)
    if error:
        return jsonify({"error": error}), 401
    return jsonify({"token": token, "role": role}), 200
