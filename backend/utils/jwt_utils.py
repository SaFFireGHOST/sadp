import datetime
from functools import wraps
from flask import request, jsonify
import jwt
from config import JWT_SECRET, JWT_EXP_SECONDS

def generate_token(payload):
    exp = datetime.datetime.utcnow() + datetime.timedelta(seconds=JWT_EXP_SECONDS)
    token = jwt.encode({**payload, "exp": exp}, JWT_SECRET, algorithm="HS256")
    return token

def decode_token(token):
    return jwt.decode(token, JWT_SECRET, algorithms=["HS256"])

def token_required(roles=None):
    def decorator(f):
        @wraps(f)
        def wrapper(*args, **kwargs):
            auth_header = request.headers.get("Authorization", "")
            if not auth_header.startswith("Bearer "):
                return jsonify({"error": "Missing or invalid Authorization header"}), 401
            token = auth_header.split(" ", 1)[1]
            try:
                data = decode_token(token)
            except jwt.ExpiredSignatureError:
                return jsonify({"error": "Token expired"}), 401
            except jwt.InvalidTokenError:
                return jsonify({"error": "Invalid token"}), 401

            if roles and data.get("role") not in roles:
                return jsonify({"error": "Forbidden"}), 403
            request.user = data
            return f(*args, **kwargs)
        return wrapper
    return decorator
