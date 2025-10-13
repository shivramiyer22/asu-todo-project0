from typing import AsyncGenerator
from motor.motor_asyncio import AsyncIOMotorClient
from beanie import init_beanie
from app.models.user import User
from app.models.task import Task
import asyncio


class Database:
    """Database connection manager."""
    
    client: AsyncIOMotorClient = None
    database = None


db = Database()


async def init_database(mongodb_url: str, database_name: str) -> None:
    """Initialize database connection with retry logic."""
    max_retries = 3
    retry_delay = 5
    
    for attempt in range(max_retries):
        try:
            print(f"Attempting to connect to MongoDB (attempt {attempt + 1}/{max_retries})")
            
            # Create client with connection timeout settings
            db.client = AsyncIOMotorClient(
                mongodb_url,
                serverSelectionTimeoutMS=30000,
                connectTimeoutMS=30000,
                socketTimeoutMS=30000,
                maxPoolSize=10,
                retryWrites=True
            )
            
            # Test the connection
            await db.client.admin.command('ping')
            print("MongoDB connection successful!")
            
            db.database = db.client[database_name]
            
            # Initialize Beanie with the database and document models
            await init_beanie(
                database=db.database,
                document_models=[User, Task]
            )
            
            print("Beanie initialization successful!")
            return
            
        except Exception as e:
            print(f"MongoDB connection attempt {attempt + 1} failed: {e}")
            if attempt < max_retries - 1:
                print(f"Retrying in {retry_delay} seconds...")
                await asyncio.sleep(retry_delay)
            else:
                print("All MongoDB connection attempts failed. Server will start without database.")
                # Set to None so the app can still start
                db.client = None
                db.database = None
                raise Exception(f"Failed to connect to MongoDB after {max_retries} attempts: {e}")


async def close_database() -> None:
    """Close database connection."""
    if db.client:
        db.client.close()


async def get_database() -> AsyncGenerator:
    """Get database instance for dependency injection."""
    yield db.database



