# FastAPI TODO Backend Implementation Plan

## Architecture Overview

- **Framework**: FastAPI with async/await
- **Database**: MongoDB with Beanie ODM (async, Pydantic-based)
- **Authentication**: JWT tokens (stateless)
- **Password Hashing**: passlib with bcrypt
- **Task-Label Relationship**: Embedded labels in task documents

## Implementation Stages

### Stage 1: Foundation & Configuration ✅ COMPLETED

**Goal**: Set up project structure and configuration files

- ✅ Create complete folder structure (app/, tests/, all subdirectories)
- ✅ Create all `__init__.py` files to make packages importable
- ✅ Create `requirements.txt` with all dependencies
- ✅ Create `.gitignore` for Python/FastAPI projects
- ✅ Create `.env.example` with configuration template
- ✅ Create `README.md` with setup and run instructions

**Deliverable**: Runnable project skeleton, dependencies installable

### Stage 2: Database Models ✅ COMPLETED

**Goal**: Define MongoDB document models with Beanie ODM

- ✅ Create `app/models/user.py`:
  - User document with email, hashed_password, full_name, timestamps
  - Proper indexes and validation
- ✅ Create `app/models/task.py`:
  - Task document with title, description, priority, deadline, status
  - Embedded Label subdocument with name and color
  - user_id reference, timestamps
- ✅ Update `app/models/__init__.py` to export models

**Deliverable**: Database schema defined, ready for MongoDB connection

### Stage 3: Pydantic Schemas ✅ COMPLETED

**Goal**: Define request/response validation schemas

- ✅ Create `app/schemas/user.py`:
  - UserCreate, UserLogin, UserResponse, UserUpdate
  - Token, TokenData for JWT
- ✅ Create `app/schemas/task.py`:
  - TaskCreate, TaskUpdate, TaskResponse
  - LabelCreate, LabelResponse
  - Embedded validation rules (email format, password strength hints)
- ✅ Update `app/schemas/__init__.py` to export schemas

**Deliverable**: Type-safe API contracts defined

### Stage 4: Authentication & Utilities ✅ COMPLETED

**Goal**: Build authentication and validation utilities

- ✅ Create `app/utils/authentication.py`:
  - verify_password, get_password_hash (using passlib)
  - create_access_token, decode_access_token (JWT with python-jose)
  - get_current_user dependency function
- ✅ Create `app/utils/validation.py`:
  - validate_email, validate_password_strength
  - validate_priority, validate_deadline
- ✅ Update `app/utils/__init__.py` to export functions

**Deliverable**: Reusable auth and validation functions

### Stage 5: Database Configuration & Dependencies ✅ COMPLETED

**Goal**: Set up MongoDB connection and dependency injection

- ✅ Create `app/dependencies.py`:
  - Database initialization function
  - get_current_user dependency (reexport from utils)
  - Database session dependencies if needed
- ✅ Create basic `app/main.py`:
  - FastAPI app initialization
  - MongoDB connection with Beanie (startup/shutdown events)
  - CORS middleware configuration
  - Health check endpoint (GET `/health`)

**Deliverable**: App can connect to MongoDB and respond to health checks

### Stage 6: User CRUD & Routes ✅ COMPLETED

**Goal**: Implement complete user management

- ✅ Create `app/crud/user.py`:
  - create_user, get_user_by_email, get_user_by_id, update_user
- ✅ Create `app/routers/users.py`:
  - POST `/signup` - User registration
  - POST `/login` - User login (returns JWT token)
  - POST `/logout` - Logout endpoint (client-side token removal)
  - GET `/me` - Get current user profile (protected)
  - PUT `/me` - Update user profile (protected, stretch goal)
- ✅ Update `app/main.py` to include users router

**Deliverable**: Complete user authentication system working

### Stage 7: Task CRUD & Routes ✅ COMPLETED

**Goal**: Implement complete task management

- ✅ Create `app/crud/task.py`:
  - create_task, get_tasks_by_user, get_task_by_id
  - update_task, delete_task
  - add_label_to_task, remove_label_from_task
  - filter_tasks_by_label (stretch goal)
- ✅ Create `app/routers/tasks.py`:
  - POST `/tasks` - Create new task (protected)
  - GET `/tasks` - Get all user tasks with optional label filter (protected)
  - GET `/tasks/{task_id}` - Get specific task (protected)
  - PUT `/tasks/{task_id}` - Update task (protected)
  - DELETE `/tasks/{task_id}` - Delete task (protected)
  - POST `/tasks/{task_id}/labels` - Add label to task (protected)
  - DELETE `/tasks/{task_id}/labels/{label_name}` - Remove label (protected)
- ✅ Update `app/main.py` to include tasks router

**Deliverable**: Full CRUD operations for tasks with label management

### Stage 8: Testing ✅ COMPLETED

**Goal**: Comprehensive test coverage

- ✅ Create `tests/test_main.py`:
  - Test app initialization and health check
- ✅ Create `tests/test_users.py`:
  - Test signup, login, get profile, update profile
  - Test authentication errors and validation
- ✅ Create `tests/test_tasks.py`:
  - Test task CRUD operations
  - Test label management
  - Test authorization (users can only access their own tasks)

**Deliverable**: All endpoints tested and validated

### Stage 9: Final Polish ✅ COMPLETED

**Goal**: Production readiness

- ✅ Add comprehensive error handling
- ✅ Add API documentation enhancements (descriptions, examples)
- ✅ Review and improve validation messages
- ✅ Ensure all stretch goals are marked clearly
- ✅ Final README update with API documentation
- ✅ Environment variable configuration
- ✅ Pytest configuration
- ✅ Startup script for easy development

**Deliverable**: Production-ready backend application

## Key Technical Decisions

- **Labels embedded in tasks** (per MongoDB best practices for frequently accessed, bounded data)
- **JWT stored client-side** for stateless authentication
- **Async operations throughout** for better performance
- **Proper error handling** with FastAPI HTTPException
- **Input validation** via Pydantic models
- **Password requirements** enforced in validation utils

## API Endpoints Implemented

### Authentication Endpoints
- `POST /api/v1/signup` - User registration
- `POST /api/v1/login` - User login (returns JWT token)
- `POST /api/v1/logout` - Logout endpoint
- `GET /api/v1/me` - Get current user profile
- `PUT /api/v1/me` - Update user profile (stretch goal)

### Task Endpoints
- `POST /api/v1/tasks` - Create new task
- `GET /api/v1/tasks` - Get all user tasks (with optional label filter)
- `GET /api/v1/tasks/{task_id}` - Get specific task
- `PUT /api/v1/tasks/{task_id}` - Update task
- `DELETE /api/v1/tasks/{task_id}` - Delete task
- `POST /api/v1/tasks/{task_id}/labels` - Add label to task
- `DELETE /api/v1/tasks/{task_id}/labels/{label_name}` - Remove label

### System Endpoints
- `GET /` - Root endpoint with API information
- `GET /health` - Health check endpoint
- `GET /docs` - Interactive API documentation (Swagger UI)
- `GET /redoc` - Alternative API documentation (ReDoc)

## Project Structure

```
backend/
├── app/                    # Main application
│   ├── __init__.py
│   ├── main.py           # FastAPI application
│   ├── dependencies.py   # Database connection
│   ├── routers/          # API route definitions
│   │   ├── __init__.py
│   │   ├── users.py      # User API routes
│   │   └── tasks.py      # Task API routes
│   ├── crud/             # Database operations
│   │   ├── __init__.py
│   │   ├── user.py       # User CRUD operations
│   │   └── task.py       # Task CRUD operations
│   ├── schemas/          # Pydantic models
│   │   ├── __init__.py
│   │   ├── user.py       # User schemas
│   │   └── task.py       # Task schemas
│   ├── models/           # Database models
│   │   ├── __init__.py
│   │   ├── user.py       # User MongoDB model
│   │   └── task.py       # Task MongoDB model
│   ├── external_services/ # External service integrations
│   │   └── __init__.py
│   └── utils/            # Utility functions
│       ├── __init__.py
│       ├── authentication.py # JWT & password utilities
│       └── validation.py     # Input validation utilities
├── tests/                 # Test suite
│   ├── __init__.py
│   ├── test_main.py      # Basic app tests
│   ├── test_users.py     # User endpoint tests
│   └── test_tasks.py     # Task endpoint tests
├── requirements.txt      # Python dependencies
├── .gitignore           # Git ignore rules
├── .env.example         # Environment template
├── pytest.ini          # Test configuration
├── start.py            # Startup script
├── README.md           # Documentation
└── backend_plan.md     # This file
```

## Features Implemented

### Core Features (Required)
- ✅ User registration and authentication
- ✅ Task CRUD operations (Create, Read, Update, Delete)
- ✅ Label management system
- ✅ JWT-based authentication
- ✅ MongoDB integration
- ✅ Input validation and error handling

### Stretch Goals (Bonus)
- ✅ Task filtering by labels
- ✅ User profile editing
- ✅ Enhanced error messages
- ✅ Comprehensive API documentation
- ✅ Complete test coverage

## Next Steps

1. **Set up MongoDB**: Ensure MongoDB is running locally or configure cloud connection
2. **Install dependencies**: `pip install -r requirements.txt`
3. **Configure environment**: Copy `.env.example` to `.env` and update settings
4. **Start the server**: `python start.py` or `uvicorn app.main:app --reload`
5. **Test the API**: Visit `http://localhost:8000/docs` for interactive documentation
6. **Run tests**: `pytest` to verify all functionality

## Dependencies

- **FastAPI**: Modern web framework for building APIs
- **Beanie**: Async MongoDB ODM for Python
- **Motor**: Async MongoDB driver
- **Pydantic**: Data validation using Python type annotations
- **python-jose**: JWT token handling
- **passlib**: Password hashing
- **pytest**: Testing framework
- **uvicorn**: ASGI server

## Environment Variables

- `MONGODB_URL`: MongoDB connection string
- `DATABASE_NAME`: Database name
- `SECRET_KEY`: JWT secret key
- `ALGORITHM`: JWT algorithm (default: HS256)
- `ACCESS_TOKEN_EXPIRE_MINUTES`: Token expiration time
- `DEBUG`: Debug mode (True/False)
- `HOST`: Server host (default: 0.0.0.0)
- `PORT`: Server port (default: 8000)




