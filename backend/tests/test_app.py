import sys
from pathlib import Path

# Add the backend folder to Python's import path
sys.path.insert(0, str(Path(__file__).resolve().parents[1]))

from app import app
from fastapi.testclient import TestClient

client = TestClient(app)


def test_home_endpoint():
    response = client.get("/")

    assert response.status_code == 200
    assert response.json() == {"message": "Smart ATS Running"}