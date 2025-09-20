import pytest
from fastapi.testclient import TestClient
from sqlalchemy.orm import Session
from app.models.user import User


class TestUsersAPI:
    def test_create_user_success(self, client: TestClient):
        user_data = {
            "name": "John Doe",
            "email": "john.doe@example.com"
        }

        response = client.post("/users/", json=user_data)

        assert response.status_code == 201
        data = response.json()
        assert data["name"] == user_data["name"]
        assert data["email"] == user_data["email"]
        assert "id" in data
        assert "created_at" in data

    def test_create_user_duplicate_email(self, client: TestClient):
        user_data = {
            "name": "John Doe",
            "email": "john.doe@example.com"
        }

        # Create first user
        response1 = client.post("/users/", json=user_data)
        assert response1.status_code == 201

        # Try to create second user with same email
        response2 = client.post("/users/", json=user_data)
        assert response2.status_code == 409
        assert "Email already registered" in response2.json()["detail"]

    def test_get_users_empty(self, client: TestClient):
        response = client.get("/users/")

        assert response.status_code == 200
        assert response.json() == []

    def test_get_users_with_data(self, client: TestClient):
        # Create test users
        users_data = [
            {"name": "John Doe", "email": "john@example.com"},
            {"name": "Jane Smith", "email": "jane@example.com"}
        ]

        for user_data in users_data:
            client.post("/users/", json=user_data)

        response = client.get("/users/")

        assert response.status_code == 200
        data = response.json()
        assert len(data) == 2
        assert data[0]["name"] in ["John Doe", "Jane Smith"]
        assert data[1]["name"] in ["John Doe", "Jane Smith"]

    def test_get_user_by_id_success(self, client: TestClient):
        user_data = {
            "name": "John Doe",
            "email": "john.doe@example.com"
        }

        # Create user
        create_response = client.post("/users/", json=user_data)
        user_id = create_response.json()["id"]

        # Get user by ID
        response = client.get(f"/users/{user_id}")

        assert response.status_code == 200
        data = response.json()
        assert data["name"] == user_data["name"]
        assert data["email"] == user_data["email"]
        assert data["id"] == user_id

    def test_get_user_by_id_not_found(self, client: TestClient):
        response = client.get("/users/999")

        assert response.status_code == 404
        assert "User not found" in response.json()["detail"]

    def test_delete_user_success(self, client: TestClient):
        user_data = {
            "name": "John Doe",
            "email": "john.doe@example.com"
        }

        # Create user
        create_response = client.post("/users/", json=user_data)
        user_id = create_response.json()["id"]

        # Delete user
        response = client.delete(f"/users/{user_id}")

        assert response.status_code == 204

        # Verify user is deleted
        get_response = client.get(f"/users/{user_id}")
        assert get_response.status_code == 404

    def test_delete_user_not_found(self, client: TestClient):
        response = client.delete("/users/999")

        assert response.status_code == 404
        assert "User not found" in response.json()["detail"]

    def test_create_user_invalid_email(self, client: TestClient):
        user_data = {
            "name": "John Doe",
            "email": "invalid-email"
        }

        response = client.post("/users/", json=user_data)

        assert response.status_code == 422  # Validation error

    def test_create_user_missing_fields(self, client: TestClient):
        user_data = {
            "name": "John Doe"
            # Missing email
        }

        response = client.post("/users/", json=user_data)

        assert response.status_code == 422  # Validation error
