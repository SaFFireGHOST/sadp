import os

MONGO_URI = os.getenv("MONGO_URI", "mongodb://localhost:27017/")
DB_NAME = os.getenv("DB_NAME", "db_student")
JWT_SECRET = os.getenv("JWT_SECRET", "dev-secret-key")
JWT_EXP_SECONDS = int(os.getenv("JWT_EXP_SECONDS", "3600"))
