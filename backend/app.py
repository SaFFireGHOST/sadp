from flask import Flask, jsonify
from flask_cors import CORS
from controllers.auth_controller import auth_bp
from controllers.student_controller import student_bp
from controllers.institution_controller import institution_bp
from controllers.industry_controller import industry_bp


def create_app():
    app = Flask(__name__)
    CORS(app)

    app.register_blueprint(auth_bp)
    app.register_blueprint(student_bp)
    app.register_blueprint(institution_bp)
    app.register_blueprint(industry_bp)

    @app.get("/api/health")
    def health():
        return jsonify({"status": "ok"}), 200

    return app


if __name__ == "__main__":
    app = create_app()
    app.run(host="0.0.0.0", port=5000, debug=True)
