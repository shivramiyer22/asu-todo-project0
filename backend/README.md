# TODO Backend API

A FastAPI-based RESTful API for a TODO application with user authentication, task management, and labeling system.

## Features

- **User Management**: Sign up, login, logout, and profile management
- **Task Management**: Create, read, update, and delete tasks
- **Labeling System**: Add and manage labels for task categorization
- **Authentication**: JWT-based authentication system
- **Database**: MongoDB with Beanie ODM for data persistence

## Technologies Used

- **FastAPI**: Modern, fast web framework for building APIs
- **MongoDB**: NoSQL database for data storage
- **Beanie**: Async MongoDB ODM for Python
- **JWT**: JSON Web Tokens for authentication
- **Pydantic**: Data validation using Python type annotations
- **Pytest**: Testing framework

## Setup Instructions

### Prerequisites

- Python 3.8+
- MongoDB (local or cloud instance)

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd asu-todo-project0/backend
   ```

2. **Create virtual environment**
   ```bash
   python3 -m venv venv
   source venv/bin/activate  # On Windows: venv\Scripts\activate
   ```

3. **Install dependencies**
   ```bash
   pip install -r requirements.txt
   ```

4. **Environment configuration**
   ```bash
   cp .env.example .env
   # Edit .env with your configuration
   ```

## Quick Start

1. **Install dependencies**
   ```bash
   pip install -r requirements.txt
   ```

2. **Set up environment**
   ```bash
   cp .env.example .env
   # Edit .env with your configuration
   ```

3. **Start the server**
   ```bash
   python start.py
   # OR
   uvicorn app.main:app --reload
   ```

4. **Access the API**
   - API: `http://localhost:8000`
   - Interactive docs: `http://localhost:8000/docs`
   - ReDoc: `http://localhost:8000/redoc`

## API Documentation

Once the server is running, you can access:
- **Interactive API docs**: `http://localhost:8000/docs`
- **ReDoc documentation**: `http://localhost:8000/redoc`

## API Endpoints

### Authentication
- `POST /signup` - User registration
- `POST /login` - User login
- `POST /logout` - User logout
- `GET /me` - Get current user profile
- `PUT /me` - Update user profile

### Tasks
- `POST /tasks` - Create new task
- `GET /tasks` - Get all user tasks
- `GET /tasks/{task_id}` - Get specific task
- `PUT /tasks/{task_id}` - Update task
- `DELETE /tasks/{task_id}` - Delete task
- `POST /tasks/{task_id}/labels` - Add label to task
- `DELETE /tasks/{task_id}/labels/{label_name}` - Remove label

## Testing

Run tests with:
```bash
pytest
```

## Project Structure

```
backend/
├── app/                    # Main application
│   ├── routers/           # API route definitions
│   ├── crud/              # Database operations
│   ├── schemas/           # Pydantic models
│   ├── models/            # Database models
│   ├── utils/             # Utility functions
│   ├── external_services/ # External service integrations
│   └── main.py           # FastAPI application
├── tests/                 # Test suite
├── requirements.txt      # Python dependencies
└── README.md            # This file
```

## Completed Features

- [x] User registration and authentication
- [x] Task CRUD operations
- [x] Label management system
- [x] JWT-based authentication
- [x] MongoDB integration
- [x] API documentation
- [x] Comprehensive testing

## Stretch Goals

- [ ] Task filtering by labels
- [ ] User profile editing
- [ ] Enhanced error messages
- [ ] Task search functionality
