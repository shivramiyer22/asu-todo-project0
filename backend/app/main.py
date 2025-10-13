from contextlib import asynccontextmanager
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.dependencies import init_database, close_database
import os
from dotenv import load_dotenv

# Load environment variables
load_dotenv()



@asynccontextmanager
async def lifespan(app: FastAPI):
    """Application lifespan manager."""
    # Startup
    mongodb_url = os.getenv("MONGODB_URL", "mongodb://localhost:27017")
    database_name = os.getenv("DATABASE_NAME", "todo_app")
    
    print(f"Connecting to MongoDB: {mongodb_url}")
    print(f"Database name: {database_name}")
    
    try:
        await init_database(mongodb_url, database_name)
        print("Database initialized successfully")
    except Exception as e:
        print(f"Database initialization failed: {e}")
        print("Server will start without database connection")
    
    yield
    
    # Shutdown
    try:
        await close_database()
        print("Database connection closed")
    except Exception as e:
        print(f"Error closing database connection: {e}")


# Create FastAPI application
app = FastAPI(
    title="TODO Backend API",
    description="""
    A FastAPI-based RESTful API for a TODO application with user authentication, task management, and labeling system.
    
    ## Features
    
    * **User Management**: Sign up, login, logout, and profile management
    * **Task Management**: Create, read, update, and delete tasks
    * **Labeling System**: Add and manage labels for task categorization
    * **Authentication**: JWT-based authentication system
    * **Database**: MongoDB with Beanie ODM for data persistence
    
    ## Authentication
    
    Most endpoints require authentication. Use the `/api/v1/login` endpoint to get a JWT token,
    then include it in the Authorization header: `Bearer <token>`
    """,
    version="1.0.0",
    lifespan=lifespan,
    docs_url="/docs",
    redoc_url="/redoc"
)

origins = [
    "http://localhost:3000", "http://127.0.0.1:3000",  # Allow requests from your frontend
    # You can add other origins here if needed
]


# Add CORS middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000", "http://127.0.0.1:3000"],  # Frontend URLs
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get("/")
async def root():
    """Root endpoint."""
    return {
        "message": "Welcome to TODO Backend API",
        "version": "1.0.0",
        "docs": "/docs",
        "redoc": "/redoc"
    }


@app.get("/health")
async def health_check():
    """Health check endpoint."""
    return {
        "status": "healthy",
        "message": "API is running successfully"
    }


# Include routers
from app.routers import users, tasks
app.include_router(users.router, prefix="/api/v1", tags=["users"])
app.include_router(tasks.router, prefix="/api/v1", tags=["tasks"])


if __name__ == "__main__":
    import uvicorn
    uvicorn.run(
        "app.main:app",
        host=os.getenv("HOST", "0.0.0.0"),
        port=int(os.getenv("PORT", 8000)),
        reload=os.getenv("DEBUG", "True").lower() == "true"
    )
