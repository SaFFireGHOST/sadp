from flask import Blueprint, request, jsonify
from services import student_service
from utils.jwt_utils import token_required

student_bp = Blueprint("student", __name__, url_prefix="/api/student")


@student_bp.get("/profile")
@token_required(roles=["student"])
def get_profile():
    email = request.user.get("email")
    profile = student_service.get_profile(email)
    if not profile:
        return jsonify({"error": "Student not found"}), 404
    return jsonify(profile), 200


@student_bp.post("/skills")
@token_required(roles=["student"])
def add_skill():
    data = request.get_json() or {}
    skill = data.get("skill")
    proficiency = data.get("proficiency")
    evidence = data.get("evidence", "")
    if not skill or not proficiency:
        return jsonify({"error": "Skill and proficiency are required"}), 400

    success = student_service.add_skill(request.user.get("email"), skill, proficiency, evidence)
    if not success:
        return jsonify({"error": "Unable to add skill"}), 400
    return jsonify({"message": "Skill added"}), 201


@student_bp.put("/privacy")
@token_required(roles=["student"])
def update_privacy():
    data = request.get_json() or {}
    share_with_industries = bool(data.get("share_with_industries", False))
    share_with_institutions = bool(data.get("share_with_institutions", False))
    success = student_service.update_privacy(request.user.get("email"), share_with_industries, share_with_institutions)
    if not success:
        return jsonify({"error": "Unable to update privacy"}), 400
    return jsonify({"message": "Privacy settings updated"}), 200


@student_bp.post("/certificates")
@token_required(roles=["student"])
def upload_certificate():
    data = request.get_json() or {}
    certificate_name = data.get("certificate_name")
    issuer = data.get("issuer")
    issue_date = data.get("issue_date")
    certificate_url = data.get("certificate_url")
    verification_id = data.get("verification_id")
    
    if not all([certificate_name, issuer, issue_date]):
        return jsonify({"error": "Missing required certificate fields"}), 400

    success = student_service.upload_certificate(
        request.user.get("email"), certificate_name, issuer, issue_date, certificate_url, verification_id
    )
    if not success:
        return jsonify({"error": "Unable to upload certificate"}), 400
    return jsonify({"message": "Certificate uploaded successfully"}), 201


@student_bp.put("/job-preferences")
@token_required(roles=["student"])
def update_job_preferences():
    data = request.get_json() or {}
    preferred_locations = data.get("preferred_locations", [])
    preferred_roles = data.get("preferred_roles", [])
    salary_expectation = data.get("salary_expectation", {})
    employment_type = data.get("employment_type", [])
    
    success = student_service.update_job_preferences(
        request.user.get("email"), preferred_locations, preferred_roles, salary_expectation, employment_type
    )
    if not success:
        return jsonify({"error": "Unable to update job preferences"}), 400
    return jsonify({"message": "Job preferences updated"}), 200


@student_bp.get("/job-recommendations")
@token_required(roles=["student"])
def get_job_recommendations():
    recommendations = student_service.get_job_recommendations(request.user.get("email"))
    return jsonify({"recommendations": recommendations}), 200


@student_bp.get("/training-recommendations")
@token_required(roles=["student"])
def get_training_recommendations():
    recommendations = student_service.get_training_recommendations(request.user.get("email"))
    return jsonify({"recommendations": recommendations}), 200
