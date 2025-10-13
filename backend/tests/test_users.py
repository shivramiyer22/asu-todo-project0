import pytest
from fastapi.testclient import TestClient
from app.main import app
from app.schemas.user import UserCreate, UserLogin

client = TestClient(app)

# Test data
test_user_data = {
    "email": "test@example.com",
    "password": "TestPassword123!",
    "full_name": "Test User"
}

test_user_login = {
    "email": "test@example.com",
    "password": "TestPassword123!"
}

invalid_user_data = {
    "email": "invalid-email",
    "password": "123",
    "full_name": ""
}


def test_user_signup_success():
    """Test successful user registration."""
    response = client.post("/api/v1/signup", json=test_user_data)
    assert response.status_code == 201
    data = response.json()
    assert data["email"] == test_user_data["email"]
    assert data["full_name"] == test_user_data["full_name"]
    assert "id" in data
    assert "created_at" in data
    assert "updated_at" in data


def test_user_signup_duplicate_email():
    """Test user registration with duplicate email."""
    # First registration
    client.post("/api/v1/signup", json=test_user_data)
    
    # Second registration with same email
    response = client.post("/api/v1/signup", json=test_user_data)
    assert response.status_code == 400
    assert "Email already registered" in response.json()["detail"]


def test_user_signup_invalid_data():
    """Test user registration with invalid data."""
    response = client.post("/api/v1/signup", json=invalid_user_data)
    assert response.status_code == 422  # Validation error


def test_user_login_success():
    """Test successful user login."""
    # First create a user
    client.post("/api/v1/signup", json=test_user_data)
    
    # Then login
    response = client.post("/api/v1/login", json=test_user_login)
    assert response.status_code == 200
    data = response.json()
    assert "access_token" in data
    assert data["token_type"] == "bearer"
    assert "expires_in" in data


def test_user_login_invalid_credentials():
    """Test login with invalid credentials."""
    invalid_login = {
        "email": "test@example.com",
        "password": "WrongPassword123!"
    }
    
    response = client.post("/api/v1/login", json=invalid_login)
    assert response.status_code == 401
    assert "Incorrect email or password" in response.json()["detail"]


def test_user_logout():
    """Test user logout endpoint."""
    response = client.post("/api/v1/logout")
    assert response.status_code == 200
    assert response.json()["message"] == "Successfully logged out"


def test_get_user_profile_unauthorized():
    """Test getting user profile without authentication."""
    response = client.get("/api/v1/me")
    assert response.status_code == 401


def test_get_user_profile_authorized():
    """Test getting user profile with valid authentication."""
    # Create user and login
    client.post("/api/v1/signup", json=test_user_data)
    login_response = client.post("/api/v1/login", json=test_user_login)
    token = login_response.json()["access_token"]
    
    # Get profile with token
    headers = {"Authorization": f"Bearer {token}"}
    response = client.get("/api/v1/me", headers=headers)
    assert response.status_code == 200
    data = response.json()
    assert data["email"] == test_user_data["email"]
    assert data["full_name"] == test_user_data["full_name"]


def test_update_user_profile():
    """Test updating user profile (stretch goal)."""
    # Create user and login
    client.post("/api/v1/signup", json=test_user_data)
    login_response = client.post("/api/v1/login", json=test_user_login)
    token = login_response.json()["access_token"]
    
    # Update profile
    update_data = {"full_name": "Updated Name"}
    headers = {"Authorization": f"Bearer {token}"}
    response = client.put("/api/v1/me", json=update_data, headers=headers)
    assert response.status_code == 200
    data = response.json()
    assert data["full_name"] == "Updated Name"




