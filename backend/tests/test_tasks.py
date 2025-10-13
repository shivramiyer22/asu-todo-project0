import pytest
from fastapi.testclient import TestClient
from app.main import app
from datetime import datetime, timedelta

client = TestClient(app)

# Test data
test_user_data = {
    "email": "tasktest@example.com",
    "password": "TestPassword123!",
    "full_name": "Task Test User"
}

test_user_login = {
    "email": "tasktest@example.com",
    "password": "TestPassword123!"
}

test_task_data = {
    "title": "Test Task",
    "description": "This is a test task",
    "priority": "High",
    "deadline": (datetime.utcnow() + timedelta(days=7)).isoformat(),
    "labels": [
        {"name": "Work", "color": "#FF5733"},
        {"name": "Urgent", "color": "#FF0000"}
    ]
}

test_task_update = {
    "title": "Updated Task Title",
    "status": "complete"
}

test_label_data = {
    "label": {
        "name": "Personal",
        "color": "#00FF00"
    }
}


def get_auth_headers():
    """Helper function to get authentication headers."""
    # Create user and login
    client.post("/api/v1/signup", json=test_user_data)
    login_response = client.post("/api/v1/login", json=test_user_login)
    token = login_response.json()["access_token"]
    return {"Authorization": f"Bearer {token}"}


def test_create_task_success():
    """Test successful task creation."""
    headers = get_auth_headers()
    response = client.post("/api/v1/tasks", json=test_task_data, headers=headers)
    assert response.status_code == 201
    data = response.json()
    assert data["title"] == test_task_data["title"]
    assert data["description"] == test_task_data["description"]
    assert data["priority"] == test_task_data["priority"]
    assert len(data["labels"]) == 2
    assert "id" in data
    assert "created_at" in data
    assert "updated_at" in data


def test_create_task_unauthorized():
    """Test task creation without authentication."""
    response = client.post("/api/v1/tasks", json=test_task_data)
    assert response.status_code == 401


def test_get_user_tasks():
    """Test getting all tasks for a user."""
    headers = get_auth_headers()
    
    # Create a task first
    client.post("/api/v1/tasks", json=test_task_data, headers=headers)
    
    # Get all tasks
    response = client.get("/api/v1/tasks", headers=headers)
    assert response.status_code == 200
    data = response.json()
    assert "tasks" in data
    assert "total" in data
    assert len(data["tasks"]) >= 1


def test_get_user_tasks_with_label_filter():
    """Test getting tasks filtered by label (stretch goal)."""
    headers = get_auth_headers()
    
    # Create a task first
    client.post("/api/v1/tasks", json=test_task_data, headers=headers)
    
    # Get tasks filtered by label
    response = client.get("/api/v1/tasks?label_filter=Work", headers=headers)
    assert response.status_code == 200
    data = response.json()
    assert "tasks" in data
    # Should find tasks with "Work" label


def test_get_specific_task():
    """Test getting a specific task by ID."""
    headers = get_auth_headers()
    
    # Create a task first
    create_response = client.post("/api/v1/tasks", json=test_task_data, headers=headers)
    task_id = create_response.json()["id"]
    
    # Get the specific task
    response = client.get(f"/api/v1/tasks/{task_id}", headers=headers)
    assert response.status_code == 200
    data = response.json()
    assert data["id"] == task_id
    assert data["title"] == test_task_data["title"]


def test_get_nonexistent_task():
    """Test getting a task that doesn't exist."""
    headers = get_auth_headers()
    fake_task_id = "507f1f77bcf86cd799439011"  # Valid ObjectId format
    
    response = client.get(f"/api/v1/tasks/{fake_task_id}", headers=headers)
    assert response.status_code == 404
    assert "Task not found" in response.json()["detail"]


def test_update_task():
    """Test updating a task."""
    headers = get_auth_headers()
    
    # Create a task first
    create_response = client.post("/api/v1/tasks", json=test_task_data, headers=headers)
    task_id = create_response.json()["id"]
    
    # Update the task
    response = client.put(f"/api/v1/tasks/{task_id}", json=test_task_update, headers=headers)
    assert response.status_code == 200
    data = response.json()
    assert data["title"] == test_task_update["title"]
    assert data["status"] == test_task_update["status"]


def test_delete_task():
    """Test deleting a task."""
    headers = get_auth_headers()
    
    # Create a task first
    create_response = client.post("/api/v1/tasks", json=test_task_data, headers=headers)
    task_id = create_response.json()["id"]
    
    # Delete the task
    response = client.delete(f"/api/v1/tasks/{task_id}", headers=headers)
    assert response.status_code == 200
    assert response.json()["message"] == "Task deleted successfully"
    
    # Verify task is deleted
    get_response = client.get(f"/api/v1/tasks/{task_id}", headers=headers)
    assert get_response.status_code == 404


def test_add_label_to_task():
    """Test adding a label to a task."""
    headers = get_auth_headers()
    
    # Create a task first
    create_response = client.post("/api/v1/tasks", json=test_task_data, headers=headers)
    task_id = create_response.json()["id"]
    
    # Add a label
    response = client.post(f"/api/v1/tasks/{task_id}/labels", json=test_label_data, headers=headers)
    assert response.status_code == 200
    data = response.json()
    assert len(data["labels"]) == 3  # Original 2 + 1 new


def test_remove_label_from_task():
    """Test removing a label from a task."""
    headers = get_auth_headers()
    
    # Create a task first
    create_response = client.post("/api/v1/tasks", json=test_task_data, headers=headers)
    task_id = create_response.json()["id"]
    
    # Remove a label
    response = client.delete(f"/api/v1/tasks/{task_id}/labels/Work", headers=headers)
    assert response.status_code == 200
    data = response.json()
    assert len(data["labels"]) == 1  # Original 2 - 1 removed


def test_task_authorization():
    """Test that users can only access their own tasks."""
    # Create first user and task
    headers1 = get_auth_headers()
    create_response = client.post("/api/v1/tasks", json=test_task_data, headers=headers1)
    task_id = create_response.json()["id"]
    
    # Create second user
    user2_data = {
        "email": "tasktest2@example.com",
        "password": "TestPassword123!",
        "full_name": "Task Test User 2"
    }
    client.post("/api/v1/signup", json=user2_data)
    login_response = client.post("/api/v1/login", json={
        "email": "tasktest2@example.com",
        "password": "TestPassword123!"
    })
    token2 = login_response.json()["access_token"]
    headers2 = {"Authorization": f"Bearer {token2}"}
    
    # Try to access first user's task with second user's token
    response = client.get(f"/api/v1/tasks/{task_id}", headers=headers2)
    assert response.status_code == 404  # Should not find the task




