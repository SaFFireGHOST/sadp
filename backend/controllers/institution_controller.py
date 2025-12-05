from flask import Blueprint, request, jsonify
from services import institution_service
from utils.jwt_utils import token_required

institution_bp = Blueprint("institution", __name__, url_prefix="/api/institution")


@institution_bp.get("/dashboard")
@token_required(roles=["institution"])
def dashboard():
    dashboard_data = institution_service.get_dashboard_data(request.user.get("email"))
    if not dashboard_data:
        return jsonify({"error": "Institution not found"}), 404
    return jsonify(dashboard_data), 200


@institution_bp.post("/courses")
@token_required(roles=["institution"])
def add_course():
    data = request.get_json() or {}
    title = data.get("title")
    description = data.get("description")
    duration = data.get("duration")
    skills_taught = data.get("skills_taught", [])
    certification_type = data.get("certification_type")
    
    if not all([title, description, duration, certification_type]):
        return jsonify({"error": "Missing required course fields"}), 400

    success = institution_service.add_course_catalog(
        request.user.get("email"), title, description, duration, skills_taught, certification_type
    )
    if not success:
        return jsonify({"error": "Unable to add course"}), 400
    return jsonify({"message": "Course added to catalog"}), 201


@institution_bp.post("/certificates/issue")
@token_required(roles=["institution"])
def issue_certificate():
    data = request.get_json() or {}
    student_email = data.get("student_email")
    course_title = data.get("course_title")
    completion_date = data.get("completion_date")
    grade = data.get("grade")
    skills_verified = data.get("skills_verified", [])
    
    if not all([student_email, course_title, completion_date, grade]):
        return jsonify({"error": "Missing required certificate fields"}), 400

    success, verification_id = institution_service.issue_certificate(
        request.user.get("email"), student_email, course_title, completion_date, grade, skills_verified
    )
    if not success:
        return jsonify({"error": "Unable to issue certificate"}), 400
    return jsonify({"message": "Certificate issued", "verification_id": verification_id}), 201


@institution_bp.get("/certificates/verify/<verification_id>")
def verify_certificate(verification_id):
    is_valid, cert_data = institution_service.verify_certificate_authenticity(verification_id)
    if not is_valid:
        return jsonify({"error": "Certificate not found or invalid"}), 404
    return jsonify({"valid": True, "certificate": cert_data}), 200


@institution_bp.put("/accreditation/approve")
@token_required(roles=["institution"])
def approve_accreditation():
    # This would typically be admin-only, but for demo purposes
    success = institution_service.approve_accreditation(request.user.get("email"))
    if not success:
        return jsonify({"error": "Unable to update accreditation status"}), 400
    return jsonify({"message": "Accreditation approved"}), 200
