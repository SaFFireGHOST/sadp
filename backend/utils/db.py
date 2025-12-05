from pymongo import MongoClient
import mongomock
from config import MONGO_URI, DB_NAME

_client = None
_db = None

def get_db():
    global _client, _db
    if _db is not None:
        return _db
    try:
        _client = MongoClient(MONGO_URI, serverSelectionTimeoutMS=3000)
        _client.server_info()  # trigger connection
    except Exception:
        # Fallback to in-memory mock if MongoDB is unavailable
        _client = mongomock.MongoClient()
    _db = _client[DB_NAME]
    return _db
