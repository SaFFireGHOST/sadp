from flask import Blueprint, request, jsonify
from services import industry_service
from utils.jwt_utils import token_required

industry_bp = Blueprint("industry", __name__, url_prefix="/api/industry")


@industry_bp.get("/dashboard")
@token_required(roles=["industry"])
def dashboard():
    dashboard_data = industry_service.get_dashboard_data(request.user.get("email"))
    if not dashboard_data:
        return jsonify({"error": "Company not found"}), 404
    return jsonify(dashboard_data), 200


@industry_bp.get("/analytics")
@token_required(roles=["industry"])
def get_analytics():
    analytics = industry_service.get_analytics(request.user.get("email"))
    if not analytics:
        return jsonify({"error": "Unable to fetch analytics"}), 404
    return jsonify(analytics), 200


@industry_bp.post("/jobs")
@token_required(roles=["industry"])
def create_job_posting():
    data = request.get_json() or {}
    title = data.get("title")
    description = data.get("description")
    required_skills = data.get("required_skills", [])
    experience_level = data.get("experience_level")
    location = data.get("location")
    salary_range = data.get("salary_range", {})
    employment_type = data.get("employment_type")
    
    if not all([title, description, experience_level, location, employment_type]):
        return jsonify({"error": "Missing required job posting fields"}), 400

    success = industry_service.create_job_posting(
        request.user.get("email"), title, description, required_skills, 
        experience_level, location, salary_range, employment_type
    )
    if not success:
        return jsonify({"error": "Unable to create job posting"}), 400
    return jsonify({"message": "Job posting created successfully"}), 201


@industry_bp.get("/jobs/recommendations")
def get_job_recommendations():
    # Public endpoint for job recommendations based on skills
    skills = request.args.getlist('skills')
    location = request.args.get('location')
    
    recommendations = industry_service.get_job_recommendations(skills, location)
    return jsonify({"recommendations": recommendations}), 200
